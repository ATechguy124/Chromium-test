import puppeteer from 'puppeteer-core';

(async () => {
  try {
    const browser = await puppeteer.launch({
      executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
      headless: false, // Disables headless mode to render full visual UI
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--start-maximized'
      ],
    });

    const page = await browser.newPage();
    await page.goto('https://google.com');

    console.log('Desktop session running. Access via noVNC in your browser.');
    
    // Keep session active for 15 minutes
    await new Promise(resolve => setTimeout(resolve, 15 * 60 * 1000));
    await browser.close();
  } catch (err) {
    console.error('Execution error details:', err);
    process.exit(1);
  }
})();
