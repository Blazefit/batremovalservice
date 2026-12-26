# Verify: Bat Removal Service

Done means the site builds from the real `listings.json`, all tests pass, and a person in a real browser can search, open a listing, read a deadline page and reach the forms on the live site.

Mocks, sample listings and canned responses do not count. `tests/deadline.spec.js` freezes the date, so it supports steps 3 and 7 but does not replace the browser check.

## Local (changes only generated files)
1. `npm ci`, then `npm run build`. Expect "Processing 252 listings", "Industry-copy audit passed." and "Build complete!". Output is in `_site/`.
2. Run `grep -qx 'batremovalservice.com' _site/CNAME`. Confirm `_site/sitemap.xml`, `_site/robots.txt` and `_site/llms.txt` exist.
3. `npx playwright install chromium` (first time), then `npm test`. Needs `python3` and port 4173. Expect "Internal links resolved." and every Playwright test passing.
4. `npm run serve`, then open the URL it prints (normally http://localhost:8080/). Repeat steps 5 to 9 there before a release.

## Live site, real browser (read-only check)
5. Open https://batremovalservice.com/. Search `Raleigh, NC`, then `27526`, then `Florida`. Results match the place, and the URL becomes `/?q=...`.
6. Go from https://batremovalservice.com/nc/ to a city, then a listing. Compare name, phone, website, source and last checked date with that entry in `listings.json`. Check the `tel:` and website links without placing a call.
7. Open https://batremovalservice.com/bat-eviction-deadline/ and its `illinois/`, `maryland/`, `north-carolina/`, `ohio/`, `pennsylvania/`, `georgia/` and `indiana/` pages. Work out the day count from today's date by hand and compare. Open each cited source and confirm the dates still match.
8. On https://batremovalservice.com/listing/southern-wildlife-and-bat-control-fuquay-varina/ open "Add a listing badge to your site" and press Copy HTML. The pasted code links back to that listing.
9. On that listing open "Claim your free listing", then close it with Escape. On `/claim-listing/` search a real company name. On `/get-featured/` load a listing into the preview. Do not submit.
10. Open `/llms.txt`, `/robots.txt` and `/sitemap.xml`. The sitemap has 252 `/listing/` URLs.

## Only with Jason's OK
11. Submit one claim, one new listing and one featured question. Each posts to `https://api.web3forms.com/submit`, should land on `/thank-you/?type=claim|listing|featured`, and should arrive in the inbox behind the form key.
12. Complete a $99 purchase through the Stripe link on `/get-featured/`. Opening the link without paying is a read-only check.
13. Push to `main`. This deploys through `.github/workflows/deploy.yml`. Then repeat steps 5 to 10.

## Edge cases
- [ ] A nonsense search shows the "We don't have listings matching" message with city links.
- [ ] A listing with no phone (`/listing/ecopro-wildlife-solutions-lenexa/`) shows no call button.
- [ ] An unknown URL such as `/nope/` shows the site's 404 page.
- [ ] At 390px wide there is no sideways scroll on the home, listing or deadline pages.
- [ ] With JavaScript off, state links work and deadline pages show fallback dates.
- [ ] Bad email or a short phone number is blocked before anything is sent.
- [ ] Kansas and Louisiana do not appear in the deadline list (their dates are unconfirmed).
- [ ] `listings.json` still has 252 entries. Ignore the old `TESTING.md` step that resets it to `[]`.

## Report
For each step, record PASS, FAIL or SKIPPED with one line of evidence (URL, output line or screenshot). Steps without Jason's OK are SKIPPED, not PASS.
