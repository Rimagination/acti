async function shareResultImage(code, button) {
  if (button.disabled) return;
  button.disabled = true;
  button.textContent = '正在生成…';
  let objectURL;
  try {
    const type = T[code], saved = readSavedResult();
    const dimensions = saved && saved.code === code ? DL.map((dim, i) => {
      const avg = saved.scores[i], pct = Math.round((avg - 1) / 4 * 100);
      return { primary: avg > 3 ? dim.a : dim.b, secondary: avg > 3 ? dim.b : dim.a, primaryPercent: avg > 3 ? pct : 100 - pct };
    }) : [];
    const loadImage = src => new Promise((resolve, reject) => {
      const image = new Image(); image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('图片加载失败，请重试')); image.src = src;
    });
    const [portrait, websiteQr, miniQr] = await Promise.all([loadImage('chars/' + code + '.webp'), loadImage('assets/website-qr.png'), loadImage('assets/miniprogram-code.jpg')]);
    // Slow font services must not block sharing; use the platform font after 3s.
    await Promise.race([Promise.allSettled([document.fonts.load('900 76px "Noto Serif SC"'), document.fonts.load('400 25px "Noto Sans SC"'), document.fonts.load('700 25px "Noto Sans SC"')]), new Promise(resolve => setTimeout(resolve, 3000))]);
    const canvas = document.createElement('canvas');
    ActiPoster.render(canvas, {
      code, name: type.name, tag: type.tag, group: G[type.g], dimensions,
      meme: type.meme, quote: type.q, strengths: type.strengths, weaknesses: type.weaknesses,
      desc: type.desc.replace(new RegExp('^' + code + '\\s*型个体'), '这类个体')
    }, { portrait, websiteQr, miniQr }, { platform: 'web' }, 1);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('长图生成失败，请重试');
    objectURL = URL.createObjectURL(blob);
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', '分享结果长图');
    dialog.style.cssText = 'width:min(92vw,520px);max-height:90vh;border:1px solid #ded8ce;border-radius:16px;padding:20px;background:#faf7f0;color:#26231f';
    dialog.innerHTML = '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px"><strong style="flex:1">分享结果长图</strong><button class="td-card-btn" data-share>分享</button><a class="td-card-btn secondary" data-save>保存图片</a><button class="td-card-btn secondary" data-close>关闭</button></div><p style="font-size:14px;margin-bottom:12px">手机可长按图片保存，再分享给朋友。</p><img alt="ACTI 学术人格分享长图" style="display:block;width:100%;height:auto">';
    dialog.querySelector('img').src = objectURL;
    const save = dialog.querySelector('[data-save]');
    save.href = objectURL; save.download = 'ACTI-' + code + '.png';
    const file = new File([blob], 'ACTI-' + code + '.png', { type: 'image/png' });
    const shareButton = dialog.querySelector('[data-share]');
    shareButton.hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
    shareButton.onclick = async () => {
      try { await navigator.share({ files: [file], title: '我的 ACTI 学术人格：' + type.name }); }
      catch (error) { if (error.name !== 'AbortError') alert('分享失败，可保存图片后分享'); }
    };
    dialog.querySelector('[data-close]').onclick = () => dialog.close();
    dialog.addEventListener('close', () => { URL.revokeObjectURL(objectURL); dialog.remove(); }, { once: true });
    document.body.appendChild(dialog); dialog.showModal();
  } catch (error) {
    if (objectURL) URL.revokeObjectURL(objectURL);
    alert(error.message || '长图生成失败，请重试');
  } finally {
    button.disabled = false; button.textContent = '分享结果长图';
  }
}
