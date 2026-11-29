---
title: "antora 站点与生命周期档案 (Antora AsciiDoc)"
description: "实测子模块 sites/antora：彻底跳出 Markdown 方言碎片化的企业级多仓库文档标杆，基于标准 AsciiDoc (*.adoc)"
---

# `antora` 站点档案（Antora · AsciiDoc 企业多仓实测站）

- **子模块路径**：`sites/antora`（与本档案 `docs/sites/antora.md` 及 `antora.json` 严格 1:1 对应）
- **官方网站**：[https://antora.org/](https://antora.org/) · **引擎仓库**：[https://github.com/asciidoctor/asciidoctor.js](https://github.com/asciidoctor/asciidoctor.js)
- **底层技术栈**：`@antora/site-generator` + `Asciidoctor.js` + Handlebars 静态模板 + `@antora/lunr-extension`

## 1. 生命周期定位（开始 / 活跃 / 废弃时间）

| 指标 | 时间节点与演进状态 |
| :--- | :--- |
| **开始时间** | Asciidoctor 始于 `2013-02`；Antora 1.0 发布于 `2018-04` |
| **活跃时间** | 2018 至今（Fedora、Spring、Couchbase、Apache Camel 等超大型多仓软件文档基石） |
| **废弃 / 演进状态** | 无（稳定演进，核心源码托管于 GitLab `antora/antora`） |

## 2. 独立 JSON 元数据与 GitHub 历年提交活跃度

<!-- GITHUB_API_TABLE_START -->
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界

1. **彻底终结 Markdown 方言碎片化**：AsciiDoc 在语言规范层原生内置五类警示块（`[NOTE]` / `[TIP]` / `[IMPORTANT]` / `[WARNING]` / `[CAUTION]`）、`[%collapsible]` 折叠块、`<1>` 代码行号气泡标注、跨行合并表格与 `include::` 文件片段复用，零三方补丁冲突。
2. **严格的四层多仓库工程拓扑**：强制采用 `antora-playbook.yml` + `antora.yml` + `modules/ROOT/pages/*.adoc` + `nav.adoc` 架构，搭配 `xref:04-directory/nested/01-order-and-url.adoc[]` 强语义交叉引用，专为跨十余个 Git 仓库、多版本并行的企业文档而生。
3. **非 Markdown 语法迁移门槛**：既有 `.md` 知识库迁入时须将标题（`=` 替代 `#`）、链接（`link:url[text]`）、代码块（`[source,ts]` + `----`）全部改写为 `.adoc` 语法（可通过本站 `/converter/` 方言互转工具预览转换效果）。
