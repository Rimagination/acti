/* Canvas layout shared with scansci-miniprogram/utils/acti-poster.js. */
(function(root) {
  function draw(ctx, result, images, footer) {
    const width = 750, margin = 64, content = width - margin * 2;
    const sans = '"Noto Sans SC", sans-serif', serif = '"Noto Serif SC", Georgia, serif';
    let y = 48, panelStart = null, sectionIndex = 0;
    const color = result.group.color;
    function text(value, size, ink, bold, x, maxWidth) {
      ctx.font = (bold ? 'bold ' : '') + size + 'px ' + (size >= 40 ? serif : sans);
      ctx.fillStyle = ink;
      const lines = [];
      let line = '';
      for (const ch of String(value || '')) {
        if (ch === '\n' || (line && ctx.measureText(line + ch).width > (maxWidth || content))) {
          lines.push(line); line = ch === '\n' ? '' : ch;
        } else line += ch;
      }
      if (line) lines.push(line);
      let inkTop = Infinity, inkBottom = -Infinity;
      for (const item of lines) {
        const metrics = ctx.measureText(item);
        inkTop = Math.min(inkTop, y - (metrics.actualBoundingBoxAscent === undefined ? 0 : metrics.actualBoundingBoxAscent));
        inkBottom = Math.max(inkBottom, y + (metrics.actualBoundingBoxDescent === undefined ? size : metrics.actualBoundingBoxDescent));
        ctx.fillText(item, x === undefined ? margin : x, y);
        y += Math.round(size * 1.65);
      }
      return { top: inkTop, bottom: inkBottom };
    }
    function box(x, top, w, h, fill, stroke) {
      ctx.beginPath();
      ctx.moveTo(x + 16, top);
      ctx.arcTo(x + w, top, x + w, top + h, 16);
      ctx.arcTo(x + w, top + h, x, top + h, 16);
      ctx.arcTo(x, top + h, x, top, 16);
      ctx.arcTo(x, top, x + w, top, 16);
      ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
    }
    function centered(value, size, ink, bold) {
      ctx.font = (bold ? 'bold ' : '') + size + 'px ' + (size >= 40 ? serif : sans);
      text(value, size, ink, bold, (width - ctx.measureText(value).width) / 2);
    }
    function finishPanel() {
      if (panelStart === null) return;
      y += 38;
    }
    function alignedLabel(value, size, ink, font, x, centerY, align) {
      ctx.save();
      ctx.font = 'bold ' + size + 'px ' + font;
      ctx.fillStyle = ink;
      ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic';
      const metrics = ctx.measureText(String(value));
      const ascent = metrics.actualBoundingBoxAscent === undefined ? size * 0.8 : metrics.actualBoundingBoxAscent;
      const descent = metrics.actualBoundingBoxDescent === undefined ? size * 0.2 : metrics.actualBoundingBoxDescent;
      ctx.fillText(String(value), x, centerY + (ascent - descent) / 2);
      ctx.restore();
    }
    function section(title) {
      finishPanel(); panelStart = y; y += 14; sectionIndex += 1;
      const titleY = y, centerY = titleY + 26;
      box(margin, titleY, 52, 52, color + '12');
      alignedLabel(String(sectionIndex).padStart(2, '0'), 26, color, 'Georgia, serif', margin + 26, centerY, 'center');
      alignedLabel(title, 34, '#181612', sans, margin + 72, centerY);
      y = titleY + 76;
    }
    ctx.textBaseline = 'top';
    centered('ACTI', 32, '#181612', true);
    centered('学术人格类型测试', 18, '#68716a', false);
    y += 30;
    const heroTop = y;
    y += 32;
    centered('我的学术人格是', 23, '#ffffff', true);
    y += 6;
    centered(result.name, 46, '#ffffff', true);
    centered(result.code, 62, '#ffffff', true);
    y += 14;
    if (images.portrait) {
      const img = images.portrait;
      const ratio = Math.min(310 / img.width, 310 / img.height);
      box(220, y, 310, 310, '#ffffff');
      ctx.drawImage(img, (width - img.width * ratio) / 2, y, img.width * ratio, img.height * ratio);
      y += 340;
    }
    centered(result.group.name, 21, '#ffffff', true);
    ctx.save(); ctx.globalCompositeOperation = 'destination-over';
    box(32, heroTop, 686, y - heroTop + 22, color);
    ctx.restore(); y += 58;
    ctx.font = '23px ' + sans;
    text(result.tag, 23, '#68716a', false, Math.max(margin, (width - ctx.measureText(result.tag).width) / 2));
    y += 26;
    if (result.dimensions && result.dimensions.length) {
      section('四维得分');
      const chartTop = y - 10;
      y += 16;
      result.dimensions.forEach(function(dim, index) {
        const axisColor = ['#3d9caf', '#dbad36', '#38a475', '#9273a3'][index % 4];
        const rowY = y;
        text(dim.primary + '  ' + dim.primaryPercent + '%', 25, axisColor, true);
        const rowEnd = y; y = rowY;
        ctx.font = '21px ' + sans;
        const label = dim.secondary + ' ' + (100 - dim.primaryPercent) + '%';
        text(label, 21, '#68716a', false, width - margin - ctx.measureText(label).width);
        y = rowEnd + 4;
        box(margin, y, content, 18, axisColor + '32');
        ctx.fillStyle = axisColor; ctx.fillRect(margin, y, content * dim.primaryPercent / 100, 18);
        const markerX = margin + Math.max(10, Math.min(content - 10, content * dim.primaryPercent / 100));
        ctx.beginPath(); ctx.arc(markerX, y + 9, 10, 0, Math.PI * 2);
        ctx.fillStyle = axisColor; ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.stroke();
        y += 30;
        text(dim.primary + '倾向', 18, '#68716a', false);
        y += 22;
      });
      ctx.save(); ctx.globalCompositeOperation = 'destination-over';
      box(40, chartTop, 670, y - chartTop, '#fbfcfb', '#dfe5dc');
      ctx.restore();
    }
    section('人物速览');
    text(result.meme, 25, '#26231f', false);
    y += 18;
    let quote = String(result.quote || '').trim().replace(/^["“”]|["“”]$/g, '').trim();
    let opening = true;
    quote = '“' + quote.replace(/"/g, () => { const mark = opening ? '“' : '”'; opening = !opening; return mark; }) + '”';
    const quoteBounds = text(quote, 22, color, false, margin + 20, content - 40);
    const quoteTop = quoteBounds.top - 16, quoteHeight = quoteBounds.bottom - quoteBounds.top + 32;
    ctx.save(); ctx.globalCompositeOperation = 'destination-over';
    box(margin, quoteTop, content, quoteHeight, color + '0c');
    ctx.restore();
    ctx.fillStyle = color; ctx.fillRect(margin, quoteTop, 4, quoteHeight);
    y = quoteTop + quoteHeight + 12;
    [['核心优势', result.strengths], ['潜在盲区', result.weaknesses]].forEach(function(pair) {
      section(pair[0]);
      pair[1].forEach(function(item, index) {
        ctx.fillStyle = pair[0] === '核心优势' ? color : '#bfc9bb';
        ctx.fillRect(margin, y + 5, 4, 24);
        alignedLabel(item.title || item.t, 25, '#181612', sans, margin + 20, y + 17);
        y += 43;
        text(item.desc || item.d, 23, '#68716a', false, margin + 20, content - 20); y += 20;
      });
    });
    section('完整解析');
    text(result.desc, 25, '#26231f', false);
    finishPanel(); panelStart = null;
    y += 12;
    centered('测测你的学术人格', 32, '#181612', true);
    centered('电脑、手机、微信都能用', 22, '#68716a', false);
    y += 24;
    const footerTop = y;
    const entries = [
      { image: images.websiteQr, title: '网站版', hint: '浏览器扫码打开', label: 'acti.scansci.com' },
      { image: images.miniQr, title: '微信小程序', hint: '微信长按识别', label: '首页选择 ACTI' }
    ];
    if (footer.platform === 'mini') entries.reverse();
    entries.forEach(function(entry, index) {
      const x = 64 + index * 330, centerX = x + 146;
      box(x, footerTop, 292, 356, '#fbfcfb', '#e5e9e2');
      y = footerTop + 22;
      alignedLabel(entry.title, 25, color, sans, centerX, y + 16, 'center');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(centerX - 94, footerTop + 66, 188, 188);
      ctx.drawImage(entry.image, centerX - 86, footerTop + 74, 172, 172);
      y = footerTop + 272;
      ctx.font = '21px ' + sans;
      text(entry.hint, 21, '#68716a', false, centerX - ctx.measureText(entry.hint).width / 2, 268);
      ctx.font = '20px ' + sans;
      text(entry.label, 20, color, false, centerX - ctx.measureText(entry.label).width / 2, 268);
    });
    y = footerTop + 388;
    centered('ScanSci 出品', 23, '#181612', true);
    y += 16;
    text('仅供自我探索与交流 · 不作为心理或能力评估', 20, '#68716a', false);
    return y + 40;
  }
  function render(canvas, result, images, footer, scale) {
    scale = scale || 1;
    const ctx = canvas.getContext('2d');
    const height = draw(ctx, result, images, footer);
    canvas.width = 750 * scale; canvas.height = height * scale;
    ctx.scale(scale, scale);
    draw(ctx, result, images, footer);
    ctx.save(); ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 750, height);
    ctx.restore();
    return { width: 750, height: height };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { render: render };
  else root.ActiPoster = { render: render };
})(typeof window !== 'undefined' ? window : this);
