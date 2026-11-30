---
title: "fern 站点与生命周期档案 (Fern)"
description: "图鉴档案 sites/fern：与 Mintlify 并驾齐驱的 API 优先商业文档与多语言 SDK 同源生成平台"
---

# `fern` 站点档案（Fern · SDK + API 商业托管文档档案）

- **档案标识**：`fern`（与 `docs/sites/fern.md` 及 `fern.json` 严格 1:1 对应；与 `gitbook`、`mintlify` 同属商业云托管对照档案）
- **官方网站**：[https://buildwithfern.com/](https://buildwithfern.com/) · **上游仓库**：[https://github.com/fern-api/fern](https://github.com/fern-api/fern)
- **底层技术栈**：`fern/docs.yml` + OpenAPI / Fern IR 中间表示 + MDX v3 + Fern Cloud Next.js 边缘渲染集群

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2022-05` 创立（YC W23 孵化） |
| **活跃时间** | 2022 至今高频迭代（Cohere、ElevenLabs、Square、Webflow 等重度 API 厂商采用） |
| **演进与开放边界** | CLI 编译器与 IR 生成器在 `fern-api/fern` 开源，但 `fern generate --docs` 必须连接官方云服务发布，不支持离线导出静态 HTML 部署至自有 GitHub Pages |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/fern.json`](./fern.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://buildwithfern.com/](https://buildwithfern.com/) |
| **GitHub 源码仓库** | [fern-api/fern](https://github.com/fern-api/fern) |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/fern-api](https://www.npmjs.com/package/fern-api) |
| **分类标签 (Tags)** | `#saas-docs` · `#openapi` · `#sdk-generator` · `#ai-native` · `#llms-txt` · `#mdx` · `#nextjs` · `#commercial-pivot` |
| **运行时与打包器** | Fern Cloud Edge (Next.js App Router + Vercel/Cloudflare 边缘托管) · fern-api CLI 云端触发编译（本地 fern docs dev 仅拉起预览代理，不支持纯静态目录导出） |
| **UI 与 Markdown 引擎** | React 19 + Radix UI + Tailwind CSS · `MDX v3 + Fern Docs Custom AST (docs.yml 编排)` |
| **高亮与全文检索** | Shiki · Algolia + Ask Fern (托管 RAG / AI 语义问答 + llms.txt) |
| **数学公式与流程图库** | remark-math + rehype-katex ； 内置托管 Mermaid 渲染 |
| **核心依赖库 (Core Libs)** | `fern-api`、`next`、`react`、`@radix-ui/react-primitive`、`shiki` |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`fern-api/fern`](https://github.com/fern-api/fern) | `2022-04-01` | `2026-11-30` | ★ 3,844 | 18,604 | `2026` (7,663) | `5.23.3` (2026-05-12) |

### GitHub 主分支历年提交活跃度表（`2022–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2022` | **1,744** | 22.8% | `████░░░░░░░░░░░░` | 🟢 高频活跃 |
| `2023` | **2,294** | 29.9% | `█████░░░░░░░░░░░` | 🟢 高频活跃 |
| `2024` | **2,376** | 31.0% | `█████░░░░░░░░░░░` | 🟢 高频活跃 |
| `2025` | **4,527** | 59.1% | `█████████░░░░░░░` | 🟢 高频活跃 |
| `2026` | **7,663** | 100.0% | `████████████████` | 🔥 历史最高峰 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界（`Fern` vs `Mintlify`）

1. **“SDK 与文档同源”的工程定位差异**：如果说 `Mintlify` 是从开发者营销颜值与 MDX 组件切入再补齐 OpenAPI，那么 `Fern` 从第一天起就是编译器思路——将 OpenAPI / AsyncAPI / gRPC 编译为统一的中间表示（Fern IR），一方面生成强类型多语言 SDK（TS / Python / Go / Java / C#），另一方面在文档站的每个 API 接口右侧自动镶嵌**与真实发布 SDK 100% 同步的调用代码**。
2. **YAML 强约束配置（`docs.yml`）**：相比 Mintlify 的 `docs.json`，Fern 采用人类更易手写注释的 `fern/docs.yml` 统一编排多产品 Tab、API 版本矩阵、Webhook 规范与 Changelog，并自动生成 `/llms.txt` 与托管 Ask Fern AI 检索。
3. **私有化与离线部署红线**：与 Mintlify 类似，Fern 文档托管按企业席位与附加能力（如 RBAC、自托管私有云）高价商业计费；若需完全开源自治且可导出纯静态包部署在自有内网，开源社区通常组合 **`Fumadocs` (`fumadocs-openapi`)** 或 **`Rspress` + `Scalar`**。
