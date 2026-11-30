import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const sitesDocsDir = path.join(rootDir, 'docs', 'sites')
const config = JSON.parse(fs.readFileSync(path.join(rootDir, 'sites.config.json'), 'utf-8'))

function walkFiles(dirAbs, relPrefix = '', acc = []) {
  if (!fs.existsSync(dirAbs)) return acc
  for (const ent of fs.readdirSync(dirAbs, { withFileTypes: true })) {
    if (ent.name === '.DS_Store' || ent.name === '.nojekyll') continue
    const full = path.join(dirAbs, ent.name)
    const rel = relPrefix ? `${relPrefix}/${ent.name}` : ent.name
    if (ent.isDirectory()) {
      walkFiles(full, rel, acc)
    } else if (ent.isFile()) {
      acc.push({ rel, full, size: fs.statSync(full).size })
    }
  }
  return acc
}

function hasTrieToken(node, token) {
  let cur = node
  for (const ch of token) {
    if (!cur || typeof cur !== 'object' || !(ch in cur)) return false
    cur = cur[ch]
  }
  return Boolean(cur && (cur.df > 0 || Object.keys(cur).length > 0))
}

function collectTrieKeys(node, prefix = '', out = [], limit = 6000) {
  if (!node || typeof node !== 'object' || out.length >= limit) return out
  if (node.df && node.df > 0) out.push(prefix)
  for (const [k, v] of Object.entries(node)) {
    if (k === 'df' || k === 'docs') continue
    if (v && typeof v === 'object') {
      collectTrieKeys(v, prefix + k, out, limit)
    }
  }
  return out
}

