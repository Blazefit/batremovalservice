const { test, expect } = require('@playwright/test');

const pageUrl = '/bat-eviction-deadline/';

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
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://batremovalservice.com/bat-eviction-deadline/');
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

  await page.goto('/');
  await expect(page.locator('a[href="/bat-eviction-deadline/"]')).toBeVisible();
  await page.goto('/fl/');
  await expect(page.locator('a[href="/bat-eviction-deadline/"]')).toBeVisible();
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
  },
  {
    slug: 'pennsylvania',
    code: 'pa',
    heading: "Pennsylvania's maternity season guidance: May 14",
    cards: 16,
    cases: [
      { iso: '2026-12-17T12:00:00', days: '148', label: /days until May 14/, note: /May 15 through August 1/ },
      { iso: '2026-06-01T12:00:00', days: '62', label: /maternity season guidance ends/, note: /August 2/ },
      { iso: '2027-05-13T12:00:00', days: '1', label: /day until May 14/ },
      { iso: '2027-05-14T12:00:00', days: '0', label: /May 14 is today/ }
    ]
  },
  {
    slug: 'georgia',
    code: 'ga',
    heading: "Georgia's bat exclusion guidance: March 31",
    cards: 9,
    cases: [
      { iso: '2026-12-17T12:00:00', days: '104', label: /days until March 31/, note: /April 1 through July 31/ },
      { iso: '2026-06-01T12:00:00', days: '61', label: /avoid-exclusion period ends/, note: /August 1/ },
      { iso: '2027-03-30T12:00:00', days: '1', label: /day until March 31/ },
      { iso: '2027-03-31T12:00:00', days: '0', label: /March 31 is today/ }
    ]
  },
  {
    slug: 'indiana',
    code: 'in',
    heading: "Indiana's bat eviction guidance: May 31",
    cards: 9,
    cases: [
      { iso: '2026-12-17T12:00:00', days: '165', label: /days until May 31/, note: /June 1 through August 15/ },
      { iso: '2026-07-01T12:00:00', days: '46', label: /removal is advised again/, note: /August 16/ },
      { iso: '2027-05-30T12:00:00', days: '1', label: /day until May 31/ },
      { iso: '2027-05-31T12:00:00', days: '0', label: /May 31 is today/ }
    ]
  }
];

for (const state of states) {
  test(`${state.slug} deadline page at 390px`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await freezeDate(page, state.cases[0].iso);
    await page.goto(`/bat-eviction-deadline/${state.slug}/`);

    await expect(page.getByRole('heading', { level: 1 })).toHaveText(state.heading);
    await expect(page.locator('[data-countdown-days]')).toHaveText(state.cases[0].days);
    await expect(page.locator('[data-countdown-label]')).toContainText(state.cases[0].label);
    if (state.cases[0].note) await expect(page.locator('[data-countdown-note]')).toContainText(state.cases[0].note);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://batremovalservice.com/bat-eviction-deadline/${state.slug}/`);
    await expect(page.locator('#sources')).toContainText('December 25, 2026');
    await expect(page.locator('#find-a-pro')).toBeVisible();
    await expect(page.locator('.cards article.card')).toHaveCount(state.cards);
    await expect(page.locator(`a[href="/${state.code}/"]`).first()).toBeVisible();

    const blocks = await faqBlocks(page);
    const expectedStateName = {
      illinois: 'Illinois',
      maryland: 'Maryland',
      'north-carolina': 'North Carolina',
      ohio: 'Ohio',
      pennsylvania: 'Pennsylvania',
      georgia: 'Georgia',
      indiana: 'Indiana'
    }[state.slug];
    const crumbs = blocks.find(block => block['@type'] === 'BreadcrumbList');
    expect(crumbs).toBeTruthy();
    expect(crumbs.itemListElement.map(item => item.name)).toEqual(['Home', 'Bat Eviction Deadlines', expectedStateName]);
    expect(crumbs.itemListElement[1].item).toContain('/bat-eviction-deadline/');
    expect(crumbs.itemListElement[2].item).toContain(`/bat-eviction-deadline/${state.slug}/`);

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

    await page.goto(`/${state.code}/`);
    await expect(page.locator(`a[href="/bat-eviction-deadline/${state.slug}/"]`)).toBeVisible();
  });
}

test('other countdown dates follow each state window', async ({ page }) => {
  for (const state of states) {
    for (const item of state.cases.slice(1)) {
      await freezeDate(page, item.iso);
      await page.goto(`/bat-eviction-deadline/${state.slug}/`);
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
  await expect(hub).toContainText('December 25, 2026');
  for (const slug of ['illinois', 'maryland', 'north-carolina', 'ohio']) {
    await expect(hub.locator(`a[href="/bat-eviction-deadline/${slug}/"]`)).toBeVisible();
  }
  for (const slug of ['pennsylvania', 'georgia', 'indiana']) {
    await expect(hub.locator(`a[href="/bat-eviction-deadline/${slug}/"]`).first()).toBeVisible();
    await expect(hub.getByRole('link', { name: `See ${slug === 'pennsylvania' ? 'Pennsylvania' : slug === 'georgia' ? 'Georgia' : 'Indiana'} dates` })).toBeVisible();
  }
  await expect(hub.getByRole('link', { name: 'Florida' })).toHaveAttribute('href', '/bat-eviction-deadline/');
  const legalSection = hub.locator('h3', { hasText: 'Set in law or by an agency moratorium' }).locator('xpath=following-sibling::ul[1]');
  await expect(legalSection.getByRole('link', { name: 'Pennsylvania' })).toHaveCount(0);
  await expect(legalSection.getByRole('link', { name: 'Georgia' })).toHaveCount(0);
  await expect(legalSection.getByRole('link', { name: 'Indiana' })).toHaveCount(0);
  const text = await hub.innerText();
  expect(text).toContain('Recommended, not required');
  expect(text).toContain('No state dates found');
  expect(text).not.toContain('Kansas');
  expect(text).not.toContain('Louisiana');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(overflow).toBe(false);

  const sitemap = await page.request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  for (const slug of ['illinois', 'maryland', 'north-carolina', 'ohio', 'pennsylvania', 'georgia', 'indiana']) {
    expect(xml).toContain(`https://batremovalservice.com/bat-eviction-deadline/${slug}/`);
  }
  expect(xml).toContain('https://batremovalservice.com/bat-eviction-deadline/');
  expect((xml.match(/<url>/g) || []).length).toBe(425);
});
