---
title: "导览：Markdown 方言谱系与分裂根源"
description: "从 2004 初代 Markdown、CommonMark、GitHub GFM 到 markdown-it、remark-directive、MDX 及各大 SSG 私有方言的演进全景。"
---

# Markdown 方言谱系：为什么“同为 `*.md`”却无法跨框架通用？

文件后缀名虽然都叫 `.md`，但在现代静态网站生成（SSG）领域，**并不存在唯一的“标准技术文档 Markdown”**。初代 Markdown 只定义了最基础的散文排版，而现代技术文档必需的**表格、提示框（Callouts）、折叠块、数学公式、流程图与交互组件**全部由后来的各个社区各自扩展，最终演化出互不兼容的**五大方言派系**。

```mermaid
flowchart TD
    M2004["初代 Markdown (John Gruber, 2004)<br/>仅定义标题/段落/列表/引用/链接/代码块，存在大量边缘歧义"]
    CM["CommonMark (2014 严格规范化内核)<br/>消除解析歧义，但仍不含表格、任务列表、公式与提示块"]
    M2004 --> CM

    GFM["GitHub Flavored Markdown (GFM · 本站母版基准)<br/>新增表格、任务列表、删除线；平台层扩展 [!NOTE]、Mermaid 与 Math"]
    CM --> GFM

    MDIT["markdown-it 容器 + Vue SFC 派<br/>代表: VuePress / VitePress<br/>语法: ::: warning 标题 + 内联 <Badge />"]
    REMARK["remark-directive + MDX / Svelte 5 派<br/>代表: Starlight / Docusaurus / Vocs / SveltePress<br/>语法: :::caution[标题] + JSX 或 Svelte Runes"]
    RUNTIME["轻量前缀与缩进模板派<br/>Docsify: ?> / !> · MkDocs/Zensical: !!! 缩进<br/>Hugo: {{< shortcode >}} · Zola: {% <callout> %}"]
    BEYOND["科学出版与跨出 Markdown 异构派<br/>Quarto: .qmd (Pandoc) · Jupyter/Sphinx: MyST<br/>Antora: *.adoc (AsciiDoc) · Shiroa: *.typ (Typst)"]

    GFM --> MDIT
    GFM --> REMARK
    CM --> RUNTIME
    CM --> BEYOND
```

---

## 1. 第一层：基础 Markdown 与 CommonMark（最大公约数内核）

