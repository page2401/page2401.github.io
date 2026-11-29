export type DialectId =
  | 'gfm'
  | 'vitepress'
  | 'starlight'
  | 'docusaurus'
  | 'markdoc'
  | 'mkdocs'
  | 'documenter-jl'
  | 'pandoc'
  | 'asciidoc'
  | 'typst'

export interface DialectSpec {
  id: DialectId
  name: string
  ext: string
  repSiteId: string
  summary: string
}

export const DIALECT_SPECS: DialectSpec[] = [
  {
    id: 'gfm',
    name: '★ 标准 GitHub GFM 母版',
    ext: '.md',
    repSiteId: 'master',
    summary: '> [!WARNING] 引用警报 + 原生 <details> + 标准 $...$ 公式'
  },
  {
    id: 'vitepress',
    name: 'VitePress / VuePress (markdown-it)',
    ext: '.md',
    repSiteId: 'vitepress-v2',
    summary: '::: warning 标题 + ::: details 折叠 + ```ts [file] {3,7-9}'
  },
  {
    id: 'starlight',
    name: 'Astro Starlight / Vocs / SveltePress',
    ext: '.mdx',
    repSiteId: 'astro7-starlight',
    summary: ':::caution[标题] 指令方括号 + title="file" {3,7-9}'
  },
  {
    id: 'docusaurus',
    name: 'Docusaurus / Fumadocs (MDX 3)',
    ext: '.mdx',
    repSiteId: 'docusaurus-v3',
    summary: ':::warning[标题] + {/* JSX 注释 */} + 严禁裸 < 与 {'
  },
  {
    id: 'markdoc',
    name: 'Stripe Markdoc (受控 Schema)',
    ext: '.md',
    repSiteId: 'markdoc',
    summary: '{% callout type="warning" %} + {% details %} + 围栏 {% title="..." %}'
  },
  {
    id: 'mkdocs',
    name: 'MkDocs Material / Zensical (Python/Rust)',
    ext: '.md',
    repSiteId: 'mkdocs-material',
    summary: '!!! warning "标题" (4 空格缩进) + ??? note 折叠 + hl_lines'
  },
  {
    id: 'documenter-jl',
    name: 'Julia Documenter.jl (科研计算)',
    ext: '.md',
    repSiteId: 'documenter-jl',
    summary: '```@meta 头 + !!! 缩进块 + @raw html + 偶数反引号 ``...`` 公式'
  },
  {
    id: 'pandoc',
    name: 'Quarto / Hakyll (Pandoc Fenced Divs)',
    ext: '.qmd',
    repSiteId: 'quarto',
    summary: '::: {.callout-warning title="..."} 属性块 + Skylighting 行高亮'
  },
  {
    id: 'asciidoc',
    name: 'Antora AsciiDoc (*.adoc)',
    ext: '.adoc',
    repSiteId: 'antora',
    summary: '= 文档头 + [WARNING] ==== 块 + [%collapsible] + stem:[...]'
  },
  {
    id: 'typst',
    name: 'Shiroa Pure Typst (*.typ)',
    ext: '.typ',
    repSiteId: 'shiroa',
    summary: '#callout(kind: "warning")[...] 纯函数 + 零反斜杠原生数学排版'
  }
]

type CalloutKind = 'note' | 'tip' | 'important' | 'warning' | 'caution'

type IrBlock =
  | { kind: 'frontmatter'; title: string; description: string }
  | { kind: 'callout'; level: CalloutKind; title: string; body: string }
  | { kind: 'details'; summary: string; body: string }
  | { kind: 'code'; lang: string; filename: string; highlights: string; body: string }
  | { kind: 'math'; tex: string }
  | { kind: 'prose'; text: string }

export interface ConversionResult {
  output: string
  ext: string
  rulesApplied: string[]
  warnings: string[]
}

