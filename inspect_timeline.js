const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto('http://localhost:65231/历史辩辩辩.html#/timeline');
  await new Promise(r => setTimeout(r, 3000));

  const rowInfo = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('div.relative.flex.flex-col.md\\:flex-row.items-start.md\\:items-center'));
    // find row containing 张捷
    const row = rows.find(r => r.textContent.includes('张捷'));
    if (!row) return { error: 'no row' };

    function describe(el, depth = 0) {
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const s = window.getComputedStyle(el);
      return {
        depth,
        tag: el.tagName,
        class: el.className,
        rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
        style: {
          display: s.display,
          position: s.position,
          marginTop: s.marginTop,
          marginBottom: s.marginBottom,
          paddingTop: s.paddingTop,
          paddingBottom: s.paddingBottom,
          flexDirection: s.flexDirection,
          alignItems: s.alignItems,
          justifyContent: s.justifyContent
        },
        children: Array.from(el.children).slice(0, 8).map(c => describe(c, depth + 1))
      };
    }
    return describe(row);
  });

  console.log(JSON.stringify(rowInfo, null, 2));
  await browser.close();
})();
