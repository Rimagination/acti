<p align="center">
  <img src="assets/hero-main.webp" alt="ACTI" width="600">
</p>

<div align="center">

# ACTI

**简体中文** · [English](./README.md)

**ACTI 学术人格测试**用 32 道问题记录你在研究中的投入习惯、思考方式、协作偏好和时间安排。完成后可将四个维度的分数和对应的类型介绍保存为 PNG。

[开始测试](https://rimagination.github.io/acti/) · [问卷源码](index.html) · [16 种类型](chars/)

</div>

## 快速开始

1. 点“开始测试”，按你平时做研究的习惯作答。
2. 完成问卷后，查看四项分数与对应的类型介绍。
3. 点“分享结果长图”，在预览中核对分数，再选择下载。移动端可长按保存，支持文件分享的设备还可直接分享图片。

<a id="result-image-sharing"></a>

## 两种分享方式

| 打开的页面 | 长图内容 |
| --- | --- |
| 自己的测试结果 | 类型介绍与四个维度的个人得分 |
| 浏览其他类型 | 仅该类型的介绍，不附加个人得分 |

图片在浏览器本地生成，无需远程渲染。分享前先检查长图中是否包含你希望保留在本机的信息。

## 维护与测试

站点使用 HTML、CSS 和 JavaScript，通过 GitHub Pages 发布。网页与 ScanSci 小程序共用画布布局。调整 [`assets/share-poster.js`](assets/share-poster.js) 的标签或版式时，同步更新小程序的 `utils/acti-poster.js`，无需增加运行时依赖。

页脚包含网站二维码（`assets/website-qr.png`）和正式小程序码（`assets/miniprogram-code.jpg`）。在网页端，网站入口在前。小程序端则将小程序入口放在前面。

在仓库根目录用 Node.js 检查 16 种类型的长图、文字换行、极端得分和页脚二维码边界。

```bash
node test-share-poster.cjs
```

## 作者名片

<p align="center">
  <a href="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp"><img src="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp" width="800" alt="川柏同学的名片，含 GitHub 账号 Rimagination 和微信二维码。点击查看原图。"></a>
</p>

## Star History

<p align="center">
  <a href="https://www.star-history.com/?repos=Rimagination%2Facti&amp;type=date&amp;legend=top-left">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Rimagination%2Facti&amp;type=date&amp;legend=top-left&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Rimagination%2Facti&amp;type=date&amp;legend=top-left&amp;theme=light" width="720" alt="GitHub Star 变化曲线 · Rimagination/acti">
    </picture>
  </a>
</p>

[查看交互版 Star History](https://www.star-history.com/?repos=Rimagination%2Facti&type=date&legend=top-left)
