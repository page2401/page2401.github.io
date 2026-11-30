---
title: "00. 基准母版总览 (Master GFM Suite)"
description: "page2401.github.io 静态网站对比平台的标准 CommonMark / GitHub Flavored Markdown 原始母版文档。"
---

# 静态网站生成基准母版（Canonical Master `*.md`）

本目录（`page2401.github.io/docs/`）存放全站所有测试章节的**唯一原始母版（Single Source of Truth）**。母版严格使用不绑定任何特定生成器的 **标准 GitHub Flavored Markdown（GFM）+ LaTeX 数学语法 + Mermaid 代码块** 编写。

全部 **43 座跨语言独立版本子模块仓库**（涵盖 Node.js / Vue / React / Svelte 5、Rust、Go、Python、Julia、Haskell、Deno 2、Ruby 三代、Markdoc Schema、Pandoc `.qmd`、AsciiDoc `*.adoc`、纯正 Typst `*.typ` 与 OpenAPI 3.1 `scalar`/`redoc`，详见 [`sites/`](./sites/index.md) 全景 46 款档案）中的文档均由本母版**派生适配（Derived）**而来——凡是子模块与本母版存在差异的行，即为该框架特定大版本所要求的**方言妥协、元数据侵入或异构重写成本**。

## 母版导览、工程规范与五大标准测试章节

| 章节路径 | 测试维度 | 母版采用的中立标准语法 | 43 座子模块派生与实测揭示的核心工程差异 |
| :--- | :--- | :--- | :--- |
| [`00-dialects.md`](./00-dialects.md) | **导览：Markdown 方言谱系** | 梳理 CommonMark → GFM → Vue SFC / MDX / Markdoc Schema / Svelte 5 / Pandoc / Julia / AsciiDoc / Typst 演进脉络 | 自描述为什么同为文档源码却存在语法壁垒、AST 插件抢占与模板花括号冲突 |
| [`sites/`](./sites/index.md) | **档案：1:1 站点元数据 JSON 与活跃度** | 每个 `<id>` 独立维护 `<id>.json`（含 `benchmark`、`viewRender`、`searchAudit` 与 `github` 节点）及 `<id>.md` | 客观量化 43 座实测子站 + 3 款商业云 SaaS 平台（`gitbook` / `mintlify` / `fern`）的生命周期与实测指标 |
| [`benchmark-spec.md`](./benchmark-spec.md) | **规范：子模块接入与 `strictZeroCdn` 红线** | 定义六篇章节契约、`main`/`page` 双分支隔离、**零外部 CDN / 零 Google Fonts** 铁律与四维审计脚本 | 记录各框架隐藏外链（`Documenter.jl` cdnjs、Redoc OTel、Google Fonts、`unpkg`、`api.github.com`）的标准阻断与本地化方案 |
| [`01-annotations.md`](./01-annotations.md) | 专属标注与元数据 | 基础 YAML `title`/`description`、GFM `> [!NOTE]` 五类警报、原生 `<details>` | Markdoc 强制 `{% callout %}` Schema 校验并拦截裸 `<details>`；Starlight/Vocs 用 `:::caution[标题]`；MkDocs/Zensical/Documenter.jl 用 `!!!`；Typst 用 `#callout` |
| [`02-diagrams.md`](./02-diagrams.md) | 流程图与时序图 | 标准围栏代码块 ```` ```mermaid ````（含 `flowchart`、`sequenceDiagram`、`stateDiagram-v2`） | 42 座子站需客户端加载 `mermaid.min.js`；唯 **Vocs 内置 Rust Wasm `ondine` 构建期直出内联 `<svg>`（客户端图表 JS 为 `0 B`）** |
| [`03-math.md`](./03-math.md) | 数学公式排版 | 标准行内 `$...$`、块级 `$$...$$`（含 `aligned`、`bmatrix`、`cases`）及字面量 `\$` 转义 | 检验 MathJax 3、KaTeX SSR、**Storybook MDX 双阶段 Acorn 花括号冲突**、**Julia 双反引号 `` ``...`` `` 公式** 以及 **Typst 零反斜杠矢量公式** |
| [`04-directory/`](./04-directory/index.md) | 目录结构与路由取舍 | `04-directory/index.md` + `nested/` 两篇子文档 | Storybook `<Meta title>` 虚拟化目录；Hakyll `site.hs` Monad 路由 + `relativizeUrls`；Ruby 从 Jekyll 根混居演进至 Bridgetown `src/`；Shiroa `book.typ` |
| [`05-code-blocks.md`](./05-code-blocks.md) | 高阶代码块与语法高亮 | 标准围栏 ```` ```ts ```` / ```` ```diff ```` 与顺序命令组 | Shiki / Twoslash、`dumi` ↔ `storybook` `<Canvas>` 组件沙盒双雄、Markdoc 围栏标签属性、Haskell Skylighting、Cobalt/Shiroa `syntect` |

