---
title: "基准测试与派生子模块接入规范"
description: "从主仓 docs/*.md 母版派生适配新静态网站生成器子模块的标准五章要求与四步上线流程。"
---

# 相似 `*.md` 多版本静态网站对比基准与接入规范

## 1. 核心架构：母版（`docs/*.md`） ──派生适配──▶ 子模块（`sites/*`）

本仓库 `docs/` 目录维护全站唯一的**标准 GitHub Flavored Markdown（GFM）原始母版**。在真实文档工程中，不同静态网站生成器及不同大版本对元数据校验、提示块方言（`::: warning` vs `:::caution[标题]` vs `?>` vs `!!!`）、目录约定（`index.md` vs `README.md` vs `_index.md` vs `_sidebar.md`）与插件边界各不相同（详见 [`00-dialects.md`](./00-dialects.md)）。

因此，每个接入的子模块遵循以下黄金准则：
- **语义与测试算例 100% 与母版对齐**；
- **仅在目标框架特定版本无法直通母版语法处，按该版本原生最佳实践做最小必要派生改写**；
- 主站在构建期自动将子模块派生文件与母版 `docs/*.md` 并排比对，直观量化方言锁定成本。

---

## 2. 标准六篇基准章节路由清单

每个接入的独立子模块均须提供以下 6 个标准章节（含 `04-directory/nested/` 嵌套子页）：

| 章节 ID | 对应母版文件 | 必测内容 |
| :--- | :--- | :--- |
| `index` | [`docs/index.md`](./index.md) | 框架与精确锁定版本清单、核心特性接入摘要、导航入口 |
| `01-annotations` | [`docs/01-annotations.md`](./01-annotations.md) | Frontmatter 说明、四类标准提示块、折叠块、原始 `> [!NOTE]` GFM Alert 直通兼容性实测 |
| `02-diagrams` | [`docs/02-diagrams.md`](./02-diagrams.md) | `flowchart TD`（含 `subgraph` 与中文标签）、`sequenceDiagram`（含 `alt` 与激活框）、`stateDiagram-v2` |
| `03-math` | [`docs/03-math.md`](./03-math.md) | 行内公式中英文混排基线、`aligned` 多行高斯积分推导、`bmatrix` 矩阵、`cases` 分段函数、字面量 `\$` 转义 |
| `04-directory` | [`docs/04-directory/index.md`](./04-directory/index.md) | 根目录隔离度 vs 目录深度、排序前缀 vs 干净 URL、`nested/` 多级子目录与侧边栏维护实测 |
| `05-code-blocks` | [`docs/05-code-blocks.md`](./05-code-blocks.md) | 代码块文件名标题栏、指定行高亮、带词法着色的行级增删 Diff、多语言运行时代码组（Tabs） |

---

## 3. 派生接入新版本子模块的标准 4 步流程

例如将图鉴中的候选生成器升级为实测子模块（当前已挂载 **43 座**跨语言独立子模块仓库，全景档案共 **46 款**）：

1. **创建带版本号的独立仓库**：在 `page2401` 组织下创建公开仓库 `page2401/<ssg-version>`，补齐仓库 `Description` 与 `Website`（`https://page.2401.xyz/<ssg-version>/`）；`main` 分支仅存放纯工程源码、由 `docs/*.md`（或 `.mdx` / `.qmd` / `.adoc` / `.typ` / `.html.md.erb` / `openapi.yaml`）派生适配的文档及 `.github/workflows/deploy-page.yml`（构建输出必须包含 `.nojekyll` 并推送到孤儿分支 `page`）。
2. **启用子仓库 GitHub Pages**：将 `page2401/<ssg-version>` 的 GitHub Pages 发布源设为 `page` 分支 `/`，即可自动通过 `https://page.2401.xyz/<ssg-version>/` 同源访问。
3. **挂载 Git Submodule**：在主仓库执行：
   ```bash
   git submodule add -b main https://github.com/page2401/<ssg-version>.git sites/<ssg-version>
   ```
