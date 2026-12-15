The 18 review screenshots are stored next to this file as base64 text in `encoded-shots/`, one file per PNG. The names match the seawall review shots: home, state, city, listing, claim dialog, get featured, search, thank-you, and 404, at 1440 and 390.

The write access available for this repo can commit text but not binary files, so the PNGs are not committed directly. Decode them with:

```sh
mkdir -p review-shots
for f in encoded-shots/*.b64; do
  base64 -d "$f" > "review-shots/$(basename "$f" .b64)"
done
```

Pages used: home, Florida, Jacksonville, Coastal Wildlife & Pest Control Services, the claim dialog on that listing, Get Featured, a Jacksonville search, the featured thank-you page, and the 404 page.
