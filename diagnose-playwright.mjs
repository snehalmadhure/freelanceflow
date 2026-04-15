import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];

  page.on('console', msg => errors.push('CONSOLE ' + msg.type() + ': ' + msg.text()));
  page.on('pageerror', err => errors.push('PAGEERROR: ' + err.message));
  page.on('requestfailed', request => errors.push('REQUESTFAILED: ' + request.url() + ' ' + (request.failure() ? request.failure().errorText : '')));

  try {
    await page.goto('http://localhost:5174', { waitUntil: 'load', timeout: 20000 });
    const content = await page.content();
    console.log('CONTENT_SNIPPET_START');
    console.log(content.slice(0, 1200));
    console.log('CONTENT_SNIPPET_END');
    console.log('ERRORS_START');
    console.log(errors.length ? errors.join('\n') : 'no errors');
    console.log('ERRORS_END');
  } catch (error) {
    console.error('NAVIGATION_ERROR:', error);
  } finally {
    await browser.close();
  }
})();