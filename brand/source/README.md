# Banner sources

`draw.html` draws the banner from `scenes.js`. To rebuild `../banner.webp` and `../banner.png`, use Node with [Playwright](https://playwright.dev) and its Chromium, and Python with [Pillow](https://python-pillow.org). From this folder:

```sh
npm install --no-save --no-package-lock playwright
node render.mjs /tmp/frames
python3 webp.py /tmp/frames
```

`feedback-link.png` is a photograph of the feedback link on a challenge page. The answers typed into the two issue forms are examples.

The fonts are Geist and Geist Mono, under the [SIL Open Font License](fonts/OFL.txt).
