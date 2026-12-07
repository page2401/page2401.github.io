---
title: "shiroa 站点与生命周期档案 (Shiroa · Typst)"
description: "实测子模块 sites/shiroa：基于 Rust 新一代排版引擎 Typst (*.typ) 的在线电子书生成器，实测零反斜杠数学公式与函数化提示框"
---

# `shiroa` 站点档案（Shiroa · 纯正 Typst 在线书实测站）

- **子模块路径**：`sites/shiroa`（与本档案 `docs/sites/shiroa.md` 及 `shiroa.json` 严格 1:1 对应）
- **官方网站**：[https://myriad-dreamin.github.io/shiroa/](https://myriad-dreamin.github.io/shiroa/) · **核心引擎**：[Myriad-Dreamin/shiroa](https://github.com/Myriad-Dreamin/shiroa) + [typst/typst](https://github.com/typst/typst)
- **底层技术栈**：`shiroa@0.4.0-rc2` (Rust 单二进制) + Typst `0.15` HTML Target + Syntect 语法高亮 + Elasticlunr + 本地 Mermaid 12.3

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | Typst 开源于 `2023-03`（现超 ★ 57k Stars）；Shiroa（云笺）立项于 `2023-08-22` |
| **活跃时间** | 2024–至今持续活跃（由 Tinymist 作者维护，打通 Typst 静态 HTML 与动态分页双模网页出版） |
| **废弃 / 演进状态** | 无（随 Typst 原生 `html.elem` 与 `static-html` 能力演进日益成熟） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/shiroa.json`](./shiroa.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-12-07`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://myriad-dreamin.github.io/shiroa/](https://myriad-dreamin.github.io/shiroa/) |
| **GitHub 源码仓库** | [Myriad-Dreamin/shiroa](https://github.com/Myriad-Dreamin/shiroa)（协同仓库：[typst/typst](https://github.com/typst/typst)） |
| **包管理仓库 (Registry)** | [https://crates.io/crates/shiroa](https://crates.io/crates/shiroa) |
| **分类标签 (Tags)** | `#ssg` · `#rust` · `#typst` · `#single-binary` · `#scientific-publishing` · `#ebook` · `#strict-grammar` |
| **运行时与打包器** | Rust Single Binary (内嵌 Typst 编译器内核) · shiroa CLI (--mode static-html 静态编译) |
| **UI 与 Markdown 引擎** | mdBook 衍生静态壳层 (Handlebars + Vanilla JS) · `Typst Compiler (纯正 *.typ 图灵完备标记与脚本语言，非 Markdown)` |
| **高亮与全文检索** | Typst Syntect (Rust 词法语法着色) · Elasticlunr 静态离线索引 (searchindex.js) |
| **数学公式与流程图库** | Typst 原生数学排版引擎（零 LaTeX 反斜杠语法，编译期直出高精度内联 SVG） ； Typst html.elem 桥接本地 Mermaid 12.3 |
| **核心依赖库 (Core Libs)** | `shiroa`、`typst`、`syntect`、`elasticlunr`、`mermaid` |
| **本子站实测锁定版本** | `shiroa@0.4.0-rc2` · `typst@0.15.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **4.44 s (4,438 ms)** | **265 ms** (168 ms) | 138 ms / 1753 ms | 67.6 KB (5 请求) | 8186.3 KB (17 文件) | 5715.8 KB / **1616.3 KB** | `7` 个 | Elasticlunr 静态索引 · HTML 61.33× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`Myriad-Dreamin/shiroa`](https://github.com/Myriad-Dreamin/shiroa) | `2023-05-06` | `2026-10-08` | ★ 674 | 333 | `2023` (146) | `v0.3.0` (2025-03-06) |
| [`typst/typst`](https://github.com/typst/typst) | `2019-09-24` | `2026-12-07` | ★ 57,803 | 5,013 | `2023` (1,284) | `v0.15.1` (2026-07-17) |

### GitHub 双仓库协同历年提交活跃度表（`2019–2026`）

| 年份 | `Myriad-Dreamin/shiroa` | `typst/typst` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | :--- |
| `2019` | — | 178 | **178** | `██░░░░░░░░░░░░░░` |
| `2020` | — | 239 | **239** | `███░░░░░░░░░░░░░` |
| `2021` | — | 511 | **511** | `██████░░░░░░░░░░` |
| `2022` | — | 449 | **449** | `█████░░░░░░░░░░░` |
| `2023` | 146 | 1,284 | **1,430** | `████████████████` |
| `2024` | 51 | 835 | **886** | `██████████░░░░░░` |
| `2025` | 114 | 762 | **876** | `██████████░░░░░░` |
| `2026` | 22 | 755 | **777** | `█████████░░░░░░░` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（自描述）

1. **彻底告别 LaTeX 反斜杠地狱，并以 `--mode static-html` 创下极低首屏传输记录（`67.6 KB` / `5` 请求 / `168 ms` FCP）**：在 Markdown 各派系还在为多行公式换行符 `\\` 被解析器吞噬或花括号 `{}` 触发模板报错而打补丁时，Typst 语言层原生设计了零反斜杠数学语法（如 `integral_(-infinity)^(+infinity)`、`mat(delim: "[")`、`<eq-id>` 与 `@eq-id` 引用）。在 `--mode static-html` 模式下，正文散文编译为语义化原生 HTML，复杂公式在 Rust 编译期直接输出为深浅双色自适应的内联矢量 `<svg>`（客户端数学 JS 与 Webfont 请求严格为 `0`），配合仅在 `02-diagrams.html` 按需挂载的本地 `mermaid@12.3.0`，单页 Gzip 总传输仅 `67.6 KB`。
2. **实测发现一：用十几行 `#let` 纯函数 + `@preview/zebraw:0.6.1` 终结插件碎片化**：无需安装任何 Node.js 插件，直接在 `templates/` 中用强类型 Typst 函数即可定义 `#callout`、`#details-box`（底层调用 Typst 0.15 `html.elem("details")`）与多语言纯 CSS `#code-tabs`；搭配内置 Rust `syntect` 词法器与纯 Typst 包 `@preview/zebraw:0.6.1`，编译期直出带文件名顶栏、`hl: (3, 7, 8, 9)` 行聚焦及保留语法着色的行级 Diff。
3. **实测发现二：无头 Linux CI 容器编译矢量公式帧的系统字体契约**：由于 Typst 将块级数学公式渲染为精确度量的内联 `<svg>`（`html.frame`），若公式中包含中文注释或特殊数学符号，构建宿主必须预装完备的开源中文字体（如 Ubuntu `fonts-noto-cjk`）与内置数学字体，否则编译期度量阶段会出现字形缺失回退；同时既有 `.md` 迁入需完整改写为 `*.typ` 语法（`=` 标题、`*粗体*`、`#link`）。

