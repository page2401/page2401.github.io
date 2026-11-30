---
title: "hakyll 站点与生命周期档案 (Hakyll)"
description: "实测子模块 sites/hakyll：纯函数式 Haskell Monad EDSL 静态网站编译器 Hakyll v4.16 与原生 Pandoc 库集成实测"
---

# `hakyll` 站点档案（Haskell `Hakyll` v4.16 · 纯函数式 EDSL 编译器实测）

- **子模块标识**：`hakyll`（与 `sites/hakyll`、`docs/sites/hakyll.md` 及 `hakyll.json` 严格 1:1 对应）
- **线上实测预览**：[`https://page.2401.xyz/hakyll/`](https://page.2401.xyz/hakyll/) · **独立源码仓**：[`page2401/hakyll`](https://github.com/page2401/hakyll)
- **官方网站**：[https://jaspervdj.be/hakyll/](https://jaspervdj.be/hakyll/) · **上游仓库**：[https://github.com/jaspervdj/hakyll](https://github.com/jaspervdj/hakyll)

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2009-11` 诞生（仅晚于 Jekyll 一年，早于 Hugo、Hexo、MkDocs 等几乎所有现代 SSG） |
| **活跃时间** | 2009 至今长青维护（编程语言理论 PL、形式化验证、计算机科学教授与函数式极客群体中最具代表性的个人知识库与课程文档引擎） |
| **生态同源优势** | 由于宇宙级文档转换器 **Pandoc** 本身即用 Haskell 编写，Hakyll 是极少数无需启动外部子进程、直接在内存中调用 `Text.Pandoc` AST 函数的静态生成器 |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/hakyll.json`](./hakyll.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://jaspervdj.be/hakyll/](https://jaspervdj.be/hakyll/) |
| **GitHub 源码仓库** | [jaspervdj/hakyll](https://github.com/jaspervdj/hakyll)（协同仓库：[jgm/pandoc](https://github.com/jgm/pandoc)） |
| **包管理仓库 (Registry)** | [https://hackage.haskell.org/package/hakyll](https://hackage.haskell.org/package/hakyll) |
| **分类标签 (Tags)** | `#ssg` · `#haskell` · `#functional` · `#pandoc` · `#edsl` · `#skylighting` · `#single-binary` · `#academic` |
| **运行时与打包器** | GHC 9.4 编译产出的原生机器码可执行程序 (.bin/site) · Hakyll Rules / Compiler Monad 增量依赖图引擎 |
| **UI 与 Markdown 引擎** | 无客户端框架（Hakyll `$for(...)` / `$if(...)` 纯正模板 + 原生 CSS） · `原生链接 Haskell `pandoc` 库 (Text.Pandoc AST 内存直调，零子进程开销)` |
| **高亮与全文检索** | Skylighting (Pandoc 官方 KDE Kate XML 词法静态高亮库) · site.hs 中通过 `create ["search_index.json"]` Monad 规则编译期汇总全文索引 |
| **数学公式与流程图库** | Pandoc `Ext_tex_math_dollars` + 本地 KaTeX 0.19 ； 本地 Mermaid 12.3 图表渲染 |
| **核心依赖库 (Core Libs)** | `hakyll`、`ghc`、`pandoc`、`skylighting`、`katex`、`mermaid` |
| **本子站实测锁定版本** | `hakyll@4.16.2.0` · `ghc@9.4.7` · `pandoc@3.1.3` · `skylighting@0.13.4.1` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **1.52 s (1,519 ms)** | **868 ms** (404 ms) | 89 ms / 1720 ms | 1654.6 KB (8 请求) | 6068.5 KB (36 文件) | 5687.3 KB / **1634.1 KB** | `4` 个 | Hakyll Rules 静态索引 · HTML 2.96× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`jaspervdj/hakyll`](https://github.com/jaspervdj/hakyll) | `2009-12-02` | `2026-11-17` | ★ 2,878 | 2,134 | `2011` (359) | — |
| [`jgm/pandoc`](https://github.com/jgm/pandoc) | `2010-03-20` | `2026-11-30` | ★ 47,139 | 19,934 | `2017` (2,142) | `3.14` (2026-11-12) |

### GitHub 双仓库协同历年提交活跃度表（`2009–2026`）

| 年份 | `jaspervdj/hakyll` | `jgm/pandoc` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | :--- |
| `2009` | 67 | — | **308** | `██░░░░░░░░░░░░░░` |
| `2010` | 322 | 530 | **852** | `██████░░░░░░░░░░` |
| `2011` | 359 | 673 | **1,032** | `███████░░░░░░░░░` |
| `2012` | 228 | 997 | **1,225** | `█████████░░░░░░░` |
| `2013` | 284 | 991 | **1,275** | `█████████░░░░░░░` |
| `2014` | 161 | 1,258 | **1,419** | `██████████░░░░░░` |
| `2015` | 88 | 1,203 | **1,291** | `█████████░░░░░░░` |
| `2016` | 166 | 912 | **1,078** | `████████░░░░░░░░` |
| `2017` | 73 | 2,142 | **2,215** | `████████████████` |
| `2018` | 50 | 1,726 | **1,776** | `█████████████░░░` |
| `2019` | 42 | 1,135 | **1,177** | `█████████░░░░░░░` |
| `2020` | 52 | 917 | **969** | `███████░░░░░░░░░` |
| `2021` | 62 | 1,101 | **1,163** | `████████░░░░░░░░` |
| `2022` | 32 | 1,133 | **1,165** | `████████░░░░░░░░` |
| `2023` | 42 | 917 | **959** | `███████░░░░░░░░░` |
| `2024` | 48 | 831 | **879** | `██████░░░░░░░░░░` |
| `2025` | 35 | 729 | **764** | `██████░░░░░░░░░░` |
| `2026` | 23 | 1,276 | **1,299** | `█████████░░░░░░░` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（`Hakyll` vs `Quarto` / 配置驱动型 SSG）

1. **消灭配置文件的 Monad 嵌入式领域特定语言（EDSL）**：主流 SSG 都在纠结用 YAML、TOML 还是 TypeScript 写配置，而 Hakyll 本身是一个 Haskell 库——开发者编写 `site.hs`（使用 `Rules ()` 与 `Compiler a` Monad），由 GHC 编译为原生二进制可执行文件 `.bin/site`。任何路由重写、快照汇总（如纯 Haskell 编写的 `search_index.json` 生成规则）都在编译期享受静态类型安全保障，编译后全站生成仅耗时约百毫秒级。
2. **招牌 `relativizeUrls` 纯函数子路径免疫**：多数学术与现代 SSG 一旦部署到 `/hakyll/` 二级子路径，就必须在配置里硬编码 `base: '/hakyll/'`；而 Hakyll 内置经典的 `>>= relativizeUrls` 编译器组合子，自动根据当前 HTML 所在目录深度将 `/assets/...` 精确改写为 `./assets/...` 或 `../../assets/...`，一套产物可任意放置于根路径、二级路径甚至本地 `file://` 双击浏览。
3. **Pandoc 版本代差与 GFM Alerts 边界观察**：与捆绑最新 Pandoc 3.10 的 `Quarto` 对照，发行版长青构建下的 Pandoc 3.1 原生支持 Fenced Divs（`::: {.callout}`）、`$...$` 公式与 Skylighting 行号高亮（```` ``` {.ts .numberLines} ````），但 GitHub `> [!NOTE]` 警报扩展（`Ext_alerts`）直到 Pandoc 3.2 才引入——在 `site.hs` 中既可直观看见这一版本演进边界，也能仅用十余行 Pandoc AST 映射函数轻松定制任意语法。
