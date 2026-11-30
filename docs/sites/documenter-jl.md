---
title: "documenter-jl 站点与生命周期档案 (Documenter.jl)"
description: "实测子模块 sites/documenter-jl：Julia 官方科学计算文档引擎 Documenter.jl 实测、双反引号数学方言及与 Sphinx/Quarto 对比"
---

# `documenter-jl` 站点档案（Julia `Documenter.jl` · 科学计算官方引擎实测）

- **子模块标识**：`documenter-jl`（与 `sites/documenter-jl`、`docs/sites/documenter-jl.md` 及 `documenter-jl.json` 严格 1:1 对应）
- **线上实测预览**：[`https://page.2401.xyz/documenter-jl/`](https://page.2401.xyz/documenter-jl/) · **独立源码仓**：[`page2401/documenter-jl`](https://github.com/page2401/documenter-jl)
- **官方网站**：[https://documenter.juliadocs.org/](https://documenter.juliadocs.org/) · **上游仓库**：[https://github.com/JuliaDocs/Documenter.jl](https://github.com/JuliaDocs/Documenter.jl)

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2016-02` 创立（随 Julia 0.4/1.0 时代确立） |
| **活跃时间** | 2016 至今稳健演进（驱动 Julia 官方手册以及 SciML 微分方程生态、JuMP 运筹优化等数千个科研包文档） |
| **架构演进节点** | v1.0+ 引入基于 `MarkdownAST.jl` 的强类型抽象语法树管线，深度集成 `Project.toml`/`Manifest.toml` 可复现构建 |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/documenter-jl.json`](./documenter-jl.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://documenter.juliadocs.org/](https://documenter.juliadocs.org/) |
| **GitHub 源码仓库** | [JuliaDocs/Documenter.jl](https://github.com/JuliaDocs/Documenter.jl) |
| **包管理仓库 (Registry)** | [https://juliahub.com/ui/Packages/General/Documenter](https://juliahub.com/ui/Packages/General/Documenter) |
| **分类标签 (Tags)** | `#ssg` · `#julia` · `#scientific` · `#academic` · `#latex-math` · `#doctest` · `#offline-search` |
| **运行时与打包器** | Julia 1.11 LTS (JIT 编译运行时 + Project.toml / Manifest.toml 精确复现) · Documenter.makedocs(prerender = true) 原生静态 HTML 生成器 |
| **UI 与 Markdown 引擎** | Bulma CSS 定制科研主题 (原生支持 documenter-light / documenter-dark 主题切换) · `Julia Markdown 标准库 + MarkdownAST.jl (@meta / @docs / @example / @raw 块级宏)` |
| **高亮与全文检索** | highlight.js 11.8 (启用 prerender = true 构建期静态预渲染，客户端 0 B 高亮 JS) · 内置静态 search_index.js 分节索引 + CJK 全文适配层 |
| **数学公式与流程图库** | 偶数反引号 ``...`` 与 ```math 围栏 + 本地化 KaTeX 0.19 ； 本地化 Mermaid 12.3 图表渲染 |
| **核心依赖库 (Core Libs)** | `Documenter.jl`、`MarkdownAST.jl`、`katex`、`mermaid` |
| **本子站实测锁定版本** | `Documenter.jl@1.20.0` · `julia@1.11.5` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **13.47 s (13,466 ms)** | **1108 ms** (1096 ms) | 950 ms / 1939 ms | 1890.8 KB (16 请求) | 8320.4 KB (46 文件) | 5725.6 KB / **1648.2 KB** | `8` 个 | Documenter.jl 静态索引 · HTML 4.36× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`JuliaDocs/Documenter.jl`](https://github.com/JuliaDocs/Documenter.jl) | `2016-01-08` | `2026-11-24` | ★ 924 | 2,021 | `2016` (520) | `v1.20.0` (2026-11-06) |

### GitHub 主分支历年提交活跃度表（`2016–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2016` | **520** | 100.0% | `████████████████` | 🔥 历史最高峰 |
| `2017` | **155** | 29.8% | `█████░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2018` | **207** | 39.8% | `██████░░░░░░░░░░` | 🔵 稳健迭代 |
| `2019` | **177** | 34.0% | `█████░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2020` | **131** | 25.2% | `████░░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2021` | **111** | 21.3% | `███░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2022` | **173** | 33.3% | `█████░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2023` | **175** | 33.7% | `█████░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2024` | **104** | 20.0% | `███░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2025` | **161** | 31.0% | `█████░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2026` | **107** | 20.6% | `███░░░░░░░░░░░░░` | 🟡 低频维护 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（`Documenter.jl` vs `Sphinx` / `Quarto`）

1. **Julia 专属的双反引号数学方言（```` ``...`` ```` & ```` ```math ````）**：由于在 Julia 源码的文档字符串（Docstrings）中 `$` 被用作字符串插值符号，Julia 标准库 `Markdown` 与 `Documenter.jl` 独树一帜地采用 **双反引号 ```` ``E = mc^2`` ```` 表达行内公式、```` ```math ```` 代码围栏表达多行公式**，且不支持 YAML `---` Frontmatter（否则会被解析为水平分割线 `<hr>`）。这为跨平台迁移母版 `03-math.md` 提供了极具代表性的真实语言设计样本。
2. **原生 `!!!` 缩进提示块与 `@raw html` 安全隔离**：无需安装第三方扩展即可直接使用 `!!! tip "标题"` 四空格缩进提示块；但不同于 CommonMark 默认放行内联 HTML，`Documenter.jl` 要求所有原生 `<details>` 必须显式包裹在 ```` ```@raw html ```` 块中。
3. **`strictZeroCdn` 重度外链陷阱与本地化解法**：实测发现 `Documenter.HTML()` 默认生成的 HTML 会向 `cdnjs.cloudflare.com`（拉取 RequireJS、KaTeX、highlight.js、FontAwesome）及 `fonts.googleapis.com`（`Lato` / `Roboto Mono`）发起十余个外部 CDN 请求——在离线科研内网打开会导致脚本与公式全面瘫痪。本子站在 `make.jl` 构建后置阶段实现了全自动同源资产重写，达成 `0` 跨源外部请求。
