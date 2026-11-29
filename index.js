import puppeteer from 'puppeteer-core';

(async () => {
  try {
    const browser = await puppeteer.launch({
      executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
      headless: false,
      defaultViewport: null,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--enable-webgl',
        '--ignore-gpu-blocklist',
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--touch-events=enabled',
        '--start-maximized'
      ],
    });

    const page = await browser.newPage();
    await page.goto('https://webglreport.com/');

    console.log('Desktop session running with WebGL and Touch enabled.');
    
    await new Promise(resolve => setTimeout(resolve, 45 * 60 * 1000));
    await browser.close();
  } catch (err) {
    console.error('Execution error details:', err);
    process.exit(1);
  }
})();
