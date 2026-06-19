const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800 });
  await page.goto('http://localhost:65231/历史辩辩辩.html#/timeline');
  await new Promise(r => setTimeout(r, 3000));

  const overlap = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('div.rounded-xl.border.border-trust-dark\\/20.bg-ink-light\\/40.p-5')).map(el => {
      const rect = el.getBoundingClientRect();
      return { text: el.textContent.slice(0, 20), top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right, height: rect.height };
    });
    const titles = Array.from(document.querySelectorAll('button.w-full.text-left.md\\:text-inherit.group')).map(el => {
      const rect = el.getBoundingClientRect();
      return { text: el.textContent.slice(0, 20), top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right, height: rect.height };
    });
    const pairs = [];
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const a = cards[i], b = cards[j];
        if (a.top < b.bottom && a.bottom > b.top) {
          pairs.push({ a: a.text, b: b.text, overlapY: Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) });
        }
      }
    }
    for (let i = 0; i < titles.length; i++) {
      for (let j = i + 1; j < titles.length; j++) {
        const a = titles[i], b = titles[j];
        if (a.top < b.bottom && a.bottom > b.top) {
          pairs.push({ a: 'TITLE:' + a.text, b: 'TITLE:' + b.text, overlapY: Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) });
        }
      }
    }
    for (const c of cards) {
      for (const t of titles) {
        if (c.top < t.bottom && c.bottom > t.top) {
          pairs.push({ a: 'CARD:' + c.text, b: 'TITLE:' + t.text, overlapY: Math.min(c.bottom, t.bottom) - Math.max(c.top, t.top) });
        }
      }
    }
    return { cards, titles, overlaps: pairs };
  });

  console.log(JSON.stringify(overlap, null, 2));
  await browser.close();
})();
