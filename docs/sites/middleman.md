---
title: "middleman 站点与生命周期档案 (Middleman)"
description: "实测子模块 sites/middleman：Ruby 黄金时代与 Jekyll 双雄并立的经典工程派生成器 Middleman v4.6（Slate 底层引擎）实测"
---

# `middleman` 站点档案（Middleman v4.6 · Ruby 经典工程派对手实测）

- **子模块标识**：`middleman`（与 `sites/middleman`、`docs/sites/middleman.md` 及 `middleman.json` 严格 1:1 对应）
- **线上实测预览**：[`https://page.2401.xyz/middleman/`](https://page.2401.xyz/middleman/) · **独立源码仓**：[`page2401/middleman`](https://github.com/page2401/middleman)
- **官方网站**：[https://middlemanapp.com/](https://middlemanapp.com/) · **上游仓库**：[https://github.com/middleman/middleman](https://github.com/middleman/middleman)

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2010-01` 发布（由 Thomas Reynolds 创立，将 Sinatra / Rails 的前端工程习惯引入静态站点生成） |
| **历史地位** | 2012–2018 年间是专业开发者构建产品官网与技术文档的首选之一，包括风靡全球的 API 文档工具 **`lord/slate`** 便直接构建在 Middleman 之上 |
| **当前维护状态** | 处于成熟低频维护期（v4.6 适配现代 Ruby 3.x，但在 Ruby 3.2/3.3+ 下需在 `Gemfile` 手动补齐从标准库剥离的 `bigdecimal`/`mutex_m`/`ostruct`） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/middleman.json`](./middleman.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://middlemanapp.com/](https://middlemanapp.com/) |
| **GitHub 源码仓库** | [middleman/middleman](https://github.com/middleman/middleman) |
| **包管理仓库 (Registry)** | [https://rubygems.org/gems/middleman](https://rubygems.org/gems/middleman) |
| **分类标签 (Tags)** | `#ssg` · `#ruby` · `#erb` · `#kramdown` · `#rouge` · `#rack` · `#historical-pioneer` |
| **运行时与打包器** | Ruby 3.2+ (需显式声明 Ruby 3.3+ 拆出的标准库 gem 如 csv/ostruct/bigdecimal) · Middleman Sitemap + Sprockets / External Pipeline -> build/ |
| **UI 与 Markdown 引擎** | ERB 原生 Ruby 模板 (`.html.erb` / `.html.md.erb` 多重后缀链式编译) · `Kramdown + kramdown-parser-gfm` |
| **高亮与全文检索** | middleman-syntax + Rouge · search_index.json.erb 遍历 sitemap.resources 静态生成全文索引 |
| **数学公式与流程图库** | Kramdown + 本地 KaTeX 0.19 ； 本地 Mermaid 12.3 图表渲染 |
| **核心依赖库 (Core Libs)** | `middleman`、`middleman-syntax`、`kramdown`、`kramdown-parser-gfm`、`rouge` |
| **本子站实测锁定版本** | `middleman@4.6.3` · `middleman-syntax@3.6.2` · `kramdown@2.6.1` · `kramdown-parser-gfm@1.1.0` · `rouge@4.7.0` · `erubi@1.13.1` · `tilt@2.9.0` · `padrino-helpers@0.16.2` · `rack@3.2.9` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **2.98 s (2,975 ms)** | **875 ms** (448 ms) | 158 ms / 1704 ms | 1654.3 KB (7 请求) | 6085.3 KB (35 文件) | 5686.4 KB / **1633.7 KB** | `5` 个 | Middleman Sitemap 索引 · HTML 3.54× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`middleman/middleman`](https://github.com/middleman/middleman) | `2009-07-27` | `2026-11-30` | ★ 7,111 | 3,503 | `2012` (662) | — |

### GitHub 主分支历年提交活跃度表（`2009–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2009` | **308** | 46.5% | `███████░░░░░░░░░` | 🔵 稳健迭代 |
| `2010` | **50** | 7.6% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2011` | **616** | 93.1% | `███████████████░` | 🟢 高频活跃 |
| `2012` | **662** | 100.0% | `████████████████` | 🔥 历史最高峰 |
| `2013` | **531** | 80.2% | `█████████████░░░` | 🟢 高频活跃 |
| `2014` | **447** | 67.5% | `███████████░░░░░` | 🟢 高频活跃 |
| `2015` | **350** | 52.9% | `████████░░░░░░░░` | 🔵 稳健迭代 |
| `2016` | **209** | 31.6% | `█████░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2017` | **4** | 0.6% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2018` | **10** | 1.5% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2019` | **29** | 4.4% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2020` | **21** | 3.2% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2021` | **10** | 1.5% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2022` | **13** | 2.0% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2023` | **26** | 3.9% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2024` | **80** | 12.1% | `██░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2025` | **101** | 15.3% | `██░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2026` | **36** | 5.4% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（Ruby 三剑客：`Jekyll` ↔ `Middleman` ↔ `Bridgetown`）

1. **极其优雅的“多重文件后缀管线（`.html.md.erb` vs `.html.md`）”**：在 MDX、Jekyll 或 Cobalt 中，**所有** `.md` 文件都会被强制塞进模板引擎，导致正文代码块或数学公式里的 `{`、`{{`、`<%` 动辄报错；而 Middleman 继承了 Rails Asset Pipeline 的多重扩展名显式链设计——只有命名为 `01-annotations.html.md.erb` 的文件才先跑 ERB 再跑 Kramdown，普通的 `03-math.html.md` 完全不经过模板引擎，天然杜绝了语法误伤！
2. **开箱即用的 `activate :relative_assets` 与 `relative_links`**：开启后，所有样式表、JS 与站内跳转均由 Sitemap 自动计算当前页面的相对目录层级，使构建产物无需硬编码二级子路径即可直接挂载于 `/middleman/`。
3. **三代 Ruby SSG 演进缩影**：横向对比本库实测挂载的 [`jekyll`](./jekyll.md)（2008 · 根级混居 + 受限 Liquid）、[`middleman`](./middleman.md)（2010 · `source/` 隔离 + Rack/ERB 工程派）与 [`bridgetown`](./bridgetown.md)（2020 · Ruby 3.3+ Serbea 组件化现代重生），清晰勾勒出 Ruby 静态文档工具链十八年的架构脉络。
