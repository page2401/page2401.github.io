---
title: "00. 基准母版总览 (Master GFM Suite)"
description: "page2401.github.io 静态网站对比平台的标准 CommonMark / GitHub Flavored Markdown 原始母版文档。"
---

# 静态网站生成基准母版（Canonical Master `*.md`）

本目录（`page2401.github.io/docs/`）存放全站所有测试章节的**唯一原始母版（Single Source of Truth）**。母版严格使用不绑定任何特定生成器的 **标准 GitHub Flavored Markdown（GFM）+ LaTeX 数学语法 + Mermaid 代码块** 编写。

全部 **34 座跨语言独立版本子模块仓库**（涵盖 Node.js / Vue / React / Svelte 5、Rust、Go、Python、Deno 2、Ruby、Pandoc `.qmd`、AsciiDoc `*.adoc` 与纯正 Typst `*.typ`，详见 [`sites/`](./sites/index.md) 全景 36 款档案）中的文档均由本母版**派生适配（Derived）**而来——凡是子模块与本母版存在差异的行，即为该框架特定大版本所要求的**方言妥协、元数据侵入或异构重写成本**。

## 母版导览、工程规范与五大标准测试章节

| 章节路径 | 测试维度 | 母版采用的中立标准语法 | 34 座子模块派生与实测揭示的核心工程差异 |
| :--- | :--- | :--- | :--- |
| [`00-dialects.md`](./00-dialects.md) | **导览：Markdown 方言谱系** | 梳理 CommonMark → GFM → Vue SFC / MDX / Svelte 5 Runes / Pandoc / MyST / AsciiDoc / Typst 演进脉络 | 自描述为什么同为文档源码却存在语法壁垒、AST 插件抢占与模板花括号冲突 |
| [`sites/`](./sites/index.md) | **档案：1:1 站点元数据 JSON 与活跃度** | 每个 `<id>` 独立维护 `<id>.json`（含 `benchmark`、`viewRender`、`searchAudit` 与 `github` 节点）及 `<id>.md` | 客观量化 34 座实测子站 + 2 款云端 SaaS（`gitbook` / `mintlify`）的构建、渲染与历年提交曲线 |
| [`benchmark-spec.md`](./benchmark-spec.md) | **规范：子模块接入与 `strictZeroCdn` 红线** | 定义六篇章节契约、`main`/`page` 双分支隔离、**零外部 CDN / 零 Google Fonts** 铁律与四维审计脚本 | 记录各框架隐藏外链（Google Fonts、`unpkg`、`api.github.com`）的标准阻断与本地化方案 |
| [`01-annotations.md`](./01-annotations.md) | 专属标注与元数据 | 基础 YAML `title`/`description`、GFM `> [!NOTE]` 五类警报、原生 `<details>` | VitePress 派生 `::: tip`；Starlight/SveltePress/Vocs 用 `:::caution[标题]`；Zensical 开启 `callouts = true` 原生打通 GFM Alerts；Typst 用 `#callout` 纯函数 |
| [`02-diagrams.md`](./02-diagrams.md) | 流程图与时序图 | 标准围栏代码块 ```` ```mermaid ````（含 `flowchart`、`sequenceDiagram`、`stateDiagram-v2`） | 多数框架需客户端加载 `mermaid.min.js`（v10–v12）；唯 **Vocs 内置 Rust Wasm `ondine` 构建期直出内联 `<svg>`（客户端图表 JS 为 `0 B`）** |
| [`03-math.md`](./03-math.md) | 数学公式排版 | 标准行内 `$...$`、块级 `$$...$$`（含 `aligned`、`bmatrix`、`cases`）及字面量 `\$` 转义 | 检验 MathJax 3 SVG、KaTeX HTML+本地 WOFF2、**Shiki 抢占 `language-math` 围栏**、**Svelte 5 花括号转义**以及 **Typst 零反斜杠原生矢量公式** |
| [`04-directory/`](./04-directory/index.md) | 目录结构与路由取舍 | `04-directory/index.md` + `nested/` 两篇子文档 | VuePress 用 `README.md`；SveltePress 强制 `+page.md` 独占文件夹；Jupyter Book v2 自动剥离 `01-` 序号前缀；Antora 四层多仓结构；Shiroa `book.typ` 强契约 |
| [`05-code-blocks.md`](./05-code-blocks.md) | 高阶代码块与语法高亮 | 标准围栏 ```` ```ts ```` / ```` ```diff ```` 与顺序命令组 | Shiki / `@vocs/twoslash-rust`、dumi 默认交互沙盒（静态须加 `| pure`）、SveltePress `svelte live`、Typst `syntect` + `zebraw`、AsciiDoc `<1>` 气泡标注 |

