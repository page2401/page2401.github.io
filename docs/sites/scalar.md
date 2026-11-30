---
title: "scalar 站点与生命周期档案 (Scalar)"
description: "已挂载实测子站 sites/scalar：新一代交互式 OpenAPI 3.1 参考文档与嵌入式 API Client 标杆"
---

# `scalar` 站点档案（Scalar · 现代交互式 OpenAPI 参考标杆）

- **子站路径与独立仓**：`sites/scalar` → [`page2401/scalar`](https://github.com/page2401/scalar) · **在线实测预览**：[`https://page.2401.xyz/scalar/`](https://page.2401.xyz/scalar/)
- **官方网站**：[https://scalar.com/](https://scalar.com/) · **上游仓库**：[https://github.com/scalar/scalar](https://github.com/scalar/scalar)
- **底层技术栈**：OpenAPI 3.1 单源契约（`openapi.yaml` + 六章 Markdown 描述）+ Vue 3 核心组件库（`@scalar/api-reference@1.85.0`）+ 内置离线调试台（`@scalar/api-client`）+ 原生 `llms.txt` 语料导出

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2023-09` 开源发布 |
| **活跃时间** | 2023 至今超高频提交（年均数千次提交，已被 Hono、Elysia、Nitro、AspNetCore 等现代后端生态官方集成为默认或推荐 API 文档 UI） |
| **定位边界说明** | 开源包聚焦 **OpenAPI 结构化接口参考（API Reference）** 而非通用散文/数学教程 SSG；多章节长文指南功能位于商业版 Scalar Docs 云平台 |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/scalar.json`](./scalar.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-29`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://scalar.com/](https://scalar.com/) |
| **GitHub 源码仓库** | [scalar/scalar](https://github.com/scalar/scalar) |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/@scalar/api-reference](https://www.npmjs.com/package/@scalar/api-reference) |
| **分类标签 (Tags)** | `#openapi` · `#api-reference` · `#vue3` · `#interactive-playground` · `#llms-txt` · `#ai-native` |
| **运行时与打包器** | Universal Browser / Node.js / Edge（单 HTML 挂载或嵌入 Vue / React / Astro / VitePress） · Node 构建合并 OpenAPI 3.1 + @scalar/api-reference 1.85 ESM 分片打包 |
| **UI 与 Markdown 引擎** | Vue 3 (组合式 API 构建核心渲染层，并提供 @scalar/api-reference-react 跨框架封装) · `OpenAPI 3.0 / 3.1 JSON/YAML Schema 驱动 + 内嵌 GFM 描述解析` |
| **高亮与全文检索** | CodeMirror 6 + @scalar/snippetz (25+ 语言请求代码生成) · 内置客户端 Fuse.js 端点/Schema 模态检索 (⌘K) + llms.txt 导出 |
| **数学公式与流程图库** | 本地 KaTeX 0.19.1 自动扫描扩展 ； 本地 mermaid@12.3.0 矢量图扩展 + OpenAPI 数据模型树 |
| **核心依赖库 (Core Libs)** | `@scalar/api-reference`、`@scalar/api-client`、`@scalar/openapi-parser`、`@scalar/snippetz`、`vue` |
| **本子站实测锁定版本** | `@scalar/api-reference@1.85.0` · `js-yaml@4.1.0` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **353 ms** | **3478 ms** (2408 ms) | 59 ms / 3478 ms | 2737.7 KB (47 请求) | 11067.9 KB (154 文件) | 10387.6 KB / **3038.1 KB** | `4` 个 | Scalar Fuse.js 模态检索 (openapi.json) · `llms.txt` · HTML 0.15× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`scalar/scalar`](https://github.com/scalar/scalar) | `2023-08-16` | `2026-11-29` | ★ 16,474 | 8,337 | `2026` (2,617) | `release-2026-11-26-b4a8e17` (2026-11-26) |

### GitHub 主分支历年提交活跃度表（`2023–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2023` | **1,203** | 46.0% | `███████░░░░░░░░░` | 🟢 高频活跃 |
| `2024` | **2,436** | 93.1% | `███████████████░` | 🟢 高频活跃 |
| `2025` | **2,081** | 79.5% | `█████████████░░░` | 🟢 高频活跃 |
| `2026` | **2,617** | 100.0% | `████████████████` | 🔥 历史最高峰 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界（`Scalar` vs `Redoc` vs 通用文档 SSG）

1. **“可真实发包调试”对比“纯静态只读展示”**：老牌霸主 `Redoc` 的开源社区版刻意去除了在线发请求的 Try-it-out 沙盒（留给付费版 Redocly），而 `Scalar` 直接在开源 MIT 协议下内置了完整的 **`@scalar/api-client`** 模态调试台与 `@scalar/snippetz`（一键生成 `curl`、`fetch`、`undici`、Python `httpx`、Go、Rust 等 25+ 种客户端代码）。
2. **与通用 Markdown SSG 的黄金互补模式**：在自建开源文档工程中，团队极少单独用 Scalar 写长篇架构教程（无多级散文目录、数学公式或方言 Callout 体系），而是采用 **“双引擎组合拳”**——用 **`VitePress` / `Astro Starlight` / `Docusaurus` / `Fumadocs`** 承载 `*.md` 概念指南，再挂载 `@scalar/api-reference` 渲染 `openapi.json` 接口字典。
3. **内网零 CDN 注意事项**：Scalar 快速上手示例常推荐单行 `<script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference">`，且默认配置可能请求外部代理（`proxy.scalar.com`）以绕过浏览器 CORS 限制；在 `strictZeroCdn` 内网环境中应通过 npm 本地打包 `@scalar/api-reference` 并关闭外部 CORS 代理。
