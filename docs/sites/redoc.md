---
title: "redoc 站点与生命周期档案 (Redoc)"
description: "图鉴档案 sites/redoc：奠定三栏式 OpenAPI 参考文档工业标准的 26k Star 经典标杆与商业化边界对照"
---

# `redoc` 站点档案（Redoc · 三栏式 OpenAPI 参考奠基标杆）

- **档案标识**：`redoc`（与 `docs/sites/redoc.md` 及 `redoc.json` 严格 1:1 对应；与新一代 `scalar` 及全栈商业平台 `fern`、`mintlify` 形成完整 API 文档代际对照）
- **官方网站**：[https://redocly.com/redoc](https://redocly.com/redoc) · **上游仓库**：[https://github.com/Redocly/redoc](https://github.com/Redocly/redoc)
- **底层技术栈**：React + MobX + `styled-components` + `@redocly/cli`（支持将整份 OpenAPI 编译为独立零依赖静态 HTML）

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
| **分类标签 (Tags)** | `#openapi` · `#api-reference` · `#react` · `#three-panel` · `#commercial-pivot` · `#saas-docs` · `#historical-pioneer` |
| **运行时与打包器** | Browser / Node.js (@redocly/cli build-docs 预渲染单页 HTML) · Webpack / Redocly CLI 单文件 HTML 打包器 |
| **UI 与 Markdown 引擎** | React + MobX + styled-components · `marked (解析 OpenAPI info.description 与 x-tagGroups 内嵌 Markdown)` |
| **高亮与全文检索** | Prism.js · 内置客户端接口路径与字段关键字过滤 |
| **数学公式与流程图库** | 无原生公式支持（聚焦复杂嵌套 JSON Schema `oneOf` / `anyOf` / `discriminator` 展开） ； 深层嵌套对象折叠树（商业版 Redocly Realm 采用 Markdoc 扩展图表） |
| **核心依赖库 (Core Libs)** | `redoc`、`@redocly/cli`、`react`、`mobx`、`styled-components` |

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
