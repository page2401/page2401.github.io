---
title: "docs/sites/ 站点元数据 JSON、构建性能与 GitHub 活跃度总览（46 款）"
description: "与 sites/<id> 严格 1:1 对齐的 46 组 <id>.md + <id>.json（涵盖 41 个跨语言实测挂载子站 + 5 个云端 SaaS / OpenAPI 参考对照档案位 gitbook / mintlify / fern / scalar / redoc，含空缓存冷构建 benchmark 节点与 2008–2026 GitHub 历年提交节点）。"
---

# `docs/sites/` 站点独立元数据 JSON、构建性能与 GitHub 活跃度总览（46 款）

本目录（`docs/sites/`）与仓库子模块目录 **`sites/<id>` 严格保持 1:1 对齐**，当前共收录 **46 款主流静态网站生成器 / 大版本与 API 平台**（包含 **41 个跨语言同源实测子站** 与 **5 个商业云托管 / OpenAPI 参考对照档案位 `gitbook`、`mintlify`、`fern`、`scalar`、`redoc`**），每个站点均成对维护两份文件：

1. **结构化元数据与实测数据文件 `docs/sites/<id>.json`**：
   - **站点自身元数据**：`websiteUrl`（官方网站）、`githubUrl`（GitHub 源码地址）、`packageUrl`（包仓库地址）、`tags`（特性与流派标签数组）、`lifecycle`（开始 / 活跃 / 废弃时间）、`libs`（运行时、打包器、UI 框架、Markdown 引擎、代码高亮、全文检索、公式与图表库及 `coreLibs` / `pinnedPackages`）；
   - **`benchmark` 节点**（已挂载实测子站）：通过 `npm run sync:benchmarks`（[`scripts/measure-benchmarks.mjs`](https://github.com/page2401/page2401.github.io/blob/main/scripts/measure-benchmarks.mjs)）在同一环境空缓存实测的冷构建耗时（`coldBuildMs`）、总产物大小、HTML/JS/CSS/字体拆分、Gzip 体积、正文 `<script>` 数及离线搜索索引形态；
   - **`github` 节点**：通过 `npm run sync:github`（[`scripts/fetch-github-activity.mjs`](https://github.com/page2401/page2401.github.io/blob/main/scripts/fetch-github-activity.mjs)）查询 GitHub GraphQL API 持久化的仓库统计与 `2008–2026` 历年提交数。
2. **深度剖析文档 `docs/sites/<id>.md`**：自动读取同名 `./<id>.json` 渲染元数据卡片、构建性能实测表与历年提交活跃度表格，并补充架构优劣与排障实录。

---

## 1. 上游 GitHub 仓库历年提交数全景表（2008–2026）

<!-- GITHUB_API_INDEX_START -->
> 数据聚合自本目录下 46 个独立的 `docs/sites/<id>.json` 中的 `github` 节点（采样日期：`2026-11-23`）。粗体为单年历史峰值，`·` 表示当年尚未建仓。

| 上游 GitHub 仓库 | 1:1 关联档案 & JSON | 立项月份 | Stars | 总提交 | `08-15`累计 | `16年` | `17年` | `18年` | `19年` | `20年` | `21年` | `22年` | `23年` | `24年` | `25年` | `26年` |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [`vuejs/vitepress`](https://github.com/vuejs/vitepress) | [`vitepress-v1`](./vitepress-v1.md)([json](./vitepress-v1.json)) [`vitepress-v2`](./vitepress-v2.md)([json](./vitepress-v2.json)) | `2020-04` | ★ 18,521 | 2,958 | · | · | · | · | · | 334 | 260 | 554 | **824** | 369 | 255 | 362 |
| [`vuejs/vuepress`](https://github.com/vuejs/vuepress) | [`vuepress-v1`](./vuepress-v1.md)([json](./vuepress-v1.json)) | `2018-04` | ★ 22,715 | 2,152 | · | · | · | **1297** | 521 | 202 | 92 | 16 | 23 | 1 | 0 | 0 |
| [`vuepress/core`](https://github.com/vuepress/core) | [`vuepress-v2`](./vuepress-v2.md)([json](./vuepress-v2.json)) | `2020-05` | ★ 2,833 | 2,071 | · | · | · | · | · | 510 | **705** | 375 | 150 | 217 | 47 | 67 |
| [`vuepress/ecosystem`](https://github.com/vuepress/ecosystem) | [`vuepress-v2`](./vuepress-v2.md)([json](./vuepress-v2.json)) | `2023-09` | ★ 61 | 1,511 | · | · | · | · | · | · | · | · | 7 | **674** | 466 | 364 |
| [`docsifyjs/docsify`](https://github.com/docsifyjs/docsify) | [`docsify-v4`](./docsify-v4.md)([json](./docsify-v4.json)) [`docsify-v5`](./docsify-v5.md)([json](./docsify-v5.json)) | `2016-11` | ★ 31,609 | 2,025 | · | 175 | **657** | 208 | 135 | 299 | 102 | 68 | 132 | 54 | 87 | 108 |
| [`withastro/starlight`](https://github.com/withastro/starlight) | [`astro7-starlight`](./astro7-starlight.md)([json](./astro7-starlight.json)) | `2023-03` | ★ 9,641 | 3,945 | · | · | · | · | · | · | · | · | **1336** | 1272 | 706 | 631 |
| [`withastro/astro`](https://github.com/withastro/astro) | [`astro7-starlight`](./astro7-starlight.md)([json](./astro7-starlight.json)) | `2021-03` | ★ 64,144 | 15,468 | · | · | · | · | · | · | 1991 | 3461 | **3622** | 2797 | 1373 | 2224 |
| [`meta/docusaurus`](https://github.com/meta/docusaurus) | [`docusaurus-v3`](./docusaurus-v3.md)([json](./docusaurus-v3.json)) | `2017-06` | ★ 66,788 | 7,118 | · | · | 556 | 693 | 879 | 1084 | **1139** | 1085 | 350 | 400 | 290 | 642 |
| [`gohugoio/hugo`](https://github.com/gohugoio/hugo) | [`hugo`](./hugo.md)([json](./hugo.json)) | `2013-07` | ★ 90,552 | 10,107 | 1,820 | **1057** | 986 | 1025 | 567 | 703 | 575 | 633 | 658 | 730 | 652 | 701 |
| [`squidfunk/mkdocs-material`](https://github.com/squidfunk/mkdocs-material) | [`mkdocs-material`](./mkdocs-material.md)([json](./mkdocs-material.json)) [`zensical`](./zensical.md)([json](./zensical.json)) | `2016-01` | ★ 27,643 | 6,794 | · | 240 | 656 | 195 | 502 | **1321** | 1004 | 882 | 1171 | 484 | 250 | 89 |
| [`web-infra-dev/rspress`](https://github.com/web-infra-dev/rspress) | [`rspress`](./rspress.md)([json](./rspress.json)) | `2023-06` | ★ 2,361 | 2,937 | · | · | · | · | · | · | · | · | 534 | 782 | **875** | 746 |
| [`shuding/nextra`](https://github.com/shuding/nextra) | [`nextra`](./nextra.md)([json](./nextra.json)) | `2020-06` | ★ 13,956 | 2,332 | · | · | · | · | · | 93 | 221 | 577 | **578** | 300 | 553 | 10 |
| [`getzola/zola`](https://github.com/getzola/zola) | [`zola`](./zola.md)([json](./zola.json)) | `2016-12` | ★ 17,620 | 2,625 | · | 11 | 366 | **521** | 286 | 296 | 271 | 170 | 204 | 120 | 154 | 226 |
| [`rust-lang/mdBook`](https://github.com/rust-lang/mdBook) | [`mdbook`](./mdbook.md)([json](./mdbook.json)) | `2015-07` | ★ 22,321 | 3,375 | 205 | 154 | 438 | 324 | 252 | 219 | 244 | 200 | 230 | 146 | **688** | 275 |
| [`hexojs/hexo`](https://github.com/hexojs/hexo) | [`hexo`](./hexo.md)([json](./hexo.json)) | `2012-09` | ★ 41,782 | 3,769 | 2,247 | 86 | 120 | 204 | 462 | 333 | 43 | 90 | 44 | 45 | 51 | 44 |
| [`jekyll/jekyll`](https://github.com/jekyll/jekyll) | [`jekyll`](./jekyll.md)([json](./jekyll.json)) | `2008-10` | ★ 51,793 | 11,881 | 6,369 | 2106 | 1044 | 743 | 452 | 517 | 202 | 163 | 109 | 97 | 55 | 24 |
| [`11ty/buildawesome`](https://github.com/11ty/buildawesome) | [`eleventy`](./eleventy.md)([json](./eleventy.json)) | `2017-11` | ★ 20,055 | 3,972 | · | · | 135 | 488 | 346 | 293 | 424 | 458 | 252 | **597** | 530 | 449 |
| [`fuma-nama/fumadocs`](https://github.com/fuma-nama/fumadocs) | [`fumadocs`](./fumadocs.md)([json](./fumadocs.json)) | `2023-07` | ★ 13,697 | 6,343 | · | · | · | · | · | · | · | · | 1223 | **1927** | 1729 | 1464 |
| [`jackyzha0/quartz`](https://github.com/jackyzha0/quartz) | [`quartz`](./quartz.md)([json](./quartz.json)) | `2021-07` | ★ 13,619 | 2,141 | · | · | · | · | · | · | 82 | 297 | 462 | **539** | 232 | 529 |
| [`nuxt/content`](https://github.com/nuxt/content) | [`nuxt-content`](./nuxt-content.md)([json](./nuxt-content.json)) | `2020-03` | ★ 3,682 | 3,538 | · | · | · | · | · | **873** | 362 | 713 | 344 | 523 | 562 | 161 |
| [`gatsbyjs/gatsby`](https://github.com/gatsbyjs/gatsby) | [`gatsby`](./gatsby.md)([json](./gatsby.json)) | `2015-05` | ★ 55,915 | 21,877 | 217 | 689 | 2236 | 4404 | **5698** | 4289 | 2088 | 1354 | 624 | 115 | 48 | 115 |
| [`GitbookIO/gitbook`](https://github.com/GitbookIO/gitbook) | [`gitbook`](./gitbook.md)([json](./gitbook.json)) | `2014-03` | ★ 29,106 | 2,543 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 169 | 579 | **1037** | 758 |
| [`honkit/honkit`](https://github.com/honkit/honkit) | [`honkit`](./honkit.md)([json](./honkit.json)) | `2020-06` | ★ 3,532 | 3,495 | · | · | · | · | · | 812 | 57 | 60 | 54 | 28 | 27 | 41 |
| [`sphinx-doc/sphinx`](https://github.com/sphinx-doc/sphinx) | [`sphinx`](./sphinx.md)([json](./sphinx.json)) | `2015-01` | ★ 8,104 | 22,461 | 5,470 | 1757 | 2010 | **2633** | 1729 | 2582 | 2059 | 1117 | 692 | 1146 | 775 | 62 |
| [`executablebooks/MyST-Parser`](https://github.com/executablebooks/MyST-Parser) | [`sphinx`](./sphinx.md)([json](./sphinx.json)) | `2020-02` | ★ 904 | 594 | · | · | · | · | · | **209** | 95 | 64 | 95 | 49 | 17 | 65 |
| [`getpelican/pelican`](https://github.com/getpelican/pelican) | [`pelican`](./pelican.md)([json](./pelican.json)) | `2010-10` | ★ 13,378 | 4,045 | 2,625 | 144 | 90 | 200 | 171 | 187 | 112 | 62 | 182 | 139 | 74 | 59 |
| [`lumeland/lume`](https://github.com/lumeland/lume) | [`lume`](./lume.md)([json](./lume.json)) | `2020-09` | ★ 2,284 | 4,614 | · | · | · | · | · | 214 | **957** | 831 | 716 | 612 | 609 | 675 |
| [`quarto-dev/quarto-cli`](https://github.com/quarto-dev/quarto-cli) | [`quarto`](./quarto.md)([json](./quarto.json)) | `2020-09` | ★ 6,221 | 20,949 | · | · | · | · | · | 1154 | **5369** | 4581 | 4402 | 2622 | 1883 | 938 |
| [`asciidoctor/asciidoctor.js`](https://github.com/asciidoctor/asciidoctor.js) | [`antora`](./antora.md)([json](./antora.json)) | `2013-05` | ★ 808 | 1,833 | 212 | 175 | 148 | 179 | 122 | 338 | 208 | 55 | 37 | 12 | 5 | **342** |
| [`asciidoctor/asciidoctor`](https://github.com/asciidoctor/asciidoctor) | [`antora`](./antora.md)([json](./antora.json)) | `2012-06` | ★ 5,229 | 5,918 | 2,263 | 237 | 721 | 565 | 671 | 224 | 610 | 176 | 139 | 76 | 105 | 131 |
| [`umijs/dumi`](https://github.com/umijs/dumi) | [`dumi`](./dumi.md)([json](./dumi.json)) | `2019-10` | ★ 3,797 | 2,115 | · | · | · | · | 120 | **665** | 329 | 448 | 297 | 128 | 18 | 110 |
| [`jupyter-book/jupyter-book`](https://github.com/jupyter-book/jupyter-book) | [`jupyter-book-v1`](./jupyter-book-v1.md)([json](./jupyter-book-v1.json)) [`jupyter-book-v2`](./jupyter-book-v2.md)([json](./jupyter-book-v2.json)) | `2018-06` | ★ 4,296 | 217 | · | · | · | 0 | 0 | 0 | 0 | 0 | 0 | 70 | **95** | 52 |
| [`executablebooks/MyST-NB`](https://github.com/executablebooks/MyST-NB) | [`jupyter-book-v1`](./jupyter-book-v1.md)([json](./jupyter-book-v1.json)) | `2020-02` | ★ 242 | 455 | · | · | · | · | · | **225** | 31 | 51 | 63 | 32 | 35 | 18 |
| [`executablebooks/sphinx-book-theme`](https://github.com/executablebooks/sphinx-book-theme) | [`jupyter-book-v1`](./jupyter-book-v1.md)([json](./jupyter-book-v1.json)) | `2020-03` | ★ 494 | 896 | · | · | · | · | · | **447** | 83 | 116 | 85 | 73 | 10 | 82 |
| [`jupyter-book/mystmd`](https://github.com/jupyter-book/mystmd) | [`jupyter-book-v2`](./jupyter-book-v2.md)([json](./jupyter-book-v2.json)) | `2020-07` | ★ 538 | 4,053 | · | · | · | · | · | 40 | 143 | **2115** | 774 | 441 | 333 | 207 |
| [`zensical/zensical`](https://github.com/zensical/zensical) | [`zensical`](./zensical.md)([json](./zensical.json)) | `2025-05` | ★ 6,287 | 748 | · | · | · | · | · | · | · | · | · | · | 222 | **526** |
| [`SveltePress/sveltepress`](https://github.com/SveltePress/sveltepress) | [`sveltepress`](./sveltepress.md)([json](./sveltepress.json)) | `2022-12` | ★ 538 | 2,058 | · | · | · | · | · | · | · | 121 | **1020** | 222 | 164 | 531 |
| [`sveltejs/kit`](https://github.com/sveltejs/kit) | [`sveltepress`](./sveltepress.md)([json](./sveltepress.json)) | `2020-10` | ★ 20,931 | 8,067 | · | · | · | · | · | 444 | 1334 | **2118** | 1145 | 615 | 738 | 1673 |
| [`Myriad-Dreamin/shiroa`](https://github.com/Myriad-Dreamin/shiroa) | [`shiroa`](./shiroa.md)([json](./shiroa.json)) | `2023-05` | ★ 673 | 333 | · | · | · | · | · | · | · | · | **146** | 51 | 114 | 22 |
| [`typst/typst`](https://github.com/typst/typst) | [`shiroa`](./shiroa.md)([json](./shiroa.json)) | `2019-09` | ★ 57,519 | 5,003 | · | · | · | · | 178 | 239 | 511 | 449 | **1284** | 835 | 762 | 745 |
| [`wevm/vocs`](https://github.com/wevm/vocs) | [`vocs`](./vocs.md)([json](./vocs.json)) | `2023-10` | ★ 1,569 | 919 | · | · | · | · | · | · | · | · | **313** | 261 | 124 | 221 |
| [`wakujs/waku`](https://github.com/wakujs/waku) | [`vocs`](./vocs.md)([json](./vocs.json)) | `2023-03` | ★ 6,496 | 2,110 | · | · | · | · | · | · | · | · | 464 | 578 | **592** | 476 |
| [`mintlify/starter`](https://github.com/mintlify/starter) | [`mintlify`](./mintlify.md)([json](./mintlify.json)) | `2022-12` | ★ 1,946 | 169 | · | · | · | · | · | · | · | 25 | 40 | 15 | 36 | **53** |
| [`mintlify/mdx`](https://github.com/mintlify/mdx) | [`mintlify`](./mintlify.md)([json](./mintlify.json)) | `2024-01` | ★ 210 | 187 | · | · | · | · | · | · | · | · | · | 72 | **81** | 34 |
| [`mintlify/components`](https://github.com/mintlify/components) | [`mintlify`](./mintlify.md)([json](./mintlify.json)) | `2022-08` | ★ 116 | 298 | · | · | · | · | · | · | · | **118** | 48 | 0 | 25 | 107 |
| [`markdoc/markdoc`](https://github.com/markdoc/markdoc) | [`markdoc`](./markdoc.md)([json](./markdoc.json)) | `2022-05` | ★ 8,534 | 212 | · | · | · | · | · | · | · | **96** | 31 | 5 | 11 | 69 |
| [`storybookjs/storybook`](https://github.com/storybookjs/storybook) | [`storybook`](./storybook.md)([json](./storybook.json)) | `2016-03` | ★ 91,770 | 92,290 | · | 2401 | 5196 | 7661 | 8908 | 7847 | 6338 | 8936 | 10144 | 9271 | 10703 | **14874** |
| [`JuliaDocs/Documenter.jl`](https://github.com/JuliaDocs/Documenter.jl) | [`documenter-jl`](./documenter-jl.md)([json](./documenter-jl.json)) | `2016-01` | ★ 924 | 2,021 | · | **520** | 155 | 207 | 177 | 131 | 111 | 173 | 175 | 104 | 161 | 107 |
| [`jaspervdj/hakyll`](https://github.com/jaspervdj/hakyll) | [`hakyll`](./hakyll.md)([json](./hakyll.json)) | `2009-12` | ★ 2,878 | 2,134 | 1,509 | 166 | 73 | 50 | 42 | 52 | 62 | 32 | 42 | 48 | 35 | 23 |
| [`jgm/pandoc`](https://github.com/jgm/pandoc) | [`hakyll`](./hakyll.md)([json](./hakyll.json)) | `2010-03` | ★ 47,125 | 19,906 | 6,236 | 912 | **2142** | 1726 | 1135 | 917 | 1101 | 1133 | 917 | 831 | 729 | 1248 |
| [`bridgetownrb/bridgetown`](https://github.com/bridgetownrb/bridgetown) | [`bridgetown`](./bridgetown.md)([json](./bridgetown.json)) | `2020-04` | ★ 1,382 | 1,343 | · | · | · | · | · | **418** | 248 | 225 | 94 | 140 | 113 | 105 |
| [`middleman/middleman`](https://github.com/middleman/middleman) | [`middleman`](./middleman.md)([json](./middleman.json)) | `2009-07` | ★ 7,110 | 3,502 | 2,964 | 209 | 4 | 10 | 29 | 21 | 10 | 13 | 26 | 80 | 101 | 35 |
| [`cobalt-org/cobalt.rs`](https://github.com/cobalt-org/cobalt.rs) | [`cobalt`](./cobalt.md)([json](./cobalt.json)) | `2014-10` | ★ 1,539 | 2,363 | 148 | 168 | **390** | 319 | 167 | 158 | 139 | 198 | 140 | 184 | 163 | 189 |
| [`fern-api/fern`](https://github.com/fern-api/fern) | [`fern`](./fern.md)([json](./fern.json)) | `2022-04` | ★ 3,844 | 18,604 | · | · | · | · | · | · | · | 1744 | 2294 | 2376 | 4527 | **7663** |
| [`scalar/scalar`](https://github.com/scalar/scalar) | [`scalar`](./scalar.md)([json](./scalar.json)) | `2023-08` | ★ 16,474 | 8,337 | · | · | · | · | · | · | · | · | 1203 | 2436 | 2081 | **2617** |
| [`Redocly/redoc`](https://github.com/Redocly/redoc) | [`redoc`](./redoc.md)([json](./redoc.json)) | `2015-10` | ★ 26,035 | 2,685 | 246 | **674** | 372 | 490 | 218 | 165 | 141 | 206 | 53 | 35 | 33 | 52 |
| [`Redocly/redocly-cli`](https://github.com/Redocly/redocly-cli) | [`redoc`](./redoc.md)([json](./redoc.json)) | `2019-09` | ★ 1,564 | 2,593 | · | · | · | · | 80 | 357 | 284 | 314 | 221 | 260 | 376 | **701** |
<!-- GITHUB_API_INDEX_END -->

---

## 2. 已挂载跨语言实测子站（41 个 · 与 `sites/<id>` 1:1 对应）

| 站点 ID (`sites/<id>`) | 档案与独立 JSON | 底层语言 / 管线 | 线上实测路径 | 开始时间 | 活跃 / EOL 状态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `sites/vitepress-v1` | [`vitepress-v1.md`](./vitepress-v1.md) · [`json`](./vitepress-v1.json) | Node · Vue 3 + Rollup | [`/vitepress-v1/`](/vitepress-v1/) | `2020-04-30` | 2022–至今主力稳定 |
| `sites/vitepress-v2` | [`vitepress-v2.md`](./vitepress-v2.md) · [`json`](./vitepress-v2.json) | Node · Vite 8 Rolldown | [`/vitepress-v2/`](/vitepress-v2/) | `2025-01` | v2 Rolldown 高频推进 |
| `sites/vuepress-v1` | [`vuepress-v1.md`](./vuepress-v1.md) · [`json`](./vuepress-v1.json) | Node · Vue 2 + Webpack 4 | [`/vuepress-v1/`](/vuepress-v1/) | `2018-04-05` | **已实质废弃 EOL**（25–26 零提交） |
| `sites/vuepress-v2` | [`vuepress-v2.md`](./vuepress-v2.md) · [`json`](./vuepress-v2.json) | Node · Vue 3 + Vite | [`/vuepress-v2/`](/vuepress-v2/) | `2020-05-06` | `core` + `ecosystem` 双仓活跃 |
| `sites/docsify-v4` | [`docsify-v4.md`](./docsify-v4.md) · [`json`](./docsify-v4.json) | Browser SPA Runtime | [`/docsify-v4/`](/docsify-v4/) | `2016-11-20` | **2026-07 起被 v5 替代淘汰** |
| `sites/docsify-v5` | [`docsify-v5.md`](./docsify-v5.md) · [`json`](./docsify-v5.json) | Browser SPA Runtime | [`/docsify-v5/`](/docsify-v5/) | `2025-05-27` | 2025–2026 显著复苏活跃 |
| `sites/astro7-starlight` | [`astro7-starlight.md`](./astro7-starlight.md) · [`json`](./astro7-starlight.json) | Node · Astro 7 Islands | [`/astro7-starlight/`](/astro7-starlight/) | `2023-03-16` | 顶级高频上升期 |
| `sites/docusaurus-v3` | [`docusaurus-v3.md`](./docusaurus-v3.md) · [`json`](./docusaurus-v3.json) | Node · React + MDX 3 | [`/docusaurus-v3/`](/docusaurus-v3/) | `2017-06-20` | v1/v2 淘汰；v3 主力活跃 |
| `sites/rspress` | [`rspress.md`](./rspress.md) · [`json`](./rspress.json) | Rust Rspack + React | [`/rspress/`](/rspress/) | `2023-06-27` | v2.x 极高频迭代上升 |
| `sites/hugo` | [`hugo.md`](./hugo.md) · [`json`](./hugo.json) | Go 单二进制 + Goldmark | [`/hugo/`](/hugo/) | `2013-07-04` | 十三年常青高频活跃 |
| `sites/mkdocs-material` | [`mkdocs-material.md`](./mkdocs-material.md) · [`json`](./mkdocs-material.json) | Python + `pymdownx` | [`/mkdocs-material/`](/mkdocs-material/) | `2016-01-28` | v8 停更；v9.8 成熟活跃 |
| `sites/mdbook` | [`mdbook.md`](./mdbook.md) · [`json`](./mdbook.json) | Rust 单二进制 + `SUMMARY.md` | [`/mdbook/`](/mdbook/) | `2015-07-07` | Rust 官方长青活跃 |
| `sites/zola` | [`zola.md`](./zola.md) · [`json`](./zola.json) | Rust 单二进制 + Tera v2 | [`/zola/`](/zola/) | `2016-12-06` | 十年稳步迭代活跃 |
| `sites/fumadocs` | [`fumadocs.md`](./fumadocs.md) · [`json`](./fumadocs.json) | Node · Next.js 16 + MDX | [`/fumadocs/`](/fumadocs/) | `2023-07-03` | 2024–2026 爆发式增长 |
| `sites/nextra` | [`nextra.md`](./nextra.md) · [`json`](./nextra.json) | Node · Next.js 15 + `_meta.js` | [`/nextra/`](/nextra/) | `2020-06-15` | v4 App Router 架构升级 |
| `sites/quartz` | [`quartz.md`](./quartz.md) · [`json`](./quartz.json) | Node · Preact + Obsidian 双链 | [`/quartz/`](/quartz/) | `2021-07-18` | v4 数字花园标杆 |
| `sites/nuxt-content` | [`nuxt-content.md`](./nuxt-content.md) · [`json`](./nuxt-content.json) | Node · Nuxt 4 + SQLite MDC | [`/nuxt-content/`](/nuxt-content/) | `2020-03-31` | v3 MDC + SQLite 持续活跃 |
| `sites/eleventy` | [`eleventy.md`](./eleventy.md) · [`json`](./eleventy.json) | Node · 11ty v3 零 JS HTML | [`/eleventy/`](/eleventy/) | `2017-11-27` | 零客户端 JS 常青活跃 |
| `sites/sphinx` | [`sphinx.md`](./sphinx.md) · [`json`](./sphinx.json) | Python · Sphinx 9 + MyST 5.2 | [`/sphinx/`](/sphinx/) | `2008-03-21` | Python 与科学出版不朽基石 |
| `sites/lume` | [`lume.md`](./lume.md) · [`json`](./lume.json) | Deno 2 · TypeScript + Vento | [`/lume/`](/lume/) | `2020-09-07` | Deno 原生高频活跃 |
| `sites/jekyll` | [`jekyll.md`](./jekyll.md) · [`json`](./jekyll.json) | Ruby · Liquid + Kramdown | [`/jekyll/`](/jekyll/) | `2008-10-20` | 核心低频维护；GitHub Pages 鼻祖 |
| `sites/honkit` | [`honkit.md`](./honkit.md) · [`json`](./honkit.json) | Node · `SUMMARY.md` 电子书 | [`/honkit/`](/honkit/) | `2020-06-13` | 社区接力维护开源 GitBook 生态 |
| `sites/hexo` | [`hexo.md`](./hexo.md) · [`json`](./hexo.json) | Node · EJS + Warehouse | [`/hexo/`](/hexo/) | `2012-09-23` | 核心低频维护；中文博客元老 |
| `sites/pelican` | [`pelican.md`](./pelican.md) · [`json`](./pelican.json) | Python · Jinja2 + Markdown | [`/pelican/`](/pelican/) | `2010-10-16` | Python 博客经典低频维护 |
| `sites/gatsby` | [`gatsby.md`](./gatsby.md) · [`json`](./gatsby.json) | Node · React 18 + GraphQL | [`/gatsby/`](/gatsby/) | `2015-05-21` | **2023 后显著衰退（历史教材）** |
| `sites/quarto` | [`quarto.md`](./quarto.md) · [`json`](./quarto.json) | Deno + Pandoc AST (`.qmd`) | [`/quarto/`](/quarto/) | `2020-10-16` | 科研与数据科学出版新标杆 |
| `sites/antora` | [`antora.md`](./antora.md) · [`json`](./antora.json) | Node · Asciidoctor.js (`*.adoc`) | [`/antora/`](/antora/) | `2018-04` | 企业级多仓 AsciiDoc 事实标准 |
| `sites/dumi` | [`dumi.md`](./dumi.md) · [`json`](./dumi.json) | Node · Umi 4 + React 18 | [`/dumi/`](/dumi/) | `2020-01-09` | React 组件库交互式研发文档主力 |
| `sites/jupyter-book-v1` | [`jupyter-book-v1.md`](./jupyter-book-v1.md) · [`json`](./jupyter-book-v1.json) | Python · Sphinx 7 + MyST-NB | [`/jupyter-book-v1/`](/jupyter-book-v1/) | `2018-06-14` | **已被 v2 `mystmd` 架构重写取代** |
| `sites/jupyter-book-v2` | [`jupyter-book-v2.md`](./jupyter-book-v2.md) · [`json`](./jupyter-book-v2.json) | Node · `mystmd` AST + React | [`/jupyter-book-v2/`](/jupyter-book-v2/) | `2020-07-21` | 新一代 MyST 交互式科学出版引擎 |
| `sites/zensical` | [`zensical.md`](./zensical.md) · [`json`](./zensical.json) | Rust Core · `zensical.toml` | [`/zensical/`](/zensical/) | `2025-05-18` | MkDocs Material 原班团队下一代继任引擎 |
| `sites/sveltepress` | [`sveltepress.md`](./sveltepress.md) · [`json`](./sveltepress.json) | Node · Svelte 5 + SvelteKit 3 | [`/sveltepress/`](/sveltepress/) | `2022-12-23` | Svelte 5 Runes + Vite 8 前沿活跃 |
| `sites/shiroa` | [`shiroa.md`](./shiroa.md) · [`json`](./shiroa.json) | Rust 单二进制 · 纯 Typst `*.typ` | [`/shiroa/`](/shiroa/) | `2023-08-22` | 新一代 Typst 在线学术电子书代表 |
| `sites/vocs` | [`vocs.md`](./vocs.md) · [`json`](./vocs.json) | Node · Vite 8 + Waku React 19 RSC | [`/vocs/`](/vocs/) | `2023-10-31` | Agent-First (`llms.txt` + `ondine`) 高频活跃 |
| `sites/markdoc` | [`markdoc.md`](./markdoc.md) · [`json`](./markdoc.json) | Node · Stripe Markdoc Schema AST | [`/markdoc/`](/markdoc/) | `2022-05-05` | 反 MDX“反图灵完备”受控企业方言标杆 |
| `sites/storybook` | [`storybook.md`](./storybook.md) · [`json`](./storybook.json) | Node · Storybook 10 + Addon Docs MDX | [`/storybook/`](/storybook/) | `2016-03-18` | 全球组件研发车间统治者（与 `dumi` 对照） |
| `sites/documenter-jl` | [`documenter-jl.md`](./documenter-jl.md) · [`json`](./documenter-jl.json) | Julia 1.11 · `Documenter.jl` AST | [`/documenter-jl/`](/documenter-jl/) | `2016-02-23` | Julia 官方科研计算文档标准 |
| `sites/hakyll` | [`hakyll.md`](./hakyll.md) · [`json`](./hakyll.json) | Haskell GHC · Monad DSL + Pandoc | [`/hakyll/`](/hakyll/) | `2009-11-29` | 纯函数式 EDSL 编译器长青经典 |
| `sites/bridgetown` | [`bridgetown.md`](./bridgetown.md) · [`json`](./bridgetown.json) | Ruby 3.3 · Serbea + Kramdown | [`/bridgetown/`](/bridgetown/) | `2020-03-19` | Ruby 继 Jekyll 之后的现代进化分支 |
| `sites/middleman` | [`middleman.md`](./middleman.md) · [`json`](./middleman.json) | Ruby 3.2 · ERB + Sinatra/Rack | [`/middleman/`](/middleman/) | `2010-01-31` | Ruby 经典工程派对手（Slate 底层引擎） |
| `sites/cobalt` | [`cobalt.md`](./cobalt.md) · [`json`](./cobalt.json) | Rust 单二进制 · Liquid + `syntect` | [`/cobalt/`](/cobalt/) | `2014-11-16` | Rust 生态 Liquid 派先驱（与 `zola` 对照） |

---

## 3. 云端商业 SaaS 与 OpenAPI 接口参考对照档案（5 个）

| 档案 ID | 档案与独立 JSON | 官网地址 | 上游 GitHub 仓库 | 开始时间 | 状态与对照说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `sites/gitbook` | [`gitbook.md`](./gitbook.md) · [`json`](./gitbook.json) | [gitbook.com](https://www.gitbook.com/) | `GitbookIO/gitbook` | `2014-03-31` | 旧本地 CLI 已彻底废弃（由上方 `sites/honkit` 接力）；现为商业云端协同平台 |
| `sites/mintlify` | [`mintlify.md`](./mintlify.md) · [`json`](./mintlify.json) | [mintlify.com](https://mintlify.com/) | `mintlify/starter` | `2021-12-01` | AI 独角兽青睐的商业托管文档 SaaS（推进 `llms.txt`），核心编译端闭源无法离线导出静态包 |
| `sites/fern` | [`fern.md`](./fern.md) · [`json`](./fern.json) | [buildwithfern.com](https://buildwithfern.com/) | `fern-api/fern` | `2022-05-15` | 与 Mintlify 并列的商业 API 文档与多语言强类型 SDK 同源生成平台（云端托管构建） |
| `sites/scalar` | [`scalar.md`](./scalar.md) · [`json`](./scalar.json) | [scalar.com](https://scalar.com/) | `scalar/scalar` | `2023-09-29` | 新一代交互式 OpenAPI 3.1 参考文档与内置 API Client 调试台标杆（常嵌入 VitePress/Starlight） |
| `sites/redoc` | [`redoc.md`](./redoc.md) · [`json`](./redoc.json) | [redocly.com/redoc](https://redocly.com/redoc) | `Redocly/redoc` | `2015-09-21` | 开创三栏式 OpenAPI 参考排版的 26k Star 经典标杆（商业版 Redocly Realm 采用 Markdoc 方言） |
