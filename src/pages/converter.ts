import {
  CONVERTER_SAMPLES,
  convertDialect,
  DIALECT_SPECS,
  type DialectId
} from '../components/dialect-converter'
import { computeDiffLineFlags, escapeHtml, renderUnifiedDiffHtml } from '../components/source-diff'
import { ensureSiteSourceLoaded, mountPageShell } from '../shared/shell'

interface ConverterPageState {
  sourceDialect: DialectId
  targetDialect: DialectId
  inputText: string
  rightView: 'output' | 'diff'
  copiedFeedback: boolean
}

function loadConverterState(): ConverterPageState {
  const params = new URLSearchParams(window.location.search)
  const from = params.get('from') as DialectId | null
  const to = params.get('to') as DialectId | null
  const validIds = new Set(DIALECT_SPECS.map((d) => d.id))
  return {
    sourceDialect: from && validIds.has(from) ? from : 'gfm',
    targetDialect: to && validIds.has(to) ? to : 'markdoc',
    inputText: CONVERTER_SAMPLES['annotations-suite'].content,
    rightView: params.get('view') === 'diff' ? 'diff' : 'output',
    copiedFeedback: false
  }
}

const state = loadConverterState()

function syncConverterUrl(): void {
  const params = new URLSearchParams()
  if (state.sourceDialect !== 'gfm') params.set('from', state.sourceDialect)
  if (state.targetDialect !== 'markdoc') params.set('to', state.targetDialect)
  if (state.rightView === 'diff') params.set('view', 'diff')
  const qs = params.toString()
  window.history.replaceState(
    null,
    '',
    qs ? `${window.location.pathname}?${qs}` : window.location.pathname
  )
}

function getSpec(id: DialectId) {
  return DIALECT_SPECS.find((d) => d.id === id) || DIALECT_SPECS[0]
}