function normalizeCalloutKind(raw: string): CalloutKind {
  const k = raw.trim().toLowerCase()
  if (k === 'tip' || k === 'hint' || k === 'success') return 'tip'
  if (k === 'important') return 'important'
  if (k === 'warn' || k === 'warning' || k === 'caution' || k === 'attention') {
    return k === 'caution' ? 'caution' : 'warning'
  }
  if (k === 'danger' || k === 'error' || k === 'failure' || k === 'bug') return 'caution'
  return 'note'
}

const DEFAULT_TITLES: Record<CalloutKind, string> = {
  note: '说明',
  tip: '提示',
  important: '重要',
  warning: '注意',
  caution: '危险警告'
}

export function parseDialectToIr(input: string): IrBlock[] {
  const lines = input.replace(/\r\n/g, '\n').split('\n')
  const blocks: IrBlock[] = []
  let i = 0
  let proseBuf: string[] = []

  const flushProse = () => {
    if (proseBuf.length > 0) {
      blocks.push({ kind: 'prose', text: proseBuf.join('\n') })
      proseBuf = []
    }
  }

  // 1. Frontmatter: YAML --- / TOML +++ / Julia ```@meta / AsciiDoc = Title
  if (lines[0]?.trim() === '---' || lines[0]?.trim() === '+++') {
    const delim = lines[0].trim()
    let end = 1
    while (end < lines.length && lines[end].trim() !== delim) end++
    if (end < lines.length) {
      const rawFm = lines.slice(1, end).join('\n')
      const titleM = rawFm.match(/^title\s*[:=]\s*["']?([^"'\n]+)["']?/m)
      const descM = rawFm.match(/^description\s*[:=]\s*["']?([^"'\n]+)["']?/m)
      blocks.push({
        kind: 'frontmatter',
        title: titleM ? titleM[1].trim() : '',
        description: descM ? descM[1].trim() : ''
      })
      i = end + 1
      if (lines[i] === '') i++
    }
  } else if (lines[0]?.trim() === '```@meta') {
    let end = 1
    while (end < lines.length && lines[end].trim() !== '```') end++
    if (end < lines.length) {
      const rawMeta = lines.slice(1, end).join('\n')
      const descM = rawMeta.match(/Description\s*=\s*"([^"]+)"/)
      blocks.push({
        kind: 'frontmatter',
        title: '',
        description: descM ? descM[1].replace(/\\\$/g, '$') : ''
      })
      i = end + 1
      if (lines[i] === '') i++
    }
  }

  while (i < lines.length) {
    const line = lines[i]

    // A. GFM Alert: > [!NOTE] / > [!WARNING]
    const gfmMatch = line.match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i)
    if (gfmMatch) {
      flushProse()
      const level = normalizeCalloutKind(gfmMatch[1])
      let title = gfmMatch[2].trim()
      const bodyLines: string[] = []
      i++
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        bodyLines.push(lines[i].replace(/^>\s?/, ''))
        i++
      }
      if (!title && bodyLines.length > 0) {
        const boldLead = bodyLines[0].match(/^\*\*([^*]+)\*\*[：:]\s*(.*)$/)
        if (boldLead) {
          title = boldLead[1].trim()
          bodyLines[0] = boldLead[2]
        }
      }
      blocks.push({ kind: 'callout', level, title, body: bodyLines.join('\n').trim() })
      continue
    }

    // B. Markdoc {% callout ... %} or {% details ... %}
    const mdCallout = line.match(/^\{%\s*callout\s+([^%]+?)%\}\s*$/)
    if (mdCallout) {
      flushProse()
      const attrs = mdCallout[1]
      const typeM = attrs.match(/type\s*=\s*"([^"]+)"/)
      const titleM = attrs.match(/title\s*=\s*"([^"]+)"/)
      const bodyLines: string[] = []
      i++
      while (i < lines.length && !/^\{%\s*\/callout\s*%\}/.test(lines[i])) {
        bodyLines.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      blocks.push({
        kind: 'callout',
        level: normalizeCalloutKind(typeM ? typeM[1] : 'note'),
        title: titleM ? titleM[1] : '',
        body: bodyLines.join('\n').trim()
      })
      continue
    }

    const mdDetails = line.match(/^\{%\s*details\s+summary\s*=\s*"([^"]+)"\s*%\}\s*$/)
    if (mdDetails) {
      flushProse()
      const summary = mdDetails[1]
      const bodyLines: string[] = []
      i++
      while (i < lines.length && !/^\{%\s*\/details\s*%\}/.test(lines[i])) {
        bodyLines.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      blocks.push({ kind: 'details', summary, body: bodyLines.join('\n').trim() })
      continue
    }

    // C. MkDocs / Zensical / Documenter.jl indented !!! or ???
    const bangMatch = line.match(/^(!{3}|\?{3})\s+([a-zA-Z-]+)(?:\s+"([^"]*)")?\s*$/)
    if (bangMatch) {
      flushProse()
      const isCollapse = bangMatch[1] === '???'
      const rawType = bangMatch[2]
      const title = bangMatch[3] || ''
      const bodyLines: string[] = []
      i++
      while (i < lines.length && (lines[i].startsWith('    ') || lines[i].trim() === '')) {
        bodyLines.push(lines[i].startsWith('    ') ? lines[i].slice(4) : '')
        i++
      }
      while (bodyLines.length > 0 && bodyLines[bodyLines.length - 1] === '') {
        bodyLines.pop()
      }
      if (isCollapse) {
        blocks.push({
          kind: 'details',
          summary: title || '点击展开详情',
          body: bodyLines.join('\n').trim()
        })
      } else {
        blocks.push({
          kind: 'callout',
          level: normalizeCalloutKind(rawType),
          title,
          body: bodyLines.join('\n').trim()
        })
      }
      continue
    }

    // D. Triple-colon ::: (VitePress / Starlight / Docusaurus / Pandoc)
    const pandocDiv = line.match(/^:::\s*\{\.callout(?:-([a-z]+))?(?:\s+\.callout-([a-z]+))?([^}]*)\}\s*$/)
    if (pandocDiv) {
      flushProse()
      const kindStr = pandocDiv[1] || pandocDiv[2] || 'note'
      const titleM = (pandocDiv[3] || '').match(/title\s*=\s*"([^"]+)"/)
      const bodyLines: string[] = []
      i++
      while (i < lines.length && lines[i].trim() !== ':::') {
        bodyLines.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      blocks.push({
        kind: 'callout',
        level: normalizeCalloutKind(kindStr),
        title: titleM ? titleM[1] : '',
        body: bodyLines.join('\n').trim()
      })
      continue
    }

    const directiveMatch = line.match(/^:::\s*([a-zA-Z]+)(?:\[([^\]]*)\]|\s+(.+))?\s*$/)
    if (directiveMatch && directiveMatch[1].toLowerCase() !== 'code-group') {
      flushProse()
      const rawKind = directiveMatch[1].toLowerCase()
      const title = (directiveMatch[2] ?? directiveMatch[3] ?? '').trim()
      const bodyLines: string[] = []
      i++
      while (i < lines.length && lines[i].trim() !== ':::') {
        bodyLines.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      if (rawKind === 'details') {
        blocks.push({
          kind: 'details',
          summary: title || '点击展开详情',
          body: bodyLines.join('\n').trim()
        })
      } else {
        blocks.push({
          kind: 'callout',
          level: normalizeCalloutKind(rawKind),
          title,
          body: bodyLines.join('\n').trim()
        })
      }
      continue
    }

    // E. HTML <details> or Documenter.jl ```@raw html <details>
    if (line.trim() === '<details>' || /^<details\b/.test(line.trim())) {
      flushProse()
      let summary = '点击展开详情'
      const bodyLines: string[] = []
      i++
      while (i < lines.length && !/^<\/details>/.test(lines[i].trim())) {
        const sumM = lines[i].match(/<summary>(.*?)<\/summary>/i)
        if (sumM) {
          summary = sumM[1].trim()
        } else {
          bodyLines.push(lines[i])
        }
        i++
      }
      if (i < lines.length) i++
      blocks.push({ kind: 'details', summary, body: bodyLines.join('\n').trim() })
      continue
    }

    // F. Display Math $$ ... $$ or ```math ... ```
    if (line.trim() === '$$' || line.trim() === '```math') {
      flushProse()
      const closer = line.trim() === '$$' ? '$$' : '```'
      const texLines: string[] = []
      i++
      while (i < lines.length && lines[i].trim() !== closer) {
        texLines.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      blocks.push({ kind: 'math', tex: texLines.join('\n').trim() })
      continue
    }

    // G. Bold filename line immediately before code fence: **`scripts/resolve-route.ts`**
    let pendingFilename = ''
    const boldFileM = line.match(/^\*\*`?([a-zA-Z0-9_./-]+\.[a-zA-Z0-9]+)`?\*\*\s*$/)
    if (boldFileM && lines[i + 1] === '' && lines[i + 2]?.startsWith('```')) {
      flushProse()
      pendingFilename = boldFileM[1]
      i += 2
    }

    // H. Code fence ```lang ... ```
    const fenceM = lines[i]?.match(/^```([^\n]*)$/)
    if (fenceM) {
      flushProse()
      const info = fenceM[1].trim()
      let lang = 'text'
      let filename = pendingFilename
      let highlights = ''

      const pandocFence = info.match(/^\{\.([a-zA-Z0-9+-]+)([^}]*)\}/)
      if (pandocFence) {
        lang = pandocFence[1]
        const hlM = pandocFence[2].match(/highlightLines\s*=\s*"([^"]+)"/)
        if (hlM) highlights = hlM[1]
      } else {
        const langM = info.match(/^([a-zA-Z0-9+-]+)/)
        if (langM) lang = langM[1]
        const vpTitle = info.match(/\[([^\]]+\.[a-zA-Z0-9]+)\]/)
        const kvTitle = info.match(/title\s*=\s*"([^"]+)"/)
        if (vpTitle) filename = vpTitle[1]
        else if (kvTitle) filename = kvTitle[1]

        const braceHl = info.match(/(?<!%)\{([\d,\s-]+)\}/)
        const mdHl = info.match(/highlight\s*=\s*"([^"]+)"/)
        const mkHl = info.match(/hl_lines\s*=\s*"([^"]+)"/)
        if (braceHl) highlights = braceHl[1].trim()
        else if (mdHl) highlights = mdHl[1].trim()
        else if (mkHl) highlights = mkHl[1].trim().replace(/\s+/g, ',')
      }

      const codeLines: string[] = []
      i++
      while (i < lines.length && lines[i].trim() !== '```') {
        codeLines.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      blocks.push({ kind: 'code', lang, filename, highlights, body: codeLines.join('\n') })
      continue
    }

    proseBuf.push(line)
    i++
  }

  flushProse()
  return blocks
}

