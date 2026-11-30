import{_ as e,a as t,c as n,d as r,g as i,h as a,l as o,m as s,n as c,o as l,p as u,r as d,t as f,u as p}from"./shell-Dl0PfLDZ.js";import{t as m}from"./workbench-dataset-MgXGMcFo.js";var h=m;function g(e){return h.find(t=>t.id===e)||h[0]}function _(){let e=new URLSearchParams(window.location.search),t=h.find(e=>!e.isMaster)?.id||h[0]?.id||`vitepress-v1`,n=e.get(`left`),r=e.get(`right`),i=e.get(`doc`),a=e.get(`mode`),o=e.get(`diff`);return{leftSiteId:h.some(e=>e.id===n)?n:`master`,rightSiteId:h.some(e=>e.id===r)?r:t,chapterId:c.chapters.some(e=>e.id===i)?i:`01-annotations`,mode:a&&[`render`,`tree`,`source`,`config`].includes(a)?a:`render`,sourceLayout:o===`unified`?`unified`:`split`,viewport:`fluid`,focus:`both`,splitRatio:50,syncScroll:!0,leftConfigIndex:0,rightConfigIndex:0,highlightDiff:!0,customLeftUrl:null,customRightUrl:null}}var v=_(),y=!1;function b(){let e=new URLSearchParams;e.set(`left`,v.leftSiteId),e.set(`right`,v.rightSiteId),e.set(`doc`,v.chapterId),e.set(`mode`,v.mode),v.mode===`source`&&v.sourceLayout===`unified`&&e.set(`diff`,`unified`),window.history.replaceState(null,``,`${window.location.pathname}?${e.toString()}`)}function x(e,t){let n=e.docs[t],r=e.basePath.endsWith(`/`)?e.basePath:`${e.basePath}/`;return!n||!n.route?r:`${r}${n.route.replace(/^\/+/,``)}`}function S(e){let t=e.scrollingElement||e.documentElement;if(t&&t.scrollHeight>t.clientHeight+8)return t;let n=e.querySelectorAll(`#page-wrapper, .page-inner, .book-body, .body-inner, main, .content, article`),r=null,i=8;return n.forEach(e=>{let t=e.scrollHeight-e.clientHeight;t>i&&(i=t,r=e)}),r||t}function C(e,t){try{let n=e.contentWindow,r=e.contentDocument;if(!n||!r)return;n.addEventListener(`scroll`,e=>{if(!v.syncScroll||y)return;let i=e.target,a=i===r||i===n?r.scrollingElement||r.documentElement:i instanceof Element?i:S(r);if(!a||a instanceof HTMLElement&&a.clientWidth>0&&a.clientWidth<260)return;let o=a.scrollHeight-a.clientHeight;if(o<=4)return;let s=a.scrollTop/o,c=t.contentDocument;if(!c)return;let l=S(c);if(!l)return;let u=l.scrollHeight-l.clientHeight;u<=4||(y=!0,l.scrollTop=Math.round(s*u),window.setTimeout(()=>{y=!1},40))},{passive:!0,capture:!0})}catch{}}function w(e){let t=e.querySelectorAll(`.code-viewer, .tree-inspector`);if(t.length!==2)return;let[n,r]=[t[0],t[1]],i=(e,t)=>{e.addEventListener(`scroll`,()=>{if(!v.syncScroll||y)return;let n=e.scrollHeight-e.clientHeight,r=t.scrollHeight-t.clientHeight;n<=4||r<=4||(y=!0,t.scrollTop=Math.round(e.scrollTop/n*r),window.setTimeout(()=>{y=!1},35))},{passive:!0})};i(n,r),i(r,n)}function T(e){let t=document.getElementById(`workbench-split-gutter`);t&&(t.addEventListener(`dblclick`,()=>{v.splitRatio=50,E(e),D()}),t.addEventListener(`pointerdown`,n=>{n.preventDefault(),t.setPointerCapture(n.pointerId),e.classList.add(`is-dragging`);let r=t=>{let n=e.getBoundingClientRect();if(n.width<=0)return;let r=(t.clientX-n.left)/n.width*100;v.splitRatio=Math.round(Math.max(24,Math.min(76,r))),E(e),D()},i=n=>{e.classList.remove(`is-dragging`);try{t.releasePointerCapture(n.pointerId)}catch{}t.removeEventListener(`pointermove`,r),t.removeEventListener(`pointerup`,i),t.removeEventListener(`pointercancel`,i)};t.addEventListener(`pointermove`,r),t.addEventListener(`pointerup`,i),t.addEventListener(`pointercancel`,i)}))}function E(e){e.style.setProperty(`--left-fr`,`${v.splitRatio}fr`),e.style.setProperty(`--right-fr`,`${100-v.splitRatio}fr`)}function D(){let e=document.getElementById(`reset-ratio-btn`);e&&(v.splitRatio===50?e.style.display=`none`:(e.style.display=`inline-flex`,e.textContent=`⇄ 比例 ${v.splitRatio}:${100-v.splitRatio} (重置)`))}function O(e,t){let n=t.directoryProfile,r=n.pros.map(e=>`<li>${a(e)}</li>`).join(``),i=n.cons.map(e=>`<li>${a(e)}</li>`).join(``),o=t.treeNodes.map(n=>{let r=12+n.depth*18,i=n.kind===`dir`?`▸`:n.category===`content`?`📄`:n.category===`excluded`?`⊘`:n.category===`config`?`⚙`:`·`,o=[];if(n.note){let e=n.category===`excluded`||n.note.includes(`暴露`)||n.note.includes(`手写`);o.push(`<span class="tree-pill${e?` warn`:``} mono">${a(n.note)}</span>`)}if(n.route){let e=t.basePath.replace(/\/$/,``),r=e&&n.route.startsWith(e)?n.route.slice(e.length)||`/`:n.route;o.push(`<span class="tree-pill route mono" title="点击在实测分屏中打开 ${a(n.route)}">→ ${a(r)}</span>`)}let s=n.route?` data-tree-route="${a(n.route)}" data-tree-side="${e}"`:``;return`
        <div class="tree-row kind-${n.kind} cat-${n.category}${n.route?` is-clickable`:``}" style="padding-left:${r}px"${s}>
          <div class="tree-left mono">
            <span class="tree-icon">${i}</span>
            <span class="tree-name">${a(n.name)}${n.kind===`dir`?`/`:``}</span>
          </div>
          <div class="tree-badges">${o.join(``)}</div>
        </div>
      `}).join(``),s=t.treeNodes.filter(e=>e.category===`content`).length;return`
    <div class="tree-inspector">
      <div class="tradeoff-panel">
        <div class="profile-kv-grid">
          <div class="profile-kv">
            <span class="profile-kv-label">内容根路径</span>
            <span class="profile-kv-val mono">${a(n.contentRoot)}</span>
          </div>
          <div class="profile-kv">
            <span class="profile-kv-label">章节排序策略</span>
            <span class="profile-kv-val">${a(n.orderingMechanism)}</span>
          </div>
          <div class="profile-kv">
            <span class="profile-kv-label">多级侧边栏维护</span>
            <span class="profile-kv-val">${a(n.sidebarMechanism)}</span>
          </div>
        </div>
        <div class="pros-cons-grid">
          <div class="pc-box pros">
            <div class="pc-title">✓ 该目录模型优势</div>
            <ul class="pc-list">${r}</ul>
          </div>
          <div class="pc-box cons">
            <div class="pc-title">✕ 无法回避的妥协与痛点</div>
            <ul class="pc-list">${i}</ul>
          </div>
        </div>
      </div>
      <div class="tree-list-header mono">
        <span>物理目录树 (${a(t.submoduleDir)} · 按编辑器字母序排列)</span>
        <span>${s} 篇路由文档 · 点击带路由行可预览</span>
      </div>
      <div class="tree-list">${o}</div>
    </div>
  `}function k(t,n){let r=t.docs[v.chapterId],i=n.docs[v.chapterId],o=e(r?.content||``,i?.content||``);return`
    <div class="workbench-pane unified-pane">
      <div class="pane-header">
        <div class="pane-title-group">
          <span class="pane-dot left"></span>
          <span class="pane-engine-badge">${a(t.family)} <span class="mono" style="opacity:0.75;">(${a(r?.file||``)})</span></span>
          <span class="mono" style="color:var(--text-muted);">──▶</span>
          <span class="pane-dot right"></span>
          <span class="pane-engine-badge">${a(n.family)} <span class="mono" style="opacity:0.75;">(${a(i?.file||``)})</span></span>
        </div>
        <div class="pane-actions mono" style="font-size:0.75rem;">
          <span class="udiff-stat del">−${o.removedCount} 行移除</span>
          <span class="udiff-stat add">+${o.addedCount} 行新增/派生改写</span>
        </div>
      </div>
      <div class="code-viewer">
        ${o.html}
      </div>
    </div>
  `}function A(e,r,o){let c=(e===`left`?v.customLeftUrl:v.customRightUrl)||x(r,v.chapterId),u=v.focus===e?`both`:e,d=v.focus===e?`恢复双栏`:`单栏展开`,f=r.manifestShortPath||`package.json`,p=v.mode===`render`?c:v.mode===`tree`?`${r.submoduleDir}/`:v.mode===`source`?r.docs[v.chapterId]?.file||``:r.configs[e===`left`?v.leftConfigIndex:v.rightConfigIndex]?.path||`${r.submoduleDir===`.`?``:`${r.submoduleDir}/`}${f}`,m=``;if(v.mode===`render`)m=`
      <div class="pane-body" data-viewport="${v.viewport}">
        <iframe
          id="iframe-${e}"
          class="iframe-stage"
          src="${a(c)}"
          title="${a(r.family)} ${a(r.versionSeries)} Preview"
        ></iframe>
      </div>
    `;else if(v.mode===`tree`)m=O(e,r);else if(v.mode===`source`){let e=r.docs[v.chapterId],t=o.docs[v.chapterId],n=v.highlightDiff&&e&&t&&r.id!==o.id?s(e.content,t.content):void 0,c=i(e?.content||``,n,!0);m=`
      <div class="code-viewer">
        <div class="code-meta-bar mono">
          <span>${a(e?.file||``)}</span>
          <span>${e?.lines||0} 行 · ${e?.bytes||0} Bytes${n?` · 差异行 ${c.diffCount}`:``}</span>
        </div>
        ${c.html}
      </div>
    `}else{let t=[...r.configs,{path:`${r.submoduleDir===`.`?``:`${r.submoduleDir}/`}${f}`,shortPath:f,content:r.packageJsonRaw,lines:r.packageJsonRaw.split(`
`).length}],n=Math.min(e===`left`?v.leftConfigIndex:v.rightConfigIndex,t.length-1),o=t[n],s=i(o.content,void 0,!1);m=`
      <div class="code-viewer">
        <div class="code-meta-bar">
          <div class="config-file-tabs">${t.map((t,r)=>`<button type="button" class="cfg-tab mono${r===n?` active`:``}" data-cfg-side="${e}" data-cfg-idx="${r}">${a(t.shortPath)}</button>`).join(``)}</div>
          <span class="mono">${o.lines} 行</span>
        </div>
        ${s.html}
      </div>
    `}let h=r.isMaster?``:`<button type="button" class="mini-btn mono" data-open-drawer="${a(r.id)}">🔍 JSON</button>`,g=r.benchmark?.viewRender,_=r.benchmark?r.benchmark.isRuntimeSpa?`零编译`:t(r.benchmark.coldBuildMs,!1):``,y=r.benchmark?`<a href="/observatory/?tab=benchmark&sort=render-asc" class="bench-pane-badge mono" title="冷构建 ${r.benchmark.coldBuildMs} ms | ${g?`首屏正文 ${g.proseReadyMs} ms (FCP ${g.fcpMs} ms) | 站内切页 ${g.warmNavMs} ms | 图表 ${g.diagramReadyMs} ms | 单页 Gzip ${l(g.proseTransferBytes)} | `:``}整站产物 ${l(r.benchmark.totalBytes)} | 点击查看构建与浏览渲染双维总榜">⚡ ${a(_)}${g?` · 👁 ${a(n(g.proseReadyMs))}`:``}</a>`:``,b=v.mode===`render`?`<span class="bench-live-timer mono" id="live-render-timer-${e}" title="当前浏览器实测本栏 iframe 页面加载与正文上屏耗时">⏱ 实测中…</span>`:``;return`
    <div class="workbench-pane ${e}-pane">
      <div class="pane-header">
        <div class="pane-title-group">
          <span class="pane-dot ${e}"></span>
          <span class="pane-engine-badge">${a(r.family)} <span class="mono" style="font-weight:500;opacity:0.8;">(${a(r.primaryPackage)}@${a(r.primaryVersion)})</span></span>
          ${y}
          ${b}
          <span class="pane-path mono" title="${a(p)}">${a(p)}</span>
        </div>
        <div class="pane-actions">
          ${h}
          <button type="button" class="mini-btn" data-focus-toggle="${u}" id="focus-btn-${e}">${d}</button>
          <a class="mini-btn mono" href="${a(c)}" target="_blank" rel="noopener" id="standalone-link-${e}">独立打开 ↗</a>
        </div>
      </div>
      ${m}
    </div>
  `}function j(){let e=g(v.leftSiteId),t=g(v.rightSiteId),r=c.chapters.find(e=>e.id===v.chapterId)||c.chapters[0],i=document.getElementById(`select-left-site`),s=document.getElementById(`select-right-site`);i&&(i.value=v.leftSiteId),s&&(s.value=v.rightSiteId),document.querySelectorAll(`[data-mode]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.mode===v.mode)}),document.querySelectorAll(`[data-chapter]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.chapter===v.chapterId)}),document.querySelectorAll(`[data-preset-left]`).forEach(e=>{let t=e.dataset.presetLeft===v.leftSiteId&&e.dataset.presetRight===v.rightSiteId;e.classList.toggle(`active`,t)});let l=document.getElementById(`lock-master-left-btn`);l&&l.classList.toggle(`active`,v.leftSiteId===`master`);let f=`<button type="button" class="mini-btn${v.syncScroll?` active`:``}" id="toggle-sync-scroll-btn" title="滚动一侧网页或代码框时另一侧按比例自动跟随">${v.syncScroll?`⇅ 同步滚动: 开`:`⇅ 同步滚动: 关`}</button>`,p=`<button type="button" class="mini-btn mono" id="reset-ratio-btn" style="display:${v.splitRatio===50?`none`:`inline-flex`};">⇄ 比例 ${v.splitRatio}:${100-v.splitRatio} (重置)</button>`,m=`<button type="button" class="mini-btn" id="copy-permalink-btn" title="复制当前双栏对比状态固定链接">🔗 复制对比链接</button>`,_=document.getElementById(`workbench-extra-controls`);_&&(_.innerHTML=v.mode===`render`?`
        ${f}
        ${p}
        <button type="button" class="mini-btn${v.viewport===`fluid`?` active`:``}" data-viewport-btn="fluid" id="vp-fluid-btn">双栏自适应</button>
        <button type="button" class="mini-btn${v.viewport===`tablet`?` active`:``}" data-viewport-btn="tablet" id="vp-tablet-btn">平板 768px</button>
        <button type="button" class="mini-btn${v.viewport===`mobile`?` active`:``}" data-viewport-btn="mobile" id="vp-mobile-btn">手机 390px</button>
        <button type="button" class="mini-btn" id="reload-iframes-btn">↻ 刷新</button>
        ${m}
      `:v.mode===`tree`?`
        ${f}
        ${p}
        ${m}
      `:v.mode===`source`?`
        <button type="button" class="mini-btn${v.sourceLayout===`split`?` active`:``}" data-source-layout="split" id="src-split-btn">⇄ 双栏源码</button>
        <button type="button" class="mini-btn${v.sourceLayout===`unified`?` active`:``}" data-source-layout="unified" id="src-unified-btn">± 行内 Unified Diff</button>
        ${v.sourceLayout===`split`?`${f}
               ${p}
               <button type="button" class="mini-btn${v.highlightDiff?` active`:``}" id="toggle-diff-btn">
                 ${v.highlightDiff?`✓ 差异行高亮`:`开启差异高亮`}
               </button>`:``}
        ${m}
      `:`
        ${f}
        ${p}
        ${m}
      `);let y=document.getElementById(`chapter-takeaway-text`);y&&(y.textContent=v.mode===`tree`?`工程目录不可能三角：VitePress 平铺易混 README；Starlight 强制 3 层深目录；Docusaurus/Rspress/Nextra 依赖目录内 _category_.json/_meta.js；Hugo/Zola 强分 _index.md 与 index.md；mdBook/HonKit 靠单一 SUMMARY.md 接管。`:r.summary);let x=document.getElementById(`workbench-split-grid`);if(x){let r=e.id,i=t.id;if(v.mode===`render`)Promise.all([d(h,r),d(h,i)]);else if(!o(r)||!o(i)){x.setAttribute(`data-unified`,`true`),x.innerHTML=`
        <div class="workbench-pane unified-pane mono" style="padding:2.5rem;text-align:center;color:var(--text-muted);">
          ⏳ 正在按需拉取源码与目录分片 (<code>/data/sites/${a(r)}.json</code> · <code>/data/sites/${a(i)}.json</code>)…
        </div>
      `,Promise.all([d(h,r),d(h,i)]).then(()=>{v.leftSiteId===r&&v.rightSiteId===i&&v.mode!==`render`&&j()}),b();return}let s=v.mode===`source`&&v.sourceLayout===`unified`;if(x.setAttribute(`data-focus`,v.focus),x.setAttribute(`data-unified`,s?`true`:`false`),E(x),s)x.innerHTML=k(e,t);else{let r=v.focus===`both`?`<div class="split-gutter" id="workbench-split-gutter" role="separator" aria-orientation="vertical" title="拖动自由调整左右分屏宽度比例（双击恢复 50:50）"><span class="split-gutter-grip">⋮</span></div>`:``;x.innerHTML=A(`left`,e,t)+r+A(`right`,t,e),v.focus===`both`&&T(x);let i=performance.now(),a=(e,t)=>{let r=document.getElementById(`live-render-timer-${t}`);if(!r)return;let a=0;e.addEventListener(`load`,()=>{window.clearTimeout(a);let t=performance.now()+8e3,o=()=>{try{let a=e.contentDocument,o=e.contentWindow;if(!a||!o)return;let s=e.src.includes(`#/`)?`.markdown-section h1, .markdown-section h2`:`h1, main, article`,c=a.querySelector(s);if(c&&(c.textContent||``).trim().length>0||performance.now()>=t){o.requestAnimationFrame(()=>{let e=Math.round(o.performance.now()),t=Math.round(performance.now()-i),a=e>2&&e<3e4?e:t;r.textContent=`⏱ 本机实测 ${n(a)}`,r.title=`当前浏览器实测本栏页面从发起导航到正文首屏渲染就绪耗时：${a} ms`});return}}catch{let e=Math.round(performance.now()-i);r.textContent=`⏱ 本机实测 ${n(e)}`;return}a=window.setTimeout(o,16)};o()})},o=document.getElementById(`iframe-left`),s=document.getElementById(`iframe-right`);o&&a(o,`left`),s&&a(s,`right`),o&&s?(o.addEventListener(`load`,()=>{u(),C(o,s)}),s.addEventListener(`load`,()=>{u(),C(s,o)})):x.querySelectorAll(`.iframe-stage`).forEach(e=>{e.addEventListener(`load`,()=>u())}),w(x)}}b()}function M(){let e=new Map;for(let t of h){let n=t.isMaster?`gfm`:t.ecosystem;e.has(n)||e.set(n,[]),e.get(n).push(t)}return Array.from(e.entries()).map(([e,t])=>{let n=f[e]||e,r=t.map(e=>`<option value="${a(e.id)}">${a(e.family)} · ${a(e.versionSeries)} (${a(e.primaryVersion)})</option>`).join(``);return`<optgroup label="${a(n)}">${r}</optgroup>`}).join(``)}function N(){let e=new Map;for(let t of h)t.isMaster||(e.has(t.family)||e.set(t.family,[]),e.get(t.family).push(t));let t=[];for(let[n,r]of e.entries())if(r.length>=2)for(let e=0;e<r.length-1;e++){let i=r[e],o=r[e+1];t.push(`<button type="button" class="preset-pill" data-preset-left="${a(i.id)}" data-preset-right="${a(o.id)}">${a(n)} ${a(i.versionSeries)} ↔ ${a(o.versionSeries)}</button>`)}return t.join(``)}function P(){let e=h.filter(e=>!e.isMaster).length,t=M(),n=N(),i=c.chapters.map(e=>`<button type="button" class="chapter-tab" data-chapter="${a(e.id)}" id="chapter-btn-${a(e.id)}">${a(e.shortTitle)}</button>`).join(``),o=`
    <div class="page-hero-compact">
      <div>
        <span class="section-step-tag mono">02 · Side-by-Side Live Benchmark Workbench (/workbench/)</span>
        <h1 class="section-heading">跨语言双栏同源实测对比工作台</h1>
        <p class="section-sub" style="margin-bottom:0;">支持<strong>双栏同源网页/代码同步滚动</strong>、<strong>可拖拽分屏比例分隔条</strong>与<strong>行内 Unified Diff</strong>，并排检验 Pure GFM 母版与 ${e} 座跨语言实测子站。</p>
      </div>
      <a class="open-subsite-btn mono" href="/directory/">← 返回 01 生态目录挑选站点</a>
    </div>

    <section class="workbench-section" id="workbench">
      <div class="workbench-shell">
        <div class="workbench-toolbar">
          <div class="selector-group">
            <span class="pane-dot left"></span>
            <label for="select-left-site" class="mono" style="font-size:0.76rem;color:var(--text-muted);">左栏</label>
            <select id="select-left-site" class="site-select">${t}</select>
            <button type="button" class="swap-btn" id="swap-sites-btn" title="交换左右引擎">⇄ 交换</button>
            <span class="pane-dot right"></span>
            <label for="select-right-site" class="mono" style="font-size:0.76rem;color:var(--text-muted);">右栏</label>
            <select id="select-right-site" class="site-select">${t}</select>
          </div>

          <div class="segmented-tabs" role="tablist" aria-label="对比视图切换">
            <button type="button" class="seg-btn" data-mode="render" id="mode-render-btn">🖼️ 实测渲染分屏</button>
            <button type="button" class="seg-btn" data-mode="tree" id="mode-tree-btn">🗂️ 工程目录树对比</button>
            <button type="button" class="seg-btn" data-mode="source" id="mode-source-btn">📝 相似 *.md 源码对比</button>
            <button type="button" class="seg-btn" data-mode="config" id="mode-config-btn">⚙️ 工程配置对比</button>
          </div>
        </div>

        <div class="preset-bar" aria-label="快捷对比场景">
          <span class="preset-label">基准参照：</span>
          <button type="button" class="preset-pill" id="lock-master-left-btn">★ 左栏锁定 Pure GFM 母版</button>
          <span class="nav-divider" role="separator"></span>
          <span class="preset-label">同门跨代：</span>
          ${n}
          <span class="nav-divider" role="separator"></span>
          <span class="preset-label">跨流派焦点：</span>
          ${[[`scalar`,`redoc`,`Scalar ↔ Redoc (OpenAPI 三栏双雄)`],[`markdoc`,`docusaurus-v3`,`Markdoc (反MDX Schema) ↔ Docusaurus (MDX 3)`],[`dumi`,`storybook`,`dumi ↔ Storybook (组件车间双雄)`],[`vocs`,`rspress`,`Vocs (Agent极简) ↔ Rspress`],[`vocs`,`fumadocs`,`Vocs (Waku RSC) ↔ Fumadocs (Next)`],[`documenter-jl`,`sphinx`,`Documenter.jl (Julia) ↔ Sphinx (Py)`],[`hakyll`,`quarto`,`Hakyll (Haskell DSL) ↔ Quarto (Pandoc)`],[`jekyll`,`bridgetown`,`Jekyll ↔ Bridgetown (Ruby现代进化)`],[`jekyll`,`middleman`,`Jekyll ↔ Middleman (Ruby经典双雄)`],[`cobalt`,`zola`,`Cobalt (Liquid) ↔ Zola (Tera)`],[`mkdocs-material`,`zensical`,`MkDocs Material (Py) ↔ Zensical (Rust)`],[`sveltepress`,`vitepress-v2`,`SveltePress (Svelte 5) ↔ VitePress v2`],[`shiroa`,`quarto`,`Shiroa (Typst) ↔ Quarto (.qmd)`],[`quarto`,`jupyter-book-v2`,`Quarto (.qmd) ↔ Jupyter Book v2`],[`antora`,`sphinx`,`Antora (AsciiDoc) ↔ Sphinx`],[`fumadocs`,`nextra`,`Fumadocs ↔ Nextra`],[`docusaurus-v3`,`rspress`,`Docusaurus ↔ Rspress`],[`gatsby`,`docusaurus-v3`,`Gatsby (GraphQL) ↔ Docusaurus`],[`nuxt-content`,`vitepress-v2`,`Nuxt MDC ↔ VitePress v2`],[`quartz`,`hugo`,`Quartz (双链) ↔ Hugo`],[`hugo`,`zola`,`Hugo (Go) ↔ Zola (Rust)`],[`lume`,`eleventy`,`Lume (Deno) ↔ 11ty (Node)`],[`honkit`,`mdbook`,`HonKit ↔ mdBook`],[`pelican`,`sphinx`,`Pelican ↔ Sphinx`]].filter(([e,t])=>h.some(t=>t.id===e)&&h.some(e=>e.id===t)).map(([e,t,n])=>`<button type="button" class="preset-pill" data-preset-left="${a(e)}" data-preset-right="${a(t)}">${a(n)}</button>`).join(``)}
        </div>

        <div class="chapter-bar">
          <div class="chapter-tabs" id="chapter-tabs">
            ${i}
          </div>
          <div class="viewport-controls" id="workbench-extra-controls"></div>
        </div>

        <div class="takeaway-banner">
          <span class="takeaway-label">实测要点</span>
          <span id="chapter-takeaway-text"></span>
        </div>

        <div class="split-grid" id="workbench-split-grid" data-focus="both" data-unified="false"></div>
      </div>
    </section>
  `;p(`workbench`,o),j(),document.getElementById(`select-left-site`)?.addEventListener(`change`,e=>{v.leftSiteId=e.target.value,v.leftConfigIndex=0,v.customLeftUrl=null,j()}),document.getElementById(`select-right-site`)?.addEventListener(`change`,e=>{v.rightSiteId=e.target.value,v.rightConfigIndex=0,v.customRightUrl=null,j()}),document.getElementById(`swap-sites-btn`)?.addEventListener(`click`,()=>{let e=v.leftSiteId;v.leftSiteId=v.rightSiteId,v.rightSiteId=e;let t=v.leftConfigIndex;v.leftConfigIndex=v.rightConfigIndex,v.rightConfigIndex=t;let n=v.customLeftUrl;v.customLeftUrl=v.customRightUrl,v.customRightUrl=n,j()}),document.getElementById(`lock-master-left-btn`)?.addEventListener(`click`,()=>{v.leftSiteId=`master`,v.rightSiteId===`master`&&(v.rightSiteId=`vitepress-v1`),v.leftConfigIndex=0,v.customLeftUrl=null,j()}),document.querySelectorAll(`[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.mode;t&&(v.mode=t,j())})}),document.querySelectorAll(`[data-chapter]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.chapter;t&&(v.chapterId=t,v.customLeftUrl=null,v.customRightUrl=null,v.mode===`tree`&&(v.mode=`render`),j())})}),document.getElementById(`workbench`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-open-drawer]`);if(t?.dataset.openDrawer){r(t.dataset.openDrawer,(e,t)=>{e===`left`?v.leftSiteId=t:v.rightSiteId=t,v.leftConfigIndex=0,v.rightConfigIndex=0,v.customLeftUrl=null,v.customRightUrl=null,j()});return}let n=e.target.closest(`[data-tree-route]`);if(n?.dataset.treeRoute){n.dataset.treeSide===`left`?v.customLeftUrl=n.dataset.treeRoute:v.customRightUrl=n.dataset.treeRoute,v.chapterId=`04-directory`,v.mode=`render`,j();return}let i=e.target.closest(`button`);if(i){if(i.dataset.presetLeft&&i.dataset.presetRight)v.leftSiteId=i.dataset.presetLeft,v.rightSiteId=i.dataset.presetRight,v.leftConfigIndex=0,v.rightConfigIndex=0,v.customLeftUrl=null,v.customRightUrl=null,j();else if(i.dataset.viewportBtn)v.viewport=i.dataset.viewportBtn,j();else if(i.dataset.sourceLayout)v.sourceLayout=i.dataset.sourceLayout,j();else if(i.id===`toggle-sync-scroll-btn`)v.syncScroll=!v.syncScroll,i.classList.toggle(`active`,v.syncScroll),i.textContent=v.syncScroll?`⇅ 同步滚动: 开`:`⇅ 同步滚动: 关`;else if(i.id===`reset-ratio-btn`){v.splitRatio=50;let e=document.getElementById(`workbench-split-grid`);e&&E(e),D()}else if(i.id===`copy-permalink-btn`){b();let e=window.location.href;navigator.clipboard?.writeText(e).catch(()=>{}),i.textContent=`✓ 已复制对比链接`,i.classList.add(`active`),window.setTimeout(()=>{i.textContent=`🔗 复制对比链接`,i.classList.remove(`active`)},1600)}else if(i.id===`reload-iframes-btn`)document.querySelectorAll(`.iframe-stage`).forEach(e=>{let t=e.getAttribute(`src`);t&&e.setAttribute(`src`,t)});else if(i.id===`toggle-diff-btn`)v.highlightDiff=!v.highlightDiff,j();else if(i.dataset.focusToggle)v.focus=i.dataset.focusToggle,j();else if(i.dataset.cfgSide&&i.dataset.cfgIdx!==void 0){let e=Number(i.dataset.cfgIdx);i.dataset.cfgSide===`left`?v.leftConfigIndex=e:v.rightConfigIndex=e,j()}}})}P();