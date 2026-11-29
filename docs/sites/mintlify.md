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
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界

1. **AI 原生文档体验与 `llms.txt` 先驱**：率先在文档托管层普及自动生成 `/llms.txt`、`/llms-full.txt` 与托管 MCP 检索接口（这一理念现已被开源界的 `Rspress v2` 等框架原生吸收）。
2. **高颜值 MDX 组件开箱即用**：内置 `<Note>`、`<Tip>`、`<Warning>`、`<CodeGroup>`、`<Steps>`、`<CardGroup>` 与交互式 OpenAPI 调试台。
3. **供应商锁定与私有化边界**：由于无法执行离线 `build` 产出纯静态文件包，对有内网私有化部署、零外部商业依赖或长期开源自治要求的团队，开源阵营通常选用 **Fumadocs**、**Rspress** 或 **Astro Starlight** 作为自主可控替代品。
