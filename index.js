import puppeteer from 'puppeteer-core';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH, // Automatically set by setup-chrome
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--headless=new'],
  });

  const page = await browser.newPage();
  await page.goto('https://example.com');
  await page.screenshot({ path: 'screenshots/example.png' });

  await browser.close();
})();
