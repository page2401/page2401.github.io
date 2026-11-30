---
title: "cobalt 站点与生命周期档案 (Cobalt)"
description: "实测子模块 sites/cobalt：Rust 单二进制 Liquid 模板派静态生成器 Cobalt.rs v0.20 实测及与 Zola (Tera) 对照"
---

# `cobalt` 站点档案（Cobalt.rs v0.20 · Rust 单二进制 Liquid 派实测）

- **子模块标识**：`cobalt`（与 `sites/cobalt`、`docs/sites/cobalt.md` 及 `cobalt.json` 严格 1:1 对应）
- **线上实测预览**：[`https://page.2401.xyz/cobalt/`](https://page.2401.xyz/cobalt/) · **独立源码仓**：[`page2401/cobalt`](https://github.com/page2401/cobalt)
- **官方网站**：[https://cobalt-org.github.io/](https://cobalt-org.github.io/) · **上游仓库**：[https://github.com/cobalt-org/cobalt.rs](https://github.com/cobalt-org/cobalt.rs)

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2014-11` 创立（甚至早于 Rust 1.0 正式版发布，比 2016 年诞生的 Gutenberg/Zola 还早两年） |
| **活跃时间** | 2014 至今持续迭代（现由 Rust Cargo 团队核心成员 Ed Page 维护，同时孵化了 Rust 社区标准 `liquid` crate） |
| **生态定位** | Rust 单二进制阵营中**亲和 YAML + Liquid（Jekyll 迁移派）**的代表，与坚持 TOML + Tera（Jinja2 派）的 `Zola` 形成互补 |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/cobalt.json`](./cobalt.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://cobalt-org.github.io/](https://cobalt-org.github.io/) |
| **GitHub 源码仓库** | [cobalt-org/cobalt.rs](https://github.com/cobalt-org/cobalt.rs) |
| **包管理仓库 (Registry)** | [https://crates.io/crates/cobalt-bin](https://crates.io/crates/cobalt-bin) |
| **分类标签 (Tags)** | `#ssg` · `#rust` · `#single-binary` · `#liquid` · `#pulldown-cmark` · `#syntect` · `#fast-build` |
| **运行时与打包器** | Rust 原生单二进制 (零外部运行时依赖) · cobalt build 单体并行静态编译器 |
| **UI 与 Markdown 引擎** | liquid-rust 强校验模板引擎 (_layouts/*.liquid + _includes/*.liquid) · `pulldown-cmark (Rust 官方级 CommonMark/GFM 解析器)` |
| **高亮与全文检索** | syntect (基于 Sublime Text 语法定义的服务端词法着色) · Liquid 模板遍历 collections.pages.pages 编译期直出 search_index.json |
| **数学公式与流程图库** | 本地 KaTeX 0.19 渲染 ； 本地 Mermaid 12.3 图表渲染 |
| **核心依赖库 (Core Libs)** | `cobalt-bin`、`liquid`、`pulldown-cmark`、`syntect`、`katex`、`mermaid` |
| **本子站实测锁定版本** | `cobalt@0.20.4` · `pulldown-cmark@0.12.2` · `liquid@0.26.9` · `syntect@5.2.0` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **442 ms** | **888 ms** (428 ms) | 186 ms / 1734 ms | 1653.8 KB (7 请求) | 6062.9 KB (35 文件) | 5688.3 KB / **1634.4 KB** | `5` 个 | Cobalt Liquid 静态索引 · HTML 3.54× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`cobalt-org/cobalt.rs`](https://github.com/cobalt-org/cobalt.rs) | `2014-10-28` | `2026-11-28` | ★ 1,540 | 2,363 | `2017` (390) | `v0.20.4` (2026-02-19) |

### GitHub 主分支历年提交活跃度表（`2014–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2014` | **64** | 16.4% | `███░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2015` | **84** | 21.5% | `███░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2016` | **168** | 43.1% | `███████░░░░░░░░░` | 🔵 稳健迭代 |
| `2017` | **390** | 100.0% | `████████████████` | 🔥 历史最高峰 |
| `2018` | **319** | 81.8% | `█████████████░░░` | 🟢 高频活跃 |
| `2019` | **167** | 42.8% | `███████░░░░░░░░░` | 🔵 稳健迭代 |
| `2020` | **158** | 40.5% | `██████░░░░░░░░░░` | 🔵 稳健迭代 |
| `2021` | **139** | 35.6% | `██████░░░░░░░░░░` | 🔵 稳健迭代 |
| `2022` | **198** | 50.8% | `████████░░░░░░░░` | 🔵 稳健迭代 |
| `2023` | **140** | 35.9% | `██████░░░░░░░░░░` | 🔵 稳健迭代 |
| `2024` | **184** | 47.2% | `████████░░░░░░░░` | 🔵 稳健迭代 |
| `2025` | **163** | 41.8% | `███████░░░░░░░░░` | 🔵 稳健迭代 |
| `2026` | **189** | 48.5% | `████████░░░░░░░░` | 🔵 稳健迭代 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（Rust 双雄：`Cobalt` ↔ `Zola`）

1. **YAML + Shopify 标准 Liquid vs TOML + Tera 的设计分野**：[`zola`](./zola.md) 强制要求全站改用 `+++` TOML Frontmatter、目录页必须命名为 `_index.md`；而 `cobalt` 保留了 `---` YAML Frontmatter（底层通过 `#[serde(deny_unknown_fields)]` 严格校验 16 个合法顶层字段，自定义字段须归入 `data:`）与 `_layouts/*.liquid`（严格遵循 Shopify 标准冒号传参 `{% include "callout.liquid" type: "warning" %}`，拒绝 Jekyll 的 `=` 号写法）。
2. **默认 Liquid 预解析与 `templated: false` 页级豁免**：实测发现，Cobalt 默认先将每篇 `.md` 当作 Liquid 模板编译再送入 `pulldown-cmark`——当正文代码块出现 `{%` / `{{` 时会严格报错阻断。相比 MDX 被迫逐处转义，Cobalt 原生提供页级开关 **`templated: false`**（注意早期文档常误写为 `is_liquid: false`，在 v0.20 会被 Serde 拦截报错），让代码与公式章节一键豁免模板干扰。
3. **底层渲染器差异（`syntect` + `_syntaxes/` vs `Giallo`）**：Cobalt 0.20 内置 `syntect 5.2` 基础语法集默认不含 `.ts`，实测只需将 `TypeScript.sublime-syntax` 放入 `_syntaxes/` 目录即可由引擎自动挂载获得原生多色词法高亮。
