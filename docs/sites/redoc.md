---
title: "redoc 站点与生命周期档案 (Redoc)"
description: "已挂载实测子站 sites/redoc：奠定三栏式 OpenAPI 参考文档工业标准的 26k Star 经典标杆（v3.2 ESM 实测）"
---

# `redoc` 站点档案（Redoc · 三栏式 OpenAPI 参考奠基标杆）

- **子站路径与独立仓**：`sites/redoc` → [`page2401/redoc`](https://github.com/page2401/redoc) · **在线实测预览**：[`https://page.2401.xyz/redoc/`](https://page.2401.xyz/redoc/)
- **官方网站**：[https://redocly.com/redoc](https://redocly.com/redoc) · **上游仓库**：[https://github.com/Redocly/redoc](https://github.com/Redocly/redoc)
- **底层技术栈**：OpenAPI 3.1 单源契约（`openapi.yaml` + `x-tagGroups` 二级分组）+ `redoc@3.2.0`（React 18 虚拟滚动 ESM 内核）+ `@redocly/cli@2.84.0`

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2015-09` 首次提交（早于 OpenAPI 3.0 正式发布） |
| **活跃时间** | 2016–2023 为开源核心演进高峰；近年开源仓转入维护期，研发主力集中于 `@redocly/cli`（OpenAPI Linter/Bundler）与商业门户 **Redocly Realm** |
| **开源与商业切分边界** | 开源版 `redoc` 仅限渲染单份 OpenAPI 静态参考页（且不含在线发送请求的交互式控制台）；多章节文档站与 Try-it 沙盒均属商业订阅功能 |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/redoc.json`](./redoc.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-29`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://redocly.com/redoc](https://redocly.com/redoc) |
| **GitHub 源码仓库** | [Redocly/redoc](https://github.com/Redocly/redoc)（协同仓库：[Redocly/redocly-cli](https://github.com/Redocly/redocly-cli)） |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/redoc](https://www.npmjs.com/package/redoc) |
| **分类标签 (Tags)** | `#openapi` · `#api-reference` · `#react` · `#three-panel` · `#commercial-pivot` · `#historical-pioneer` |
| **运行时与打包器** | Browser ESM / Node.js (redoc@3.2.0 standalone ESM + @redocly/cli) · Node 构建合并 OpenAPI 3.1 + Redoc 3.2 standalone ESM 零外链净化包 |
| **UI 与 Markdown 引擎** | React 18 + 虚拟滚动视图引擎 · `内置 CommonMark/GFM 解析器 (渲染 OpenAPI info.description 与 tags 描述)` |
| **高亮与全文检索** | 内置静态语法高亮 + x-codeSamples 多语言面板 · 内置客户端接口路径、参数与章节关键字检索 |
| **数学公式与流程图库** | 本地 KaTeX 0.19.1 自动扫描扩展 + oneOf/discriminator 契约树 ； 本地 mermaid@12.3.0 原地矢量 SVG 渲染 + 深层嵌套 Schema 折叠树 |
| **核心依赖库 (Core Libs)** | `redoc`、`@redocly/cli`、`react`、`katex`、`mermaid` |
| **本子站实测锁定版本** | `redoc@3.2.0` · `@redocly/cli@2.84.0` · `js-yaml@4.1.0` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **337 ms** | **1866 ms** (1556 ms) | 53 ms / 3078 ms | 2317.4 KB (7 请求) | 8336.9 KB (28 文件) | 8012.3 KB / **2294.4 KB** | `4` 个 | Redoc 客户端契约检索 (openapi.json) · HTML 0.18× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`Redocly/redoc`](https://github.com/Redocly/redoc) | `2015-10-30` | `2026-11-20` | ★ 26,035 | 2,685 | `2016` (674) | `redoc@3.2.0` (2026-11-19) |
| [`Redocly/redocly-cli`](https://github.com/Redocly/redocly-cli) | `2019-09-10` | `2026-11-27` | ★ 1,564 | 2,593 | `2026` (701) | `@redocly/platform-integration@2.84.0` (2026-11-26) |

### GitHub 双仓库协同历年提交活跃度表（`2015–2026`）

| 年份 | `Redocly/redoc` | `Redocly/redocly-cli` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | :--- |
| `2015` | 246 | — | **246** | `█████░░░░░░░░░░░` |
| `2016` | 674 | — | **674** | `██████████████░░` |
| `2017` | 372 | — | **372** | `████████░░░░░░░░` |
| `2018` | 490 | — | **490** | `██████████░░░░░░` |
| `2019` | 218 | 80 | **298** | `██████░░░░░░░░░░` |
| `2020` | 165 | 357 | **522** | `███████████░░░░░` |
| `2021` | 141 | 284 | **425** | `█████████░░░░░░░` |
| `2022` | 206 | 314 | **520** | `███████████░░░░░` |
| `2023` | 53 | 221 | **274** | `██████░░░░░░░░░░` |
| `2024` | 35 | 260 | **295** | `██████░░░░░░░░░░` |
| `2025` | 33 | 376 | **409** | `█████████░░░░░░░` |
| `2026` | 52 | 701 | **753** | `████████████████` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界（`Redoc` vs `Scalar` & `Markdoc` 渊源）

1. **三栏式 API 排版的行业祖师爷**：在 2015 年之前，API 文档几乎被单栏折叠表格的 `Swagger UI` 垄断；`Redoc`（连同早期的 `Slate`）普及了 **左栏 Tag 导航树 + 中栏递归可折叠 `oneOf`/`allOf`/`discriminator` Schema 契约 + 右栏深色请求/响应 Payload 对照** 的三栏范式，至今仍是 `Mintlify`、`Fern` 与 `Scalar` 的共同视觉母本。
2. **商业版 Redocly 选择了 Stripe `Markdoc` 而非 MDX**：极具启发性的工程细节是，Redocly 在构建其商业企业级文档平台 Redocly Realm 时，明确拒绝了自由度过高、难以静态校验的 MDX，转而全面采用本基准库实测收录的 **Stripe `Markdoc`（`{% admonition %}` 标签语法）** 作为企业治理底座。
3. **经典外链陷阱（`disableGoogleFont`）**：使用 `@redocly/cli build-docs` 生成独立 HTML 时，Redoc 默认向 `<head>` 注入 `fonts.googleapis.com`（加载 `Roboto` 与 `Montserrat`），在内网离线环境打开会触发字体请求超时阻塞，必须显式传入 `theme.typography.googleFonts: false` / `--options.disableGoogleFont`。