- **包含内容**：标题 `#`、粗斜体 `**` / `*`、无序/有序列表、基础块引用 `>`、超链接 `[text](url)`、图片 `![alt](src)`、围栏代码块 ```` ``` ```` 以及原生内联 HTML。
- **核心局限**：为了保持极简，CommonMark **没有任何关于表格、元数据（Frontmatter）、提示框、脚注或数学公式的定义**。如果只写严格 CommonMark，虽然任何工具都能打开，但根本无法满足工程技术文档的表达需求。

---

## 2. 第二层：GitHub Flavored Markdown（GFM · 事实上的通用母版）

GitHub 在 CommonMark 基础上制定了 GFM 规范，并在 GitHub.com 网页渲染器中持续加入高频特性，使其成为当今开发者默认的“通用基准”（**本站 `docs/*.md` 母版即严格采用此层语法**）：

1. **GFM 正式语法扩展**：管道符表格（`| a | b |`）、任务列表（`- [x] done`）、删除线（`~~text~~`）、裸 URL 自动链接。
2. **GitHub 平台级扩展**：
   - **五类引用警报（Alerts）**：`> [!NOTE]`、`> [!TIP]`、`> [!IMPORTANT]`、`> [!WARNING]`、`> [!CAUTION]`；
   - **原生图表代码块**：```` ```mermaid ```` 直接渲染为交互式矢量图；
   - **原生数学公式**：`$...$` 与 `$$...$$`（由 MathJax 引擎支持）。
3. **跨框架落差**：很多开发者误以为 GitHub 能渲染的语法就是所有 `.md` 的标准——实际上在本站 34 座实测子站中，把未改造的 `> [!CAUTION]` 直接丢进未加插件的 Starlight、Docusaurus、SveltePress、Vocs 或旧版 `mkdocs-material`，都会退化为普通引用块并原样露出 `[!CAUTION]` 字符串（而新一代 `docsify-v5`、`rspress`、`mdbook@0.5`、`sphinx` + `myst-parser@5` 以及开启 `pymdownx.quotes.callouts = true` 的 `zensical` 已实现原生直通）。

---

## 3. 第三层：同为“三冒号 `:::`”，为何裂变成多派？

这是跨 SSG 迁移文档最常踩坑的重灾区——表面都用 `:::`，底层却分属完全不同的解析器生态：

| 对比项 | `markdown-it-container` 方言派 | `remark-directive` 指令提案派 | Pandoc Div 属性块派 |
| :--- | :--- | :--- | :--- |
| **代表框架** | **VuePress (v1/v2)**、**VitePress (v1/v2)** | **Astro Starlight**、**Docusaurus**、**SveltePress**、**Vocs**、**dumi** | **Quarto (`.qmd`)** |
| **空格规则** | `:::` 后通常加空格：`::: tip` | `:::` 后紧贴指令名：`:::tip` | `:::` 后接花括号属性块：`:::{.callout-tip}` |
| **自定义标题写法** | 直接跟在空格后：`::: warning 升级注意` | 方括号或属性：`:::caution[升级注意]` / `:::warning{title="..."}` | 属性传参：`:::{.callout-warning title="升级注意"}` |
| **警告关键字** | `warning` / `danger` | Starlight/SveltePress 为 `caution`，Vocs/Docusaurus 支持 `warning` | `.callout-warning` / `.callout-caution` |
| **折叠容器** | 原生提供 `::: details 点击展开` | Vocs 支持 `:::details`，多数改用 `<details>` | 属性内联：`collapse="true"` |

> [!WARNING]
> 若将 VitePress 的 `::: tip 自定义标题` 原样复制到 Astro Starlight 或 SveltePress 中，由于没有用 `[自定义标题]` 方括号包裹，自定义标题会被静默丢弃！

---

## 4. 第四层：三大前端组件内嵌方言（Vue SFC vs React MDX vs Svelte 5 Runes）

当静态文本无法满足复杂交互排版时，Vue、React、Svelte 三大现代前端生态演化出三条截然不同的混合编译路线，并各自带来了独特的**解析器边界陷阱**：

- **Markdown-as-Vue-SFC（VuePress / VitePress）**：
  - 整篇 `.md` 直接编译为 Vue 单文件组件，支持在 `.md` 中写 `<script setup>` 与全局组件 `<Badge type="tip" text="v1" />`。
  - **边界副作用**：正文中若出现未包裹反引号的伪泛型标签（如 `Array<string>` 或 `<T>`），会被 Vue 模板编译器误认为未知 HTML/Vue 组件甚至编译报错。
- **MDX / 组件车间 JSX（`.mdx` — Starlight / Docusaurus / Fumadocs / Nextra / Vocs / dumi / Storybook）**：
  - 将 Markdown 与严格 **JSX** 融合，支持显式 `import { Callout } from ...`；专注组件库研发的 **`dumi`** 默认将 ```` ```tsx ```` 代码块直接编译为可交互 Live Demo 沙盒（静态展示须加 `| pure`）；而海外组件车间霸主 **`storybook`**（Addon Docs）则通过 `<Meta title="A/B/C" />` 虚拟化导航树，并将 `<Canvas>` 组件运行在双帧隔离的 `iframe.html` 沙盒中。
  - **边界副作用**：标准 HTML 注释 `<!-- 注释 -->` 非法（须改为 `{/* 注释 */}`），正文中裸露的 `<id>` 或 `{variable}` 会被当作 JSX 标签或 JS 表达式求值而中断构建。
- **反 MDX 的“反图灵完备”治理派 —— Stripe Markdoc（`markdoc`）**：
  - 针对超大型企业文档团队协作痛点，Stripe 刻意**剥夺在 `.md` 中 `import` 或编写任意 JS 闭包的权力**，强制采用声明式 `{% callout type="warning" %}` 标签并经过 `Markdoc.validate(ast, schema)` 编译期强校验（甚至默认剥离裸 `<details>` HTML 防注入，须注册受控 `{% details %}` 标签），与自由奔放的 MDX 形成鲜明工程治理哲学对照。
- **Markdown-as-Svelte-5-Runes（`+page.md` — SveltePress）**：
  - 每篇 `src/routes/<slug>/+page.md` 经 Unified 转成 HTML 后直接交给 **Svelte 5 编译器**生成无虚拟 DOM 组件，支持 ```` ```svelte live ```` 实时运行 `$state(0)` 响应式状态。
  - **实测隐藏陷阱（KaTeX 花括号碰撞）**：`rehype-katex` 生成的 MathML `<annotation encoding="application/x-tex">` 节点内保留了原始 LaTeX 代码（如 `e^{i\pi}`），且行内反引号会被包裹为 `` <code>{`...`}</code> ``——这两处的 `{...}` 与 `${` 都会被下游 Svelte 5 编译器误判为模板表达式而报错，必须在后置 Rehype 插件中将 `.katex` 内的花括号转义为 `&#123;` / `&#125;`！

