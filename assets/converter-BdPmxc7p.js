import{_ as e,h as t,i as n,m as r,u as i}from"./shell-DPzBIkFt.js";var a=[{id:`gfm`,name:`★ 标准 GitHub GFM 母版`,ext:`.md`,repSiteId:`master`,summary:`> [!WARNING] 引用警报 + 原生 <details> + 标准 $...$ 公式`},{id:`vitepress`,name:`VitePress / VuePress (markdown-it)`,ext:`.md`,repSiteId:`vitepress-v2`,summary:"::: warning 标题 + ::: details 折叠 + ```ts [file] {3,7-9}"},{id:`starlight`,name:`Astro Starlight / Vocs / SveltePress`,ext:`.mdx`,repSiteId:`astro7-starlight`,summary:`:::caution[标题] 指令方括号 + title="file" {3,7-9}`},{id:`docusaurus`,name:`Docusaurus / Fumadocs (MDX 3)`,ext:`.mdx`,repSiteId:`docusaurus-v3`,summary:`:::warning[标题] + {/* JSX 注释 */} + 严禁裸 < 与 {`},{id:`markdoc`,name:`Stripe Markdoc (受控 Schema)`,ext:`.md`,repSiteId:`markdoc`,summary:`{% callout type="warning" %} + {% details %} + 围栏 {% title="..." %}`},{id:`mkdocs`,name:`MkDocs Material / Zensical (Python/Rust)`,ext:`.md`,repSiteId:`mkdocs-material`,summary:`!!! warning "标题" (4 空格缩进) + ??? note 折叠 + hl_lines`},{id:`documenter-jl`,name:`Julia Documenter.jl (科研计算)`,ext:`.md`,repSiteId:`documenter-jl`,summary:"```@meta 头 + !!! 缩进块 + @raw html + 偶数反引号 ``...`` 公式"},{id:`pandoc`,name:`Quarto / Hakyll (Pandoc Fenced Divs)`,ext:`.qmd`,repSiteId:`quarto`,summary:`::: {.callout-warning title="..."} 属性块 + Skylighting 行高亮`},{id:`asciidoc`,name:`Antora AsciiDoc (*.adoc)`,ext:`.adoc`,repSiteId:`antora`,summary:`= 文档头 + [WARNING] ==== 块 + [%collapsible] + stem:[...]`},{id:`typst`,name:`Shiroa Pure Typst (*.typ)`,ext:`.typ`,repSiteId:`shiroa`,summary:`#callout(kind: "warning")[...] 纯函数 + 零反斜杠原生数学排版`}];function o(e){let t=e.trim().toLowerCase();return t===`tip`||t===`hint`||t===`success`?`tip`:t===`important`?`important`:t===`warn`||t===`warning`||t===`caution`||t===`attention`?t===`caution`?`caution`:`warning`:t===`danger`||t===`error`||t===`failure`||t===`bug`?`caution`:`note`}var s={note:`说明`,tip:`提示`,important:`重要`,warning:`注意`,caution:`危险警告`};function c(e){let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],r=0,i=[],a=()=>{i.length>0&&(n.push({kind:`prose`,text:i.join(`
`)}),i=[])};if(t[0]?.trim()===`---`||t[0]?.trim()===`+++`){let e=t[0].trim(),i=1;for(;i<t.length&&t[i].trim()!==e;)i++;if(i<t.length){let e=t.slice(1,i).join(`
`),a=e.match(/^title\s*[:=]\s*["']?([^"'\n]+)["']?/m),o=e.match(/^description\s*[:=]\s*["']?([^"'\n]+)["']?/m);n.push({kind:`frontmatter`,title:a?a[1].trim():``,description:o?o[1].trim():``}),r=i+1,t[r]===``&&r++}}else if(t[0]?.trim()==="```@meta"){let e=1;for(;e<t.length&&t[e].trim()!=="```";)e++;if(e<t.length){let i=t.slice(1,e).join(`
`).match(/Description\s*=\s*"([^"]+)"/);n.push({kind:`frontmatter`,title:``,description:i?i[1].replace(/\\\$/g,`$`):``}),r=e+1,t[r]===``&&r++}}for(;r<t.length;){let e=t[r],s=e.match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(s){a();let e=o(s[1]),i=s[2].trim(),c=[];for(r++;r<t.length&&/^>\s?/.test(t[r]);)c.push(t[r].replace(/^>\s?/,``)),r++;if(!i&&c.length>0){let e=c[0].match(/^\*\*([^*]+)\*\*[：:]\s*(.*)$/);e&&(i=e[1].trim(),c[0]=e[2])}n.push({kind:`callout`,level:e,title:i,body:c.join(`
`).trim()});continue}let c=e.match(/^\{%\s*callout\s+([^%]+?)%\}\s*$/);if(c){a();let e=c[1],i=e.match(/type\s*=\s*"([^"]+)"/),s=e.match(/title\s*=\s*"([^"]+)"/),l=[];for(r++;r<t.length&&!/^\{%\s*\/callout\s*%\}/.test(t[r]);)l.push(t[r]),r++;r<t.length&&r++,n.push({kind:`callout`,level:o(i?i[1]:`note`),title:s?s[1]:``,body:l.join(`
`).trim()});continue}let l=e.match(/^\{%\s*details\s+summary\s*=\s*"([^"]+)"\s*%\}\s*$/);if(l){a();let e=l[1],i=[];for(r++;r<t.length&&!/^\{%\s*\/details\s*%\}/.test(t[r]);)i.push(t[r]),r++;r<t.length&&r++,n.push({kind:`details`,summary:e,body:i.join(`
`).trim()});continue}let u=e.match(/^(!{3}|\?{3})\s+([a-zA-Z-]+)(?:\s+"([^"]*)")?\s*$/);if(u){a();let e=u[1]===`???`,i=u[2],s=u[3]||``,c=[];for(r++;r<t.length&&(t[r].startsWith(`    `)||t[r].trim()===``);)c.push(t[r].startsWith(`    `)?t[r].slice(4):``),r++;for(;c.length>0&&c[c.length-1]===``;)c.pop();e?n.push({kind:`details`,summary:s||`点击展开详情`,body:c.join(`
`).trim()}):n.push({kind:`callout`,level:o(i),title:s,body:c.join(`
`).trim()});continue}let d=e.match(/^:::\s*\{\.callout(?:-([a-z]+))?(?:\s+\.callout-([a-z]+))?([^}]*)\}\s*$/);if(d){a();let e=d[1]||d[2]||`note`,i=(d[3]||``).match(/title\s*=\s*"([^"]+)"/),s=[];for(r++;r<t.length&&t[r].trim()!==`:::`;)s.push(t[r]),r++;r<t.length&&r++,n.push({kind:`callout`,level:o(e),title:i?i[1]:``,body:s.join(`
`).trim()});continue}let f=e.match(/^:::\s*([a-zA-Z]+)(?:\[([^\]]*)\]|\s+(.+))?\s*$/);if(f&&f[1].toLowerCase()!==`code-group`){a();let e=f[1].toLowerCase(),i=(f[2]??f[3]??``).trim(),s=[];for(r++;r<t.length&&t[r].trim()!==`:::`;)s.push(t[r]),r++;r<t.length&&r++,e===`details`?n.push({kind:`details`,summary:i||`点击展开详情`,body:s.join(`
`).trim()}):n.push({kind:`callout`,level:o(e),title:i,body:s.join(`
`).trim()});continue}if(e.trim()===`<details>`||/^<details\b/.test(e.trim())){a();let e=`点击展开详情`,i=[];for(r++;r<t.length&&!/^<\/details>/.test(t[r].trim());){let n=t[r].match(/<summary>(.*?)<\/summary>/i);n?e=n[1].trim():i.push(t[r]),r++}r<t.length&&r++,n.push({kind:`details`,summary:e,body:i.join(`
`).trim()});continue}if(e.trim()===`$$`||e.trim()==="```math"){a();let i=e.trim()===`$$`?`$$`:"```",o=[];for(r++;r<t.length&&t[r].trim()!==i;)o.push(t[r]),r++;r<t.length&&r++,n.push({kind:`math`,tex:o.join(`
`).trim()});continue}let p=``,m=e.match(/^\*\*`?([a-zA-Z0-9_./-]+\.[a-zA-Z0-9]+)`?\*\*\s*$/);m&&t[r+1]===``&&t[r+2]?.startsWith("```")&&(a(),p=m[1],r+=2);let h=t[r]?.match(/^```([^\n]*)$/);if(h){a();let e=h[1].trim(),i=`text`,o=p,s=``,c=e.match(/^\{\.([a-zA-Z0-9+-]+)([^}]*)\}/);if(c){i=c[1];let e=c[2].match(/highlightLines\s*=\s*"([^"]+)"/);e&&(s=e[1])}else{let t=e.match(/^([a-zA-Z0-9+-]+)/);t&&(i=t[1]);let n=e.match(/\[([^\]]+\.[a-zA-Z0-9]+)\]/),r=e.match(/title\s*=\s*"([^"]+)"/);n?o=n[1]:r&&(o=r[1]);let a=e.match(/(?<!%)\{([\d,\s-]+)\}/),c=e.match(/highlight\s*=\s*"([^"]+)"/),l=e.match(/hl_lines\s*=\s*"([^"]+)"/);a?s=a[1].trim():c?s=c[1].trim():l&&(s=l[1].trim().replace(/\s+/g,`,`))}let l=[];for(r++;r<t.length&&t[r].trim()!=="```";)l.push(t[r]),r++;r<t.length&&r++,n.push({kind:`code`,lang:i,filename:o,highlights:s,body:l.join(`
`)})}else i.push(e),r++}return a(),n}function l(e){return e.replace(/\\mathrm\{d\}/g,`dif `).replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g,`frac($1, $2)`).replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,`frac($1, $2)`).replace(/\\sqrt\{([^{}]+)\}/g,`sqrt($1)`).replace(/\\mathcal\{([A-Z])\}/g,`cal($1)`).replace(/\\mathbf\{([a-zA-Z])\}/g,`bold($1)`).replace(/\\mathbb\{([A-Z])\}/g,`$1`).replace(/\\int_\{([^{}]+)\}\^\{([^{}]+)\}/g,`integral_($1)^($2)`).replace(/\\sum_\{([^{}]+)\}\^\{([^{}]+)\}/g,`sum_($1)^($2)`).replace(/\^\{([^{}]+)\}/g,`^($1)`).replace(/_\{([^{}]+)\}/g,`_($1)`).replace(/\\infty/g,`infinity`).replace(/\\pi/g,`pi`).replace(/\\theta/g,`theta`).replace(/\\delta/g,`delta`).replace(/\\Theta/g,`Theta`).replace(/\\ge/g,`>=`).replace(/\\le/g,`<=`).replace(/\\cdot/g,`dot.c`).replace(/\\implies/g,`==>`).replace(/\\mid/g,`|`).replace(/\\,/g,` `)}function u(e,t,n,r){let i=e;if(t!==`documenter-jl`&&(i=i.replace(/``([^`\n]+)``/g,(e,t)=>`$${t}$`)),t===`docusaurus`||t===`starlight`){/<!--[\s\S]*?-->/.test(i)&&(i=i.replace(/<!--([\s\S]*?)-->/g,`{/*$1*/}`),n.add(`HTML 注释 <!-- --> 自动改写为 MDX JSX 注释 {/* */}`));let e=i.replace(/`[^`\n]+`/g,``);/<[a-z]+>/.test(e)&&!/<(br|hr|sub|sup)>/i.test(e)&&r.add(`MDX 3 严格遵循 JSX 语法：正文中未包裹反引号的 <id> 或 {expr} 会触发 Acorn 编译报错`)}else i=i.replace(/\{\/\*([\s\S]*?)\*\/\}/g,`<!--$1-->`);if(t===`documenter-jl`){let e=0;i=i.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g,(t,n)=>(e++,`\`\`${n}\`\``)),e>0&&n.add(`将 ${e} 处行内 $...$ 公式转换为 Julia 双反引号 \`\`...\`\` 语法（避开 $ 字符串插值冲突）`)}else if(t===`asciidoc`){i=i.replace(/^####\s+(.+)$/gm,`==== $1`).replace(/^###\s+(.+)$/gm,`=== $1`).replace(/^##\s+(.+)$/gm,`== $1`).replace(/^#\s+(.+)$/gm,`= $1`).replace(/\*\*`([^`]+)`\*\*/g,"*`$1`*");let e=0;i=i.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g,(t,n)=>(e++,`latexmath:[${n}]`)),e>0&&n.add(`标题井号 # 转换为 AsciiDoc 等号 =，并将 ${e} 处行内公式改写为 latexmath:[...]`)}else if(t===`typst`){i=i.replace(/^####\s+(.+)$/gm,`==== $1`).replace(/^###\s+(.+)$/gm,`=== $1`).replace(/^##\s+(.+)$/gm,`== $1`).replace(/^#\s+(.+)$/gm,`= $1`).replace(/\*\*([^*]+)\*\*/g,`*$1*`);let e=0;i=i.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g,(t,n)=>(e++,`$${l(n)}$`)),e>0&&n.add(`转换为纯正 Typst 标题/粗体语法，并将 ${e} 处 LaTeX 算子映射为无反斜杠 Typst 公式`)}return i}function d(e,t,n){let r=a.find(e=>e.id===n)||a[0];if(t===n)return{output:e,ext:r.ext,rulesApplied:[`源方言与目标方言一致，保持原样输出`],warnings:[]};let i=c(e),o=new Set,d=new Set,f=[],p=0,m=0,h=0,g=0;for(let e of i)if(e.kind===`frontmatter`){if(!e.title&&!e.description)continue;if(n===`documenter-jl`){let t=(e.description||e.title).replace(/\$/g,`\\$`);f.push(`\`\`\`@meta\nDescription = "${t}"\n\`\`\``),o.add("YAML Frontmatter 改写为 Documenter.jl ```@meta 块（避免开篇 --- 被解析为 <hr>）")}else if(n===`asciidoc`){let t=[`= ${e.title||`文档标题`}`];e.description&&t.push(`:description: ${e.description}`),t.push(`:stem: latexmath`),f.push(t.join(`
`)),o.add(`YAML Frontmatter 转换为 AsciiDoc 文档头属性 (:description: / :stem:)`)}else if(n===`typst`)f.push(`#import "/templates/page.typ": project, callout, collapsible\n#show: project.with(title: "${e.title||`基准章节`}", description: "${e.description||``}")`),o.add(`YAML Frontmatter 转换为 Shiroa Typst #import 与 #show: project.with(...) 纯函数头`);else{let t=[`---`];e.title&&t.push(`title: "${e.title}"`),e.description&&t.push(`description: "${e.description}"`),t.push(`---`),f.push(t.join(`
`))}}else if(e.kind===`callout`){p++;let t=u(e.body,n,o,d);if(n===`gfm`){let n=e.level.toUpperCase(),r=e.title?`> **${e.title}**：`:`> `,i=t.split(`
`),a=`${r}${i[0]||``}`,o=i.slice(1).map(e=>e?`> ${e}`:`>`);f.push([`> [!${n}]`,a,...o].join(`
`))}else if(n===`vitepress`){let n=e.level===`caution`?`danger`:e.level===`important`?`tip`:e.level===`note`?`info`:e.level,r=e.title?`::: ${n} ${e.title}`:`::: ${n}`;f.push(`${r}\n${t}\n:::`)}else if(n===`starlight`){let n=e.level===`warning`?`caution`:e.level===`caution`?`danger`:e.level===`important`?`tip`:e.level,r=e.title?`:::${n}[${e.title}]`:`:::${n}`;f.push(`${r}\n${t}\n:::`)}else if(n===`docusaurus`){let n=e.level===`caution`?`danger`:e.level===`important`?`info`:e.level,r=e.title?`:::${n}[${e.title}]`:`:::${n}`;f.push(`${r}\n${t}\n:::`)}else if(n===`markdoc`){let n=e.level===`caution`?`danger`:e.level===`important`?`info`:e.level,r=e.title?` title="${e.title}"`:``;f.push(`{% callout type="${n}"${r} %}\n${t}\n{% /callout %}`)}else if(n===`mkdocs`||n===`documenter-jl`){let r=e.level===`caution`?`danger`:e.level===`important`?`info`:e.level,i=n===`documenter-jl`?e.title?` "${e.title}"`:``:e.title?` "${e.title}"`:` "${s[e.level]}"`,a=t.split(`
`).map(e=>e?`    ${e}`:``).join(`
`);f.push(`!!! ${r}${i}\n${a}`)}else if(n===`pandoc`){let n=e.level===`important`?`important`:e.level===`caution`?`caution`:e.level,r=e.title?` title="${e.title}"`:``;f.push(`::: {.callout-${n}${r}}\n${t}\n:::`)}else if(n===`asciidoc`){let n=e.level===`caution`?`CAUTION`:e.level===`warning`?`WARNING`:e.level===`tip`?`TIP`:e.level===`important`?`IMPORTANT`:`NOTE`,r=e.title?`.${e.title}\n`:``;f.push(`[${n}]\n${r}====\n${t}\n====`)}else if(n===`typst`){let n=e.title?`, title: [${e.title}]`:``;f.push(`#callout(kind: "${e.level}"${n})[\n  ${t.split(`
`).join(`
  `)}\n]`)}}else if(e.kind===`details`){m++;let t=u(e.body,n,o,d);if(n===`vitepress`)f.push(`::: details ${e.summary}\n${t}\n:::`);else if(n===`markdoc`)f.push(`{% details summary="${e.summary}" %}\n${t}\n{% /details %}`),d.add(`Stripe Markdoc 默认禁用裸 <details> HTML（html: false），已转换为受 Schema 校验的 {% details %} 标签`);else if(n===`mkdocs`){let n=t.split(`
`).map(e=>e?`    ${e}`:``).join(`
`);f.push(`??? note "${e.summary}"\n${n}`)}else n===`documenter-jl`?f.push(`\`\`\`@raw html\n<details>\n<summary>${e.summary}</summary>\n\`\`\`\n\n${t}\n\n\`\`\`@raw html\n</details>\n\`\`\``):n===`pandoc`?f.push(`::: {.callout-note collapse="true" title="${e.summary}"}\n${t}\n:::`):n===`asciidoc`?f.push(`.${e.summary}\n[%collapsible]\n====\n${t}\n====`):n===`typst`?f.push(`#collapsible(summary: [${e.summary}])[\n  ${t.split(`
`).join(`
  `)}\n]`):f.push(`<details>\n<summary>${e.summary}</summary>\n\n${t}\n\n</details>`)}else if(e.kind===`code`){if((e.filename||e.highlights)&&h++,n===`gfm`){let t=e.filename?`**\`${e.filename}\`**\n\n`:``;f.push(`${t}\`\`\`${e.lang}\n${e.body}\n\`\`\``),e.highlights&&d.add(`标准 GFM 围栏不支持行高亮语法（原高亮行 ${e.highlights} 已剥离，建议在代码注释中标示）`)}else if(n===`vitepress`){let t=e.highlights?`{${e.highlights}}`:``,n=e.filename?` [${e.filename}]`:``;f.push(`\`\`\`${e.lang}${t}${n}\n${e.body}\n\`\`\``)}else if(n===`starlight`||n===`docusaurus`){let t=e.filename?` title="${e.filename}"`:``,n=e.highlights?` {${e.highlights}}`:``;f.push(`\`\`\`${e.lang}${t}${n}\n${e.body}\n\`\`\``)}else if(n===`markdoc`){let t=[];e.filename&&t.push(`title="${e.filename}"`),e.highlights&&t.push(`highlight="${e.highlights}"`);let n=t.length>0?` {% ${t.join(` `)} %}`:``;f.push(`\`\`\`${e.lang}${n}\n${e.body}\n\`\`\``)}else if(n===`mkdocs`){let t=[];e.filename&&t.push(`title="${e.filename}"`),e.highlights&&t.push(`hl_lines="${e.highlights.replace(/,/g,` `)}"`);let n=t.length>0?` ${t.join(` `)}`:``;f.push(`\`\`\`${e.lang}${n}\n${e.body}\n\`\`\``)}else if(n===`pandoc`){let t=[`.${e.lang}`];e.highlights&&t.push(`.numberLines highlightLines="${e.highlights}"`),e.filename&&t.push(`filename="${e.filename}"`),f.push(`\`\`\` {${t.join(` `)}}\n${e.body}\n\`\`\``)}else if(n===`asciidoc`){let t=e.filename?`.${e.filename}\n`:``;f.push(`${t}[source,${e.lang}]\n----\n${e.body}\n----`)}else if(n===`typst`){let t=e.filename?`// File: ${e.filename}\n`:``;f.push(`\`\`\`${e.lang}\n${t}${e.body}\n\`\`\``)}else f.push(`\`\`\`${e.lang}\n${e.body}\n\`\`\``)}else e.kind===`math`?(g++,n===`documenter-jl`?f.push(`\`\`\`math\n${e.tex}\n\`\`\``):n===`asciidoc`?f.push(`[latexmath]\n++++\n\\[\n${e.tex}\n\\]\n++++`):n===`typst`?f.push(`$\n  ${l(e.tex).split(`
`).join(`
  `)}\n$`):f.push(`$$\n${e.tex}\n$$`)):e.kind===`prose`&&f.push(u(e.text,n,o,d));return p>0&&o.add(`转换 ${p} 个提示框 (Callout / Admonition) 为 ${r.name} 原生语法`),m>0&&o.add(`转换 ${m} 个可折叠容器 (Details) 为 ${r.name} 兼容写法`),h>0&&o.add(`重写 ${h} 处代码块标题栏与指定行高亮元数据`),g>0&&o.add(`转换 ${g} 处多行块级数学公式定界符`),{output:f.join(`

`).replace(/\n{3,}/g,`

`).trim()+`
`,ext:r.ext,rulesApplied:Array.from(o),warnings:Array.from(d)}}var f={"annotations-suite":{label:`样例 1：提示框、折叠块与内联公式 (GFM)`,sourceDialect:`gfm`,content:`---
title: "01. 专属标注与元数据迁移测试"
description: "演示一键在十大静态网站方言之间转换提示框、折叠容器、代码块与数学公式。"
---

# 01. 专属标注与元数据迁移测试

<!-- 跨平台注释：在 MDX 中需自动转为 JSX 注释 -->

> [!TIP]
> **性能优化建议**：将构建缓存隔离后，空缓存冷构建速度可提升 2.35 倍。

> [!WARNING]
> **升级边界注意**：不同生成器对提示框标题与裸 HTML 标签的安全策略截然不同。

<details>
<summary>点击展开查看折叠容器与内嵌公式</summary>

折叠块内部同样包含高斯积分行内公式 $I = \\sqrt{\\pi}$ 与复杂度 $\\mathcal{O}(n \\log n)$。

</details>
`},"code-and-math":{label:`样例 2：文件名标题栏、行高亮与块级公式 (GFM)`,sourceDialect:`gfm`,content:`---
title: "05. 代码块行高亮与多行公式互转"
description: "测试代码块文件名、关键行聚焦与块级公式在各引擎中的语法映射。"
---

# 05. 代码块与数学公式互转

**\`scripts/resolve-route.ts\`**

\`\`\`ts {3,6-7}
export function formatDocRoute(basePath: string, slug: string): string {
  const prefix = basePath.endsWith('/') ? basePath : \`\${basePath}/\`
  const clean = slug.replace(/^\\/+|\\/+$/g, '')
  if (!clean || clean === 'index') return prefix
  // 关键路由拼接逻辑
  return \`\${prefix}\${clean}/\`
}
\`\`\`

多行积分公式推导（在 Julia Documenter.jl、AsciiDoc 与纯 Typst 中语法迥异）：

$$
\\int_{-\\infty}^{+\\infty} e^{-x^2}\\,\\mathrm{d}x = \\sqrt{\\pi}
$$
`},"markdoc-to-mdx":{label:`样例 3：Stripe Markdoc 反向迁移至其他框架`,sourceDialect:`markdoc`,content:`---
title: "Stripe Markdoc 受控文档反向迁移"
description: "从 {% callout %} 与受控围栏属性一键迁移回标准 GFM 或 Astro Starlight。"
---

# 受控 Schema 文档逆向解耦

{% callout type="warning" title="解除供应商语法绑定" %}
当团队希望把受控的 Markdoc 文档迁回标准 GitHub Markdown 或 VitePress 时，可自动还原全部标签！
{% /callout %}

{% details summary="查看 Markdoc 围栏代码块属性" %}
\`\`\`ts {% title="markdoc.schema.mjs" highlight="2,4" %}
export const calloutSchema = {
  render: 'Callout',
  attributes: {
    type: { type: String, matches: ['note', 'tip', 'warning', 'danger'] }
  }
}
\`\`\`
{% /details %}
`}};function p(){let e=new URLSearchParams(window.location.search),t=e.get(`from`),n=e.get(`to`),r=new Set(a.map(e=>e.id));return{sourceDialect:t&&r.has(t)?t:`gfm`,targetDialect:n&&r.has(n)?n:`markdoc`,inputText:f[`annotations-suite`].content,rightView:e.get(`view`)===`diff`?`diff`:`output`,copiedFeedback:!1}}var m=p();function h(){let e=new URLSearchParams;m.sourceDialect!==`gfm`&&e.set(`from`,m.sourceDialect),m.targetDialect!==`markdoc`&&e.set(`to`,m.targetDialect),m.rightView===`diff`&&e.set(`view`,`diff`);let t=e.toString();window.history.replaceState(null,``,t?`${window.location.pathname}?${t}`:window.location.pathname)}function g(e){return a.find(t=>t.id===e)||a[0]}function _(){let n=d(m.inputText,m.sourceDialect,m.targetDialect),i=g(m.sourceDialect),a=g(m.targetDialect),o=r(m.inputText,n.output),s=document.getElementById(`conv-src-summary`);s&&(s.textContent=`${i.ext} · ${i.summary}`);let c=document.getElementById(`conv-tgt-summary`);c&&(c.textContent=`${a.ext} · ${a.summary}`);let l=document.getElementById(`conv-diff-stats`);l&&(l.innerHTML=`
      <span class="mono">输出后缀: <strong>${t(n.ext)}</strong></span>
      <span>·</span>
      <span class="mono">改动行数: <strong style="color:var(--accent-copper);">+${o.rightChangedCount} / -${o.leftChangedCount}</strong></span>
      <span>·</span>
      <span class="mono">命中 AST 规则: <strong style="color:var(--accent-teal);">${n.rulesApplied.length} 项</strong></span>
    `);let u=document.getElementById(`conv-open-workbench-link`);u&&(u.href=`/workbench/?left=${encodeURIComponent(i.repSiteId)}&right=${encodeURIComponent(a.repSiteId)}&doc=01-annotations&mode=source`,u.textContent=`⇄ 在 02 工作台对照真实子站 (${i.repSiteId} ↔ ${a.repSiteId}) →`);let f=document.getElementById(`conv-download-btn`);f&&(f.textContent=`⬇ 下载 converted${n.ext}`);let p=document.getElementById(`conv-right-body`);p&&(p.innerHTML=m.rightView===`diff`?`<div class="code-viewer" style="height:440px;overflow:auto;">${e(m.inputText,n.output,`源 (${i.id}${i.ext})`,`目标 (${a.id}${a.ext})`)}</div>`:`<textarea id="conv-output-textarea" class="converter-textarea output mono" readonly aria-label="转换结果代码">${t(n.output)}</textarea>`);let _=document.getElementById(`conv-diagnostics-box`);if(_){let e=n.rulesApplied.map(e=>`<span class="wiz-reason-chip mono">✓ ${t(e)}</span>`).join(``),r=n.warnings.map(e=>`<div class="conv-warn-banner mono">⚠️ 工程迁移提示：${t(e)}</div>`).join(``);_.innerHTML=`
      <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">${e||`<span class="mono" style="font-size:0.75rem;color:var(--text-muted);">未触发结构改写</span>`}</div>
      ${r}
    `}document.querySelectorAll(`[data-conv-view]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.convView===m.rightView)}),h()}function v(){let e=e=>a.map(n=>`<option value="${t(n.id)}"${n.id===e?` selected`:``}>${t(n.name)} (${t(n.ext)})</option>`).join(``),r=`
    <div class="page-hero-compact">
      <div>
        <span class="section-step-tag mono">04 · Cross-Dialect AST Migration Converter (/converter/)</span>
        <h1 class="section-heading">跨框架 Markdown 与异构语法双向迁移转换器</h1>
        <p class="section-sub" style="margin-bottom:0;">在浏览器本地实时解析提示框、折叠容器、代码块行高亮、Frontmatter 与数学公式，支持 <strong>10 大主流文档方言（<code>10 × 10</code> 任意组合）</strong> 一键双向互转与迁移成本评估。</p>
      </div>
      <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
        <a class="open-subsite-btn mono" id="conv-open-workbench-link" href="/workbench/" style="border-color:var(--accent-teal);color:var(--accent-teal);">⇄ 在 02 工作台对照真实子站 →</a>
        <a class="open-subsite-btn mono" href="/master/00-dialects" target="_blank" rel="noopener">方言分裂原理 ↗</a>
      </div>
    </div>

    <section style="padding-bottom:2.5rem;">
      <div class="workbench-shell">
        <div class="preset-bar" style="flex-wrap:wrap;">
          <span class="preset-label">载入测试算例：</span>
          ${Object.entries(f).map(([e,n])=>`<button type="button" class="preset-pill" data-conv-sample="${t(e)}">${t(n.label)}</button>`).join(``)}
          <button type="button" class="preset-pill" id="load-master-ch01-btn">📄 载入真实母版 01-annotations.md</button>
          <button type="button" class="preset-pill" id="load-master-ch03-btn">📐 载入真实母版 03-math.md</button>
          <span class="nav-divider" role="separator"></span>
          <span class="preset-label">快捷目标：</span>
          ${[[`markdoc`,`→ Stripe Markdoc`],[`starlight`,`→ Starlight / Vocs`],[`vitepress`,`→ VitePress`],[`mkdocs`,`→ MkDocs / Zensical`],[`documenter-jl`,`→ Julia Documenter.jl`],[`asciidoc`,`→ Antora AsciiDoc`],[`typst`,`→ Shiroa Typst`]].map(([e,n])=>`<button type="button" class="preset-pill" data-quick-target="${e}">${t(n)}</button>`).join(``)}
        </div>

        <div class="workbench-top-row" style="margin-top:0.5rem;">
          <div class="compare-selectors" style="flex-wrap:wrap;">
            <span class="pane-dot left"></span>
            <label for="conv-src-select" class="mono" style="font-size:0.76rem;color:var(--text-muted);">输入方言</label>
            <select id="conv-src-select" class="site-select">${e(m.sourceDialect)}</select>
            <button type="button" class="swap-btn" id="conv-swap-btn" title="将右侧转换结果作为新输入并互换方言">⇄ 逆向互换</button>
            <span class="pane-dot right"></span>
            <label for="conv-tgt-select" class="mono" style="font-size:0.76rem;color:var(--text-muted);">目标方言</label>
            <select id="conv-tgt-select" class="site-select">${e(m.targetDialect)}</select>
          </div>

          <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
            <div class="segmented-tabs" role="tablist" aria-label="输出视图模式">
              <button type="button" class="seg-btn active" data-conv-view="output">📝 纯净目标源码</button>
              <button type="button" class="seg-btn" data-conv-view="diff">🔍 逐行改动对比 (Diff)</button>
            </div>
            <button type="button" class="open-subsite-btn mono" id="conv-copy-btn" style="cursor:pointer;">📋 复制结果</button>
            <button type="button" class="open-subsite-btn mono" id="conv-download-btn" style="cursor:pointer;">⬇ 下载文件</button>
          </div>
        </div>

        <div class="takeaway-banner" style="justify-content:space-between;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span class="takeaway-label">迁移统计</span>
            <div id="conv-diff-stats" style="display:flex;align-items:center;gap:0.45rem;font-size:0.8rem;"></div>
          </div>
          <span class="mono" style="font-size:0.73rem;color:var(--text-muted);">100% 浏览器本地内存转换 · 零网络上传</span>
        </div>

        <div id="conv-diagnostics-box" style="padding:0.65rem 1rem;border-bottom:1px solid var(--border-subtle);background:var(--bg-canvas);display:flex;flex-direction:column;gap:0.45rem;"></div>

        <div class="converter-grid">
          <div class="converter-pane">
            <div class="converter-pane-head">
              <strong>源文档输入（可自由编辑粘贴）</strong>
              <span class="mono" id="conv-src-summary" style="font-size:0.72rem;color:var(--text-muted);"></span>
            </div>
            <textarea id="conv-input-textarea" class="converter-textarea mono" spellcheck="false" aria-label="源文档编辑器">${t(m.inputText)}</textarea>
          </div>

          <div class="converter-pane">
            <div class="converter-pane-head">
              <strong>转换生成目标源码</strong>
              <span class="mono" id="conv-tgt-summary" style="font-size:0.72rem;color:var(--accent-teal);"></span>
            </div>
            <div id="conv-right-body"></div>
          </div>
        </div>
      </div>
    </section>
  `;i(`converter`,r),_();let o=document.getElementById(`conv-input-textarea`),s=document.getElementById(`conv-src-select`),c=document.getElementById(`conv-tgt-select`);o?.addEventListener(`input`,()=>{m.inputText=o.value,_()}),s?.addEventListener(`change`,()=>{m.sourceDialect=s.value,_()}),c?.addEventListener(`change`,()=>{m.targetDialect=c.value,_()}),document.getElementById(`conv-swap-btn`)?.addEventListener(`click`,()=>{let e=d(m.inputText,m.sourceDialect,m.targetDialect),t=m.sourceDialect;m.sourceDialect=m.targetDialect,m.targetDialect=t,m.inputText=e.output,s&&(s.value=m.sourceDialect),c&&(c.value=m.targetDialect),o&&(o.value=m.inputText),_()}),document.getElementById(`conv-copy-btn`)?.addEventListener(`click`,async e=>{let t=e.currentTarget,n=d(m.inputText,m.sourceDialect,m.targetDialect);try{await navigator.clipboard.writeText(n.output),t.textContent=`✅ 已复制!`,window.setTimeout(()=>{t.textContent=`📋 复制结果`},1500)}catch{t.textContent=`复制失败`}}),document.getElementById(`conv-download-btn`)?.addEventListener(`click`,()=>{let e=d(m.inputText,m.sourceDialect,m.targetDialect),t=new Blob([e.output],{type:`text/plain;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`converted-${m.targetDialect}${e.ext}`,r.click(),URL.revokeObjectURL(n)});let l=async e=>{let t=(await n(`master`))?.docContents?.[e];t&&(m.sourceDialect=`gfm`,m.inputText=t,s&&(s.value=`gfm`),o&&(o.value=t),_())};document.getElementById(`load-master-ch01-btn`)?.addEventListener(`click`,()=>{l(`01-annotations`)}),document.getElementById(`load-master-ch03-btn`)?.addEventListener(`click`,()=>{l(`03-math`)}),document.getElementById(`page-main`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-conv-sample]`);if(t?.dataset.convSample){let e=f[t.dataset.convSample];e&&(m.sourceDialect=e.sourceDialect,m.inputText=e.content,s&&(s.value=e.sourceDialect),o&&(o.value=e.content),_());return}let n=e.target.closest(`[data-quick-target]`);if(n?.dataset.quickTarget){m.targetDialect=n.dataset.quickTarget,c&&(c.value=m.targetDialect),_();return}let r=e.target.closest(`[data-conv-view]`);r?.dataset.convView&&(m.rightView=r.dataset.convView===`diff`?`diff`:`output`,_())})}v();