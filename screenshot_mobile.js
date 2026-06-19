const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });
  await page.goto('http://localhost:65231/历史辩辩辩.html#/timeline');
  await new Promise(r => setTimeout(r, 3000));

  const targetY = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('张捷'));
    if (!btn) return 0;
    const rect = btn.getBoundingClientRect();
    return rect.top + window.scrollY;
  });
  await page.evaluate((y) => window.scrollTo(0, y - 100), targetY);
  await new Promise(r => setTimeout(r, 3000));

  await page.screenshot({ path: 'screenshot_mobile_viewport.png' });
  console.log('screenshot saved');
  await browser.close();
})();