---

## 5. 第五层：轻量运行时与主流模板生态方言对照

同一句“带自定义标题的警告框”，在十一种不同文档方言中的真实源码对比如下：

```markdown
<!-- 1. CommonMark 基础兼容写法 -->
> **升级注意**：请先备份配置文件。

<!-- 2. GitHub Flavored Markdown (GFM 母版写法 · Docsify v5 / Rspress / Zensical 原生直通) -->
> [!WARNING]
> **升级注意**：请先备份配置文件。

<!-- 3. VitePress / VuePress (markdown-it 容器方言) -->
::: warning 升级注意
请先备份配置文件。
:::

<!-- 4. Astro Starlight / SveltePress / Vocs (remark-directive 指令方言) -->
:::caution[升级注意]
请先备份配置文件。
:::

<!-- 5. Stripe Markdoc (反图灵完备 Schema 强校验标签) -->
{% callout type="warning" title="升级注意" %}
请先备份配置文件。
{% /callout %}

<!-- 6. MkDocs Material / Zensical / Julia Documenter.jl (4 空格缩进方言，无需闭合标签) -->
!!! warning "升级注意"
    请先备份配置文件。

<!-- 7. Rust 模板双雄：Zola 0.23 (Tera v2 组件) vs Cobalt (Shopify 标准冒号 Liquid 包含) -->
{% <callout type="warning" title="升级注意"> %}请先备份配置文件。{% </callout> %}
{% include "callout.liquid" type: "warning", title: "升级注意", body: "请先备份配置文件。" %}

<!-- 8. Ruby 三代演进：Jekyll (Liquid) / Middleman (ERB) / Bridgetown (Serbea 组件) -->
{% include callout.html type="warning" title="升级注意" content="请先备份配置文件。" %}
<% callout "warning", "升级注意" do %>请先备份配置文件。<% end %>
{%= render Callout.new(type: "warning", title: "升级注意") do %}请先备份配置文件。{% end %}

<!-- 9. Hakyll / Quarto (Haskell Pandoc Fenced Divs 属性块) -->
::: {.callout .callout-warning title="升级注意"}
请先备份配置文件。
:::

<!-- 10. Antora AsciiDoc (*.adoc 原生警示块) -->
[WARNING]
.升级注意
====
请先备份配置文件。
====

<!-- 11. Shiroa Pure Typst (*.typ 纯函数调用，零第三方语法补丁) -->
#callout(kind: "warning", title: [升级注意])[请先备份配置文件。]
```

---

## 6. 第六层：科学出版、纯函数编译与跨出 Markdown 边界

随着工程与学术需求向纵深分化，本站实测对比了八类跳出传统 CommonMark 的代表性架构：

