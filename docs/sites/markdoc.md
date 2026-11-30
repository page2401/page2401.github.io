---
title: "markdoc 站点与生命周期档案 (Markdoc)"
description: "实测子模块 sites/markdoc：Stripe 开源的反 MDX“反图灵完备”静态 Schema 校验文档方言实测与治理哲学剖析"
---

# `markdoc` 站点档案（Stripe Markdoc v0.5 · 受控 Schema 方言实测）

- **子模块标识**：`markdoc`（与 `sites/markdoc`、`docs/sites/markdoc.md` 及 `markdoc.json` 严格 1:1 对应）
- **线上实测预览**：[`https://page.2401.xyz/markdoc/`](https://page.2401.xyz/markdoc/) · **独立源码仓**：[`page2401/markdoc`](https://github.com/page2401/markdoc)
- **官方网站**：[https://markdoc.dev/](https://markdoc.dev/) · **上游仓库**：[https://github.com/markdoc/markdoc](https://github.com/markdoc/markdoc)

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2022-05` 正式开源（此前已在 Stripe 内部支撑数千页金融支付 API 文档多年） |
| **活跃时间** | 2022 至今稳健维护（被 Stripe Docs、Astro `@astrojs/markdoc`、Keystatic CMS 与商业版 Redocly Realm 选为核心文档方言） |
| **治理定位** | **MDX 的哲学反面**：彻底剥夺文档作者在 `.md` 里写 `import` 与图灵完备 JS 表达式的权力，换取 100% 可静态分析的 AST |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/markdoc.json`](./markdoc.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://markdoc.dev/](https://markdoc.dev/) |
| **GitHub 源码仓库** | [markdoc/markdoc](https://github.com/markdoc/markdoc) |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/@markdoc/markdoc](https://www.npmjs.com/package/@markdoc/markdoc) |
| **分类标签 (Tags)** | `#ssg` · `#markdoc` · `#schema-validated` · `#anti-mdx` · `#stripe` · `#markdown-it` · `#shiki` · `#zero-client-js` |
| **运行时与打包器** | Node.js >= 18 · @markdoc/markdoc AST Compiler (Markdoc.parse -> validate -> transform -> renderers.html) |
| **UI 与 Markdown 引擎** | 零客户端 UI 框架绑定（支持编译期直出纯 HTML 或渲染为 React 节点树） · `markdown-it 词法底盘 + Markdoc 专属 {% tag %} 语法解析与静态 Schema 校验器` |
| **高亮与全文检索** | Shiki (构建期双主题 CSS 变量内联着色 + fence 属性解析) · 构建期导出结构化 search.json 本地全文索引 |
| **数学公式与流程图库** | 构建期 KaTeX 0.19 SSR 静态直出 (零客户端数学脚本) ； fence 节点转换为容器 + 按需加载本地 Mermaid 12.3 |
| **核心依赖库 (Core Libs)** | `@markdoc/markdoc`、`shiki`、`katex`、`mermaid`、`js-yaml` |
| **本子站实测锁定版本** | `@markdoc/markdoc@0.5.14` · `shiki@3.23.0` · `katex@0.19.1` · `mermaid@12.3.0` · `js-yaml@4.1.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **1.82 s (1,816 ms)** | **244 ms** (240 ms) | 106 ms / 1766 ms | 15.6 KB (4 请求) | 5904.9 KB (33 文件) | 5415.6 KB / **1557.8 KB** | `2` 个 | Markdoc 静态索引 (search.json) · HTML 7.29× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`markdoc/markdoc`](https://github.com/markdoc/markdoc) | `2022-05-09` | `2026-11-30` | ★ 8,535 | 212 | `2022` (96) | `@markdoc/markdoc@0.5.14` (2026-11-19) |

### GitHub 主分支历年提交活跃度表（`2022–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2022` | **96** | 100.0% | `████████████████` | 🔥 历史最高峰 |
| `2023` | **31** | 32.3% | `█████░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2024` | **5** | 5.2% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2025` | **11** | 11.5% | `██░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2026` | **69** | 71.9% | `████████████░░░░` | 🟢 高频活跃 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（`Markdoc` vs `MDX`）

1. **为什么 Stripe 坚决不用 MDX？——“反图灵完备”的企业治理哲学**：在数百位工程师与技术作者协作的超大型文档库中，MDX 允许在 `.mdx` 内随意 `import` 组件和编写内联 JS 闭包，导致文档源码与前端重构深度耦合、无法静态做全仓 AST 重构或跨端渲染（如同时渲染为 Web、CLI 手册与 LLM 语料）。Markdoc 只允许声明式的 `{% callout type="warning" %}` 标签，并通过 `Markdoc.validate(ast, schema)` 在编译期拦截任何拼写错误的属性（例如写错 `type="warn"` 立即阻断构建）。
2. **默认拦截原生 HTML（`<details>` 静默剥离安全红线）**：实测将母版 `01-annotations.md` 迁入 `@markdoc/markdoc` 时发现，出于防 XSS 与结构纯净考量，Markdoc 默认将原始 HTML 节点（如 `<details><summary>`）当作不安全内容剔除——必须显式在 `markdoc.schema.mjs` 注册受控的 `{% details summary="..." %}` 标签方能放行。
3. **围栏代码块内联属性语法**：Markdoc 支持在围栏信息串末尾直接挂载结构化标签属性（如 ```` ```ts {% title="scripts/resolve-route.ts" highlight="3,7-9" %} ````），无需像 Prism/Shiki 那样依赖非标准的字符串正则切分，所有代码块元数据同样接受 Schema 类型检查。
