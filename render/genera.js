// Rigenera le immagini di Kumuframe e Kumudesk da schermate.html: node render/genera.js
// Richiede Playwright con Chromium.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1800, height: 1200 }, deviceScaleFactor: 1.6 });
  page.on('pageerror', e => console.error(e.message));
  await page.goto('file://' + path.join(__dirname, 'schermate.html'));
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  for (const el of await page.$$('.shot')) {
    const id = await el.getAttribute('id');
    const png = (await el.screenshot({ omitBackground: true })).toString('base64');
    // il browser converte in WebP, molto più leggero del PNG
    const webp = await page.evaluate(async src => {
      const i = new Image(); i.src = 'data:image/png;base64,' + src; await i.decode();
      const c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
      c.getContext('2d').drawImage(i, 0, 0);
      return c.toDataURL('image/webp', .88).split(',')[1];
    }, png);
    const file = path.join(__dirname, '..', 'img', id + '.webp');
    fs.writeFileSync(file, Buffer.from(webp, 'base64'));
    console.log(id, Math.round(fs.statSync(file).size / 1024) + ' KB', await el.evaluate(e => e.offsetWidth + 'x' + e.offsetHeight));
  }
  await browser.close();
})();
