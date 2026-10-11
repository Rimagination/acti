# ACTI

Academic Character Type Indicator, a static academic personality test website.

The site is built as plain HTML/CSS/JavaScript and is published with GitHub Pages.

## Result image sharing

The type/result page offers `分享结果长图`. Images are generated locally as PNG;
saved results include the user's four dimension scores, while browsing other
types exports their profile without inventing scores. The preview supports file
sharing where available, download, and long-press saving on mobile.

The footer displays both the website QR (`assets/website-qr.png`) and the
formal ScanSci mini-program code (`assets/miniprogram-code.jpg`). The website
entry appears first on the website; the mini-program entry appears first in
the mini-program. Footer labels and layout live in `assets/share-poster.js`.
The canvas layout in `assets/share-poster.js` is also used by ScanSci's mini
program as `utils/acti-poster.js`; keep these two copies synchronized when
changing the layout. No remote rendering or new runtime dependency is used.

Run `node test-share-poster.cjs` to check all 16 types, wrapped content, score
extremes and QR/footer bounds.
