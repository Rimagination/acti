// Run: node test-share-poster.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const poster = require('./assets/share-poster');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const data = html.slice(html.indexOf('const G ='), html.indexOf('/* ═══════════════ INIT'));
const sandbox = { document: {}, window: {} };
vm.createContext(sandbox);
// Extract data declarations without running page initialization.
const end = data.indexOf('const Q');
vm.runInContext(data.slice(0, end) + ';globalThis.types=T;globalThis.groups=G;', sandbox);
let glyphs = [], qrBottom = 0;
const ctx = {
  measureText: text => ({ width: Array.from(text).reduce((sum, ch) => sum + (ch.charCodeAt(0) > 255 ? 1 : 0.55) * Number((ctx.font || '25px').match(/(\d+)px/)[1]), 0) }),
  fillText: (text, x, y) => { assert.ok(x >= 0 && x < 750); glyphs.push({ text, y }); },
  fillRect() {}, scale() {}, save() {}, restore() {}, beginPath() {}, moveTo() {}, arcTo() {}, arc() {}, closePath() {}, fill() {}, stroke() {},
  createLinearGradient: () => ({ addColorStop() {} }),
  drawImage: (image, x, y, w, h) => { if (image.qr) qrBottom = y + h; }
};
for (const [code, type] of Object.entries(sandbox.types)) {
  for (const dimensions of [[], [{ primary: '理性', secondary: '感性', primaryPercent: 0 }, { primary: '卷', secondary: '躺', primaryPercent: 100 }]]) {
    glyphs = []; qrBottom = 0;
    const canvas = { getContext: () => ctx };
    const size = poster.render(canvas, { ...type, code, group: sandbox.groups[type.g], quote: type.q, dimensions }, {
      portrait: { width: 768, height: 768 }, websiteQr: { qr: true }, miniQr: { qr: true }
    }, { title: '扫码测试', hint: '长按识别二维码', label: 'acti.scansci.com' });
    assert.equal(canvas.width, 750);
    assert.ok(size.height > 1500 && size.height < 10000);
    assert.ok(qrBottom < size.height - 40, 'QR must fit before the bottom');
    assert.ok(Math.max(...glyphs.map(item => item.y)) < size.height - 20, 'Text must fit');
    assert.ok(glyphs.some(item => item.text === code));
    assert.ok(glyphs.some(item => item.text === '完整解析'));
    assert.ok(glyphs.every(item => !/undefined|NaN/.test(item.text)), 'All score labels must be defined');
    assert.ok(glyphs.some(item => item.text.startsWith('“')), 'Quote must open with a Chinese quotation mark');
    assert.ok(glyphs.some(item => item.text.endsWith('”')), 'Quote must close with a Chinese quotation mark');
  }
}
console.log('All 16 types: wrapped text, score extremes and QR/footer bounds passed.');