4. **注册到 `sites.config.json` 并维护 `docs/sites/<ssg-version>.json`**：在主仓库 `sites.config.json` 的 `sites` 数组追加该子模块目录、`manifestType`（`npm` / `python` / `julia` / `deno` / `ruby` / `binary`）、精确跟踪包名与 6 篇基准章节映射，并在 [`docs/sites/`](./sites/index.md) 维护同名 `<ssg-version>.json` 与 `<ssg-version>.md`，运行实测与同步脚本后推送即可生效。

---

## 4. 工程红线：100% 零外部 CDN 与零 Google Fonts（`strictZeroCdn`）

在真实生产环境中，许多主流静态网站生成器默认向页面注入 `fonts.googleapis.com` / `fonts.gstatic.com`、`cdn.jsdelivr.net`、`unpkg.com`、`cdnjs.cloudflare.com` 甚至运行时 `api.github.com` 请求——这不仅在离线内网或部分跨境网络受限地区会导致**长达数秒的白屏阻塞（FOIT）乃至公式/图表彻底瘫痪**，还会引入第三方 CDN 版本漂移污染性能基准。

因此，对比总站自身及全部 43 座实测子站强制执行 **`strictZeroCdn: true`** 铁律：**Headless Chromium 打开任意章节时，跨源外部 HTTP 请求数必须严格为 `0`**。实测总结出的高频框架默认外链陷阱与自描述解法如下：

| 框架 / 主题 | 默认隐藏的外部请求源 | 零外链（`strictZeroCdn`）标准关闭或本地化方案 |
| :--- | :--- | :--- |
| **主站门户 (`page2401.github.io`)** | 网页端习惯引入 Google Fonts | 全站 CSS 统一采用系统级无衬线与等宽字体栈（`system-ui` / `"Noto Sans SC"` / `ui-monospace`），零外部字体请求 |
| **`mkdocs-material` / `zensical`** | 默认拉取 Google Fonts (`Roboto` / `Inter`)；Zensical 默认 `.mermaid` 拉取 `unpkg.com` 且顶栏轮询 `api.github.com` | 显式声明 `font: false`（或 `[project.theme] font = false`）；自定义 `zensical-mermaid` 围栏挂载本地 `mermaid@12.3.0`；覆写 `partials/source.html` |
| **`documenter-jl` (`Documenter.HTML`)** | 默认向 `cdnjs.cloudflare.com` 请求 RequireJS、KaTeX、highlight.js、FontAwesome，并加载 `fonts.googleapis.com` (`Lato` / `Roboto Mono`) | 在 `make.jl` 构建后置阶段统一剥离 `cdnjs` / Google Fonts `<link>` 与 `<script>`，替换为同源 `assets/vendor/` 本地静态资产 |
| **`redoc` (`redoc@3.2` standalone ESM)** | 上游 bundle 硬编码 `otel.cloud.redocly.com` 遥测、`cdn.redoc.ly/redoc/logo-mini.svg`、`cdn.redocly.com/icons/` 与 Google Fonts | 传入 `{ disableTelemetry: true, disableGoogleFont: true }`，并在构建期剥离遥测/图标外链、以本地内联 `data:image/svg+xml` 替代 Logo |
| **`scalar` (`@scalar/api-reference`)** | 默认加载 `fonts.scalar.com` 字体、开启匿名遥测并连接 `proxy.scalar.com` / Scalar Agent 服务 | 传入 `{ withDefaultFonts: false, telemetry: false, agent: { disabled: true } }`，本地拷贝 ESM `chunks/` 并清理外部字体与代理域名 |
| **`storybook` (`@storybook/react-vite`)** | 默认开启 CLI/浏览器匿名遥测；旧版主题常引用 Google Fonts `Nunito Sans`（v10.6 已自托管 `.woff2`，但仍会重复拷贝根级字体） | 在 `.storybook/main.ts` 声明 `core: { disableTelemetry: true }`，并通过 `postbuild.mjs` 扫描清零任何潜在跨源字体引用 |
| **`quarto` (Bootswatch 主题)** | `cosmo` 等内置主题在 Sass 编译期硬编码 `@import url("https://fonts.googleapis.com/...")` | 挂载自定义 SCSS 文件声明 `/*-- scss:defaults --*/ $web-font-path: false;` 并打包本地 KaTeX 资源 |
| **`quartz` v4** | `Plugin.CustomOgImages` / 排版插件默认从 Google Fonts 拉取字体 | 在 `quartz.config.ts` 的 `theme` 中显式设置 `fontOrigin: "local"` |
| **`antora` 默认 UI Bundle** | 官方 `ui-bundle.zip` 样式表内含 Google Fonts `Roboto` 引用 | 通过 `supplemental-ui/partials/head-styles.hbs` 剔除外链并注入本地 KaTeX + Mermaid 静态资产 |
| **`jupyter-book-v2` (`@myst-theme/book`)** | 静态 HTML 壳层默认插入 `fonts.googleapis.com` (`Inter`) 与 CDN 数学样式 | 在构建后置脚本剥离 Google Fonts `<link>` 标签，统一回退本地系统字体栈与同源静态资产 |
| **所有接入 KaTeX 的子站** | 若仅引入 CDN 版 `katex.min.css` 会触发 20+ 个跨域 `.woff2` 字体请求 | 统一由 Vite / Webpack 本地打包 `katex/dist/katex.min.css` 或将 `katex/dist/fonts/*.woff2` 拷入同源 `vendor/` |