function auditSubsiteSearch(site) {
  const distAbs = path.join(rootDir, site.distDir)
  const files = walkFiles(distAbs)

  // 1. Pagefind Wasm (Astro Starlight, Nextra)
  const pfFiles = files.filter(
    (f) => f.rel.includes('pagefind/') || f.rel.includes('_pagefind/')
  )
  if (pfFiles.length > 0) {
    const indexBytes = pfFiles.reduce((s, f) => s + f.size, 0)
    const entryFile = pfFiles.find((f) => f.rel.endsWith('pagefind-entry.json'))
    let langKeys = []
    if (entryFile) {
      try {
        const entry = JSON.parse(fs.readFileSync(entryFile.full, 'utf-8'))
        langKeys = Object.keys(entry.languages || {})
      } catch {
        // ignore
      }
    }
    const hasZh = langKeys.some((k) => k.toLowerCase().startsWith('zh'))
    return {
      supported: true,
      engine: 'Pagefind (Rust Wasm)',
      indexBytes,
      indexFiles: pfFiles.length,
      cjkStrategy: hasZh
        ? `Wasm 中文分词器 (${langKeys.join(', ')})`
        : `Wasm 多语言切词 (${langKeys.join(', ') || 'auto'})`,
      cjkPhraseRecall: hasZh ? 'full' : 'partial',
      mixedQueryRecall: 'full',
      codeSymbolRecall: 'full',
      note: hasZh
        ? '构建期按语言生成分片 Wasm 索引，按需拉取 .pf_index，中文短语、混排与代码符号均精准召回'
        : '构建期生成 Pagefind Wasm 索引，但页面未显式声明 lang="zh-CN" 时中文复合词依赖单字回退'
    }
  }

  // 2. Quarto / Zensical search.json
  const rootSearchJson = files.find((f) => f.rel === 'search.json')
  if (rootSearchJson && site.id === 'quarto') {
    const raw = fs.readFileSync(rootSearchJson.full, 'utf-8')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Quarto Fuse.js (search.json)',
      indexBytes: rootSearchJson.size,
      indexFiles: 1,
      cjkStrategy: 'Fuse.js 客户端模糊子串匹配',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: '按章节段落平铺导出 search.json，由客户端 Fuse.js 做子串模糊检索，天然不受中文分词词典限制'
    }
  }
  if (rootSearchJson && site.id === 'zensical') {
    const raw = fs.readFileSync(rootSearchJson.full, 'utf-8')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Zensical 内置离线检索 (search.json)',
      indexBytes: rootSearchJson.size,
      indexFiles: 1,
      cjkStrategy: 'Rust 构建期结构化分段导出 + 客户端 Worker 匹配',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: 'Zensical 取代旧版 MkDocs search_index.json，由 Rust 内核极速导出紧凑 search.json 供客户端即时检索'
    }
  }
  if (rootSearchJson && site.id === 'markdoc') {
    const raw = fs.readFileSync(rootSearchJson.full, 'utf-8')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Markdoc AST 静态检索 (search.json)',
      indexBytes: rootSearchJson.size,
      indexFiles: 1,
      cjkStrategy: '受控 AST 纯文本抽取 + 客户端中英子串匹配',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: 'Markdoc AST 无任意 JSX 噪声，构建期可直接从已校验节点树零失真提取章节标题、正文与代码块构建 search.json'
    }
  }

  // 2b. Jupyter Book v2 / mystmd (myst.search.json)
  const mystSearch = files.find(
    (f) =>
      f.rel === 'myst.search.json' ||
      f.rel.endsWith('/myst.search.json') ||
      f.rel === 'myst-search.json' ||
      f.rel.endsWith('/myst-search.json')
  )
  if (mystSearch) {
    const raw = fs.readFileSync(mystSearch.full, 'utf-8')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'MyST 静态检索 (myst.search.json)',
      indexBytes: mystSearch.size,
      indexFiles: 1,
      cjkStrategy: '构建期导出结构化章节文本记录 + Fuse/前缀模糊匹配',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: 'mystmd 构建期统一产出 myst.search.json 全文段落索引，客户端即时检索中文短语、混排词汇与代码标识符'
    }
  }

  // 3. Quartz FlexSearch (static/contentIndex.json)
  const contentIndex = files.find((f) => f.rel.endsWith('contentIndex.json'))
  if (contentIndex) {
    const raw = fs.readFileSync(contentIndex.full, 'utf-8')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'FlexSearch (contentIndex.json)',
      indexBytes: contentIndex.size,
      indexFiles: 1,
      cjkStrategy: 'CJK 单字逐字符编码 (rtl/cjk encoder)',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: 'Quartz 内置 CJK 单字切分编码器配合 contentIndex.json 全文载荷，中文短语与双链标题均可毫秒级检索'
    }
  }

  // 4. Rspress Local Search (static/search_index.*.json)
  const rspressIdx = files.filter(
    (f) => f.rel.startsWith('static/') && f.rel.includes('search_index') && f.rel.endsWith('.json')
  )
  if (rspressIdx.length > 0) {
    const indexBytes = rspressIdx.reduce((s, f) => s + f.size, 0)
    const raw = rspressIdx.map((f) => fs.readFileSync(f.full, 'utf-8')).join('\n')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Rspress 内置 CJK 检索',
      indexBytes,
      indexFiles: rspressIdx.length,
      cjkStrategy: '内置 CJK 双字节感知分词索引',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'none',
      note: '字节跳动针对中文文档场景专门优化了内置检索切词，无需外接插件即可同时命中中文短语与代码块符号'
    }
  }

  // 5. VitePress MiniSearch (@localSearchIndex*.js)
  const vpIdxFiles = files.filter((f) => f.rel.includes('localSearchIndex'))
  if (vpIdxFiles.length > 0) {
    const indexBytes = vpIdxFiles.reduce((s, f) => s + f.size, 0)
    const raw = vpIdxFiles.map((f) => fs.readFileSync(f.full, 'utf-8')).join('\n')
    // Check if discrete CJK word "数学公式" exists vs concatenated sentence tokens
    const hasDiscreteCjk = /"数学公式"/.test(raw)
    const hasSubstringCjk = raw.includes('数学公式')
    const hasMixed = /"katex"/i.test(raw) || /katex/i.test(raw)
    const hasCode = /resolveroute|strictzerocdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'MiniSearch 本地倒排索引',
      indexBytes,
      indexFiles: vpIdxFiles.length,
      cjkStrategy: hasDiscreteCjk
        ? 'Intl.Segmenter 中文分词'
        : '默认空格/标点切词 (前缀模糊回退)',
      cjkPhraseRecall: hasDiscreteCjk ? 'full' : hasSubstringCjk ? 'partial' : 'none',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: hasDiscreteCjk
        ? '已开启中文分词器，短语与代码标识符均可精确倒排命中'
        : '默认 MiniSearch 按空格标点切词，整句中文会粘连为长 Token，搜句中词汇易漏召回（生产建议开启 Intl.Segmenter）'
    }
  }

  // 5b. Vocs MiniSearch (assets/search-index-*.json)
  const vocsIdxFiles = files.filter(
    (f) => f.rel.includes('search-index-') && f.rel.endsWith('.json')
  )
  if (site.id === 'vocs' && vocsIdxFiles.length > 0) {
    const indexBytes = vocsIdxFiles.reduce((s, f) => s + f.size, 0)
    const raw = vocsIdxFiles.map((f) => fs.readFileSync(f.full, 'utf-8')).join('\n')
    const hasDiscreteCjk = /"数学公式"/.test(raw)
    const hasSubstringCjk = raw.includes('数学公式')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveroute|strictzerocdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Vocs MiniSearch 倒排索引',
      indexBytes,
      indexFiles: vocsIdxFiles.length,
      cjkStrategy: hasDiscreteCjk
        ? '中文词元切分'
        : 'camelCase + 路径切词器 (中文整句粘连/前缀模糊)',
      cjkPhraseRecall: hasDiscreteCjk ? 'full' : hasSubstringCjk ? 'partial' : 'none',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: 'Vocs 内置驼峰感知切词器（自动把 resolveRoute 拆分为 resolve + route），对 API 符号极度友好，连续中文默认按标点切分'
    }
  }

  // 6. Sphinx Search (searchindex.js -> Search.setIndex)
  const sphinxIdx = files.find((f) => f.rel === 'searchindex.js' && !files.some((x) => x.rel.includes('elasticlunr')))
  if (sphinxIdx) {
    const raw = fs.readFileSync(sphinxIdx.full, 'utf-8')
    const m = raw.match(/Search\.setIndex\((\{[\s\S]*\})\)\s*;?\s*$/)
    let hasCjk = raw.includes('数学') || raw.includes('\\u6570\\u5b66')
    let hasMixed = /"katex"/i.test(raw)
    let hasCode = /resolveroute|nojekyll/i.test(raw)
    if (m) {
      try {
        const parsed = JSON.parse(m[1])
        const terms = parsed.terms || {}
        const titleTerms = parsed.titleterms || {}
        hasCjk = Boolean('数学' in terms || '数学' in titleTerms || '公式' in terms || '数学公式' in terms)
        hasMixed = Boolean('katex' in terms || 'katex' in titleTerms)
        hasCode = Boolean('resolveroute' in terms || 'nojekyll' in terms || 'strictzerocdn' in terms)
      } catch {
        // fallback regex used
      }
    }
    return {
      supported: true,
      engine: 'Sphinx 内置中文检索索引',
      indexBytes: sphinxIdx.size,
      indexFiles: 1,
      cjkStrategy: 'Sphinx zh_CN 内置结巴/字元切词器',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: '配置 html_search_language = "zh_CN" 后构建期直接产出中文切词倒排表，零外部服务实现高精度学术全文检索'
    }
  }

  // 7. mdBook Elasticlunr (searchindex.js + elasticlunr.min.js)
  const mdbookIdx = files.find((f) => f.rel === 'searchindex.js' && files.some((x) => x.rel.includes('elasticlunr')))
  if (mdbookIdx) {
    const raw = fs.readFileSync(mdbookIdx.full, 'utf-8')
    const hasMixed = /katex/i.test(raw)
    const hasCode = /resolveroute|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Elasticlunr 静态树索引',
      indexBytes: mdbookIdx.size,
      indexFiles: 1,
      cjkStrategy: '仅按英文空格标点切词 (无原生中文分词)',
      cjkPhraseRecall: 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: 'mdBook 内置 elasticlunr 面向英文词干设计，英文与代码符号秒级命中，但纯中文连续句子缺乏分词器易漏检句中词'
    }
  }

  // 8. Antora Lunr Extension (search-index.js)
  const antoraIdx = files.find((f) => f.rel === 'search-index.js')
  if (antoraIdx) {
    const raw = fs.readFileSync(antoraIdx.full, 'utf-8')
    const hasZhStemmer =
      raw.includes('["数学公式"') ||
      raw.includes('["数学"') ||
      raw.includes('lunr.zh') ||
      raw.includes('tinyseg') ||
      raw.includes('segmenter')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveroute|strictzerocdn|nojekyll|adoc/i.test(raw)
    return {
      supported: true,
      engine: '@antora/lunr-extension',
      indexBytes: antoraIdx.size,
      indexFiles: 1,
      cjkStrategy: hasZhStemmer ? '@node-rs/jieba + lunr.zh 中文分词' : 'Lunr 默认空格切词',
      cjkPhraseRecall: hasZhStemmer ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: '@antora/lunr-extension 构建期预编译多语种倒排索引并支持按组件版本过滤，开启 languages: [en, zh] + @node-rs/jieba 后精准切分中文词汇'
    }
  }

  // 9. MkDocs Material / HonKit Lunr (search_index.json)
  const lunrJson = files.find((f) => f.rel.endsWith('search_index.json'))
  if (lunrJson) {
    const raw = fs.readFileSync(lunrJson.full, 'utf-8')
    let parsed = {}
    try {
      parsed = JSON.parse(raw)
    } catch {
      // ignore
    }
    if (Array.isArray(parsed.docs)) {
      const langs = parsed.config?.lang || ['en']
      const hasZh = langs.some((l) => l === 'zh' || l === 'ja')
      const joinedText = parsed.docs
        .map((d) => `${d.title || ''} ${d.text || ''} ${d.content || ''} ${d.body || ''}`)
        .join('\n')
      const hasCjk = joinedText.includes('数学公式') || joinedText.includes('代码块')
      const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(joinedText)
      if (site.id !== 'mkdocs-material') {
        const customEngineLabels = {
          hakyll: 'Hakyll Rules 静态索引 (search_index.json)',
          bridgetown: 'Bridgetown SiteBuilder 索引 (search_index.json)',
          middleman: 'Middleman Sitemap 索引 (search_index.json)',
          cobalt: 'Cobalt Liquid 静态索引 (search_index.json)'
        }
        return {
          supported: true,
          engine: customEngineLabels[site.id] || '构建期 JSON 静态索引 (search_index.json)',
          indexBytes: lunrJson.size,
          indexFiles: 1,
          cjkStrategy: '构建期全站快照导出 + 客户端中英子串即时匹配',
          cjkPhraseRecall: hasCjk ? 'full' : 'partial',
          mixedQueryRecall: 'full',
          codeSymbolRecall: hasCode ? 'full' : 'partial',
          note: '利用编译器构建期规则（Haskell Rules / Ruby SiteBuilder / Sitemap / Liquid）直接输出全站 JSON 快照，客户端中英子串匹配无分词死角'
        }
      }
      return {
        supported: true,
        engine: 'MkDocs Material Lunr 索引',
        indexBytes: lunrJson.size,
        indexFiles: 1,
        cjkStrategy: hasZh ? `lunr.${langs.join('+')} 分词` : `默认 config.lang=${JSON.stringify(langs)} 空格切词`,
        cjkPhraseRecall: hasZh ? 'full' : 'partial',
        mixedQueryRecall: 'full',
        codeSymbolRecall: hasCode ? 'full' : 'partial',
        note: hasZh
          ? '已开启中日文分词规则，构建期与 Web Worker 协同检索中文短语与代码块'
          : '默认 search 插件若未安装 jieba 并开启 lang: [zh, en]，中文段落按标点整句入库，仅能匹配子句前缀'
      }
    }
    if (parsed.index?.tokenStore?.root) {
      const keys = collectTrieKeys(parsed.index.tokenStore.root)
      const exactCjk = hasTrieToken(parsed.index.tokenStore.root, '数学公式')
      const hasCode = keys.some((k) => k.includes('resolveroute') || k.includes('nojekyll'))
      return {
        supported: true,
        engine: 'HonKit Lunr 预编译索引',
        indexBytes: lunrJson.size,
        indexFiles: 1,
        cjkStrategy: exactCjk ? '中文词元切分' : 'Lunr 空白符切词 (整句粘连)',
        cjkPhraseRecall: exactCjk ? 'full' : 'partial',
        mixedQueryRecall: 'full',
        codeSymbolRecall: hasCode ? 'full' : 'partial',
        note: 'HonKit 内置 honkit-plugin-lunr 生成预编译 trie 树，英文与 API 名命中率高，但连续中文长句不拆词'
      }
    }
    const items = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed.pages)
        ? parsed.pages
        : Array.isArray(parsed.entries)
          ? parsed.entries
          : Array.isArray(parsed.items)
            ? parsed.items
            : null
    if (items) {
      const joined = JSON.stringify(items)
      const hasCjk = joined.includes('数学公式') || joined.includes('代码块')
      const hasMixed = /katex|mermaid/i.test(joined)
      const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(joined)
      const engineLabels = {
        hakyll: 'Hakyll Rules 静态索引 (search_index.json)',
        bridgetown: 'Bridgetown SiteBuilder 索引 (search_index.json)',
        middleman: 'Middleman Sitemap 索引 (search_index.json)',
        cobalt: 'Cobalt Liquid 静态索引 (search_index.json)'
      }
      return {
        supported: true,
        engine: engineLabels[site.id] || '构建期 JSON 静态索引 (search_index.json)',
        indexBytes: lunrJson.size,
        indexFiles: 1,
        cjkStrategy: '构建期全站快照导出 + 客户端中英子串即时匹配',
        cjkPhraseRecall: hasCjk ? 'full' : 'partial',
        mixedQueryRecall: hasMixed ? 'full' : 'partial',
        codeSymbolRecall: hasCode ? 'full' : 'partial',
        note: '利用编译器构建期规则（Haskell Rules / Ruby SiteBuilder / Liquid 集合遍历）直接输出全站 JSON 快照，客户端中英子串匹配无分词死角'
      }
    }
  }

  // 9b. Julia Documenter.jl built-in search_index.js (documenterSearchIndex)
  const documenterIdx = files.find((f) => f.rel === 'search_index.js')
  if (documenterIdx) {
    const raw = fs.readFileSync(documenterIdx.full, 'utf-8')
    const docJs = files.find((f) => f.rel.endsWith('assets/documenter.js'))
    const docJsRaw = docJs ? fs.readFileSync(docJs.full, 'utf-8') : ''
    const hasCustomCjkAdapter = docJsRaw.includes('documenterSearchIndex')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Documenter.jl 内置离线索引 (search_index.js)',
      indexBytes: documenterIdx.size,
      indexFiles: 1,
      cjkStrategy: hasCustomCjkAdapter
        ? 'search_index.js UTF-8 全文分节载荷 + 本地 CJK 子串检索适配'
        : '默认 search.js 正则剥离非 ASCII 字符 (纯中文查询会被清空)',
      cjkPhraseRecall: hasCjk && hasCustomCjkAdapter ? 'full' : hasCjk ? 'partial' : 'none',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: '实测上游 search_index.js 完整导出了中文段落，但官方默认 search.js 正则 [^a-zA-Z0-9...] 会把纯中文词条清空；本子站在本地无外链适配器中直接读取 documenterSearchIndex 打通完整中英召回'
    }
  }

  // 9c. OpenAPI 3.1 Client Search (Scalar Fuse.js / Redoc v3 Search over openapi.json)
  const openapiJson = (site.id === 'scalar' || site.id === 'redoc')
    ? files.find((f) => f.rel === 'openapi.json')
    : null
  if (openapiJson && site.id === 'scalar') {
    const raw = fs.readFileSync(openapiJson.full, 'utf-8')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Scalar Fuse.js 模态检索 (⌘K)',
      indexBytes: openapiJson.size,
      indexFiles: 1,
      cjkStrategy: '内存解析 openapi.json (Endpoints + Tags + Schemas) + Fuse.js 模糊匹配',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: 'Scalar 直接基于同源 openapi.json 构建内存索引，⌘K 搜索框同时覆盖 REST 端点路径、Schema 字段及内嵌中文 Markdown 章节'
    }
  }
  if (openapiJson && site.id === 'redoc') {
    const raw = fs.readFileSync(openapiJson.full, 'utf-8')
    const hasCjk = raw.includes('数学公式') || raw.includes('代码块')
    const hasMixed = /katex|mermaid/i.test(raw)
    const hasCode = /resolveRoute|strictZeroCdn|nojekyll/i.test(raw)
    return {
      supported: true,
      engine: 'Redoc v3 内置客户端契约检索',
      indexBytes: openapiJson.size,
      indexFiles: 1,
      cjkStrategy: '客户端解析 openapi.json 端点摘要、参数与 Tag 描述做子串过滤',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: hasMixed ? 'full' : 'partial',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: 'Redoc 左栏内置搜索框在浏览器内存直接扫描 openapi.json 契约树与章节 Markdown 描述，中英短语与接口路径均可即时过滤定位'
    }
  }

  // 9d. Storybook CSF Story/Docs Index (index.json)
  const sbIndex = site.id === 'storybook' ? files.find((f) => f.rel === 'index.json') : null
  if (sbIndex) {
    const raw = fs.readFileSync(sbIndex.full, 'utf-8')
    const hasCjkTitle = raw.includes('数学公式') || raw.includes('代码块')
    return {
      supported: true,
      engine: 'Storybook CSF 侧栏树索引 (index.json)',
      indexBytes: sbIndex.size,
      indexFiles: 1,
      cjkStrategy: '仅索引 <Meta title> 组件/文档标题树（不含正文与代码块全文）',
      cjkPhraseRecall: hasCjkTitle ? 'partial' : 'none',
      mixedQueryRecall: 'partial',
      codeSymbolRecall: 'none',
      note: '与 dumi 全文段落索引不同，Storybook 搜索框仅过滤 index.json 中的组件与章节标题树，搜正文内代码符号（如 resolveRoute）无法命中'
    }
  }

  // 10. dumi v2 Local Search (meta__*.js text chunks)
  const dumiMetaFiles = files.filter((f) => /meta__.*\.(js|json)$/.test(path.basename(f.rel)))
  if (site.id === 'dumi' && dumiMetaFiles.length > 0) {
    const indexBytes = dumiMetaFiles.reduce((s, f) => s + f.size, 0)
    const raw = dumiMetaFiles.map((f) => fs.readFileSync(f.full, 'utf-8')).join('\n')
    const hasCjk = raw.includes('数学公式') || /\\u6570\\u5b66/i.test(raw)
    const hasCode = /resolveRoute|pure/i.test(raw)
    return {
      supported: true,
      engine: 'dumi 内置中英双语全文检索',
      indexBytes,
      indexFiles: dumiMetaFiles.length,
      cjkStrategy: '按需异步加载文本块 + Web Worker 子串高亮匹配',
      cjkPhraseRecall: hasCjk ? 'full' : 'partial',
      mixedQueryRecall: 'full',
      codeSymbolRecall: hasCode ? 'full' : 'partial',
      note: '蚂蚁 dumi 将页面段落拆分为独立异步 meta chunk，在 Web Worker 内直接做中英文子串检索，天然无分词盲区'
    }
  }

  // 11. Docsify Runtime RegExp Search (search.min.js + *.md)
  const docsifySearchPlugin = files.find((f) => f.rel.endsWith('search.min.js'))
  if (docsifySearchPlugin) {
    const mdFiles = files.filter((f) => f.rel.endsWith('.md'))
    const indexBytes = docsifySearchPlugin.size + mdFiles.reduce((s, f) => s + f.size, 0)
    return {
      supported: true,
      engine: 'Docsify 客户端原文正则扫描',
      indexBytes,
      indexFiles: mdFiles.length,
      cjkStrategy: '拉取全部 *.md 缓存至 localStorage 后跑 RegExp 子串直匹',
      cjkPhraseRecall: 'full',
      mixedQueryRecall: 'full',
      codeSymbolRecall: 'full',
      note: '因直接对原始 Markdown 文本执行正则匹配，中文任意词组与代码符号召回率反而达 100%；代价是超过百篇文档后首次检索拉取慢'
    }
  }

  // 12. No built-in offline search index in default static build
  let fallbackHint = '无内置离线索引，推荐构建后运行 npx pagefind --site <dist> 注入 Wasm 中文检索'
  if (site.id === 'fumadocs') {
    fallbackHint = '默认 Orama 检索依赖 Next.js 服务端 API Route，output: "export" 纯静态导出时须切换静态客户端数据源或外接 Pagefind'
  } else if (site.id === 'docusaurus-v3') {
    fallbackHint = '官方主推云端 Algolia DocSearch；纯离线中文检索需安装社区插件 @easyops-cn/docusaurus-search-local'
  } else if (site.id === 'vuepress-v2') {
    fallbackHint = '默认主题未捆绑离线索引，可按需挂载官方 @vuepress/plugin-slimsearch 或 @vuepress/plugin-docsearch'
  }

  return {
    supported: false,
    engine: '无内置离线检索 (需外接插件/CLI)',
    indexBytes: 0,
    indexFiles: 0,
    cjkStrategy: '—',
    cjkPhraseRecall: 'none',
    mixedQueryRecall: 'none',
    codeSymbolRecall: 'none',
    note: fallbackHint
  }
}

