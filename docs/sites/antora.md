---
title: "antora 站点与生命周期档案 (Antora AsciiDoc)"
description: "实测子模块 sites/antora：彻底跳出 Markdown 方言碎片化的企业级多仓库文档标杆，基于标准 AsciiDoc (*.adoc)"
---

# `antora` 站点档案（Antora · AsciiDoc 企业多仓实测站）

- **子模块路径**：`sites/antora`（与本档案 `docs/sites/antora.md` 及 `antora.json` 严格 1:1 对应）
- **官方网站**：[https://antora.org/](https://antora.org/) · **引擎仓库**：[https://github.com/asciidoctor/asciidoctor.js](https://github.com/asciidoctor/asciidoctor.js)
- **底层技术栈**：`@antora/site-generator` + `Asciidoctor.js` + Handlebars 静态模板 + `@antora/lunr-extension`

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | Asciidoctor 始于 `2013-02`；Antora 1.0 发布于 `2018-04` |
| **活跃时间** | 2018 至今（Fedora、Spring、Couchbase、Apache Camel 等超大型多仓软件文档基石） |
| **废弃 / 演进状态** | 无（稳定演进，核心源码托管于 GitLab `antora/antora`） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/antora.json`](./antora.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://antora.org/](https://antora.org/) |
| **GitHub 源码仓库** | [asciidoctor/asciidoctor.js](https://github.com/asciidoctor/asciidoctor.js)（协同仓库：[asciidoctor/asciidoctor](https://github.com/asciidoctor/asciidoctor)） |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/@antora/site-generator](https://www.npmjs.com/package/@antora/site-generator) |
| **分类标签 (Tags)** | `#ssg` · `#asciidoc` · `#enterprise-docs` · `#multi-repo` · `#nodejs` · `#xref` · `#strict-grammar` |
| **运行时与打包器** | Node.js >= 18 (核心仓托管于 GitLab antora/antora) · @antora/site-generator + Handlebars UI Bundle |
| **UI 与 Markdown 引擎** | Handlebars 静态模板（零前端框架运行时锁定） · `Asciidoctor.js (纯正 AsciiDoc *.adoc 语法规范，非 Markdown)` |
| **高亮与全文检索** | Highlight.js + AsciiDoc <1> 代码行号气泡标注 · @antora/lunr-extension (内置多语言 Lunr 离线索引) |
| **数学公式与流程图库** | AsciiDoc :stem: latexmath + KaTeX / MathJax ； AsciiDoc [mermaid] 文本块 + Mermaid |
| **核心依赖库 (Core Libs)** | `@antora/cli`、`@antora/site-generator`、`asciidoctor`、`@antora/lunr-extension`、`highlight.js` |
| **本子站实测锁定版本** | `@antora/site-generator@3.2.3` · `@antora/cli@3.2.3` · `asciidoctor@2.2.8` · `@antora/lunr-extension@1.0.0-alpha.13` · `@node-rs/jieba@2.0.4` · `highlight.js@11.12.0` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **8.24 s (8,244 ms)** | **951 ms** (528 ms) | 336 ms / 1842 ms | 1818.0 KB (23 请求) | 7493.9 KB (106 文件) | 5967.4 KB / **1709.1 KB** | `11` 个 | Antora Lunr 静态索引 · HTML 6.73× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`asciidoctor/asciidoctor.js`](https://github.com/asciidoctor/asciidoctor.js) | `2013-05-19` | `2026-11-17` | ★ 807 | 1,833 | `2026` (342) | `v4.3.0` (2026-11-17) |
| [`asciidoctor/asciidoctor`](https://github.com/asciidoctor/asciidoctor) | `2012-06-01` | `2026-11-28` | ★ 5,228 | 5,918 | `2013` (1,065) | `v2.0.26` (2025-10-24) |

### GitHub 双仓库协同历年提交活跃度表（`2012–2026`）

| 年份 | `asciidoctor/asciidoctor.js` | `asciidoctor/asciidoctor` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | :--- |
| `2012` | — | 343 | **343** | `█████░░░░░░░░░░░` |
| `2013` | 37 | 1,065 | **1,102** | `████████████████` |
| `2014` | 111 | 618 | **729** | `███████████░░░░░` |
| `2015` | 64 | 237 | **301** | `████░░░░░░░░░░░░` |
| `2016` | 175 | 237 | **412** | `██████░░░░░░░░░░` |
| `2017` | 148 | 721 | **869** | `█████████████░░░` |
| `2018` | 179 | 565 | **744** | `███████████░░░░░` |
| `2019` | 122 | 671 | **793** | `████████████░░░░` |
| `2020` | 338 | 224 | **562** | `████████░░░░░░░░` |
| `2021` | 208 | 610 | **818** | `████████████░░░░` |
| `2022` | 55 | 176 | **231** | `███░░░░░░░░░░░░░` |
| `2023` | 37 | 139 | **176** | `███░░░░░░░░░░░░░` |
| `2024` | 12 | 76 | **88** | `█░░░░░░░░░░░░░░░` |
| `2025` | 5 | 105 | **110** | `██░░░░░░░░░░░░░░` |
| `2026` | 342 | 131 | **473** | `███████░░░░░░░░░` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界

1. **彻底终结 Markdown 方言碎片化**：AsciiDoc 在语言规范层原生内置五类警示块（`[NOTE]` / `[TIP]` / `[IMPORTANT]` / `[WARNING]` / `[CAUTION]`）、`[%collapsible]` 折叠块、`<1>` 代码行号气泡标注、跨行合并表格与 `include::` 文件片段复用，零三方补丁冲突。
2. **严格的四层多仓库工程拓扑**：强制采用 `antora-playbook.yml` + `antora.yml` + `modules/ROOT/pages/*.adoc` + `nav.adoc` 架构，搭配 `xref:04-directory/nested/01-order-and-url.adoc[]` 强语义交叉引用，专为跨十余个 Git 仓库、多版本并行的企业文档而生。
3. **实测工程细节（`@node-rs/jieba` 构建期预分词与 UI Bundle 零外链改造）**：① 启用 `@antora/lunr-extension` 并配置 `languages: [en, zh]` + `@node-rs/jieba` 后，中文词条会在构建期直接预切分为离散词元（如 `["数学公式"`）写入 `search-index.js`，无需向浏览器下发沉重的中文分词词典即可实现精准 CJK 离线召回；② 官方默认 `ui-bundle.zip` 内含 Google Fonts（`Roboto`）外链引用，遵循 `strictZeroCdn` 部署时需通过 `supplemental-ui` 覆写 `head-styles.hbs` 与本地 KaTeX / Mermaid 静态资源；③ 既有 `.md` 迁入须完整重写为 `.adoc` 语法。

