---
title: "zensical 站点与生命周期档案 (Zensical)"
description: "实测子模块 sites/zensical：Material for MkDocs 原班团队用 Rust 打造的下一代静态文档生成器，实测 zensical.toml 与亚秒级构建"
---

# `zensical` 站点档案（Zensical · MkDocs Material 官方团队 Rust 继任实测站）

- **子模块路径**：`sites/zensical`（与本档案 `docs/sites/zensical.md` 及 `zensical.json` 严格 1:1 对应）
- **官方网站**：[https://zensical.org/](https://zensical.org/) · **上游仓库**：[https://github.com/zensical/zensical](https://github.com/zensical/zensical)
- **底层技术栈**：`zensical==0.1.4` (Rust Core) + `zensical-ui==0.0.44` + `pymdown-extensions` + Pygments + 本地 KaTeX / Mermaid

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2025-05-18` 立项（解释了 `mkdocs-material` 自 2025 年起研发重心转移的幕后动向） |
| **活跃时间** | 2025–2026 极高频迭代（短时间内斩获 ★ 6,200+ Stars，成为 Python/Rust 跨界最受瞩目的新星） |
| **废弃 / 演进状态** | 无（官方定位为 Material for MkDocs 的长期现代化继任底座） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/zensical.json`](./zensical.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-29`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://zensical.org/](https://zensical.org/) |
| **GitHub 源码仓库** | [zensical/zensical](https://github.com/zensical/zensical)（协同仓库：[squidfunk/mkdocs-material](https://github.com/squidfunk/mkdocs-material)） |
| **包管理仓库 (Registry)** | [https://pypi.org/project/zensical/](https://pypi.org/project/zensical/) |
| **分类标签 (Tags)** | `#ssg` · `#rust` · `#python` · `#mkdocs-successor` · `#toml-config` · `#pymdownx` · `#instant-nav` |
| **运行时与打包器** | Rust Native Core + Python >= 3.10 (PyO3 / Wheel 发行) · Zensical Rust Builder + zensical-ui |
| **UI 与 Markdown 引擎** | Zensical Modern Material UI (Instant Navigation + Lucide Icons) · `Python-Markdown + pymdown-extensions (向原生 Rust 解析管线演进)` |
| **高亮与全文检索** | Pygments (pymdownx.highlight) · Zensical 内置离线全文检索索引 (search.json) |
| **数学公式与流程图库** | pymdownx.arithmatex + 本地 KaTeX 0.19 ； pymdownx.superfences + 本地 Mermaid 12.3 |
| **核心依赖库 (Core Libs)** | `zensical`、`zensical-ui`、`pymdown-extensions`、`markdown`、`pygments` |
| **本子站实测锁定版本** | `zensical@0.1.4` · `zensical-ui@0.0.44` · `pymdown-extensions@13.1.2` · `Markdown@3.11.4` · `Pygments@2.21.0` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **718 ms** | **991 ms** (372 ms) | 93 ms / 1764 ms | 1757.7 KB (13 请求) | 7552.7 KB (87 文件) | 5881.1 KB / **1698.2 KB** | `9` 个 | Zensical 内置索引 (search.json) |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`zensical/zensical`](https://github.com/zensical/zensical) | `2025-05-18` | `2026-11-28` | ★ 6,287 | 748 | `2026` (526) | `v0.1.4` (2026-11-27) |
| [`squidfunk/mkdocs-material`](https://github.com/squidfunk/mkdocs-material) | `2016-01-28` | `2026-11-19` | ★ 27,652 | 6,794 | `2020` (1,321) | `9.8.2` (2026-11-19) |

### GitHub 双仓库协同历年提交活跃度表（`2016–2026`）

| 年份 | `zensical/zensical` | `squidfunk/mkdocs-material` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | :--- |
| `2016` | — | 240 | **240** | `███░░░░░░░░░░░░░` |
| `2017` | — | 656 | **656** | `████████░░░░░░░░` |
| `2018` | — | 195 | **195** | `██░░░░░░░░░░░░░░` |
| `2019` | — | 502 | **502** | `██████░░░░░░░░░░` |
| `2020` | — | 1,321 | **1,321** | `████████████████` |
| `2021` | — | 1,004 | **1,004** | `████████████░░░░` |
| `2022` | — | 882 | **882** | `███████████░░░░░` |
| `2023` | — | 1,171 | **1,171** | `██████████████░░` |
| `2024` | — | 484 | **484** | `██████░░░░░░░░░░` |
| `2025` | 222 | 250 | **472** | `██████░░░░░░░░░░` |
| `2026` | 526 | 89 | **615** | `███████░░░░░░░░░` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与 `MkDocs Material` -> `Zensical` 跨代跃迁

1. **用类型安全的 `zensical.toml` 终结 `!!python/name:` 顽疾**：在传统 `mkdocs.yml` 中，接入 Mermaid 自定义围栏必须书写 `format: !!python/name:pymdownx.superfences.fence_code_format` 这类非标准 Python 对象反序列化标签（导致常规 YAML 解析器报错且存在安全隐患）；Zensical 改用纯正 TOML 字符串声明，彻底实现了配置数据化。
2. **Rust 引擎驱动的亚秒级构建与全新 `search.json` 架构**：摆脱了传统 MkDocs 插件链繁重的串行 I/O 开销，6 章基准站点空缓存冷构建从秒级压缩至亚秒级，并直接输出紧凑的根级 `search.json` 索引。
3. **零迁移阵痛继承 `!!!` 与 `===` 内容资产**：既有 `docs/*.md` 中的 `!!! warning` 缩进提示框、`???` 折叠块、`hl_lines="3 7-9"` 行高亮与 `=== "Tab"` 代码组无需重写正文即可平滑迁入（同样需在 `[project.theme]` 中显式设置 `font = false` 以关闭默认 Google Fonts 外链）。
