const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  // Click on the Party view
  // Assuming the nav items have some identifiable text or icons
  const texts = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button')).map(b => b.textContent);
  });
  console.log('Buttons:', texts);
  
  // Let's just evaluate a click on the button that contains "Parti"
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const partiButton = buttons.find(b => b.textContent.includes('Parti'));
    if (partiButton) partiButton.click();
  });
  
  await new Promise(r => setTimeout(r, 1000));
  console.log('After click:', await page.evaluate(() => document.body.innerHTML.substring(0, 200)));
  
  await browser.close();
})();
