---
title: "jupyter-book-v1 站点与生命周期档案 (Jupyter Book v1)"
description: "实测子模块 sites/jupyter-book-v1：基于 Python Sphinx + MyST-NB + sphinx-book-theme 的第一代科研可执行电子书框架（与 v2 mystmd 跨代对比）"
---

# `jupyter-book-v1` 站点档案（Jupyter Book v1 · Sphinx 初代科研电子书实测站）

- **子模块路径**：`sites/jupyter-book-v1`（与本档案 `docs/sites/jupyter-book-v1.md` 及 `jupyter-book-v1.json` 严格 1:1 对应）
- **官方网站**：[https://jupyterbook.org/v1/](https://jupyterbook.org/v1/) · **上游仓库**：[https://github.com/jupyter-book/jupyter-book](https://github.com/jupyter-book/jupyter-book)
- **底层技术栈**：`jupyter-book==1.0.4.post1` + Sphinx 7 + MyST-NB + MyST-Parser + `sphinx-book-theme` + MathJax 3 + Mermaid 12.3

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2018-06-14` 立项（Executable Books 社区发起，旨在用 YAML 封装晦涩的 `conf.py`） |
| **活跃时间** | 2019–2024（全球高校数据科学教材、机器学习讲义与 `.ipynb` 可执行书籍事实标准） |
| **废弃 / 演进状态** | **已被 v2 架构重写取代**：`1.0.4.post1` 为 Sphinx 底座末代稳定版；2.0 起官方彻底抛弃 Sphinx，转向 TypeScript `mystmd` 引擎 |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
> 独立结构化元数据文件：[`docs/sites/jupyter-book-v1.json`](./jupyter-book-v1.json)（含完整元数据、Tag、依赖 Lib 与 `github` API 节点，采样日期：`2026-11-30`）

### 站点元数据与底层依赖库（Libs）

| 元数据属性 | 内容详情 |
| :--- | :--- |
| **官方网站 (Website)** | [https://jupyterbook.org/v1/](https://jupyterbook.org/v1/) |
| **GitHub 源码仓库** | [jupyter-book/jupyter-book](https://github.com/jupyter-book/jupyter-book)（协同仓库：[executablebooks/MyST-NB](https://github.com/executablebooks/MyST-NB)、[executablebooks/sphinx-book-theme](https://github.com/executablebooks/sphinx-book-theme)） |
| **包管理仓库 (Registry)** | [https://pypi.org/project/jupyter-book/1.0.4.post1/](https://pypi.org/project/jupyter-book/1.0.4.post1/) |
| **分类标签 (Tags)** | `#ssg` · `#python` · `#jupyter` · `#sphinx` · `#myst-markdown` · `#scientific-publishing` · `#toc-yml` · `#legacy-v1` · `#superseded` |
| **运行时与打包器** | Python >= 3.9 · Sphinx 7 Builder + MyST-NB + PyData Sphinx Theme |
| **UI 与 Markdown 引擎** | Bootstrap 5 + Jinja2 (sphinx-book-theme 三栏学术布局) · `Docutils + MyST-Parser + MyST-NB` |
| **高亮与全文检索** | Pygments · Sphinx 内置静态中文分词索引 (searchindex.js) |
| **数学公式与流程图库** | sphinx.ext.mathjax (MathJax 3 矢量 SVG + 公式自动编号与 {eq} 交叉引用) ； sphinxcontrib-mermaid (桥接本地 Mermaid 12.3) |
| **核心依赖库 (Core Libs)** | `jupyter-book`、`sphinx`、`myst-nb`、`myst-parser`、`sphinx-book-theme`、`sphinx-design`、`pygments` |
| **本子站实测锁定版本** | `jupyter-book@1.0.4.post1` · `sphinx@7.4.7` · `myst-nb@1.4.0` · `myst-parser@3.0.1` · `sphinx-book-theme@1.3.0` · `sphinx-design@0.8.0` · `sphinxcontrib-mermaid@2.1.1` · `pygments@2.21.0` · `jieba@0.42.1` |

### ⚡ 同源 6 章冷构建、浏览器查看渲染与产物体积实测（`benchmark` 节点）

| 冷构建耗时 | 首屏正文就绪 (FCP) | 站内切页 / 图表渲染 | 单页传输 (Gzip) | 整站总体积 | JS 原始 / Gzip | 正文 `<script>` | 离线搜索 / AI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **5.24 s (5,235 ms)** | **687 ms** (448 ms) | 354 ms / 2298 ms | 847.8 KB (27 请求) | 14614.2 KB (159 文件) | 9285.4 KB / **2842.9 KB** | `25` 个 | Sphinx 静态分词索引 · HTML 13.05× |

### GitHub 仓库 API 指标快照

| 官方仓库 | 创建日期 | 最近推送 | Stars | 默认分支总提交 | 峰值年份 (提交数) | 最新 Release |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| [`jupyter-book/jupyter-book`](https://github.com/jupyter-book/jupyter-book) | `2018-06-14` | `2026-11-25` | ★ 4,296 | 217 | `2025` (95) | `v2.2.0` (2026-11-25) |
| [`executablebooks/MyST-NB`](https://github.com/executablebooks/MyST-NB) | `2020-02-18` | `2026-11-02` | ★ 242 | 455 | `2020` (225) | `v1.4.0` (2026-03-02) |
| [`executablebooks/sphinx-book-theme`](https://github.com/executablebooks/sphinx-book-theme) | `2020-03-02` | `2026-11-02` | ★ 495 | 896 | `2020` (447) | `v1.4.0` (2026-07-19) |

### GitHub 双仓库协同历年提交活跃度表（`2018–2026`）

| 年份 | `jupyter-book/jupyter-book` | `executablebooks/MyST-NB` | `executablebooks/sphinx-book-theme` | 合计提交 | 合计活跃趋势条 |
| :--- | ---: | ---: | ---: | ---: | :--- |
| `2018` | 0 | — | — | **0** | `░░░░░░░░░░░░░░░░` |
| `2019` | 0 | — | — | **0** | `░░░░░░░░░░░░░░░░` |
| `2020` | 0 | 225 | 447 | **672** | `████████████████` |
| `2021` | 0 | 31 | 83 | **114** | `███░░░░░░░░░░░░░` |
| `2022` | 0 | 51 | 116 | **167** | `████░░░░░░░░░░░░` |
| `2023` | 0 | 63 | 85 | **148** | `████░░░░░░░░░░░░` |
| `2024` | 70 | 32 | 73 | **175** | `████░░░░░░░░░░░░` |
| `2025` | 95 | 35 | 10 | **140** | `███░░░░░░░░░░░░░` |
| `2026` | 52 | 18 | 82 | **152** | `████░░░░░░░░░░░░` |
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与 v1 -> v2 跨代取舍

1. **用集中式 `_toc.yml` 解耦 Sphinx 分布式 `{toctree}`**：原生 Sphinx 要求在每层 `index.md` 内手写 ```` ```{toctree} ```` 指令，而 Jupyter Book v1 引入声明式 `_toc.yml`（`format: jb-book`）与 `only_build_toc_files: true`，一举解决了子章节重排繁琐与根目录 `README.md` 误报孤立页的痛点。
2. **版本锁死带来的生态滞后**：为兼容 `MyST-NB` 与 `sphinx-book-theme`，`jupyter-book 1.0.4.post1` 将底层锁死在 `sphinx<8` 与旧版 `myst-parser`，无法直接享受新版 Sphinx 9 与 `myst-parser 5.x` 原生内置的 GFM `alert` 等新特性。
3. **重型 Python + Bootstrap 5 + RequireJS 历史包袱**：继承了 PyData / Bootstrap 5 多层样式表与旧式脚本加载链路，冷构建速度与前端脚本净重明显不及纯静态轻量框架，这也直接促使官方团队在 v2 中另起炉灶重写 `mystmd`。
