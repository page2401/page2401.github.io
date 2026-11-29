---
title: "04. 目录结构与路由取舍"
description: "标准 GFM 母版多级目录结构：检验派生至不同框架时如何处理首页命名、排序前缀与嵌套侧边栏。"
---

# 04. 目录结构与路由取舍（母版多级目录基准）

本章节在母版 `docs/04-directory/` 下建立了一个标准的多级嵌套子目录 `nested/`，用于检验同一套物理文档树在派生到五大不同目录流派时被迫发生的结构变形：

1. **母版结构（`docs/`）**：纯语义目录 + 相对路径 Markdown 文件链接（`./nested/01-order-and-url.md`），在本地编辑器、Obsidian 或 GitHub 网页端均可直接点击跳转阅读。
2. **派生变形实录**：
   - 派生至 **VitePress v1**：平铺至仓库根目录，需在配置中用 `srcExclude` 屏蔽仓库 `README.md`；
   - 派生至 **VitePress v2**：保留 `docs/` 但需将静态资源迁入 `docs/public/`，若启用 `rewrites` 抹除 `01-` 前缀则会破坏离线 `.md` 相对链接；
   - 派生至 **VuePress (v1 / v2)**：必须将目录入口 `index.md` 改名为 `README.md`，链接后缀改为 `.html`；
   - 派生至 **Astro Starlight**：整体深迁入 3 层前置目录 `src/content/docs/`，去掉 `01-` 文件名前缀改由 Frontmatter `order` 排序（导致物理文件树字母乱序，且 `autogenerate` 直接暴露英文目录名 `nested`）；
   - 派生至 **SveltePress (SvelteKit 3)**：彻底废除 `svelte.config.js` 内聚至 `vite.config.ts`，但每篇文档强制独占一个子目录并命名为 `src/routes/<slug>/+page.md`；
   - 派生至 **Jupyter Book v2 (`mystmd`) / Zensical / Vocs**：`mystmd` 单一 `myst.yml` 会强制抹除文件名前导数字序号（`01-annotations.md` 映射为 `/annotations/`）；Zensical 以纯正 `zensical.toml` 取代 `mkdocs.yml`；Vocs 迁入 `src/pages/*.mdx` 并自动导出平行 `.md` 与 `llms.txt`；
   - 派生至 **Antora / Shiroa / Hakyll / Documenter.jl (异构与编程契约派)**：Antora 强制采用 `modules/ROOT/pages/*.adoc` 四层企业拓扑；Shiroa 由根级 `book.typ` 编程式挂载 `*.typ`；Hakyll 由 Haskell `site.hs` `Rules` Monad 与 `relativizeUrls` 纯函数生成路由；Julia `Documenter.jl` 由 `make.jl` `pages` 数组驱动；
   - 派生至 **Storybook Docs / Ruby 三代演进**：Storybook 完全解耦物理目录，靠 `.mdx` 内 `<Meta title="A/B/C" />` 字符串虚拟化侧边栏并输出查询参数路由；Ruby 阵营则清晰呈现了从 Jekyll 根级平铺混居到 Middleman `source/` 再到 Bridgetown `src/` 的结构净化历程；
   - 派生至 **Docsify (v4 / v5)**：需额外创建 `_sidebar.md` 索引文件并强绑定 `.nojekyll`。

## 母版嵌套子文档入口

- [进入子文档 A：排序前缀与 URL 纯净度权衡](./nested/01-order-and-url.md)
- [进入子文档 B：多级子目录与侧边栏同步机制](./nested/02-sidebar-sync.md)
