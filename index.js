import puppeteer from 'puppeteer-core';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--headless=new',
      '--remote-debugging-port=9222',
      '--remote-debugging-address=0.0.0.0'
    ],
  });

  console.log('Chromium running with Remote Debugging on port 9222...');
  
  // Keep process open for 15 minutes before closing
  await new Promise(resolve => setTimeout(resolve, 15 * 60 * 1000));
  await browser.close();
})();