---

## 5. 五维自动化实测与零外链门禁流水线（自描述基准）

为杜绝主观印象打分，本仓库通过 `scripts/` 下的自动化脚本对每个实测子模块采集客观数据并回写至 `docs/sites/<id>.json`：

1. **空缓存冷构建、产物解构与 AI 语料膨胀率（[`scripts/measure-benchmarks.mjs`](../scripts/measure-benchmarks.mjs)）**：清理框架构建缓存（`.astro`、`.next`、`.vocs`、`.docusaurus` 等）后计时执行完整生产构建，逐文件统计 HTML / JS / CSS / Wasm / Font 原始体积、Gzip 传输体积、正文页 `<script>` 标签数量，并以同源母版 Markdown（`23,288 B` / 约 `5.8K tokens`）为标尺量化整站 HTML 标记膨胀率（`agentMetrics.htmlToMdRatio`）与 `llms.txt` 原生直出能力。
2. **真实无头浏览器渲染遥测（[`scripts/measure-render-benchmarks.py`](../scripts/measure-render-benchmarks.py)）**：启动 Playwright Headless Chromium 在同源 HTTP 服务下实测首屏 FCP、正文就绪耗时（`proseReadyMs`）、站内路由切换耗时（`warmNavMs`）以及 `02-diagrams` 图表 SVG 挂载完成耗时（`diagramReadyMs`，直观暴露客户端异步绘图与 Vocs `ondine` 构建期 `0 B` JS 直出的差距）。
3. **离线全文检索与中文（CJK）/ 代码符号召回审计（[`scripts/measure-search-matrix.mjs`](../scripts/measure-search-matrix.mjs)）**：解析各框架产出的静态索引文件（Pagefind Wasm 分片、MiniSearch JSON、Lunr + `@node-rs/jieba` 预分词词元、dumi Unicode 转义异步分片、`myst.search.json` 等），实测连续中文词组、中英混排与代码标识符的真实离线召回能力（线上看板：`/observatory/?tab=search`）。
4. **GitHub 上游生命力追踪（[`scripts/fetch-github-activity.mjs`](../scripts/fetch-github-activity.mjs) + [`scripts/sync-github-tables.mjs`](../scripts/sync-github-tables.mjs)）**：通过 GitHub GraphQL API 采集 `2008–2026` 历年主分支提交数，自动同步至各站点 `.json` 与 `.md` 档案表格，用真实工程活跃度识别长青引擎与实质停更（EOL）项目。
5. **全站零外链与路由健康门禁（[`scripts/verify-zero-cdn.py`](../scripts/verify-zero-cdn.py)，`npm run verify:zero-cdn`）**：自动拉起 `preview-all.mjs` 并驱动 Playwright Headless Chromium 巡检主站六大频道（含 `/converter/` 10×10 跨方言转换器与浅/深色主题切换）及本地已构建子站，断言跨源请求数 = `0`、HTTP 4xx/5xx = `0`、未捕获 JS 异常 = `0`。

