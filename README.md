<p align="center">
  <img src="assets/hero-main.webp" alt="ACTI" width="600">
</p>

<div align="center">

# ACTI

[简体中文](./README.zh-CN.md) · **English**

**Academic Character Type Indicator** is a 32-question browser quiz about how you work on research. Your result combines one of 16 profiles with scores for effort, reasoning style, collaboration and time management.

[Take the quiz in Chinese](https://rimagination.github.io/acti/) · [Questionnaire source](index.html) · [Type profiles](chars/)

</div>

## Quick start

1. Choose **开始测试** (Start) and answer based on your usual research habits.
2. Review your profile and four scores when the quiz ends.
3. Choose **分享结果长图** (Share result image). Check the preview, then download the PNG. On mobile, long-press to save or use file sharing where supported.

## Result image sharing

| Page | What the PNG contains |
| --- | --- |
| Your saved result | A type description and your four scores |
| Another type you browse | A profile only, without personal scores |

Your browser renders the image locally. Check which details are visible before sharing it.

## Maintenance and testing

The site uses HTML, CSS and JavaScript on GitHub Pages. The browser and ScanSci mini program share a canvas layout. Keep labels and layout changes in [`assets/share-poster.js`](assets/share-poster.js) in sync with `utils/acti-poster.js` in the mini program. No extra runtime dependency is needed for the poster.

The footer shows the website QR code (`assets/website-qr.png`) and official mini-program code (`assets/miniprogram-code.jpg`). The website comes first on the web, and the mini program comes first in the mini program.

Run this Node.js check from the repository root to cover all 16 profiles, text wrapping, extreme scores and QR/footer bounds.

```bash
node test-share-poster.cjs
```

## About the author

<p align="center">
  <a href="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp"><img src="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp" width="800" alt="Contact card for 川柏同学 with GitHub handle Rimagination and a WeChat QR code. Open the full-size image."></a>
</p>

## Star History

<p align="center">
  <a href="https://www.star-history.com/?repos=Rimagination%2Facti&amp;type=date&amp;legend=top-left">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Rimagination%2Facti&amp;type=date&amp;legend=top-left&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Rimagination%2Facti&amp;type=date&amp;legend=top-left&amp;theme=light" width="720" alt="GitHub star history for Rimagination/acti">
    </picture>
  </a>
</p>

[Open the interactive Star History chart](https://www.star-history.com/?repos=Rimagination%2Facti&type=date&legend=top-left)
