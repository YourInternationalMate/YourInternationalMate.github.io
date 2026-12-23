# link-site

The web page behind shared Reel links, for example
`https://yourinternationalmate.github.io/open/#title/movie:603`. It shows what
the link is about and opens the app. Hosted on GitHub Pages from the **public** repo
`YourInternationalMate/YourInternationalMate.github.io`, which must hold exactly
this folder's contents (`.nojekyll` included, or `.well-known` is not served).

- `open/readLink.js` decides what a link points to. Keep it in step with
  `src/lib/links.js`; `tests/links.test.js` runs both.
- `open/page.js`: set `STORE_URL` once Reel is public on Google Play, and remove
  the closed-testing sentence from both pages.
- `.well-known/assetlinks.json` lets Android open links straight in the app. It is
  empty until it holds the SHA-256 fingerprint of the **Play app signing key**
  (Play Console → App integrity → App signing), which that page also offers as
  a ready-made Digital Asset Links file. Without it, links open the web page first.

Publish the site before releasing an app version that shares these links.
Preview: `python3 -m http.server 8090 --directory link-site`
