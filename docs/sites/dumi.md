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
<!-- GITHUB_API_TABLE_END -->

## 3. 核心差异化特色与选型边界

1. **代码块即交互式 React Demo 沙盒（`pure` 修饰符反转）**：与常规文档站相反，dumi 默认将 ```` ```jsx ```` / ```` ```tsx ```` 代码块直接编译为可交互的实时 React 组件预览卡片；若仅需静态代码展示，必须显式添加 `| pure` 修饰符！
2. **对中文团队极其友好的开箱体验**：默认内置开箱可用的中英文全文检索索引、`:::info` / `:::warning{title="..."}` 容器指令与 `<SourceCode>` / `<Badge>` 内置主题组件。
3. **重型 Umi 4 + Webpack 构建底座**：面向组件研发场景携带了完整的 Babel / Webpack 编译管线，纯散文静态构建耗时与前端 JS 水合体积显著高于轻量静态引擎。
