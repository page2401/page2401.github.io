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
> 独立结构化元数据文件：[`docs/sites/zensical.json`](./zensical.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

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
| **718 ms** | **991 ms** (372 ms) | 93 ms / 1764 ms | 1757.7 KB (13 请求) | 7552.7 KB (87 文件) | 5881.1 KB / **1698.2 KB** | `9` 个 | Zensical 内置索引 (search.json) · HTML 11.14× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`zensical/zensical`](https://github.com/zensical/zensical) | `2025-05-18` | `2026-11-28` | ★ 6,301 | 748 | `2026` (526) | `v0.1.4` (2026-11-27) |
| [`squidfunk/mkdocs-material`](https://github.com/squidfunk/mkdocs-material) | `2016-01-28` | `2026-11-19` | ★ 27,654 | 6,794 | `2020` (1,321) | `9.8.2` (2026-11-19) |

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

## 3. 核心差异化特色与实测工程发现（自描述）

1. **用类型安全的 `zensical.toml` 终结 `!!python/name:` 顽疾，并以 Rust 内核实现亚秒级冷构建（`718 ms`）**：在传统 `mkdocs.yml` 中，接入自定义围栏必须书写 `format: !!python/name:pymdownx.superfences.fence_code_format` 这类非标准 Python 对象反序列化标签（导致常规 YAML 解析器报错且存在安全隐患）；Zensical 改用纯正 TOML 字符串声明，并将路由发现、MiniJinja 渲染、断链检查与根级 `site/search.json` 索引构建全部下沉至 Rust 原生扩展。
2. **实测发现一：开启 `pymdownx.quotes.callouts = true` 后原生打通母版 GFM Alerts**：在姊妹站 `mkdocs-material@9.8.2` 默认配置下，只认 `!!! note` + 4 空格缩进而会将母版未改动的 `> [!NOTE]` / `> [!CAUTION]` 退化为普通引用块；而在 Zensical 中不仅 100% 零阵痛继承既有 `!!!`、`???`、`hl_lines` 与 `=== "Tab"` 内容资产，只需启用内置 `pymdownx.quotes.callouts = true` 即可零第三方插件原生渲染全五类 GitHub 引用警报。
3. **实测发现二：达成 100% 零外部 CDN 与零 Google Fonts（`strictZeroCdn`）的三处必配开关**：
   - **阻断 Google Fonts**：默认主题会自动注入 `fonts.googleapis.com`（拉取 `Inter` 与 `JetBrains Mono`），必须在 `[project.theme]` 显式设置 `font = false`；
   - **绕开内置 Mermaid 的 `unpkg.com` 硬编码与闭合 Shadow DOM**：`zensical-ui` 的客户端 `bundle.js` 检测到默认 `.mermaid` 容器时，会主动请求 `https://unpkg.com/mermaid@12/...` 并渲染进外部样式无法穿透的 closed Shadow DOM；离线同源部署时须在 `superfences` 中将自定义围栏输出类名改为 `zensical-mermaid`，由本地托管的 `mermaid@12.3.0` 在 Light DOM 接管并订阅 `document$` 即时导航重绘；
   - **静默页头 GitHub API 运行时轮询**：配置 `repo_url` 后，默认顶栏会通过 `data-md-component="source"` 在读者浏览器端向 `api.github.com` 发起实时仓库统计请求，需通过 `overrides/partials/source.html` 覆写为纯静态仓库链接。