function updateConverterOutputDom(): void {
  const res = convertDialect(state.inputText, state.sourceDialect, state.targetDialect)
  const srcSpec = getSpec(state.sourceDialect)
  const tgtSpec = getSpec(state.targetDialect)
  const diffStats = computeDiffLineFlags(state.inputText, res.output)

  const srcBadge = document.getElementById('conv-src-summary')
  if (srcBadge) srcBadge.textContent = `${srcSpec.ext} · ${srcSpec.summary}`
  const tgtBadge = document.getElementById('conv-tgt-summary')
  if (tgtBadge) tgtBadge.textContent = `${tgtSpec.ext} · ${tgtSpec.summary}`

  const statsEl = document.getElementById('conv-diff-stats')
  if (statsEl) {
    statsEl.innerHTML = `
      <span class="mono">输出后缀: <strong>${escapeHtml(res.ext)}</strong></span>
      <span>·</span>
      <span class="mono">改动行数: <strong style="color:var(--accent-copper);">+${diffStats.rightChangedCount} / -${diffStats.leftChangedCount}</strong></span>
      <span>·</span>
      <span class="mono">命中 AST 规则: <strong style="color:var(--accent-teal);">${res.rulesApplied.length} 项</strong></span>
    `
  }

  const wbBtn = document.getElementById('conv-open-workbench-link') as HTMLAnchorElement | null
  if (wbBtn) {
    wbBtn.href = `/workbench/?left=${encodeURIComponent(srcSpec.repSiteId)}&right=${encodeURIComponent(tgtSpec.repSiteId)}&doc=01-annotations&mode=source`
    wbBtn.textContent = `⇄ 在 02 工作台对照真实子站 (${srcSpec.repSiteId} ↔ ${tgtSpec.repSiteId}) →`
  }

  const dlBtn = document.getElementById('conv-download-btn')
  if (dlBtn) {
    dlBtn.textContent = `⬇ 下载 converted${res.ext}`
  }

  const rightBody = document.getElementById('conv-right-body')
  if (rightBody) {
    if (state.rightView === 'diff') {
      rightBody.innerHTML = `<div class="code-viewer" style="height:440px;overflow:auto;">${renderUnifiedDiffHtml(
        state.inputText,
        res.output,
        `源 (${srcSpec.id}${srcSpec.ext})`,
        `目标 (${tgtSpec.id}${tgtSpec.ext})`
      )}</div>`
    } else {
      rightBody.innerHTML = `<textarea id="conv-output-textarea" class="converter-textarea output mono" readonly aria-label="转换结果代码">${escapeHtml(res.output)}</textarea>`
    }
  }

  const diagEl = document.getElementById('conv-diagnostics-box')
  if (diagEl) {
    const ruleChips = res.rulesApplied
      .map((r) => `<span class="wiz-reason-chip mono">✓ ${escapeHtml(r)}</span>`)
      .join('')
    const warnHtml = res.warnings
      .map(
        (w) =>
          `<div class="conv-warn-banner mono">⚠️ 工程迁移提示：${escapeHtml(w)}</div>`
      )
      .join('')
    diagEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">${ruleChips || '<span class="mono" style="font-size:0.75rem;color:var(--text-muted);">未触发结构改写</span>'}</div>
      ${warnHtml}
    `
  }

  document.querySelectorAll<HTMLButtonElement>('[data-conv-view]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.convView === state.rightView)
  })

  syncConverterUrl()
}

function renderConverterPage(): void {
  const optionsHtml = (selected: DialectId) =>
    DIALECT_SPECS.map(
      (d) =>
        `<option value="${escapeHtml(d.id)}"${d.id === selected ? ' selected' : ''}>${escapeHtml(d.name)} (${escapeHtml(d.ext)})</option>`
    ).join('')

  const sampleBtnsHtml = Object.entries(CONVERTER_SAMPLES)
    .map(
      ([key, s]) =>
        `<button type="button" class="preset-pill" data-conv-sample="${escapeHtml(key)}">${escapeHtml(s.label)}</button>`
    )
    .join('')

  const quickTargetPills = (
    [
      ['markdoc', '→ Stripe Markdoc'],
      ['starlight', '→ Starlight / Vocs'],
      ['vitepress', '→ VitePress'],
      ['mkdocs', '→ MkDocs / Zensical'],
      ['documenter-jl', '→ Julia Documenter.jl'],
      ['asciidoc', '→ Antora AsciiDoc'],
      ['typst', '→ Shiroa Typst']
    ] as Array<[DialectId, string]>
  )
    .map(
      ([tid, label]) =>
        `<button type="button" class="preset-pill" data-quick-target="${tid}">${escapeHtml(label)}</button>`
    )
    .join('')

  const html = `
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
          ${sampleBtnsHtml}
          <button type="button" class="preset-pill" id="load-master-ch01-btn">📄 载入真实母版 01-annotations.md</button>
          <button type="button" class="preset-pill" id="load-master-ch03-btn">📐 载入真实母版 03-math.md</button>
          <span class="nav-divider" role="separator"></span>
          <span class="preset-label">快捷目标：</span>
          ${quickTargetPills}
        </div>

        <div class="workbench-top-row" style="margin-top:0.5rem;">
          <div class="compare-selectors" style="flex-wrap:wrap;">
            <span class="pane-dot left"></span>
            <label for="conv-src-select" class="mono" style="font-size:0.76rem;color:var(--text-muted);">输入方言</label>
            <select id="conv-src-select" class="site-select">${optionsHtml(state.sourceDialect)}</select>
            <button type="button" class="swap-btn" id="conv-swap-btn" title="将右侧转换结果作为新输入并互换方言">⇄ 逆向互换</button>
            <span class="pane-dot right"></span>
            <label for="conv-tgt-select" class="mono" style="font-size:0.76rem;color:var(--text-muted);">目标方言</label>
            <select id="conv-tgt-select" class="site-select">${optionsHtml(state.targetDialect)}</select>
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
            <textarea id="conv-input-textarea" class="converter-textarea mono" spellcheck="false" aria-label="源文档编辑器">${escapeHtml(state.inputText)}</textarea>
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
  `

  mountPageShell('converter', html)
  updateConverterOutputDom()

  const inputEl = document.getElementById('conv-input-textarea') as HTMLTextAreaElement | null
  const srcSelect = document.getElementById('conv-src-select') as HTMLSelectElement | null
  const tgtSelect = document.getElementById('conv-tgt-select') as HTMLSelectElement | null

  inputEl?.addEventListener('input', () => {
    state.inputText = inputEl.value
    updateConverterOutputDom()
  })

  srcSelect?.addEventListener('change', () => {
    state.sourceDialect = srcSelect.value as DialectId
    updateConverterOutputDom()
  })

  tgtSelect?.addEventListener('change', () => {
    state.targetDialect = tgtSelect.value as DialectId
    updateConverterOutputDom()
  })

  document.getElementById('conv-swap-btn')?.addEventListener('click', () => {
    const converted = convertDialect(state.inputText, state.sourceDialect, state.targetDialect)
    const prevSrc = state.sourceDialect
    state.sourceDialect = state.targetDialect
    state.targetDialect = prevSrc
    state.inputText = converted.output
    if (srcSelect) srcSelect.value = state.sourceDialect
    if (tgtSelect) tgtSelect.value = state.targetDialect
    if (inputEl) inputEl.value = state.inputText
    updateConverterOutputDom()
  })

  document.getElementById('conv-copy-btn')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement
    const res = convertDialect(state.inputText, state.sourceDialect, state.targetDialect)
    try {
      await navigator.clipboard.writeText(res.output)
      btn.textContent = '✅ 已复制!'
      window.setTimeout(() => {
        btn.textContent = '📋 复制结果'
      }, 1500)
    } catch {
      btn.textContent = '复制失败'
    }
  })

  document.getElementById('conv-download-btn')?.addEventListener('click', () => {
    const res = convertDialect(state.inputText, state.sourceDialect, state.targetDialect)
    const blob = new Blob([res.output], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `converted-${state.targetDialect}${res.ext}`
    a.click()
    URL.revokeObjectURL(url)
  })

  const loadMasterChapter = async (chId: string) => {
    const master = await ensureSiteSourceLoaded('master')
    const raw = master?.docs[chId]?.content
    if (raw) {
      state.sourceDialect = 'gfm'
      state.inputText = raw
      if (srcSelect) srcSelect.value = 'gfm'
      if (inputEl) inputEl.value = raw
      updateConverterOutputDom()
    }
  }

  document.getElementById('load-master-ch01-btn')?.addEventListener('click', () => {
    void loadMasterChapter('01-annotations')
  })
  document.getElementById('load-master-ch03-btn')?.addEventListener('click', () => {
    void loadMasterChapter('03-math')
  })

  document.getElementById('page-main')?.addEventListener('click', (e) => {
    const sampleBtn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-conv-sample]')
    if (sampleBtn?.dataset.convSample) {
      const s = CONVERTER_SAMPLES[sampleBtn.dataset.convSample]
      if (s) {
        state.sourceDialect = s.sourceDialect
        state.inputText = s.content
        if (srcSelect) srcSelect.value = s.sourceDialect
        if (inputEl) inputEl.value = s.content
        updateConverterOutputDom()
      }
      return
    }

    const qtBtn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-quick-target]')
    if (qtBtn?.dataset.quickTarget) {
      state.targetDialect = qtBtn.dataset.quickTarget as DialectId
      if (tgtSelect) tgtSelect.value = state.targetDialect
      updateConverterOutputDom()
      return
    }

    const viewBtn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-conv-view]')
    if (viewBtn?.dataset.convView) {
      state.rightView = viewBtn.dataset.convView === 'diff' ? 'diff' : 'output'
      updateConverterOutputDom()
    }
  })
}

renderConverterPage()
