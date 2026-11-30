# page2401.github.io (`https://page.2401.xyz`)

基于**一套中立母版（`docs/*.md`）派生多版本子模块**的静态网站生成器（SSG）跨框架与跨大版本实测对比平台。

---

## 核心理念：母版（Master） ──派生适配──▶ 各框架子模块（Derived）

0. **先看懂 `*.md` 的方言分裂与各主流生成器特色**：
   - **方言谱系导览**：[`docs/00-dialects.md`](./docs/00-dialects.md)（线上阅读：[`/master/00-dialects`](https://page.2401.xyz/master/00-dialects)）
   - **1:1 独立站点元数据 JSON 与 GitHub 活跃度**：[`docs/sites/`](./docs/sites/index.md)（线上阅读：[`/master/sites/`](https://page.2401.xyz/master/sites/)），目录命名与 `sites/<id>` 严格 1:1 对齐；每个站点均独立维护一份 **`docs/sites/<id>.json`**（包含 `websiteUrl` 官网地址、`githubUrl` 仓库地址、`tags` 标签属性、`libs` 底层依赖库清单，以及独立的 `github` API 历年提交节点）与同名 **`docs/sites/<id>.md`**。
1. **本站维护唯一原始母版（[`docs/`](./docs/)）**：
   - 本仓库 `docs/` 目录下保存不绑定任何特定生成器的 **标准 GitHub Flavored Markdown（GFM）母版文档集**（包含基础 YAML Frontmatter、`> [!NOTE]` 五类警报、原生 `<details>`、```` ```mermaid ```` 流程图与 `$...$` / `$$...$$` 公式，在 GitHub 网页端可直接原生渲染）。
   - 构建时同时通过 [`scripts/build-master-docs.mjs`](./scripts/build-master-docs.mjs) 编译为 [`https://page.2401.xyz/master/`](https://page.2401.xyz/master/) 作为标准 GFM 视觉参考基准。
2. **所有子模块均由母版派生（`sites/*`）**：
   - 由于不同生成器及不同大版本对提示框标注（`::: warning` vs `:::caution[标题]` vs `?>`）、目录首页约定（`index.md` vs `README.md` vs `_sidebar.md`）与插件能力支持不一，各独立子模块中的 `*.md` 均为在母版基础上**按最小必要改动原则派生适配**的版本。
   - 在对比工作台中选择 **`★ 本站母版 ↔ 任意子模块`**，高亮的差异行即为该框架强加给作者的真实方言改造成本。

---

## 本仓库（对比总站）自身的技术选型

为了避免对比总站自身受困于某单一前端框架的大版本演进，主仓库采用**零 UI 框架耦合**的轻量工程方案：

- **打包构建**：`vite@8.3.8`（底层基于 Rolldown，生产编译耗时约 `0.3s`）
- **前端实现**：**原生 TypeScript + Vanilla CSS**（CSS 变量驱动深浅色主题，并通过同源 `<iframe>` 联动母版预览与各子站主题切换）
- **母版参考渲染器**：Node.js 构建脚本 [`scripts/build-master-docs.mjs`](./scripts/build-master-docs.mjs)（基于 `marked@18.2.1` + `katex@0.19.1` + `mermaid@12.3.0` 将 `docs/*.md` 与 `docs/sites/*.json` 输出至 `dist/master/`）
- **独立站点 JSON 与五维自动化基准同步**：[`scripts/fetch-github-activity.mjs`](./scripts/fetch-github-activity.mjs) + [`scripts/measure-benchmarks.mjs`](./scripts/measure-benchmarks.mjs) + [`scripts/measure-render-benchmarks.py`](./scripts/measure-render-benchmarks.py) + [`scripts/measure-search-matrix.mjs`](./scripts/measure-search-matrix.mjs) + [`scripts/sync-github-tables.mjs`](./scripts/sync-github-tables.mjs)（涵盖 `2008–2026` GitHub 历年提交、空缓存冷构建、Playwright 无头浏览器首屏/切页/图表渲染遥测、中英文与代码符号离线检索召回审计 `/observatory/?tab=search`，以及 AI Agent 语料 HTML 膨胀率 `agentMetrics` 量化）
- **交互式 10×10 跨方言双向迁移转换器（[`/converter/`](https://page.2401.xyz/converter/)）**：内置纯前端 AST/IR 中间表示层转换器（[`src/components/dialect-converter.ts`](./src/components/dialect-converter.ts)），支持 GFM、VitePress、Starlight、Docusaurus MDX、Markdoc、MkDocs Material、Nuxt MDC、Quarto、AsciiDoc、Typst 十大流派的 Frontmatter、提示框、折叠块、代码块与公式一键互转与实时 Unified Diff
- **100% 零外部 CDN 与零 Google Fonts 红线（`strictZeroCdn`）**：对比总站及全部 43 座实测子站彻底剔除 `fonts.googleapis.com` / `cdnjs` / `jsdelivr` / `unpkg` 等跨源请求，并通过 [`scripts/verify-zero-cdn.py`](./scripts/verify-zero-cdn.py)（`npm run verify:zero-cdn`）执行 Playwright 无头浏览器零外链与路由健康门禁（各框架默认外链阻断清单见 [`docs/benchmark-spec.md`](./docs/benchmark-spec.md)）
- **构建期按路由解耦数据分片**：[`scripts/generate-comparison-data.mjs`](./scripts/generate-comparison-data.mjs) 根据 [`sites.config.json`](./sites.config.json) 自动拆分为轻量核心索引（`core-data.json`）、分屏专属元数据（`workbench-sites.json`）、GitHub 历年热力图包（`github-activity.json`）与 44 个 `/data/sites/<id>.json` 按需懒加载源码分片
- **本地同源联调**：基于 `node:http` 的零依赖服务 [`scripts/preview-all.mjs`](./scripts/preview-all.mjs)，单端口模拟 `/`、`/directory/`、`/workbench/`、`/observatory/`、`/converter/`、`/architecture/`、`/master/` 与全部子路径挂载
- **分支与自动部署**：`main` 分支仅保留纯源代码与母版 `docs/*.md`；GitHub Actions 构建后将静态产物与 `CNAME` 强制推送至孤儿分支 `page`

---

## 由母版派生的 43 个跨语言独立版本子模块（全景图谱共收录 46 款）

统一命名约定：每个子模块标识 `<id>` 同时对应本地子模块目录 `sites/<id>`、独立元数据 [`docs/sites/<id>.json`](./docs/sites/index.md)、独立仓库 `page2401/<id>` 以及线上访问路径 `https://page.2401.xyz/<id>/`（各自独立拥有 `main` 源码分支与 `page` 产物分支）。另有 3 款无法离线导出静态包的商业云托管 SaaS 平台（`gitbook`、`mintlify`、`fern`）收录在 `docs/sites/` 作为生态对照图鉴。

| 子模块（点击直达线上预览） | 语言 / 架构派系 | 核心精确锁定版本 | 相对母版的典型派生特征与实测边界 |
| :--- | :--- | :--- | :--- |
| [**`vitepress-v1`**](https://page.2401.xyz/vitepress-v1/)（[源码](https://github.com/page2401/vitepress-v1)） | Node · Vue 3 + Rollup | `vitepress@1.6.4` · `mathjax3@4.3.2` · `mermaid@11.17.2` | 兼容母版 GFM Alert 并扩展 `::: tip`；根目录平铺需配 `srcExclude`；三方 Mermaid 插件停留在 v11 |
| [**`vitepress-v2`**](https://page.2401.xyz/vitepress-v2/)（[源码](https://github.com/page2401/vitepress-v2)） | Node · Vite 8 Rolldown | `vitepress@2.0.0-alpha.21` · `mermaid@12.3.0` | 冷构建比 v1 快 **2.35×**；启用 `srcDir: 'docs'` + `rewrites`，原生主题组件直连 Mermaid 12 |
| [**`vuepress-v1`**](https://page.2401.xyz/vuepress-v1/)（[源码](https://github.com/page2401/vuepress-v1)） | Node · Vue 2 + Webpack 4 | `vuepress@1.9.10` · `katex@0.19.1` · `mermaid@10.9.8` | 无法识别母版 GFM Alert 与 `::: info`；首页须改名为 `README.md`；Node 22 须开启 `--openssl-legacy-provider` |
| [**`vuepress-v2`**](https://page.2401.xyz/vuepress-v2/)（[源码](https://github.com/page2401/vuepress-v2)） | Node · Vue 3 + Vite | `vuepress@2.0.0-rc.32` · `katex@0.19.1` · `mermaid@12.3.0` | 官方一等公民维护 Hint / Math / Chart 插件；延续 `README.md` 即目录首页与 `.html` 路由约定 |
| [**`docsify-v4`**](https://page.2401.xyz/docsify-v4/)（[源码](https://github.com/page2401/docsify-v4)） | Browser · 零编译 SPA | `docsify@4.13.1` · `flexible-alerts@1.3.0` | 派生新增 `_sidebar.md`（强绑 `.nojekyll`）与 `?>`/`!>`；旧插件无法识别母版 `[!IMPORTANT]` 与 `[!CAUTION]` |
| [**`docsify-v5`**](https://page.2401.xyz/docsify-v5/)（[源码](https://github.com/page2401/docsify-v5)） | Browser · 新一代 SPA | `docsify@5.1.0` · `katex@0.19.1` · `mermaid@12.3.0` | **零插件直接渲染母版全部 GFM Callouts**；重构 `core-dark` 主题，破坏性变更 `renderer.code` 签名 |
| [**`astro7-starlight`**](https://page.2401.xyz/astro7-starlight/)（[源码](https://github.com/page2401/astro7-starlight)） | Node · Astro 7 Islands | `astro@7.4.13` · `starlight@0.43.1` · `mermaid@12.3.0` | 3 层深 `src/content/docs/` + `:::caution[标题]`，内置 Expressive Code、`<FileTree>`/`<Steps>` 原语与 Pagefind 检索 |
| [**`docusaurus-v3`**](https://page.2401.xyz/docusaurus-v3/)（[源码](https://github.com/page2401/docusaurus-v3)） | Node · React 19 + MDX 3 | `@docusaurus/core@3.10.2` · `katex@0.19.1` · `mermaid@12.3.0` | 子目录 `_category_.json` + `<DocCardList />` 自动分类卡片；自定义 `prism.magicComments` 保留 TS 词法着色的 Diff |
| [**`rspress`**](https://page.2401.xyz/rspress/)（[源码](https://github.com/page2401/rspress)） | Rust Rspack + React | `@rspress/core@2.1.4` · `katex@0.19.1` · `mermaid@12.3.0` | 空缓存构建仅 `11.8s`；`_meta.json` 编排目录 + 内置 `<PackageManagerTabs />` 原语 + 自动产出 `llms.txt` |
| [**`hugo`**](https://page.2401.xyz/hugo/)（[源码](https://github.com/page2401/hugo)） | Go 单二进制 + Goldmark | `hugo@0.170.1` · `katex@0.19.1` · `mermaid@12.3.0` | `266ms` 毫秒级构建；区分 `_index.md`（分支章节）与 `index.md`；Goldmark 渲染钩子原生接管 GFM Alert |
| [**`mkdocs-material`**](https://page.2401.xyz/mkdocs-material/)（[源码](https://github.com/page2401/mkdocs-material)） | Python + `pymdownx` | `mkdocs-material==9.8.2` · `pymdown-extensions==10.21.2` | 单文件 `mkdocs.yml` 总控导航；独创 `!!!` / `???` + **4 空格缩进**警示与折叠语法；须设 `font: false` |
| [**`mdbook`**](https://page.2401.xyz/mdbook/)（[源码](https://github.com/page2401/mdbook)） | Rust 单二进制电子书 | `mdbook@0.5.4` · `katex@0.19.1` · `mermaid@12.3.0` | `168ms` 最速构建；`src/SUMMARY.md` 驱动目录；内置 `# ` 隐藏行与 `{{#rustdoc_include ...:anchor}}` 外部源码切片 |
| [**`zola`**](https://page.2401.xyz/zola/)（[源码](https://github.com/page2401/zola)） | Rust 单二进制 + Tera v2 | `zola@0.23.6` · `katex@0.19.1` · `mermaid@12.3.0` | `173ms` 闪电构建 + `@/` 编译期死链检查；`+++` TOML 头；**v0.23 Tera v2 改用 `{% <callout> %}` 组件** |
| [**`fumadocs`**](https://page.2401.xyz/fumadocs/)（[源码](https://github.com/page2401/fumadocs)） | Node · Next.js 16 + MDX | `fumadocs-ui@16.19.7` · `next@16.4.6` · `mermaid@12.3.0` | 源码级 Tailwind v4 定制 + 分层级 `meta.json`；内置 `<TypeTable />` 接口属性表与 `<Files />` 交互目录树 |
| [**`nextra`**](https://page.2401.xyz/nextra/)（[源码](https://github.com/page2401/nextra)） | Node · Next.js 15 + RSC | `nextra@4.6.1` · `next@15.5.29` · `pagefind@1.6.0` | v4 废除 `_meta.json` 仅认 `_meta.js`；需锁 `zod@4.1.12` 规避 strictObject 回归；内置 Pagefind 索引 |
| [**`quartz`**](https://page.2401.xyz/quartz/)（[源码](https://github.com/page2401/quartz)） | Node · Preact + Unified | `@jackyzha0/quartz@4.5.2` · `d3@7.9.0` · `pixi.js@8.15.0` | 原生 Obsidian `[[Wikilinks]]` 双向链接、反向链接与交互关系图谱；须设 `fontOrigin: "local"` 禁 Google 字体 |
| [**`nuxt-content`**](https://page.2401.xyz/nuxt-content/)（[源码](https://github.com/page2401/nuxt-content)） | Node · Nuxt 4 + SQLite | `@nuxt/content@3.17.0` · `nuxt@4.7.0` · `vue@3.5.46` | 独创双冒号 `::callout` MDC 组件语法；Frontmatter 编译为 SQLite 强类型表 + `.navigation.yml` 中文分组 |
| [**`eleventy`**](https://page.2401.xyz/eleventy/)（[源码](https://github.com/page2401/eleventy)） | Node · 11ty v3 零 JS | `@11ty/eleventy@3.1.8` · `markdown-it@15.0.3` · `katex@0.19.1` | `1.2s` 全量构建；**正文页 `0` 个 `<script>` 纯静态 HTML**；`*.11tydata.json` 数据级联 + 自动重写 `.md` 相对链接 |
| [**`sphinx`**](https://page.2401.xyz/sphinx/)（[源码](https://github.com/page2401/sphinx)） | Python · Sphinx 9 + MyST | `sphinx==9.1.1` · `myst-parser==5.2.0` · `furo==2025.12.19` | `{toctree}` 强契约 + `{eq}` 公式编号 + **`autodoc`/`napoleon`/`viewcode` Python 源码自动反射与 `[source]` 跳转** |
| [**`lume`**](https://page.2401.xyz/lume/)（[源码](https://github.com/page2401/lume)） | Deno 2 · TS + Vento | `lume@3.3.3` · `deno@2.9.8` · `vento@2.4.2` | 零 `node_modules` 权限沙箱构建；原生 YAML `_data.yml` 级联 + **正文页 `0` 个 `<script>`** |
| [**`jekyll`**](https://page.2401.xyz/jekyll/)（[源码](https://github.com/page2401/jekyll)） | Ruby · Liquid + Kramdown | `jekyll@4.4.1` · `kramdown@2.6.1` · `rouge@4.7.0` | `.nojekyll` 历史渊源本尊；Kramdown `{: .class}` 属性修饰 + `{% link %}` 死链强校验 |
| [**`honkit`**](https://page.2401.xyz/honkit/)（[源码](https://github.com/page2401/honkit)） | Node · GitBook 接力版 | `honkit@7.0.1` · `katex@0.19.1` · `mermaid@12.3.0` | `README.md` 强制充当扉页 + `SUMMARY.md` 唯一目录源；内置三态电子书阅读器与 Lunr 离线索引 |
| [**`hexo`**](https://page.2401.xyz/hexo/)（[源码](https://github.com/page2401/hexo)） | Node · EJS + Warehouse | `hexo@8.1.2` · `hexo-renderer-marked@7.0.1` | `{% note %}` 标签插件 + Warehouse 内存库；正文页 **0 客户端 JS**，需配 `<slug>/index.md` 保干净路由 |
| [**`pelican`**](https://page.2401.xyz/pelican/)（[源码](https://github.com/page2401/pelican)） | Python · Jinja2 经典派 | `pelican==4.12.0` · `markdown==3.11.3` | `1.1s` 极速编译；MultiMarkdown 无引号键值头 + `{filename}` 编译期路由重写 |
| [**`gatsby`**](https://page.2401.xyz/gatsby/)（[源码](https://github.com/page2401/gatsby)） | Node · React 18 + GraphQL | `gatsby@5.16.1` · `gatsby-plugin-mdx@5.16.0` | GraphQL `allMdx` 统一节点图谱；空缓存构建 `179.3s`（26.4 MB），直观印证重型打包器时代更迭 |
| [**`quarto`**](https://page.2401.xyz/quarto/)（[源码](https://github.com/page2401/quarto)） | Deno + Pandoc AST (`.qmd`) | `quarto@1.11.9` · `pandoc@3.10.0` · `katex@0.19.1` | 原生 `.ipynb` 笔记本挂载 + `{{< embed >}}` 跨文档单元格引用 + `<1>` 悬浮代码批注；禁 Google 字体保零外链 |
| [**`antora`**](https://page.2401.xyz/antora/)（[源码](https://github.com/page2401/antora)） | Node · AsciiDoc (`*.adoc`) | `@antora/site-generator@3.2.3` · `asciidoctor@2.2.8` | 跳出 Markdown 碎片化：`include::partial$[]` 跨页单源复用 + `include::example$[tag=...]` 真实源码切片 + `jieba` 检索 |
| [**`dumi`**](https://page.2401.xyz/dumi/)（[源码](https://github.com/page2401/dumi)） | Node · Umi 4 + React 18 | `dumi@2.4.57` · `react@18.3.1` · `katex@0.19.1` | 组件库研发向：实时 React TSX Demo（静态须加 `\| pure`）+ **`apiParser` `<API />` 自动抽取 TS Props 表** |
| [**`jupyter-book-v1`**](https://page.2401.xyz/jupyter-book-v1/)（[源码](https://github.com/page2401/jupyter-book-v1)） | Python · Sphinx 7 + MyST-NB | `jupyter-book==1.0.4.post1` · `sphinx==7.4.7` | `myst-nb` 真实 `ipykernel` 求值 `{code-cell}` 与 `.ipynb`（含 `hide-input` 折叠、DataFrame 与内联 SVG 曲线） |
| [**`jupyter-book-v2`**](https://page.2401.xyz/jupyter-book-v2/)（[源码](https://github.com/page2401/jupyter-book-v2)） | Node · `mystmd` AST + React | `jupyter-book@2.2.0` · `mystmd@1.14.0` · `katex@0.19.1` | TypeScript 原生 `.ipynb` AST 解析 + **`:::{embed} #cell` 跨文件嵌入 Notebook 图表输出与悬停预览卡片** |
| [**`zensical`**](https://page.2401.xyz/zensical/)（[源码](https://github.com/page2401/zensical)） | Rust Core · `zensical.toml` | `zensical==0.1.4` · `zensical-ui==0.0.44` | MkDocs Material 团队 Rust 继任引擎：`718ms` 构建、终结 `!!python/name:` 标签，`callouts = true` 原生通吃 GFM Alerts |
| [**`sveltepress`**](https://page.2401.xyz/sveltepress/)（[源码](https://github.com/page2401/sveltepress)） | Node · Svelte 5 + SvelteKit 3 | `@sveltepress/vite@1.10.0` · `svelte@5.59.2` · `vite@8.4.0` | `+page.md` 直编为 Svelte 5 Runes 组件；SvelteKit 3 禁 `svelte.config.js`，需 HAST 转义 KaTeX `<annotation>` 花括号 |
| [**`shiroa`**](https://page.2401.xyz/shiroa/)（[源码](https://github.com/page2401/shiroa)） | Rust 单二进制 · 纯 Typst `*.typ` | `shiroa@0.4.0-rc2` · `typst@0.15.1` · `zebraw@0.6.1` | 零反斜杠数学公式直出双色矢量 `<svg>` + `#let` 纯函数组件；创下 **`67.6 KB` / `5` 请求 / `168ms` FCP** 最低传输记录 |
| [**`vocs`**](https://page.2401.xyz/vocs/)（[源码](https://github.com/page2401/vocs)） | Node · Vite 8 + Waku React 19 RSC | `vocs@2.14.1` · `waku@1.0.0-rc.5` · `ondine@0.0.3` | Agent-First 原生直出 `llms.txt` 与 `.md` 镜像；内置 `twoslash` 类型悬浮与 Rust Wasm `ondine` 零 JS 图表 |
| [**`markdoc`**](https://page.2401.xyz/markdoc/)（[源码](https://github.com/page2401/markdoc)） | Node · Stripe Markdoc Schema | `@markdoc/markdoc@0.5.14` · `shiki@3.23.0` · `katex@0.19.1` | 反 MDX“反图灵完备”治理：严禁 `.md` 写 JS，`Markdoc.validate` 强校验 `{% callout %}` 并默认剥离裸 `<details>` |
| [**`storybook`**](https://page.2401.xyz/storybook/)（[源码](https://github.com/page2401/storybook)） | Node · Storybook 10 + Addon Docs | `storybook@10.6.9` · `@storybook/addon-docs@10.6.9` · `vite@8.4.0` | 与 `dumi` 双雄对照：双帧样式隔离、**`<Canvas>`/`<Controls>` 实时拨盘调参台与 `<ArgTypes>` 自动属性表** |
| [**`documenter-jl`**](https://page.2401.xyz/documenter-jl/)（[源码](https://github.com/page2401/documenter-jl)） | Julia 1.11 · `Documenter.jl` | `Documenter.jl@1.20.0` · `julia@1.11.5` · `katex@0.19.1` | Julia 官方科研引擎：**`@docs` 自动提取签名 + `@repl`/`@example` 构建期实时求值直出 MIME SVG** |
| [**`hakyll`**](https://page.2401.xyz/hakyll/)（[源码](https://github.com/page2401/hakyll)） | Haskell GHC · Monad DSL + Pandoc | `hakyll@4.16.2.0` · `ghc@9.4.7` · `pandoc@3.1.3` | 纯函数式 `site.hs` 消灭配置文件，内存直调 `Text.Pandoc` + `relativizeUrls` 纯函数免疫二级子路径 |
| [**`bridgetown`**](https://page.2401.xyz/bridgetown/)（[源码](https://github.com/page2401/bridgetown)） | Ruby 3.3+ · Serbea + Kramdown | `bridgetown@2.2.2` · `serbea` · `kramdown@2.6.1` | Jekyll 现代化分叉进化：内容收拢至 `src/`、输出至 `output/`，以 Serbea `{%= %}` 组件与 Ruby 3.3+ 告别旧包袱 |
| [**`middleman`**](https://page.2401.xyz/middleman/)（[源码](https://github.com/page2401/middleman)） | Ruby 3.2 · ERB + Sinatra/Rack | `middleman@4.6.3` · `middleman-syntax@3.6.2` · `rouge@4.7.0` | Ruby 经典工程派对手：`.html.md.erb` vs `.html.md` 多重后缀链避免全局模板误伤，`relative_assets` 原生自适应 |
| [**`cobalt`**](https://page.2401.xyz/cobalt/)（[源码](https://github.com/page2401/cobalt)） | Rust 单二进制 · Liquid + `syntect` | `cobalt@0.20.4` · `liquid@0.26.9` · `pulldown-cmark@0.12.2` | 与 Zola (Tera) 对照的 Rust Liquid 派：Serde 强校验 YAML 头 + 冒号 `include`，`templated: false` 按页豁免插值 |
| [**`scalar`**](https://page.2401.xyz/scalar/)（[源码](https://github.com/page2401/scalar)） | OpenAPI 3.1 · Vue 3 + API Client | `@scalar/api-reference@1.85.0` · `katex@0.19.1` · `mermaid@12.3.0` | 现代交互式 OpenAPI 标杆：`openapi.yaml` 驱动三栏契约树、内置离线 HTTP 调试沙盒、25+ 语言代码片段与 `llms.txt` |
| [**`redoc`**](https://page.2401.xyz/redoc/)（[源码](https://github.com/page2401/redoc)） | OpenAPI 3.1 · React 18 三栏经典 | `redoc@3.2.0` · `@redocly/cli@2.84.0` · `katex@0.19.1` | 奠定行业三栏排版的 26k Star 标杆：`x-tagGroups` 二级分组、`oneOf`/`discriminator` 契约树与 v3.2 虚拟滚动 (`#/<slug>`) |

---

## 克隆与本地全站联调

```bash
git clone --recurse-submodules https://github.com/page2401/page2401.github.io.git
cd page2401.github.io

npm install
npm run build:all
npm run verify:zero-cdn
npm run preview:all
```

新增派生版本子模块的标准接入规范请参见 [`docs/benchmark-spec.md`](./docs/benchmark-spec.md)（线上阅读：[`/master/benchmark-spec`](https://page.2401.xyz/master/benchmark-spec)）。