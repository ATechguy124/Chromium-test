import puppeteer from 'puppeteer-core';
import fs from 'fs';

(async () => {
  try {
    fs.mkdirSync('screenshots', { recursive: true });

    const browser = await puppeteer.launch({
      executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--headless=new',
        '--remote-debugging-port=9222',
        '--remote-debugging-address=0.0.0.0',
        '--remote-allow-origins=*'
      ],
    });

    console.log('Chromium running with Remote Debugging on port 9222...');
    
    // Keeps the process open for 15 minutes before exiting
    await new Promise(resolve => setTimeout(resolve, 15 * 60 * 1000));
    await browser.close();
  } catch (err) {
    console.error('Execution error details:', err);
    process.exit(1);
  }
})();
