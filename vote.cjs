const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  // Go to Meclis
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const meclisBtn = buttons.find(b => b.textContent.includes('Meclis'));
    if (meclisBtn) meclisBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  
  // Go to Siyasi Yasalar tab
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const yasaBtn = buttons.find(b => b.textContent.includes('Siyasi Yasalar'));
    if (yasaBtn) yasaBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  
  // Click Hazine Yardımı
  await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('div.cursor-pointer'));
    const hazineCard = cards.find(c => c.textContent.includes('Hazine Yardımı'));
    if (hazineCard) hazineCard.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  
  // Select option 6
  await page.evaluate(() => {
    const selects = Array.from(document.querySelectorAll('select'));
    if (selects.length > 1) {
      selects[1].value = "6";
      selects[1].dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  await new Promise(r => setTimeout(r, 1000));
  
  // Click "Meclise Sun"
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const submitBtn = buttons.find(b => b.textContent.includes('Meclise Sun'));
    if (submitBtn) submitBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  
  // Oyla
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const oylaBtn = buttons.find(b => b.textContent.includes('Oylamayı Başlat'));
    if (oylaBtn) oylaBtn.click();
  });
  await new Promise(r => setTimeout(r, 2000));
  
  console.log('Done!');
  await browser.close();
})();
