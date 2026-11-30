---
title: "sveltepress 站点与生命周期档案 (SveltePress)"
description: "实测子模块 sites/sveltepress：基于 Svelte 5 Runes + SvelteKit 3 + Vite 8 的文档生成器，补齐 Vue / React / Svelte 三大前端框架对比拼图"
---

# `sveltepress` 站点档案（SveltePress · Svelte 5 Runes 文档实测站）

- **子模块路径**：`sites/sveltepress`（与本档案 `docs/sites/sveltepress.md` 及 `sveltepress.json` 严格 1:1 对应）
- **官方网站**：[https://sveltepress.site/](https://sveltepress.site/) · **上游仓库**：[https://github.com/SveltePress/sveltepress](https://github.com/SveltePress/sveltepress)
- **底层技术栈**：`@sveltepress/vite` + `@sveltepress/theme-default` + Svelte 5 + SvelteKit 3 + Vite 8 + Shiki + Pagefind

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2022-12-23` 立项（受 VitePress 启发，专为 SvelteKit 量身打造的文档与博客引擎） |
| **活跃时间** | 2023–2026 紧跟上游前沿（第一时间完成 Svelte 5 Runes、SvelteKit 3 与 Vite 8 全面适配） |
| **废弃 / 演进状态** | 无（当前 Svelte 社区最活跃的官方文档框架代表） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/sveltepress.json`](./sveltepress.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://sveltepress.site/](https://sveltepress.site/) |
| **GitHub 源码仓库** | [SveltePress/sveltepress](https://github.com/SveltePress/sveltepress)（协同仓库：[sveltejs/kit](https://github.com/sveltejs/kit)） |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/@sveltepress/vite](https://www.npmjs.com/package/@sveltepress/vite) |
| **分类标签 (Tags)** | `#ssg` · `#svelte5` · `#sveltekit` · `#vite` · `#rolldown` · `#shiki` · `#pagefind` |
| **运行时与打包器** | Node.js >= 22.17 · Vite 8 (Rolldown) + SvelteKit 3 (@sveltejs/adapter-static) |
| **UI 与 Markdown 引擎** | Svelte 5 (Runes 编译期无虚拟 DOM 响应式) · `Unified (remark + rehype) -> Svelte 5 组件编译器` |
| **高亮与全文检索** | Shiki (内置 Twoslash 与行级指令) · Pagefind (Rust Wasm 中文离线分词索引) |
| **数学公式与流程图库** | remark-math + rehype-katex (本地 KaTeX 0.19) ； Svelte 5 客户端钩子 + 本地 Mermaid 12.3 |
| **核心依赖库 (Core Libs)** | `@sveltepress/vite`、`@sveltepress/theme-default`、`svelte`、`@sveltejs/kit`、`vite`、`shiki`、`pagefind` |
| **本子站实测锁定版本** | `@sveltepress/vite@1.10.0` · `@sveltepress/theme-default@8.12.0` · `svelte@5.59.2` · `@sveltejs/kit@3.4.1` · `vite@8.4.0` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **25.09 s (25,094 ms)** | **444 ms** (384 ms) | 121 ms / 521 ms | 142.7 KB (24 请求) | 8276.6 KB (214 文件) | 6464.2 KB / **1801.0 KB** | `3` 个 | Pagefind (Wasm) · HTML 17.57× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`SveltePress/sveltepress`](https://github.com/SveltePress/sveltepress) | `2022-12-23` | `2026-11-30` | ★ 538 | 2,067 | `2023` (1,020) | `@sveltepress/theme-default@8.12.3` (2026-11-30) |
| [`sveltejs/kit`](https://github.com/sveltejs/kit) | `2020-10-15` | `2026-11-29` | ★ 20,932 | 8,068 | `2022` (2,118) | `@sveltejs/adapter-node@6.0.6` (2026-11-25) |

### GitHub 双仓库协同历年提交活跃度表（`2020–2026`）

| 年份 | `SveltePress/sveltepress` | `sveltejs/kit` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | :--- |
| `2020` | — | 444 | **444** | `███░░░░░░░░░░░░░` |
| `2021` | — | 1,334 | **1,334** | `██████████░░░░░░` |
| `2022` | 121 | 2,118 | **2,239** | `████████████████` |
| `2023` | 1,020 | 1,145 | **2,165** | `███████████████░` |
| `2024` | 222 | 615 | **837** | `██████░░░░░░░░░░` |
| `2025` | 164 | 738 | **902** | `██████░░░░░░░░░░` |
| `2026` | 540 | 1,674 | **2,214** | `████████████████` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（自描述）

1. **Markdown 即 Svelte 5 组件（补齐 Vue / React / Svelte 三大前端框架拼图）**：与 VitePress 将 `.md` 编译为 Vue SFC、Docusaurus 将 `.mdx` 编译为 React JSX 并列，SveltePress 将每篇 `+page.md` 直接编译为无虚拟 DOM 开销的 Svelte 5 组件，原生支持 ```` ```svelte live ```` 交互式响应式沙盒（直接在代码块中运行 `let count = $state(0)`）以及 `[svp! hl]` / `[svp! ++]` 专属代码行指令。
2. **实测发现一：SvelteKit 3 彻底废除 `svelte.config.js` 的单文件配置契约（`assertNoSvelteConfigFile`）**：升级至 `@sveltejs/kit@3.4.1` + `@sveltepress/vite@1.10.0` 后，框架在启动期显式执行 `assertNoSvelteConfigFile`（若项目根目录残留传统 `svelte.config.js` 会直接抛出致命错误）并移除了旧版嵌套 `kit` 命名空间；所有 `paths.base`、`@sveltejs/adapter-static` 与预渲染开关均须扁平收敛至单一 `vite.config.ts` 的 `sveltepress({ svelteKitOptions })` 中，同时严格遵循 SvelteKit 每篇文档独占子目录 `src/routes/<slug>/+page.md` 的文件系统路由约定。
3. **实测发现二：KaTeX `<annotation>` 原始花括号与行内反引号 `${` 触发 Svelte 5 模板编译报错**：由于 `+page.md` 经 Unified（Remark/Rehype）转成 HTML 后仍会被送入 Svelte 5 编译器做组件编译，实测暴露出两处隐蔽边界：
   - `rehype-katex` 在 MathML `<annotation encoding="application/x-tex">` 节点中保留了原始 LaTeX 源码（如 `e^{i\pi}`、`\mathcal{O}`），其中的 `{...}` 会被 Svelte 5 当作 JavaScript 表达式求值而直接报语法错误；需挂载后置 HAST 插件 `rehypeSvelteSafeHtml` 将 `.katex` 子树内的 `{` / `}` 统一转义为 `&#123;` / `&#125;` 方可实现母版公式零改动直通。
   - `@sveltepress/vite` 在编译行内反引号代码时会包裹为 Svelte 模板字面量 `` <code>{`...`}</code> ``，若反引号内出现未转义的 `${` 同样会触发插值解析，需在 AST 层一并防护。

