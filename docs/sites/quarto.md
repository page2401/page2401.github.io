---
title: "quarto 站点与生命周期档案 (Quarto)"
description: "实测子模块 sites/quarto：Posit 出品的 Pandoc AST 科研与数据科学出版引擎，打通 .qmd、可执行代码与公式交叉引用"
---

# `quarto` 站点档案（Quarto · 异构 Pandoc 实测站）

- **子模块路径**：`sites/quarto`（与本档案 `docs/sites/quarto.md` 及 `quarto.json` 严格 1:1 对应）
- **官方网站**：[https://quarto.org/](https://quarto.org/) · **上游仓库**：[https://github.com/quarto-dev/quarto-cli](https://github.com/quarto-dev/quarto-cli)
- **底层技术栈**：Quarto CLI (`1.11.9`) + Pandoc AST + Deno 内核 + Bootstrap 5 + KaTeX + Mermaid

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | `2020-10-16` 立项（继承 R Markdown 十年生态积淀） |
| **活跃时间** | 2022 正式发布 1.0 至今（累计突破 2 万次主分支提交，科研与数据科学出版新标杆） |
| **废弃 / 演进状态** | 无（高速活跃迭代中） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界

1. **超越普通 Markdown 的 Pandoc 统一语法（`.qmd`）**：原生统一了 `:::{.callout-warning collapse="true"}` 折叠提示框、`:::{.panel-tabset}` 多语言代码标签组、`$$...$$ {#eq-id}` 公式编号与 `@eq-id` 跨章节学术引用。
2. **一份源码横跨网页、PDF 与学术期刊**：依托内置 Haskell Pandoc 与 Typst / LaTeX 管线，无需重写语法即可将同一套 `.qmd` 编译为静态网站、PDF 论文与 Word 报告。
3. **单目录自包含发行包但体积较重**：内置 Deno 运行时、Pandoc 二进制与 Bootstrap 5 主题，虽免去了 `node_modules` 依赖地狱，但构建期 Sass 编译与默认运行时资源开销高于 Go / Rust 纯粹派生成器。