function latexToTypstMath(tex: string): string {
  return tex
    .replace(/\\mathrm\{d\}/g, 'dif ')
    .replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, 'frac($1, $2)')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, 'frac($1, $2)')
    .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
    .replace(/\\mathcal\{([A-Z])\}/g, 'cal($1)')
    .replace(/\\mathbf\{([a-zA-Z])\}/g, 'bold($1)')
    .replace(/\\mathbb\{([A-Z])\}/g, '$1')
    .replace(/\\int_\{([^{}]+)\}\^\{([^{}]+)\}/g, 'integral_($1)^($2)')
    .replace(/\\sum_\{([^{}]+)\}\^\{([^{}]+)\}/g, 'sum_($1)^($2)')
    .replace(/\^\{([^{}]+)\}/g, '^($1)')
    .replace(/_\{([^{}]+)\}/g, '_($1)')
    .replace(/\\infty/g, 'infinity')
    .replace(/\\pi/g, 'pi')
    .replace(/\\theta/g, 'theta')
    .replace(/\\delta/g, 'delta')
    .replace(/\\Theta/g, 'Theta')
    .replace(/\\ge/g, '>=')
    .replace(/\\le/g, '<=')
    .replace(/\\cdot/g, 'dot.c')
    .replace(/\\implies/g, '==>')
    .replace(/\\mid/g, '|')
    .replace(/\\,/g, ' ')
}

