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

  // Find 张捷 event position and scroll to it
  const targetY = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('张捷'));
    if (!btn) return 0;
    const rect = btn.getBoundingClientRect();
    return rect.top + window.scrollY;
  });
  console.log('targetY:', targetY, 'scrollHeight:', await page.evaluate(() => document.body.scrollHeight));
  await page.evaluate((y) => window.scrollTo(0, y - 100), targetY);
  await new Promise(r => setTimeout(r, 3000));

  // Debug visibility
  const visInfo = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('张捷'));
    if (!btn) return null;
    const s = window.getComputedStyle(btn);
    const parent = btn.parentElement;
    const ps = parent ? window.getComputedStyle(parent) : null;
    return {
      btnOpacity: s.opacity,
      btnVisibility: s.visibility,
      btnDisplay: s.display,
      btnRect: btn.getBoundingClientRect(),
      parentOpacity: ps ? ps.opacity : null,
      parentVisibility: ps ? ps.visibility : null,
      parentDisplay: ps ? ps.display : null,
      parentClass: parent ? parent.className : null
    };
  });
  console.log('visibility:', JSON.stringify(visInfo, null, 2));

  const info = await page.evaluate(() => {
    const snippets = ['张捷盘历史', '黄河清等非主流历史账号', '非主流历史的病理透析'];
    const result = {};
    snippets.forEach(snippet => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.textContent.includes(snippet)) {
          // Walk up to find card or title container
          let el = node.parentElement;
          for (let i = 0; i < 10 && el; i++) {
            const rect = el.getBoundingClientRect();
            if (rect.width > 200) {
              result[snippet.slice(0, 8)] = {
                tag: el.tagName,
                class: el.className,
                rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
                computed: {
                  marginBottom: window.getComputedStyle(el).marginBottom,
                  position: window.getComputedStyle(el).position,
                  gridRow: window.getComputedStyle(el).gridRow,
                  gridColumn: window.getComputedStyle(el).gridColumn
                }
              };
              break;
            }
            el = el.parentElement;
          }
          break;
        }
      }
    });

    // Find all timeline cards with border-trust-dark/20
    const cards = Array.from(document.querySelectorAll('div')).filter(el => {
      return el.className && el.className.includes('border-trust-dark/20') && el.className.includes('rounded-xl');
    }).slice(-6);
    result.cards = cards.map(el => {
      const rect = el.getBoundingClientRect();
      return {
        text: el.textContent.slice(0, 20).replace(/\s+/g, ' '),
        class: el.className,
        rect: { top: rect.top, bottom: rect.bottom, height: rect.height },
        mb: window.getComputedStyle(el).marginBottom
      };
    });

    // Find title buttons near 2025/2026
    const titles = Array.from(document.querySelectorAll('button')).filter(btn => {
      return /202[56]/.test(btn.textContent);
    }).map(btn => {
      const rect = btn.getBoundingClientRect();
      return {
        text: btn.textContent.slice(0, 40).replace(/\s+/g, ' '),
        class: btn.className,
        rect: { top: rect.top, bottom: rect.bottom, height: rect.height },
        mb: window.getComputedStyle(btn).marginBottom
      };
    });
    result.titles = titles;

    // Inspect parent container of a title and its sibling card
    const huangTitle = titles.find(t => t.text.includes('黄河清'));
    if (huangTitle) {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('黄河清'));
      let parent = btn;
      for (let i = 0; i < 5 && parent; i++) {
        const s = window.getComputedStyle(parent);
        const rect = parent.getBoundingClientRect();
        result['parent_' + i] = {
          tag: parent.tagName,
          class: parent.className,
          display: s.display,
          gridTemplateColumns: s.gridTemplateColumns,
          gridTemplateRows: s.gridTemplateRows,
          gap: s.gap,
          rowGap: s.rowGap,
          columnGap: s.columnGap,
          alignItems: s.alignItems,
          position: s.position,
          rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height }
        };
        parent = parent.parentElement;
      }
    }

    return result;
  });

  console.log('INFO_START');
  console.log(JSON.stringify(info, null, 2));
  console.log('INFO_END');
  await page.screenshot({ path: 'screenshot_overlap_bottom_viewport.png' });
  await page.screenshot({ path: 'screenshot_overlap_bottom_full.png', fullPage: true });
  console.log('screenshot saved');
  await browser.close();
  console.log('browser closed');
})();
