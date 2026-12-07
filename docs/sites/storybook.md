---
title: "storybook 站点与生命周期档案 (Storybook Docs)"
description: "实测子模块 sites/storybook：91.7k Star 前端组件车间霸主 Storybook v10 Addon Docs (.mdx) 实测及与蚂蚁 dumi 双雄对照"
---

# `storybook` 站点档案（Storybook v10 Docs · 组件车间双雄对照）

- **子模块标识**：`storybook`（与 `sites/storybook`、`docs/sites/storybook.md` 及 `storybook.json` 严格 1:1 对应）
- **线上实测预览**：[`https://page.2401.xyz/storybook/`](https://page.2401.xyz/storybook/) · **独立源码仓**：[`page2401/storybook`](https://github.com/page2401/storybook)
- **官方网站**：[https://storybook.js.org/](https://storybook.js.org/) · **上游仓库**：[https://github.com/storybookjs/storybook](https://github.com/storybookjs/storybook)

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2016-03` 开源（React Storybook 初代） |
| **活跃时间** | 2016 至今超高频提交（总提交超 6 万次、★ 91.7k，覆盖 React/Vue/Svelte/Angular/Web Components 全技术栈组件开发） |
| **架构演进节点** | v7 全面拥抱 Vite 与 MDX 2/3；v9–v10 大幅精简依赖体积并转向纯 ESM，固化了 CSF（Component Story Format）+ `.mdx` 附属文档模式 |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/storybook.json`](./storybook.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-12-07`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://storybook.js.org/](https://storybook.js.org/) |
| **GitHub 源码仓库** | [storybookjs/storybook](https://github.com/storybookjs/storybook) |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/storybook](https://www.npmjs.com/package/storybook) |
| **分类标签 (Tags)** | `#ssg` · `#react` · `#vite` · `#mdx` · `#component-workshop` · `#design-system` · `#storybook` |
| **运行时与打包器** | Node.js >= 20 · Vite + Storybook Manager/Preview 双端独立打包管线 (storybook build) |
| **UI 与 Markdown 引擎** | React 19 + @storybook/theming (Manager 壳层与 iframe.html 沙盒双帧隔离) · `@storybook/addon-docs (MDX v3 + CSF 3 `<Meta>` / `<Canvas>` 组件契约)` |
| **高亮与全文检索** | Prism / Storybook SyntaxHighlighter · Manager 侧边栏基于 index.json 的组件与 Docs 标题模糊过滤 |
| **数学公式与流程图库** | mdxPluginOptions 注入 remark-math + rehype-katex (本地 KaTeX 0.19) ； MDX 自定义 Mermaid 组件封装本地 mermaid 12.3 |
| **核心依赖库 (Core Libs)** | `storybook`、`@storybook/react-vite`、`@storybook/addon-docs`、`react`、`vite` |
| **本子站实测锁定版本** | `storybook@10.6.9` · `@storybook/react-vite@10.6.9` · `@storybook/addon-docs@10.6.9` · `react@19.3.1` · `vite@8.4.0` · `katex@0.19.1` · `mermaid@12.3.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **10.97 s (10,974 ms)** | **2127 ms** (1096 ms) | 153 ms / 2127 ms | 2149.1 KB (22 请求) | 14346.2 KB (177 文件) | 12842.5 KB / **3409.4 KB** | `3` 个 | Storybook CSF 树索引 (index.json) · HTML 1.19× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`storybookjs/storybook`](https://github.com/storybookjs/storybook) | `2016-03-18` | `2026-12-07` | ★ 91,918 | 92,944 | `2026` (15,528) | `v11.0.2` (2026-12-03) |

### GitHub 主分支历年提交活跃度表（`2016–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2016` | **2,401** | 15.5% | `██░░░░░░░░░░░░░░` | 🟢 高频活跃 |
| `2017` | **5,196** | 33.5% | `█████░░░░░░░░░░░` | 🟢 高频活跃 |
| `2018` | **7,661** | 49.3% | `████████░░░░░░░░` | 🟢 高频活跃 |
| `2019` | **8,908** | 57.4% | `█████████░░░░░░░` | 🟢 高频活跃 |
| `2020` | **7,847** | 50.5% | `████████░░░░░░░░` | 🟢 高频活跃 |
| `2021` | **6,338** | 40.8% | `███████░░░░░░░░░` | 🟢 高频活跃 |
| `2022` | **8,936** | 57.5% | `█████████░░░░░░░` | 🟢 高频活跃 |
| `2023` | **10,144** | 65.3% | `██████████░░░░░░` | 🟢 高频活跃 |
| `2024` | **9,271** | 59.7% | `██████████░░░░░░` | 🟢 高频活跃 |
| `2025` | **10,703** | 68.9% | `███████████░░░░░` | 🟢 高频活跃 |
| `2026` | **15,528** | 100.0% | `████████████████` | 🔥 历史最高峰 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与实测工程发现（`Storybook` ↔ `dumi` 组件文档双雄对比）

1. **“车间双帧隔离（Manager + `iframe.html`）” vs “一体式文档门户（`dumi`）”**：
   - **Storybook** 本质是**组件开发测试车间（Workshop）**：顶层 `index.html` 仅渲染左侧 Story 树与工具栏（Manager），正文与 `<Canvas>` 组件实例运行在独立的内部 `iframe.html?id=...&viewMode=docs` 中。优势是组件库的全局 CSS Reset 永远不会污染外层导航栏；代价是静态产物需同时加载 Manager 与 Preview 两套运行时、URL 退化为查询参数 `?path=/docs/...`（不利于传统 SEO 与散文阅读），且无内置全文散文搜索引擎（仅过滤侧栏标题）。
   - **dumi** 则是**以文档阅读与门户体验为中心（Doc-First）**：将代码块直接内联编译进同一单页应用路由树（干净 URL、内置全文中英检索、首屏更轻），更适合对外发布组件库官网（如 Ant Design），但在极端样式隔离与跨框架 Story 控件（Controls / Actions / Visual Tests）生态上不及 Storybook。
2. **`<Meta title="..."/>` 虚拟目录树**：在 Storybook 中，物理文件路径完全不影响线上导航结构，一切侧边栏分组由 `.mdx` 内的 `<Meta title="Benchmark/04. 目录结构与路由取舍/Nested/..." />` 斜杠字符串决定。
3. **`strictZeroCdn` 隐藏外链陷阱**：Storybook 默认采集匿名遥测（须在 `.storybook/main.ts` 配置 `core: { disableTelemetry: true }`），且内置主题样式常携带 Google Fonts（`Nunito Sans`）字体声明，内网离线部署须通过构建钩子剥离外部字体引用。
