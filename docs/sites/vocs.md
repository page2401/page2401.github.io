---
title: "vocs 站点与生命周期档案 (Vocs)"
description: "实测子模块 sites/vocs：wevm 团队出品的 Agent-First 极简开发者文档框架，基于 Vite 8 + Waku React 19 RSC 与原生 llms.txt 导出"
---

# `vocs` 站点档案（Vocs · Agent-First + Waku RSC 实测站）

- **子模块路径**：`sites/vocs`（与本档案 `docs/sites/vocs.md` 及 `vocs.json` 严格 1:1 对应）
- **官方网站**：[https://vocs.dev/](https://vocs.dev/) · **上游仓库**：[https://github.com/wevm/vocs](https://github.com/wevm/vocs)
- **底层技术栈**：`vocs@2.14.1` + Waku `1.0` + React `19.3` + Vite `8` + Shiki + `@vocs/twoslash-rust` + MiniSearch

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2023-10-31` 立项（由以太坊 TypeScript 基础设施团队 `wevm` 为 `viem` / `wagmi` 打造） |
| **活跃时间** | 2024–至今高频演进（v2 彻底转向 Vite 8 + Waku React 19 Server Components 与 Rust Twoslash） |
| **废弃 / 演进状态** | 无（开源阵营中 *"Minimal Docs for Agents & Humans"* 理念的先锋代表） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/vocs.json`](./vocs.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-12-07`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://vocs.dev/](https://vocs.dev/) |
| **GitHub 源码仓库** | [wevm/vocs](https://github.com/wevm/vocs)（协同仓库：[wakujs/waku](https://github.com/wakujs/waku)） |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/vocs](https://www.npmjs.com/package/vocs) |
| **分类标签 (Tags)** | `#ssg` · `#react` · `#waku` · `#rsc` · `#vite` · `#rolldown` · `#mdx` · `#llms-txt` · `#ai-native` · `#shiki` |
| **运行时与打包器** | Node.js >= 20 · Vite 8 (Rolldown) + Waku 1.0 (轻量 React 19 Server Components 管线) |
| **UI 与 Markdown 引擎** | React 19 (RSC + Client Islands) · `Unified (remark + rehype) + MDX v3` |
| **高亮与全文检索** | Shiki + @vocs/twoslash-rust · MiniSearch 内置客户端全文检索索引 |
| **数学公式与流程图库** | remark-math + rehype-katex (本地 KaTeX 0.19) ； 内置 ondine (Rust Wasm 构建期直出内联 Mermaid SVG，零客户端图表 JS！) |
| **核心依赖库 (Core Libs)** | `vocs`、`waku`、`react`、`vite`、`ondine`、`@vocs/twoslash-rust`、`shiki`、`minisearch` |
| **本子站实测锁定版本** | `vocs@2.14.1` · `waku@1.0.0-rc.5` · `react@19.3.1` · `vite@8.4.0` · `ondine@0.0.3` · `@vocs/twoslash-rust@0.1.0` · `shiki@3.23.0` · `minisearch@7.2.0` · `katex@0.19.1` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **105.29 s (105,287 ms)** | **506 ms** (232 ms) | 128 ms / 506 ms | 542.0 KB (26 请求) | 15613.4 KB (340 文件) | 9656.6 KB / **2308.8 KB** | `6` 个 | Vocs MiniSearch 静态索引 · `llms.txt` · HTML 37.79× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`wevm/vocs`](https://github.com/wevm/vocs) | `2023-10-13` | `2026-12-07` | ★ 1,573 | 919 | `2023` (313) | `vocs@2.14.1` (2026-11-18) |
| [`wakujs/waku`](https://github.com/wakujs/waku) | `2023-03-03` | `2026-12-07` | ★ 6,497 | 2,131 | `2025` (592) | `v1.0.0-rc.5` (2026-11-11) |

### GitHub 双仓库协同历年提交活跃度表（`2023–2026`）

| 年份 | `wevm/vocs` | `wakujs/waku` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | :--- |
| `2023` | 313 | 464 | **777** | `███████████████░` |
| `2024` | 261 | 578 | **839** | `████████████████` |
| `2025` | 124 | 592 | **716** | `██████████████░░` |
| `2026` | 221 | 497 | **718** | `██████████████░░` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（自描述）

1. **在 React 19 生态跳出 Next.js 重型锁定的清新路线（Vite 8 + Waku RSC）**：对比 `fumadocs` 与 `nextra` 强绑定整套 Next.js App Router 编译管线，Vocs v2 选用了极简的 **Waku (`1.0.0-rc.5`)** 作为 React Server Components 底座并直连 Vite 8 Rolldown，兼具 RSC 编译期组件下沉能力与克制的极简工程美学（内置 `@vocs/twoslash-rust` 静态类型推导）。
2. **实测发现一：内置 `ondine@0.0.3`（Rust Wasm）构建期直出 Mermaid SVG，客户端图表 JS 严格为 `0 B`**：绝大多数 SSG 必须在浏览器端加载约 `1.5 MB`（未压缩超 `5 MB`）的 `mermaid.min.js` 才能异步绘图；而 `vocs@2.14.1` 默认集成 wevm 自研的 `ondine`，在构建期直接将一字未改的 ```` ```mermaid ```` 围栏编译为绑定 `--ondine-bg` / `--ondine-fg` CSS 变量的内联 `<svg class="ondine">`。实测图表就绪耗时与正文首屏完全重合（`diagramReadyMs == proseReadyMs == 506 ms`），且导出 `/llms-full.txt` 时自动还原为原始 Mermaid 代码块。
3. **实测发现二：内置 `rehypeShiki` 优先级抢占数学围栏，以及 AI Agent 双生语料导出细节**：
   - **公式 AST 抢占机制**：Vocs 内置的 `rehypeShiki`（设置了 `fallbackLanguage: 'plaintext'`）固定排在用户 `markdown.rehypePlugins` 之前执行——若直接挂载 `remark-math` + `rehype-katex`，块级 `$$...$$` 生成的 `<pre><code class="language-math math-display">` 会被 Shiki 当作普通文本代码块提前消费而导致公式渲染失效；必须在 `remarkMath` 之后追加轻量 Remark AST 转换预先标记为 `<div class="math math-display">` 方可绕过抢占。
   - **一等公民 `llms.txt` 与子路径静态落盘**：开启 `renderStrategy: 'full-static'` 后，构建期零配置原生生成 `/llms.txt`、`/llms-full.txt`、`markdown-manifest.json`（含 SHA-256 摘要）及每页平行 `.md` 镜像；唯在配置非根路径 `basePath: '/vocs'` 时，Waku 静态预渲染器会将根路由落盘至父级路径，需在 `postbuild.mjs` 中对齐回 `dist/public/index.html`。

