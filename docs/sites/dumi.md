---
title: "dumi 站点与生命周期档案 (dumi)"
description: "实测子模块 sites/dumi：蚂蚁集团开源的 React 组件库研发与交互式 Demo 文档框架"
---

# `dumi` 站点档案（dumi · React 组件库文档实测站）

- **子模块路径**：`sites/dumi`（与本档案 `docs/sites/dumi.md` 及 `dumi.json` 严格 1:1 对应）
- **官方网站**：[https://d.umijs.org/](https://d.umijs.org/) · **上游仓库**：[https://github.com/umijs/dumi](https://github.com/umijs/dumi)
- **底层技术栈**：`dumi@2` + Umi 4 + React 18 + Unified (remark/rehype) + 内置中英文分词索引

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2020-01-09` 开源发布 |
| **活跃时间** | 2020 至今（Ant Design 5、ahooks、AntV 等国内主流 React 组件库文档底座） |
| **废弃 / 演进状态** | 无（稳定维护中） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/dumi.json`](./dumi.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-29`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://d.umijs.org/](https://d.umijs.org/) |
| **GitHub 源码仓库** | [umijs/dumi](https://github.com/umijs/dumi) |
| **包管理仓库 (Registry)** | [https://www.npmjs.com/package/dumi](https://www.npmjs.com/package/dumi) |
| **分类标签 (Tags)** | `#ssg` · `#react` · `#component-library` · `#live-demo` · `#ant-design` · `#umi` · `#remark` |
| **运行时与打包器** | Node.js >= 18 · Umi 4 + Webpack 5 / MFSU + Babel |
| **UI 与 Markdown 引擎** | React 18 · `Unified (remark + rehype) + dumi MDX Demo Transformer` |
| **高亮与全文检索** | Prism (prism-react-renderer) + 实时可执行 TSX Demo 沙盒 · dumi 内置本地全文检索索引（原生支持中英文切词） |
| **数学公式与流程图库** | remark-math + rehype-katex ； 客户端 Mermaid 组件扩展 |
| **核心依赖库 (Core Libs)** | `dumi`、`react`、`umi`、`prism-react-renderer`、`remark-gfm` |
| **本子站实测锁定版本** | `dumi@2.4.57` · `react@18.3.1` · `katex@0.19.1` · `mermaid@12.3.0` · `remark-math@5.1.1` · `rehype-katex@6.0.3` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **36.27 s (36,275 ms)** | **1103 ms** (1088 ms) | 49 ms / 1103 ms | 588.9 KB (13 请求) | 8248.2 KB (168 文件) | 6990.6 KB / **2028.0 KB** | `2` 个 | dumi 内置中英检索 · HTML 0.21× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`umijs/dumi`](https://github.com/umijs/dumi) | `2019-10-23` | `2026-11-11` | ★ 3,797 | 2,115 | `2020` (665) | `v2.4.57` (2026-11-11) |

### GitHub 主分支历年提交活跃度表（`2019–2026`）

| 年份 | 提交数 (Commits) | 占峰值比 | 活跃度趋势条 | 阶段状态 |
| :--- | ---: | ---: | :--- | :--- |
| `2019` | **120** | 18.0% | `███░░░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2020` | **665** | 100.0% | `████████████████` | 🔥 历史最高峰 |
| `2021` | **329** | 49.5% | `████████░░░░░░░░` | 🔵 稳健迭代 |
| `2022` | **448** | 67.4% | `███████████░░░░░` | 🟢 高频活跃 |
| `2023` | **297** | 44.7% | `███████░░░░░░░░░` | 🔵 稳健迭代 |
| `2024` | **128** | 19.2% | `███░░░░░░░░░░░░░` | 🔵 稳健迭代 |
| `2025` | **18** | 2.7% | `█░░░░░░░░░░░░░░░` | 🟡 低频维护 |
| `2026` | **110** | 16.5% | `███░░░░░░░░░░░░░` | 🟡 低频维护 |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界

1. **代码块即交互式 React Demo 沙盒（`pure` 修饰符反转）**：与常规文档站相反，dumi 默认将 ```` ```jsx ```` / ```` ```tsx ```` 代码块直接编译为可交互的实时 React 组件预览卡片；若仅需静态代码展示，必须显式添加 `| pure` 修饰符！
2. **对中文团队极其友好的开箱体验与异步分片索引机制**：默认内置 `:::info` / `:::warning{title="..."}` 容器指令与 `<SourceCode>` / `<Badge>` 主题组件；全文检索无需外部服务，构建期自动将全部章节正文序列化进按需加载的 `meta__docs.*.async.js`（实测 Webpack 压缩器会将中文字符转义为大写十六进制 Unicode 序列如 `\u6570\u5B66`，搜索审计脚本需先解码再校验召回）。
3. **重型 Umi 4 + Webpack 构建底座**：面向组件研发场景携带了完整的 Babel / Webpack 编译管线，纯散文静态构建耗时（`36.27 s`）与前端 JS 水合体积显著高于轻量静态引擎。

