import puppeteer from 'puppeteer-core';
import fs from 'fs';

(async () => {
  try {
    fs.mkdirSync('screenshots', { recursive: true });

    const browser = await puppeteer.launch({
      executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--headless=new'],
    });

    const page = await browser.newPage();
    await page.goto('https://wikipedia.com');
    await page.screenshot({ path: 'screenshots/example.png' });

    await browser.close();
    console.log('Execution finished successfully!');
  } catch (err) {
    console.error('Execution error details:', err);
    process.exit(1);
  }
})();
