const { test, expect } = require('@playwright/test');

const pageUrl = '/batremovalservice/bat-eviction-deadline/';

async function freezeDate(page, iso) {
  await page.addInitScript(value => {
    const fixed = new Date(value).getTime();
    const RealDate = Date;
    function MockDate(...args) {
      if (args.length === 0) return new RealDate(fixed);
      return new RealDate(...args);
    }
    MockDate.prototype = RealDate.prototype;
    MockDate.now = () => fixed;
    MockDate.UTC = RealDate.UTC;
    MockDate.parse = RealDate.parse;
    window.Date = MockDate;
  }, iso);
}

async function faqBlocks(page) {
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  return scripts.map(text => JSON.parse(text));
}

test('deadline page renders a day count and valid FAQ schema', async ({ page }) => {
  await freezeDate(page, '2027-01-01T12:00:00');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(pageUrl);

  await expect(page.getByRole('heading', { level: 1 })).toHaveText("Florida's bat eviction deadline: April 15");
  await expect(page.locator('[data-countdown-days]')).toHaveText('104');
  await expect(page.locator('[data-countdown-label]')).toContainText('days until April 15');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://blazefit.github.io/batremovalservice/bat-eviction-deadline/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /bat-eviction-og\.png$/);

  const blocks = await faqBlocks(page);
  const faq = blocks.find(block => block['@type'] === 'FAQPage');
  expect(faq).toBeTruthy();
  expect(faq['@context']).toBe('https://schema.org');
  expect(faq.mainEntity.length).toBeGreaterThan(0);
  const visible = (await page.locator('#faq summary').allTextContents()).map(text => text.trim());
  expect(faq.mainEntity.map(item => item.name)).toEqual(visible);
  for (const item of faq.mainEntity) {
    expect(item['@type']).toBe('Question');
    expect(item.acceptedAnswer['@type']).toBe('Answer');
    expect(item.acceptedAnswer.text.length).toBeGreaterThan(20);
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(overflow).toBe(false);

  await page.goto('/batremovalservice/');
  await expect(page.locator('a[href="/batremovalservice/bat-eviction-deadline/"]')).toBeVisible();
  await page.goto('/batremovalservice/fl/');
  await expect(page.locator('a[href="/batremovalservice/bat-eviction-deadline/"]')).toBeVisible();
});

test('maternity season says exclusions are on hold until August 15', async ({ page }) => {
  await freezeDate(page, '2026-06-01T12:00:00');
  await page.goto(pageUrl);
  await expect(page.locator('[data-countdown-days]')).toHaveText('75');
  await expect(page.locator('[data-countdown-note]')).toContainText('on hold until August 15');
});
