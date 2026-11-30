---
title: "quarto 站点与生命周期档案 (Quarto)"
description: "实测子模块 sites/quarto：Posit 出品的 Pandoc AST 科研与数据科学出版引擎，打通 .qmd、可执行代码与公式交叉引用"
---

# `quarto` 站点档案（Quarto · 异构 Pandoc 实测站）

- **子模块路径**：`sites/quarto`（与本档案 `docs/sites/quarto.md` 及 `quarto.json` 严格 1:1 对应）
- **官方网站**：[https://quarto.org/](https://quarto.org/) · **上游仓库**：[https://github.com/quarto-dev/quarto-cli](https://github.com/quarto-dev/quarto-cli)
- **底层技术栈**：Quarto CLI (`1.11.9`) + Pandoc AST + Deno 内核 + Bootstrap 5 + KaTeX + Mermaid

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2020-10-16` 立项（继承 R Markdown 十年生态积淀） |
| **活跃时间** | 2022 正式发布 1.0 至今（累计突破 2 万次主分支提交，科研与数据科学出版新标杆） |
| **废弃 / 演进状态** | 无（高速活跃迭代中） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/quarto.json`](./quarto.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://quarto.org/](https://quarto.org/) |
| **GitHub 源码仓库** | [quarto-dev/quarto-cli](https://github.com/quarto-dev/quarto-cli) |
| **包管理仓库 (Registry)** | [https://github.com/quarto-dev/quarto-cli/releases](https://github.com/quarto-dev/quarto-cli/releases) |
| **分类标签 (Tags)** | `#ssg` · `#scientific-publishing` · `#pandoc` · `#qmd` · `#deno` · `#cross-reference` · `#jupyter` · `#latex-pdf` |
| **运行时与打包器** | Deno + Haskell Pandoc 单目录发行包 · Quarto CLI + Pandoc + Bootstrap 5 Sass |
| **UI 与 Markdown 引擎** | Bootstrap 5 + Quarto HTML Filters · `Pandoc Markdown (.qmd) + Lua Filters` |
| **高亮与全文检索** | Pandoc Skylighting · Fuse.js / Algolia (内置 search.json 离线索引) |
| **数学公式与流程图库** | KaTeX / MathJax（Pandoc 原生公式 AST 与 #eq- 交叉引用） ； 内置原生 ```{mermaid} 与 Graphviz DOT 渲染管线 |
| **核心依赖库 (Core Libs)** | `quarto`、`pandoc`、`deno`、`bootstrap`、`katex`、`mermaid` |
| **本子站实测锁定版本** | `quarto@1.11.9` · `pandoc@3.10.0` · `deno@2.9.8` · `bootstrap@5.3.1` · `katex@0.19.1` · `mermaid@11.12.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **12.80 s (12,802 ms)** | **473 ms** (436 ms) | 357 ms / 1505 ms | 448.1 KB (21 请求) | 6095.5 KB (96 文件) | 3312.7 KB / **953.4 KB** | `22` 个 | Quarto Fuse.js 静态索引 · HTML 17.71× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`quarto-dev/quarto-cli`](https://github.com/quarto-dev/quarto-cli) | `2020-09-25` | `2026-11-30` | ★ 6,224 | 20,950 | `2021` (5,369) | `v1.11.9` (2026-10-30) |

### GitHub 主分支历年提交活跃度表（`2020–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2020` | **1,154** | 21.5% | `███░░░░░░░░░░░░░` | 🟢 高频活跃 |
| `2021` | **5,369** | 100.0% | `████████████████` | 🔥 历史最高峰 |
| `2022` | **4,581** | 85.3% | `██████████████░░` | 🟢 高频活跃 |
| `2023` | **4,402** | 82.0% | `█████████████░░░` | 🟢 高频活跃 |
| `2024` | **2,622** | 48.8% | `████████░░░░░░░░` | 🟢 高频活跃 |
| `2025` | **1,883** | 35.1% | `██████░░░░░░░░░░` | 🟢 高频活跃 |
| `2026` | **939** | 17.5% | `███░░░░░░░░░░░░░` | 🟢 高频活跃 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界

1. **超越普通 Markdown 的 Pandoc 统一语法（`.qmd`）**：原生统一了 `:::{.callout-warning collapse="true"}` 折叠提示框、`:::{.panel-tabset}` 多语言代码标签组、`$$...$$ {#eq-id}` 公式编号与 `@eq-id` 跨章节学术引用。
2. **一份源码横跨网页、PDF 与学术期刊**：依托内置 Haskell Pandoc 与 Typst / LaTeX 管线，无需重写语法即可将同一套 `.qmd` 编译为静态网站、PDF 论文与 Word 报告。
3. **单目录自包含发行包与 Bootswatch 默认外链字体陷阱**：内置 Deno 运行时、Pandoc 二进制与 Bootstrap 5 主题虽免去了 `node_modules` 依赖地狱，但需注意两点实测细节：① Quarto 内置的 `cosmo` 等 Bootswatch 主题在 Sass 编译期默认向 CSS 注入 `fonts.googleapis.com`（`Source Sans Pro`），离线或区域无障碍部署时必须挂载自定义 SCSS 覆写 `$web-font-path: false` 并声明 `html-math-method: katex` 本地资源路径；② 页面默认注入 20 余个 Bootstrap / Quarto 交互脚本，静态体积重于 Go / Rust 纯粹派生成器。

