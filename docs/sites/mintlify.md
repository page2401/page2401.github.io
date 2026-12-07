---
title: "mintlify 站点与生命周期档案 (Mintlify)"
description: "图鉴档案 sites/mintlify：AI 时代商业托管文档 SaaS 标杆与 llms.txt 规范普及推手（闭源云端编译）"
---

# `mintlify` 站点档案（Mintlify · AI 托管云服务档案）

- **档案标识**：`mintlify`（与 `docs/sites/mintlify.md` 及 `mintlify.json` 严格 1:1 对应；与 `gitbook` 同属闭源云端 SaaS 对照项）
- **官方网站**：[https://mintlify.com/](https://mintlify.com/) · **上游仓库**：[https://github.com/mintlify/starter](https://github.com/mintlify/starter)
- **底层技术栈**：`docs.json`（原 `mint.json`）+ MDX v3 组件集 + Mintlify Cloud Next.js 闭源托管渲染端

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2021-12` 创立（YC W22 孵化） |
| **活跃时间** | 2022 至今（Anthropic、Cursor、Perplexity 等 AI 企业广泛采用的商业托管文档平台） |
| **演进与开放边界** | 核心静态/SSR 构建引擎闭源；npm 上的 `mint` CLI 仅用于本地预览代理，不支持离线导出静态 HTML 部署至自有 GitHub Pages |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/mintlify.json`](./mintlify.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-12-07`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://mintlify.com/](https://mintlify.com/) |
| **GitHub 源码仓库** | [mintlify/starter](https://github.com/mintlify/starter)（协同仓库：[mintlify/mdx](https://github.com/mintlify/mdx)、[mintlify/components](https://github.com/mintlify/components)） |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/mint](https://www.npmjs.com/package/mint) |
| **分类标签 (Tags)** | `#saas-docs` · `#ai-native` · `#llms-txt` · `#openapi` · `#mdx` · `#nextjs` · `#commercial-pivot` |
| **运行时与打包器** | Mintlify Cloud Edge (Next.js 托管运行时) · Mintlify Proprietary Cloud Compiler（本地 mint dev 仅作预览代理，不支持纯静态离线导出） |
| **UI 与 Markdown 引擎** | React + Tailwind CSS + Radix UI · `@mintlify/mdx (MDX v3 托管方言)` |
| **高亮与全文检索** | Shiki · Mintlify AI Chat + 托管向量语义检索 + MCP Server |
| **数学公式与流程图库** | KaTeX ($...$) ； 内置托管 Mermaid 渲染 |
| **核心依赖库 (Core Libs)** | `mint`、`@mintlify/mdx`、`next`、`react`、`shiki` |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`mintlify/starter`](https://github.com/mintlify/starter) | `2022-12-22` | `2026-11-03` | ★ 1,954 | 169 | `2026` (53) | — |
| [`mintlify/mdx`](https://github.com/mintlify/mdx) | `2024-01-09` | `2026-11-30` | ★ 210 | 189 | `2025` (81) | — |
| [`mintlify/components`](https://github.com/mintlify/components) | `2022-08-31` | `2026-10-23` | ★ 116 | 298 | `2022` (118) | — |

### GitHub 双仓库协同历年提交活跃度表（`2022–2026`）

| 年份 | `mintlify/starter` | `mintlify/mdx` | `mintlify/components` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | ---: | :--- |
| `2022` | 25 | — | 118 | **143** | `████████████░░░░` |
| `2023` | 40 | — | 48 | **88** | `███████░░░░░░░░░` |
| `2024` | 15 | 72 | 0 | **87** | `███████░░░░░░░░░` |
| `2025` | 36 | 81 | 25 | **142** | `████████████░░░░` |
| `2026` | 53 | 36 | 107 | **196** | `████████████████` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界

1. **AI 原生文档体验与 `llms.txt` 先驱**：率先在文档托管层普及自动生成 `/llms.txt`、`/llms-full.txt` 与托管 MCP 检索接口（这一理念现已被开源界的 `Rspress v2` 等框架原生吸收）。
2. **高颜值 MDX 组件开箱即用**：内置 `<Note>`、`<Tip>`、`<Warning>`、`<CodeGroup>`、`<Steps>`、`<CardGroup>` 与交互式 OpenAPI 调试台。
3. **供应商锁定与私有化边界**：由于无法执行离线 `build` 产出纯静态文件包，对有内网私有化部署、零外部商业依赖或长期开源自治要求的团队，开源阵营通常选用 **Fumadocs**、**Rspress** 或 **Astro Starlight** 作为自主可控替代品。
