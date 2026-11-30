---
title: "bridgetown 站点与生命周期档案 (Bridgetown)"
description: "实测子模块 sites/bridgetown：Ruby 生态继 Jekyll 之后的现代化进化分支 Bridgetown v2.2 实测与三代 Ruby SSG 对照"
---

# `bridgetown` 站点档案（Bridgetown v2.2 · Ruby 现代进化分支实测）

- **子模块标识**：`bridgetown`（与 `sites/bridgetown`、`docs/sites/bridgetown.md` 及 `bridgetown.json` 严格 1:1 对应）
- **线上实测预览**：[`https://page.2401.xyz/bridgetown/`](https://page.2401.xyz/bridgetown/) · **独立源码仓**：[`page2401/bridgetown`](https://github.com/page2401/bridgetown)
- **官方网站**：[https://www.bridgetownrb.com/](https://www.bridgetownrb.com/) · **上游仓库**：[https://github.com/bridgetownrb/bridgetown](https://github.com/bridgetownrb/bridgetown)

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2020-03` 正式从 `jekyll/jekyll` 分叉独立 |
| **活跃时间** | 2020 至今活跃演进（v2.x 引入统一 Resource 内容模型、Serbea 模板引擎、Ruby 组件化及可选 Roda SSR 动态路由） |
| **断代升级策略** | 不同于 Jekyll 为兼容十年前 GitHub Pages 插件而锁死旧依赖，Bridgetown 2.2 直接要求 **`Ruby >= 3.3.0`**，保持轻快现代 |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/bridgetown.json`](./bridgetown.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://www.bridgetownrb.com/](https://www.bridgetownrb.com/) |
| **GitHub 源码仓库** | [bridgetownrb/bridgetown](https://github.com/bridgetownrb/bridgetown) |
| **包管理仓库 (Registry)** | [https://rubygems.org/gems/bridgetown](https://rubygems.org/gems/bridgetown) |
| **分类标签 (Tags)** | `#ssg` · `#ruby` · `#serbea` · `#kramdown` · `#rouge` · `#jekyll-fork` · `#components` |
| **运行时与打包器** | Ruby >= 3.3.0 (v2.2 强制要求现代 Ruby 3.3+) · Bridgetown Resource Engine + Zeitwerk (可选挂载 esbuild 前端资产管线) |
| **UI 与 Markdown 引擎** | Serbea 模板 (.serb 管道语法) + Ruby ViewComponent 风格组件 · `Kramdown + kramdown-parser-gfm` |
| **高亮与全文检索** | Rouge 4.x (服务端纯静态词法高亮) · SiteBuilder Ruby 插件构建期生成 search_index.json 离线索引 |
| **数学公式与流程图库** | Kramdown 数学保护 + 本地 KaTeX 0.19 ； 本地 Mermaid 12.3 图表渲染 |
| **核心依赖库 (Core Libs)** | `bridgetown`、`serbea`、`kramdown`、`kramdown-parser-gfm`、`rouge` |
| **本子站实测锁定版本** | `bridgetown@2.2.2` · `bridgetown-core@2.2.2` · `serbea@2.4.1` · `kramdown@2.6.1` · `kramdown-parser-gfm@1.1.0` · `rouge@4.7.0` · `liquid@5.4.0` · `roda@3.110.0` · `zeitwerk@2.8.3` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **2.16 s (2,162 ms)** | **874 ms** (408 ms) | 81 ms / 1709 ms | 1654.3 KB (7 请求) | 6093.0 KB (35 文件) | 5686.9 KB / **1633.9 KB** | `5` 个 | Bridgetown SiteBuilder 索引 · HTML 3.88× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`bridgetownrb/bridgetown`](https://github.com/bridgetownrb/bridgetown) | `2020-04-07` | `2026-11-06` | ★ 1,382 | 1,343 | `2020` (418) | `v2.2.2` (2026-07-06) |

### GitHub 主分支历年提交活跃度表（`2020–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2020` | **418** | 100.0% | `████████████████` | 🔥 历史最高峰 |
| `2021` | **248** | 59.3% | `█████████░░░░░░░` | 🔵 稳健迭代 |
| `2022` | **225** | 53.8% | `█████████░░░░░░░` | 🔵 稳健迭代 |
| `2023` | **94** | 22.5% | `████░░░░░░░░░░░░` | 🟡 低频维护 |
| `2024` | **140** | 33.5% | `█████░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2025` | **113** | 27.0% | `████░░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2026` | **105** | 25.1% | `████░░░░░░░░░░░░` | 🔵 稳健迭代 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（`Bridgetown` ↔ `Jekyll` ↔ `Middleman`）

1. **逐一修复 Jekyll 的历史技术债**：与本平台同源挂载的 [`jekyll`](./jekyll.md) 分屏对比可见，Bridgetown 将源码统一收拢进 **`src/`**、构建产物改为 **`output/`**（无需在 `_config.yml` 手写一长串 `exclude` 来躲避根 `README.md` 与 `Gemfile`），并用可读性极佳的 Ruby DSL `config/initializers.rb` 取代了庞大的静态 `_config.yml`。
2. **Serbea 模板（`.serb`）与 Ruby 组件系统**：融合了 Liquid 的过滤管道（`{{ value | filter }}`）与 ERB 的原生 Ruby 表达力（`{%= render Callout.new(...) %}`），彻底摆脱了 Jekyll Liquid 无法传复杂对象、写逻辑宛如体操的窘境；同时支持单页声明 `template_engine: none` 保护数学公式与代码示例中的双花括号不被误解析。
3. **`SiteBuilder` 插件生态**：采用现代 Rails/Zeitwerk 自动加载机制，在 `plugins/builders/` 下仅需二十余行纯正 Ruby 类即可在构建期遍历全站 `collections.pages.resources` 吐出结构化 `search_index.json`。