function transformInlineProse(
  text: string,
  target: DialectId,
  rulesSet: Set<string>,
  warnSet: Set<string>
): string {
  let out = text

  // Normalize Julia double-backtick inline math ``...`` back to $...$ first if converting away
  if (target !== 'documenter-jl') {
    out = out.replace(/``([^`\n]+)``/g, (_m, inner) => `$${inner}$`)
  }

  if (target === 'docusaurus' || target === 'starlight') {
    if (/<!--[\s\S]*?-->/.test(out)) {
      out = out.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}')
      rulesSet.add('HTML 注释 <!-- --> 自动改写为 MDX JSX 注释 {/* */}')
    }
    // Check bare <id> outside inline code spans
    const strippedCode = out.replace(/`[^`\n]+`/g, '')
    if (/<[a-z]+>/.test(strippedCode) && !/<(br|hr|sub|sup)>/i.test(strippedCode)) {
      warnSet.add('MDX 3 严格遵循 JSX 语法：正文中未包裹反引号的 <id> 或 {expr} 会触发 Acorn 编译报错')
    }
  } else {
    out = out.replace(/\{\/\*([\s\S]*?)\*\/\}/g, '<!--$1-->')
  }

  if (target === 'documenter-jl') {
    let convertedInline = 0
    out = out.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g, (_m, tex) => {
      convertedInline++
      return `\`\`${tex}\`\``
    })
    if (convertedInline > 0) {
      rulesSet.add(`将 ${convertedInline} 处行内 $...$ 公式转换为 Julia 双反引号 \`\`...\`\` 语法（避开 $ 字符串插值冲突）`)
    }
  } else if (target === 'asciidoc') {
    out = out
      .replace(/^####\s+(.+)$/gm, '==== $1')
      .replace(/^###\s+(.+)$/gm, '=== $1')
      .replace(/^##\s+(.+)$/gm, '== $1')
      .replace(/^#\s+(.+)$/gm, '= $1')
      .replace(/\*\*`([^`]+)`\*\*/g, '*`$1`*')
    let stemCount = 0
    out = out.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g, (_m, tex) => {
      stemCount++
      return `latexmath:[${tex}]`
    })
    if (stemCount > 0) {
      rulesSet.add(`标题井号 # 转换为 AsciiDoc 等号 =，并将 ${stemCount} 处行内公式改写为 latexmath:[...]`)
    }
  } else if (target === 'typst') {
    out = out
      .replace(/^####\s+(.+)$/gm, '==== $1')
      .replace(/^###\s+(.+)$/gm, '=== $1')
      .replace(/^##\s+(.+)$/gm, '== $1')
      .replace(/^#\s+(.+)$/gm, '= $1')
      .replace(/\*\*([^*]+)\*\*/g, '*$1*')
    let typMathCount = 0
    out = out.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g, (_m, tex) => {
      typMathCount++
      return `$${latexToTypstMath(tex)}$`
    })
    if (typMathCount > 0) {
      rulesSet.add(`转换为纯正 Typst 标题/粗体语法，并将 ${typMathCount} 处 LaTeX 算子映射为无反斜杠 Typst 公式`)
    }
  }

  return out
}

export function convertDialect(
  input: string,
  source: DialectId,
  target: DialectId
): ConversionResult {
  const targetSpec = DIALECT_SPECS.find((d) => d.id === target) || DIALECT_SPECS[0]
  if (source === target) {
    return {
      output: input,
      ext: targetSpec.ext,
      rulesApplied: ['源方言与目标方言一致，保持原样输出'],
      warnings: []
    }
  }

  const ir = parseDialectToIr(input)
  const rulesSet = new Set<string>()
  const warnSet = new Set<string>()
  const chunks: string[] = []

  let calloutCount = 0
  let detailsCount = 0
  let fenceMetaCount = 0
  let mathBlockCount = 0

  for (const b of ir) {
    if (b.kind === 'frontmatter') {
      if (!b.title && !b.description) continue
      if (target === 'documenter-jl') {
        const safeDesc = (b.description || b.title).replace(/\$/g, '\\$')
        chunks.push(`\`\`\`@meta\nDescription = "${safeDesc}"\n\`\`\``)
        rulesSet.add('YAML Frontmatter 改写为 Documenter.jl ```@meta 块（避免开篇 --- 被解析为 <hr>）')
      } else if (target === 'asciidoc') {
        const lines = [`= ${b.title || '文档标题'}`]
        if (b.description) lines.push(`:description: ${b.description}`)
        lines.push(':stem: latexmath')
        chunks.push(lines.join('\n'))
        rulesSet.add('YAML Frontmatter 转换为 AsciiDoc 文档头属性 (:description: / :stem:)')
      } else if (target === 'typst') {
        chunks.push(
          `#import "/templates/page.typ": project, callout, collapsible\n#show: project.with(title: "${b.title || '基准章节'}", description: "${b.description || ''}")`
        )
        rulesSet.add('YAML Frontmatter 转换为 Shiroa Typst #import 与 #show: project.with(...) 纯函数头')
      } else {
        const fmLines = ['---']
        if (b.title) fmLines.push(`title: "${b.title}"`)
        if (b.description) fmLines.push(`description: "${b.description}"`)
        fmLines.push('---')
        chunks.push(fmLines.join('\n'))
      }
      continue
    }

    if (b.kind === 'callout') {
      calloutCount++
      const body = transformInlineProse(b.body, target, rulesSet, warnSet)
      if (target === 'gfm') {
        const gfmTag = b.level.toUpperCase()
        const lead = b.title ? `> **${b.title}**：` : '> '
        const bodyLines = body.split('\n')
        const first = `${lead}${bodyLines[0] || ''}`
        const rest = bodyLines.slice(1).map((l) => (l ? `> ${l}` : '>'))
        chunks.push([`> [!${gfmTag}]`, first, ...rest].join('\n'))
      } else if (target === 'vitepress') {
        const vpKind =
          b.level === 'caution' ? 'danger' : b.level === 'important' ? 'tip' : b.level === 'note' ? 'info' : b.level
        const head = b.title ? `::: ${vpKind} ${b.title}` : `::: ${vpKind}`
        chunks.push(`${head}\n${body}\n:::`)
      } else if (target === 'starlight') {
        const slKind =
          b.level === 'warning' ? 'caution' : b.level === 'caution' ? 'danger' : b.level === 'important' ? 'tip' : b.level
        const head = b.title ? `:::${slKind}[${b.title}]` : `:::${slKind}`
        chunks.push(`${head}\n${body}\n:::`)
      } else if (target === 'docusaurus') {
        const dcKind =
          b.level === 'caution' ? 'danger' : b.level === 'important' ? 'info' : b.level
        const head = b.title ? `:::${dcKind}[${b.title}]` : `:::${dcKind}`
        chunks.push(`${head}\n${body}\n:::`)
      } else if (target === 'markdoc') {
        const mdKind =
          b.level === 'caution' ? 'danger' : b.level === 'important' ? 'info' : b.level
        const titleAttr = b.title ? ` title="${b.title}"` : ''
        chunks.push(`{% callout type="${mdKind}"${titleAttr} %}\n${body}\n{% /callout %}`)
      } else if (target === 'mkdocs' || target === 'documenter-jl') {
        const mkKind =
          b.level === 'caution' ? 'danger' : b.level === 'important' ? 'info' : b.level
        const titlePart =
          target === 'documenter-jl'
            ? b.title
              ? ` "${b.title}"`
              : ''
            : b.title
              ? ` "${b.title}"`
              : ` "${DEFAULT_TITLES[b.level]}"`
        const indented = body
          .split('\n')
          .map((l) => (l ? `    ${l}` : ''))
          .join('\n')
        chunks.push(`!!! ${mkKind}${titlePart}\n${indented}`)
      } else if (target === 'pandoc') {
        const pdKind = b.level === 'important' ? 'important' : b.level === 'caution' ? 'caution' : b.level
        const titleAttr = b.title ? ` title="${b.title}"` : ''
        chunks.push(`::: {.callout-${pdKind}${titleAttr}}\n${body}\n:::`)
      } else if (target === 'asciidoc') {
        const adocKind =
          b.level === 'caution' ? 'CAUTION' : b.level === 'warning' ? 'WARNING' : b.level === 'tip' ? 'TIP' : b.level === 'important' ? 'IMPORTANT' : 'NOTE'
        const titleLine = b.title ? `.${b.title}\n` : ''
        chunks.push(`[${adocKind}]\n${titleLine}====\n${body}\n====`)
      } else if (target === 'typst') {
        const titleArg = b.title ? `, title: [${b.title}]` : ''
        chunks.push(`#callout(kind: "${b.level}"${titleArg})[\n  ${body.split('\n').join('\n  ')}\n]`)
      }
      continue
    }

    if (b.kind === 'details') {
      detailsCount++
      const body = transformInlineProse(b.body, target, rulesSet, warnSet)
      if (target === 'vitepress') {
        chunks.push(`::: details ${b.summary}\n${body}\n:::`)
      } else if (target === 'markdoc') {
        chunks.push(`{% details summary="${b.summary}" %}\n${body}\n{% /details %}`)
        warnSet.add('Stripe Markdoc 默认禁用裸 <details> HTML（html: false），已转换为受 Schema 校验的 {% details %} 标签')
      } else if (target === 'mkdocs') {
        const indented = body
          .split('\n')
          .map((l) => (l ? `    ${l}` : ''))
          .join('\n')
        chunks.push(`??? note "${b.summary}"\n${indented}`)
      } else if (target === 'documenter-jl') {
        chunks.push(`\`\`\`@raw html\n<details>\n<summary>${b.summary}</summary>\n\`\`\`\n\n${body}\n\n\`\`\`@raw html\n</details>\n\`\`\``)
      } else if (target === 'pandoc') {
        chunks.push(`::: {.callout-note collapse="true" title="${b.summary}"}\n${body}\n:::`)
      } else if (target === 'asciidoc') {
        chunks.push(`.${b.summary}\n[%collapsible]\n====\n${body}\n====`)
      } else if (target === 'typst') {
        chunks.push(`#collapsible(summary: [${b.summary}])[\n  ${body.split('\n').join('\n  ')}\n]`)
      } else {
        chunks.push(`<details>\n<summary>${b.summary}</summary>\n\n${body}\n\n</details>`)
      }
      continue
    }

    if (b.kind === 'code') {
      if (b.filename || b.highlights) fenceMetaCount++
      if (target === 'gfm') {
        const prefix = b.filename ? `**\`${b.filename}\`**\n\n` : ''
        chunks.push(`${prefix}\`\`\`${b.lang}\n${b.body}\n\`\`\``)
        if (b.highlights) {
          warnSet.add(`标准 GFM 围栏不支持行高亮语法（原高亮行 ${b.highlights} 已剥离，建议在代码注释中标示）`)
        }
      } else if (target === 'vitepress') {
        const hl = b.highlights ? `{${b.highlights}}` : ''
        const title = b.filename ? ` [${b.filename}]` : ''
        chunks.push(`\`\`\`${b.lang}${hl}${title}\n${b.body}\n\`\`\``)
      } else if (target === 'starlight' || target === 'docusaurus') {
        const title = b.filename ? ` title="${b.filename}"` : ''
        const hl = b.highlights ? ` {${b.highlights}}` : ''
        chunks.push(`\`\`\`${b.lang}${title}${hl}\n${b.body}\n\`\`\``)
      } else if (target === 'markdoc') {
        const attrs: string[] = []
        if (b.filename) attrs.push(`title="${b.filename}"`)
        if (b.highlights) attrs.push(`highlight="${b.highlights}"`)
        const suffix = attrs.length > 0 ? ` {% ${attrs.join(' ')} %}` : ''
        chunks.push(`\`\`\`${b.lang}${suffix}\n${b.body}\n\`\`\``)
      } else if (target === 'mkdocs') {
        const attrs: string[] = []
        if (b.filename) attrs.push(`title="${b.filename}"`)
        if (b.highlights) attrs.push(`hl_lines="${b.highlights.replace(/,/g, ' ')}"`)
        const suffix = attrs.length > 0 ? ` ${attrs.join(' ')}` : ''
        chunks.push(`\`\`\`${b.lang}${suffix}\n${b.body}\n\`\`\``)
      } else if (target === 'pandoc') {
        const attrs = [`.${b.lang}`]
        if (b.highlights) attrs.push(`.numberLines highlightLines="${b.highlights}"`)
        if (b.filename) attrs.push(`filename="${b.filename}"`)
        chunks.push(`\`\`\` {${attrs.join(' ')}}\n${b.body}\n\`\`\``)
      } else if (target === 'asciidoc') {
        const titleLine = b.filename ? `.${b.filename}\n` : ''
        chunks.push(`${titleLine}[source,${b.lang}]\n----\n${b.body}\n----`)
      } else if (target === 'typst') {
        const cap = b.filename ? `// File: ${b.filename}\n` : ''
        chunks.push(`\`\`\`${b.lang}\n${cap}${b.body}\n\`\`\``)
      } else {
        chunks.push(`\`\`\`${b.lang}\n${b.body}\n\`\`\``)
      }
      continue
    }

    if (b.kind === 'math') {
      mathBlockCount++
      if (target === 'documenter-jl') {
        chunks.push(`\`\`\`math\n${b.tex}\n\`\`\``)
      } else if (target === 'asciidoc') {
        chunks.push(`[latexmath]\n++++\n\\[\n${b.tex}\n\\]\n++++`)
      } else if (target === 'typst') {
        chunks.push(`$\n  ${latexToTypstMath(b.tex).split('\n').join('\n  ')}\n$`)
      } else {
        chunks.push(`$$\n${b.tex}\n$$`)
      }
      continue
    }

    if (b.kind === 'prose') {
      chunks.push(transformInlineProse(b.text, target, rulesSet, warnSet))
    }
  }

  if (calloutCount > 0) {
    rulesSet.add(`转换 ${calloutCount} 个提示框 (Callout / Admonition) 为 ${targetSpec.name} 原生语法`)
  }
  if (detailsCount > 0) {
    rulesSet.add(`转换 ${detailsCount} 个可折叠容器 (Details) 为 ${targetSpec.name} 兼容写法`)
  }
  if (fenceMetaCount > 0) {
    rulesSet.add(`重写 ${fenceMetaCount} 处代码块标题栏与指定行高亮元数据`)
  }
  if (mathBlockCount > 0) {
    rulesSet.add(`转换 ${mathBlockCount} 处多行块级数学公式定界符`)
  }

  const output = chunks.join('\n\n').replace(/\n{3,}/g, '\n\n').trim() + '\n'
  return {
    output,
    ext: targetSpec.ext,
    rulesApplied: Array.from(rulesSet),
    warnings: Array.from(warnSet)
  }
}

export const CONVERTER_SAMPLES: Record<string, { label: string; sourceDialect: DialectId; content: string }> = {
  'annotations-suite': {
    label: '样例 1：提示框、折叠块与内联公式 (GFM)',
    sourceDialect: 'gfm',
    content: `---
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
`
  },
  'code-and-math': {
    label: '样例 2：文件名标题栏、行高亮与块级公式 (GFM)',
    sourceDialect: 'gfm',
    content: `---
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
`
  },
  'markdoc-to-mdx': {
    label: '样例 3：Stripe Markdoc 反向迁移至其他框架',
    sourceDialect: 'markdoc',
    content: `---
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
`
  }
}