1. **MDC 语法（`nuxt-content`）**：使用双冒号 `::callout{type="warning"}` 在纯 `.md` 中向 Vue 组件传参并结合 SQLite 强类型集合查询，规避了 MDX 裸花括号报错。
2. **双链数字花园方言（`quartz` / Obsidian）**：围绕 `[[双向链接#锚点|别名]]`、反向链接与 D3/Pixi 交互关系图谱构建非线性知识网络。
3. **纯函数式 Haskell EDSL 与 Pandoc 同源双璧（`hakyll` vs `quarto`）**：`hakyll` 彻底消灭 YAML/JSON 配置文件，整站路由、快照索引与 `Text.Pandoc` 内存变换就是一段 GHC 强类型证明的 `site.hs`（内置 `relativizeUrls` 纯函数免疫任意子路径）；`quarto` 则将 Pandoc AST 封装为开箱即用的 `.qmd` 跨媒介科研出版工作流。
4. **Julia 科学计算官方标准（`documenter-jl`）**：为避开 Julia 字符串插值 `$` 冲突，独创双反引号 ```` ``E = mc^2`` ```` 行内公式、```` ```math ```` 围栏与 `@raw html` 隔离块，支持编译期实时执行 `@example` 科研代码与 Doctest。
5. **MyST 科学出版跨代演进（`sphinx` / `jupyter-book-v1` vs `jupyter-book-v2`）**：第一代基于 Python Docutils；第二代 **`jupyter-book-v2`（`mystmd`）** 用 TypeScript 重写标准化 MyST AST，原生编译出鼠标悬停公式/章节预览浮窗，但也会自动剥离文件名前导序号。
6. **企业级多仓标准 —— AsciiDoc（`antora` · `*.adoc`）**：在超大型跨仓库手册中彻底放弃分裂的 Markdown，语言层内置五类警示块、`<1>` 代码气泡标注、`include::` 片段复用与跨仓 `xref:` 强校验引用。
7. **新一代纯函数排版语言 —— Typst（`shiroa` · `*.typ`）**：彻底告别 LaTeX 反斜杠地狱（积分直接写作 `integral_(-infinity)^(+infinity)`、矩阵写作 `mat(...)`），所有提示框 `#callout` 皆为类型安全的 `#let` 普通函数，Rust 编译期直出双色矢量公式 SVG。
8. **OpenAPI 接口契约双雄与商业托管 SaaS 生态（实测 `scalar` ↔ `redoc` vs 闭源 `fern` / `mintlify` / `gitbook`）**：对于 REST API 密集型文档，本站同源挂载实测了开源新一代交互标杆 **`scalar`**（内置离线调试台 + `llms.txt`）与经典三栏奠基者 **`redoc`**（`x-tagGroups` + `oneOf` 契约树）；而 **`mintlify`**、**`fern`** 与 **`gitbook`** 则代表核心编译闭源的商业云托管 SaaS 路线。

---

## 7. 第七维：实测揭示的编译管线深水区（图表零 JS 直出、AST 抢占与 Agent 双生语料）

在对全部 43 座实测子站做同源构建与浏览器遥测的过程中，我们验证了三类仅靠阅读官方文档极难察觉、却深刻影响现代文档工程选型的架构分水岭：

1. **客户端重型渲染 vs 构建期 Rust Wasm 直出（Mermaid 与公式管线冲突）**：
   - **图表体积悬殊**：42 座子站依赖客户端加载 `mermaid.min.js` 在浏览器端异步计算布局；唯独 **`vocs` v2** 内置 Rust Wasm 引擎 **`ondine@0.0.3`**，在构建期直接将标准 ```` ```mermaid ```` 编译为绑定 CSS 变量的内联 `<svg>`，实现 **客户端图表 JS `0 B`、首屏正文与图表同时就绪（`506 ms`）**。
   - **Unified 管线插件抢占与模板预解析碰撞**：在内置 Shiki 高亮的现代框架（**`fumadocs`**、**`rspress`**、**`vocs`**）中，`rehypeShiki` 往往抢在自定义 `rehype-katex` 之前吞并 `language-math` 节点；而在默认对 `.md` 启用模板预解析的 **`cobalt`**（Liquid）或 **`bridgetown`**（Serbea）中，正文代码示例里的 `{%` / `{{` 会触发模板报错，需借助 `templated: false`、`template_engine: none` 或像 **`middleman`** 那样通过 `.html.md.erb` 多重后缀显式分层。
2. **Human-First UI 与 Agent-First 语料双轨同源（`llms.txt` + `.md` Twins）**：
   - 随着大模型与编码 Agent 成为技术文档的核心读者，复杂的客户端 JSX / Tabs / 双帧 `iframe`（如 Storybook）反而增加了机器抓取噪声。以 **`vocs`**、**`rspress` v2**、**`scalar`**（以及商业云 SaaS **`mintlify`**、**`fern`**）为代表的新一代引擎，在构建富交互 HTML 的同时原生输出标准化的 `/llms.txt`、`/llms-full.txt`、`/openapi.json` 及平行 `.md` 镜像，实现了“人类交互体验”与“AI 零噪消费”的同源统一。

这正是本站坚持 **「以纯正 GFM 作为母版（`docs/*.md`），各子模块独立派生、实测审计并自描述架构边界」** 的原因：唯有亲手跑通构建与无头浏览器验证，才能看清语法糖背后的真实工程代价与长期演进方向。

