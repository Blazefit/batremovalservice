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

const states = [
  {
    slug: 'illinois',
    code: 'il',
    heading: "Illinois's permanent bat eviction windows",
    cards: 8,
    cases: [
      { iso: '2026-12-17T12:00:00', days: '88', label: /authorization resumes/, note: /March 14/ },
      { iso: '2027-03-15T12:00:00', days: '61', label: /days until May 15/ }
    ]
  },
  {
    slug: 'maryland',
    code: 'md',
    heading: "Maryland's bat colony exclusion dates",
    cards: 8,
    cases: [
      { iso: '2026-12-17T12:00:00', days: '73', label: /days until February 28/, note: /more than 10 adults/ },
      { iso: '2026-04-02T12:00:00', days: '152', label: /prior approval/, note: /September 1/ },
      { iso: '2028-01-15T12:00:00', days: '45', label: /February 29/ }
    ]
  },
  {
    slug: 'north-carolina',
    code: 'nc',
    heading: "North Carolina's bat eviction deadline: April 30",
    cards: 18,
    cases: [
      { iso: '2026-12-17T12:00:00', days: '134', label: /days until April 30/ },
      { iso: '2026-05-01T12:00:00', days: '92', label: /moratorium ends/, note: /August 1/ },
      { iso: '2027-04-29T12:00:00', days: '1', label: /day until April 30/ },
      { iso: '2027-04-30T12:00:00', days: '0', label: /April 30 is today/ }
    ]
  },
  {
    slug: 'ohio',
    code: 'oh',
    heading: "Ohio's bat exclusion permission dates",
    cards: 18,
    cases: [
      { iso: '2026-12-17T12:00:00', days: '105', label: /written-permission period ends/, note: /April 1/ },
      { iso: '2026-06-15T12:00:00', days: '47', label: /written-permission period ends/, note: /August 1/ },
      { iso: '2026-09-10T12:00:00', days: '34', label: /days until October 14/ },
      { iso: '2027-04-01T12:00:00', days: '44', label: /days until May 15/ }
    ]
  }
];

for (const state of states) {
  test(`${state.slug} deadline page at 390px`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await freezeDate(page, state.cases[0].iso);
    await page.goto(`/batremovalservice/bat-eviction-deadline/${state.slug}/`);

    await expect(page.getByRole('heading', { level: 1 })).toHaveText(state.heading);
    await expect(page.locator('[data-countdown-days]')).toHaveText(state.cases[0].days);
    await expect(page.locator('[data-countdown-label]')).toContainText(state.cases[0].label);
    if (state.cases[0].note) await expect(page.locator('[data-countdown-note]')).toContainText(state.cases[0].note);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://blazefit.github.io/batremovalservice/bat-eviction-deadline/${state.slug}/`);
    await expect(page.locator('#sources')).toContainText('December 17, 2026');
    await expect(page.locator('#find-a-pro')).toBeVisible();
    await expect(page.locator('.cards article.card')).toHaveCount(state.cards);
    await expect(page.locator(`a[href="/batremovalservice/${state.code}/"]`).first()).toBeVisible();

    const blocks = await faqBlocks(page);
    const faq = blocks.find(block => block['@type'] === 'FAQPage');
    expect(faq).toBeTruthy();
    expect(faq['@context']).toBe('https://schema.org');
    const visible = (await page.locator('#faq summary').allTextContents()).map(text => text.trim());
    expect(faq.mainEntity.map(item => item.name)).toEqual(visible);
    for (const item of faq.mainEntity) {
      expect(item['@type']).toBe('Question');
      expect(item.acceptedAnswer['@type']).toBe('Answer');
      expect(item.acceptedAnswer.text.length).toBeGreaterThan(20);
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(overflow).toBe(false);

    await page.goto(`/batremovalservice/${state.code}/`);
    await expect(page.locator(`a[href="/batremovalservice/bat-eviction-deadline/${state.slug}/"]`)).toBeVisible();
  });
}

test('other countdown dates follow each state window', async ({ page }) => {
  for (const state of states) {
    for (const item of state.cases.slice(1)) {
      await freezeDate(page, item.iso);
      await page.goto(`/batremovalservice/bat-eviction-deadline/${state.slug}/`);
      await expect(page.locator('[data-countdown-days]')).toHaveText(item.days);
      await expect(page.locator('[data-countdown-label]')).toContainText(item.label);
      if (item.note) await expect(page.locator('[data-countdown-note]')).toContainText(item.note);
    }
  }
});

test('the deadline hub lists confirmed windows and leaves unconfirmed states out', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(pageUrl);
  const hub = page.locator('#state-windows');
  await expect(hub.getByRole('heading', { name: 'Set in law or by an agency moratorium' })).toBeVisible();
  await expect(hub.getByRole('heading', { name: 'Recommended, not required' })).toBeVisible();
  await expect(hub.getByRole('heading', { name: 'No state dates found' })).toBeVisible();
  await expect(hub).toContainText('December 17, 2026');
  for (const slug of ['illinois', 'maryland', 'north-carolina', 'ohio']) {
    await expect(hub.locator(`a[href="/batremovalservice/bat-eviction-deadline/${slug}/"]`)).toBeVisible();
  }
  await expect(hub.getByRole('link', { name: 'Florida' })).toHaveAttribute('href', '/batremovalservice/bat-eviction-deadline/');
  const text = await hub.innerText();
  expect(text).toContain('Recommended, not required');
  expect(text).toContain('No state dates found');
  expect(text).not.toContain('Kansas');
  expect(text).not.toContain('Louisiana');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(overflow).toBe(false);

  const sitemap = await page.request.get('/batremovalservice/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  for (const slug of ['illinois', 'maryland', 'north-carolina', 'ohio']) {
    expect(xml).toContain(`https://blazefit.github.io/batremovalservice/bat-eviction-deadline/${slug}/`);
  }
  expect(xml).toContain('https://blazefit.github.io/batremovalservice/bat-eviction-deadline/');
});