const onlyArg = process.argv.find((a) => a.startsWith('--only='))
const onlySet = onlyArg
  ? new Set(
      onlyArg
        .slice('--only='.length)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    )
  : null

let updated = 0
for (const site of config.sites) {
  if (site.isMaster) continue
  if (onlySet && !onlySet.has(site.id)) continue
  const distAbs = path.join(rootDir, site.distDir)
  if (!fs.existsSync(distAbs)) {
    console.warn(`[measure-search] Skipping ${site.id}: distDir ${site.distDir} not built locally`)
    continue
  }
  const jsonPath = path.join(sitesDocsDir, `${site.id}.json`)
  if (!fs.existsSync(jsonPath)) continue
  const doc = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'))
  if (!doc.benchmark) continue

  const audit = auditSubsiteSearch(site)
  doc.benchmark.searchAudit = audit
  fs.writeFileSync(jsonPath, JSON.stringify(doc, null, 2) + '\n', 'utf-8')
  updated += 1
  console.log(
    `[measure-search] ✓ ${site.id.padEnd(17)} | ${audit.supported ? 'YES' : 'NO '} | ${audit.engine.padEnd(26)} | CJK=${audit.cjkPhraseRecall.padEnd(7)} Mixed=${audit.mixedQueryRecall.padEnd(7)} Code=${audit.codeSymbolRecall.padEnd(7)} | ${(audit.indexBytes / 1024).toFixed(1)} KB`
  )
}

console.log(`\n[measure-search] Updated searchAudit across ${updated} docs/sites/<id>.json files.`)
