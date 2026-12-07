---
title: "jupyter-book-v2 站点与生命周期档案 (Jupyter Book v2 · mystmd)"
description: "实测子模块 sites/jupyter-book-v2：彻底脱离 Python Sphinx、基于 Node.js TypeScript mystmd AST 与 React 主题重构的第二代科研出版引擎"
---

# `jupyter-book-v2` 站点档案（Jupyter Book v2 · `mystmd` 断代重构实测站）

- **子模块路径**：`sites/jupyter-book-v2`（与本档案 `docs/sites/jupyter-book-v2.md` 及 `jupyter-book-v2.json` 严格 1:1 对应）
- **官方网站**：[https://jupyterbook.org/](https://jupyterbook.org/) · **核心引擎仓库**：[https://github.com/jupyter-book/mystmd](https://github.com/jupyter-book/mystmd)
- **底层技术栈**：`jupyter-book@2.2.0` + `mystmd@1.14.0` + `@myst-theme/book` (React + Tailwind CSS) + KaTeX + Mermaid

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `mystmd` 引擎立项于 `2020-07-21`；`2025` 正式发布 Jupyter Book 2.0 |
| **活跃时间** | 2024–至今高频迭代（Executable Books / Curvenote 联合主导的新一代科学交互出版底座） |
| **废弃 / 演进状态** | 无（全面接替 v1 Sphinx 架构，成为官方主推主力分支） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/jupyter-book-v2.json`](./jupyter-book-v2.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-12-07`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://jupyterbook.org/](https://jupyterbook.org/) |
| **GitHub 源码仓库** | [jupyter-book/mystmd](https://github.com/jupyter-book/mystmd)（协同仓库：[jupyter-book/jupyter-book](https://github.com/jupyter-book/jupyter-book)） |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/jupyter-book](https://www.npmjs.com/package/jupyter-book) |
| **分类标签 (Tags)** | `#ssg` · `#jupyter` · `#myst-markdown` · `#scientific-publishing` · `#react` · `#cross-reference` · `#myst-yml` · `#latex-pdf` |
| **运行时与打包器** | Node.js >= 18 (亦提供 pip 壳层封装自动调用 Node CLI) · mystmd CLI + @myst-theme/book (React Router / Remix 静态导出) |
| **UI 与 Markdown 引擎** | React 18 + Tailwind CSS + Radix UI (@myst-theme) · `myst-parser (TypeScript Unified / MyST Spec AST，非 Python Docutils)` |
| **高亮与全文检索** | Shiki · MyST 内置静态全文检索索引 (myst-search.json + MiniSearch/Fuse) |
| **数学公式与流程图库** | KaTeX (构建期 AST 校验 + 悬停公式交叉引用卡片) ； 原生内置 Mermaid 代码块与指令渲染 |
| **核心依赖库 (Core Libs)** | `jupyter-book`、`mystmd`、`@myst-theme/book`、`react`、`katex`、`mermaid` |
| **本子站实测锁定版本** | `jupyter-book@2.2.0` · `mystmd@1.14.0` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **4.41 s (4,410 ms)** | **579 ms** (464 ms) | 544 ms / 900 ms | 710.5 KB (25 请求) | 26100.8 KB (648 文件) | 23622.1 KB / **7091.0 KB** | `11` 个 | MyST 静态索引 (myst.search.json) · HTML 30.97× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`jupyter-book/mystmd`](https://github.com/jupyter-book/mystmd) | `2020-07-21` | `2026-12-03` | ★ 539 | 4,055 | `2022` (2,115) | `mystmd@1.15.0` (2026-12-01) |
| [`jupyter-book/jupyter-book`](https://github.com/jupyter-book/jupyter-book) | `2018-06-14` | `2026-11-25` | ★ 4,297 | 217 | `2025` (95) | `v2.2.0` (2026-11-25) |

### GitHub 双仓库协同历年提交活跃度表（`2018–2026`）

| 年份 | `jupyter-book/mystmd` | `jupyter-book/jupyter-book` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | :--- |
| `2018` | — | 0 | **0** | `░░░░░░░░░░░░░░░░` |
| `2019` | — | 0 | **0** | `░░░░░░░░░░░░░░░░` |
| `2020` | 40 | 0 | **40** | `█░░░░░░░░░░░░░░░` |
| `2021` | 143 | 0 | **143** | `█░░░░░░░░░░░░░░░` |
| `2022` | 2,115 | 0 | **2,115** | `████████████████` |
| `2023` | 774 | 0 | **774** | `██████░░░░░░░░░░` |
| `2024` | 441 | 70 | **511** | `████░░░░░░░░░░░░` |
| `2025` | 333 | 95 | **428** | `███░░░░░░░░░░░░░` |
| `2026` | 209 | 52 | **261** | `██░░░░░░░░░░░░░░` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与 v1 -> v2 架构跃迁

1. **从 Python Docutils 到 TypeScript MyST AST 的彻底重写**：Jupyter Book v2 不再把 Markdown 翻译成 reStructuredText / Docutils 节点喂给 Sphinx，而是用 TypeScript 原生实现了统一的 **MyST Specification AST**，单一 `myst.yml` 即可取代 v1 分裂的 `_config.yml` + `_toc.yml`。
2. **现代交互式学术阅读体验（Hover Cross-Reference Popovers）**：每个章节、公式（`#eq-...`）、图表与代码清单均编译为结构化 JSON 数据载荷（`.json`），读者将鼠标悬停在交叉引用链接上即可直接弹出公式或段落浮窗预览，无需跳离当前阅读上下文。
3. **实测发现：纯静态导出（`--html`）的三处路由与零外链细节**：
   - **自动剥离文件名数字排序前缀**：`mystmd` 在生成路由 Slug 时会强制抹除文件名前导序号（例如物理文件 `01-annotations.md` 输出路由固定为 `/annotations/` 而非 `/01-annotations/`），跨框架基准评测与反向代理映射时必须留意；
   - **检索索引命名与体积特征**：构建期产出的离线全文索引文件名为点号分隔的 `myst.search.json`（而非早期文档提及的连字符 `myst-search.json`），且因整站携带 React / Remix 与科学计算交互组件，JS 原始体积达 `23.6 MB`（Gzip `7.09 MB`）；
   - **主题默认外链字体清理**：`@myst-theme/book` 静态模板默认内嵌 `fonts.googleapis.com`（`Inter`）样式表链接，遵循 `strictZeroCdn` 发布时须在构建后置脚本剥离外链字体标签以确保全区域离线秒开。

