import{a as e,c as t,d as n,h as r,n as i,o as a,s as o,u as s}from"./shell-Dl0PfLDZ.js";import{t as c}from"./github-dataset-C51m_LVS.js";var l=c,u=[`build-asc`,`render-asc`,`nav-asc`,`diagram-asc`,`transfer-asc`,`js-gzip-asc`,`total-bytes-asc`,`agent-asc`,`default`];function d(){let e=new URLSearchParams(window.location.search),t=e.get(`tab`),n=e.get(`sort`),r=e.get(`filter`);return{obsTab:t&&[`heatmap`,`benchmark`,`search`,`matrix`,`dialects`].includes(t)?t:`heatmap`,heatmapSort:n&&[`default`,`commits2026`,`total`,`stars`,`oldest`].includes(n)?n:`default`,benchSort:n&&u.includes(n)?n:`build-asc`,searchFilter:r&&[`all`,`cjk-full`,`cjk-partial`,`unsupported`].includes(r)?r:`all`,searchSort:n&&[`recall-desc`,`index-asc`,`default`].includes(n)?n:`recall-desc`}}var f=d();function p(){let e=new URLSearchParams;f.obsTab!==`heatmap`&&e.set(`tab`,f.obsTab),f.obsTab===`heatmap`&&f.heatmapSort!=="default"?e.set(`sort`,f.heatmapSort):f.obsTab===`benchmark`&&f.benchSort!==`build-asc`?e.set(`sort`,f.benchSort):f.obsTab===`search`&&(f.searchFilter!==`all`&&e.set(`filter`,f.searchFilter),f.searchSort!==`recall-desc`&&e.set(`sort`,f.searchSort));let t=e.toString();window.history.replaceState(null,``,t?`${window.location.pathname}?${t}`:window.location.pathname)}function m(e,t){return t?`heat-none`:e===0?`heat-zero`:e>=600?`heat-4`:e>=200?`heat-3`:e>=50?`heat-2`:`heat-1`}function h(){let e=[...l.repos];switch(f.heatmapSort){case`commits2026`:e.sort((e,t)=>(t.yearlyCommits[2026]??0)-(e.yearlyCommits[2026]??0));break;case`total`:e.sort((e,t)=>t.totalCommits-e.totalCommits);break;case`stars`:e.sort((e,t)=>t.stars-e.stars);break;case`oldest`:e.sort((e,t)=>e.createdAt.localeCompare(t.createdAt))}return e}function g(){let e=i.landscapeRows.filter(e=>e.mounted&&e.benchmark);switch(f.benchSort){case`render-asc`:e.sort((e,t)=>(e.benchmark.viewRender?.proseReadyMs??999999)-(t.benchmark.viewRender?.proseReadyMs??999999));break;case`nav-asc`:e.sort((e,t)=>(e.benchmark.viewRender?.warmNavMs??999999)-(t.benchmark.viewRender?.warmNavMs??999999));break;case`diagram-asc`:e.sort((e,t)=>(e.benchmark.viewRender?.diagramReadyMs??999999)-(t.benchmark.viewRender?.diagramReadyMs??999999));break;case`transfer-asc`:e.sort((e,t)=>(e.benchmark.viewRender?.proseTransferBytes??999999999)-(t.benchmark.viewRender?.proseTransferBytes??999999999));break;case`js-gzip-asc`:e.sort((e,t)=>e.benchmark.jsGzipBytes-t.benchmark.jsGzipBytes);break;case`total-bytes-asc`:e.sort((e,t)=>e.benchmark.totalBytes-t.benchmark.totalBytes);break;case`agent-asc`:{let t=e=>{let t=e.benchmark?.agentMetrics;return t?t.agentTier===`native-llms`?1+t.htmlToMdRatio*.001:t.agentTier===`csr-shell`?e.benchmark?.isRuntimeSpa?1.5:500+t.htmlToMdRatio:t.htmlToMdRatio:9999};e.sort((e,n)=>t(e)-t(n));break}case`default`:e.sort((e,t)=>e.order-t.order);break;default:e.sort((e,t)=>e.benchmark.isRuntimeSpa===t.benchmark.isRuntimeSpa?e.benchmark.coldBuildMs-t.benchmark.coldBuildMs:e.benchmark.isRuntimeSpa?1:-1)}return e}function _(){let n=g();if(n.length===0)return`
      <div style="background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:10px;padding:2rem;color:var(--text-muted);">
        尚未采集构建性能数据，请运行 <code>npm run sync:benchmarks</code> 生成实测遥测节点。
      </div>
    `;let i=n.filter(e=>!e.benchmark.isRuntimeSpa),s=[...i].sort((e,t)=>e.benchmark.coldBuildMs-t.benchmark.coldBuildMs)[0],c=[...i].sort((e,t)=>t.benchmark.coldBuildMs-e.benchmark.coldBuildMs)[0],l=n.filter(e=>e.benchmark?.viewRender),u=[...l].sort((e,t)=>e.benchmark.viewRender.proseReadyMs-t.benchmark.viewRender.proseReadyMs)[0],d=[...l].sort((e,t)=>e.benchmark.viewRender.warmNavMs-t.benchmark.viewRender.warmNavMs)[0],p=[...l].sort((e,t)=>e.benchmark.viewRender.proseTransferBytes-t.benchmark.viewRender.proseTransferBytes)[0],m=n.filter(e=>e.benchmark.hasOfflineSearch).length,h=n.filter(e=>e.benchmark.hasLlmsTxt).length,_=n.filter(e=>e.benchmark.agentMetrics?.agentTier===`lean-ssg`).length,v=Math.max(100,...n.map(e=>e.benchmark.coldBuildMs)),y=Math.max(400,...l.map(e=>e.benchmark.viewRender.proseReadyMs)),b=Math.max(1024,...n.map(e=>e.benchmark.totalBytes)),x=s&&c&&s.benchmark.coldBuildMs>0?Math.round(c.benchmark.coldBuildMs/s.benchmark.coldBuildMs):1,S=n[0]?.benchmark?.measuredAt?.slice(0,10)||``,C=n.map((n,i)=>{let s=n.benchmark,c=s.viewRender,l=Math.log10(15),u=Math.log10(Math.max(1e3,v)),d=Math.log10(Math.max(15,s.coldBuildMs)),f=s.isRuntimeSpa?6:Math.max(5,Math.min(100,Math.round((d-l)/(u-l)*100))),p=s.isRuntimeSpa?`tier-spa`:s.coldBuildMs<250?`tier-instant`:s.coldBuildMs<3500?`tier-fast`:`tier-heavy`,m=`<td class="bench-render-cell mono" style="color:var(--text-muted);font-size:0.76rem;">未采集</td>`;if(c){let e=Math.log10(120),n=Math.log10(Math.max(1e3,y)),i=Math.log10(Math.max(120,c.proseReadyMs)),o=Math.max(8,Math.min(100,Math.round((i-e)/(n-e)*100))),s=c.proseReadyMs<=340?`render-instant`:c.proseReadyMs<=550?`render-fast`:c.proseReadyMs<=1150?`render-moderate`:`render-heavy`,l=c.warmNavMs<=85?` spa-fast`:``;m=`
          <td class="bench-render-cell">
            <div class="bench-render-primary">
              <strong class="mono" style="font-size:0.89rem;color:${c.proseReadyMs<=340?`var(--accent-teal)`:`var(--text-primary)`};" title="冷启动打开 05-code-blocks 正文与代码高亮可视就绪耗时">
                👁 ${r(t(c.proseReadyMs))}
              </strong>
              <span class="mono" style="font-size:0.7rem;color:var(--text-muted);" title="浏览器首次内容绘制 (First Contentful Paint)">
                FCP ${r(t(c.fcpMs))}
              </span>
            </div>
            <div class="bench-speed-track" title="首屏正文就绪对数条：${c.proseReadyMs} ms（FCP ${c.fcpMs} ms）">
              <div class="bench-speed-fill ${s}" style="width:${o}%"></div>
            </div>
            <div class="bench-render-pills mono">
              <span class="bench-mini-pill${l}" title="已打开页面后站内切页渲染耗时 (05-code-blocks → 01-annotations)">切页 ${r(t(c.warmNavMs))}</span>
              <span class="bench-mini-pill" title="02-diagrams 首个 Mermaid 矢量流程图排布上屏耗时">图表 ${r(t(c.diagramReadyMs))}</span>
              <span class="bench-mini-pill" title="浏览单篇文档浏览器实际下载的 Gzip 载荷与请求数">单页 ${r(a(c.proseTransferBytes))} (${c.proseRequests})</span>
            </div>
          </td>
        `}let h=Math.max(1,s.totalBytes),g=(s.htmlBytes/h*100).toFixed(1),_=(s.jsBytes/h*100).toFixed(1),x=(s.cssBytes/h*100).toFixed(1),S=(s.otherBytes/h*100).toFixed(1),C=Math.max(12,Math.round(s.totalBytes/b*100)),w=s.proseScriptCount===0?`<span class="bench-chip zero-js mono">0 脚本 · 纯静态 HTML</span>`:`<span class="bench-chip mono">&lt;script&gt; × ${s.proseScriptCount}</span>`,T=s.hasOfflineSearch?`<span class="bench-chip search mono">${r(s.offlineSearchKind||`离线索引`)}</span>`:`<span class="bench-chip muted mono">无内置索引</span>`,E=s.agentMetrics,D=``;if(E){let e=r(E.note);D=E.agentTier===`native-llms`?`<span class="bench-chip llms mono" title="${e}">🤖 llms.txt 直出 (HTML ${E.htmlToMdRatio}×)</span>`:E.agentTier===`csr-shell`?s.isRuntimeSpa?`<span class="bench-chip zero-js mono" title="${e}">📄 静态暴露 .md 源 (CSR 壳)</span>`:`<span class="bench-chip muted mono" title="${e}">📦 CSR 空壳 (正文在 JS)</span>`:E.agentTier===`lean-ssg`?`<span class="bench-chip zero-js mono" title="${e}">🪶 AI 信噪比优 (${E.htmlToMdRatio}× HTML)</span>`:E.agentTier===`heavy-hydration`?`<span class="bench-chip muted mono" title="${e}">⚠️ HTML 膨胀 ${E.htmlToMdRatio}× (~${o(E.estimatedHtmlTokens)} tok)</span>`:`<span class="bench-chip mono" title="${e}">HTML ${E.htmlToMdRatio}× (~${o(E.estimatedHtmlTokens)} tok)</span>`}else s.hasLlmsTxt&&(D=`<span class="bench-chip llms mono">🤖 llms.txt</span>`);return`
        <tr>
          <td class="gen-cell">
            <div class="gen-name-line">
              <span class="mono" style="color:var(--text-muted);font-size:0.74rem;">#${i+1}</span>
              <span>${r(n.name)}</span>
              <span class="status-badge mounted mono">${r(n.id)}</span>
            </div>
            <span class="gen-ver mono">${r(n.versionNote)} · ${r(n.libs.bundler)}</span>
            <div style="margin-top:0.35rem;display:flex;gap:0.3rem;flex-wrap:wrap;">
              <a class="card-act-btn wb mono" href="/workbench/?left=master&right=${encodeURIComponent(n.id)}">⇄ 分屏</a>
              <button type="button" class="card-act-btn mono" data-open-drawer="${r(n.id)}">🔍 JSON</button>
            </div>
          </td>
          <td style="min-width:200px;">
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:0.5rem;">
              <strong class="mono" style="font-size:0.9rem;color:${s.coldBuildMs<250&&!s.isRuntimeSpa?`var(--accent-teal)`:`var(--text-primary)`};">
                ${r(e(s.coldBuildMs,s.isRuntimeSpa))}
              </strong>
              <span class="mono" style="font-size:0.7rem;color:var(--text-muted);">${r(s.buildCommand)}</span>
            </div>
            <div class="bench-speed-track" title="对数尺度构建耗时条：${s.coldBuildMs} ms">
              <div class="bench-speed-fill ${p}" style="width:${f}%"></div>
            </div>
          </td>
          ${m}
          <td style="min-width:225px;">
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:0.5rem;" class="mono">
              <strong style="font-size:0.86rem;">${r(a(s.totalBytes))}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted);">${s.totalFiles} 文件 · HTML ${r(a(s.htmlBytes))}</span>
            </div>
            <div class="bench-stack-outer" style="width:${C}%" title="HTML ${a(s.htmlBytes)} | JS ${a(s.jsBytes)} | CSS ${a(s.cssBytes)} | 字体与索引 ${a(s.otherBytes)}">
              <span class="seg-html" style="width:${g}%"></span>
              <span class="seg-js" style="width:${_}%"></span>
              <span class="seg-css" style="width:${x}%"></span>
              <span class="seg-other" style="width:${S}%"></span>
            </div>
            <div class="mono" style="font-size:0.69rem;color:var(--text-muted);margin-top:0.22rem;">
              CSS ${r(a(s.cssBytes))} (Gzip ${r(a(s.cssGzipBytes))}) · 字体/索引 ${r(a(s.otherBytes))}
            </div>
          </td>
          <td class="mono" style="text-align:right;white-space:nowrap;">
            <div style="font-weight:700;font-size:0.86rem;">${r(a(s.jsGzipBytes))}</div>
            <div style="font-size:0.71rem;color:var(--text-muted);">原始 ${r(a(s.jsBytes))} (${s.jsFiles} 个)</div>
          </td>
          <td>
            <div style="display:flex;flex-wrap:wrap;gap:0.3rem;">
              ${w}
              ${T}
              ${D}
            </div>
          </td>
        </tr>
      `}).join(``);return`
    <div class="bench-kpi-grid five-col">
      <div class="telemetry-card">
        <div class="telemetry-val teal mono">${s?r(e(s.benchmark.coldBuildMs)):`—`}</div>
        <div class="telemetry-label">🚀 最快冷构建编译引擎</div>
        <div class="telemetry-sub mono">${s?`${r(s.name)} · 比最慢快约 ${x}×`:``}</div>
      </div>
      <div class="telemetry-card">
        <div class="telemetry-val teal mono">${u?r(t(u.benchmark.viewRender.proseReadyMs)):`—`}</div>
        <div class="telemetry-label">👁 最快首屏正文就绪</div>
        <div class="telemetry-sub mono">${u?`${r(u.name)} · FCP ${r(t(u.benchmark.viewRender.fcpMs))}`:``}</div>
      </div>
      <div class="telemetry-card">
        <div class="telemetry-val mono">${d?r(t(d.benchmark.viewRender.warmNavMs)):`—`}</div>
        <div class="telemetry-label">⚡ 最快站内切页响应</div>
        <div class="telemetry-sub mono">${d?`${r(d.name)} · 零全页刷新 / 极速切换`:``}</div>
      </div>
      <div class="telemetry-card">
        <div class="telemetry-val mono">${p?r(a(p.benchmark.viewRender.proseTransferBytes)):`—`}</div>
        <div class="telemetry-label">🪶 最轻单页网络传输 (Gzip)</div>
        <div class="telemetry-sub mono">${p?`${r(p.name)} (${p.benchmark.viewRender.proseRequests} 个请求)`:``}</div>
      </div>
      <div class="telemetry-card">
        <div class="telemetry-val mono">${n.length} <span style="font-size:0.88rem;font-weight:600;">座子站</span></div>
        <div class="telemetry-label">📏 6 章构建 + AI 语料膨胀实测</div>
        <div class="telemetry-sub mono">${m} 离线检索 · ${h} llms.txt · ${_} 低噪 HTML (${r(S)})</div>
      </div>
    </div>

    <div class="gh-heatmap-header" style="margin-bottom:0.75rem;">
      <p class="gh-heatmap-sub">
        <strong>编译构建 × 读者浏览 × AI Agent 语料信噪比三维对照</strong>：同源 22.7 KB 母版 Markdown（约 5.8K tokens）经不同 SSG 编译后，纯净模板引擎（Pelican / Hakyll / Cobalt / Zola）仅产生 <code>2.8×–3.8×</code> 语义 HTML，而重度 RSC / 矢量字形框架最高膨胀至 <code>61×–74×</code>（超 430K tokens）—— 直观揭示为何 Vocs / Rspress 需在构建期原生直出 <code>/llms.txt</code>。
      </p>
      <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
        <select id="bench-sort-select" class="sort-select" aria-label="性能榜单排序">
          <option value="build-asc"${f.benchSort===`build-asc`?` selected`:``}>排序：冷构建耗时最快 ↑</option>
          <option value="render-asc"${f.benchSort===`render-asc`?` selected`:``}>排序：首屏查看渲染最快 ↑ (含零编译 SPA)</option>
          <option value="nav-asc"${f.benchSort===`nav-asc`?` selected`:``}>排序：站内切页响应最快 ↑</option>
          <option value="diagram-asc"${f.benchSort===`diagram-asc`?` selected`:``}>排序：Mermaid 图表渲染最快 ↑</option>
          <option value="transfer-asc"${f.benchSort===`transfer-asc`?` selected`:``}>排序：单页网络传输最轻 ↑</option>
          <option value="js-gzip-asc"${f.benchSort===`js-gzip-asc`?` selected`:``}>排序：整站 JS Gzip 最小 ↑</option>
          <option value="total-bytes-asc"${f.benchSort===`total-bytes-asc`?` selected`:``}>排序：整站产物总体积最小 ↑</option>
          <option value="agent-asc"${f.benchSort===`agent-asc`?` selected`:``}>排序：AI 语料信噪比最优 (llms.txt / HTML 膨胀率最低) ↑</option>
          <option value="default"${f.benchSort==="default"?` selected`:``}>排序：默认流派序</option>
        </select>
        <div class="gh-legend mono">
          <span class="bench-legend-dot seg-html"></span><span>HTML</span>
          <span class="bench-legend-dot seg-js"></span><span>JS</span>
          <span class="bench-legend-dot seg-css"></span><span>CSS</span>
          <span class="bench-legend-dot seg-other"></span><span>字体/索引</span>
        </div>
      </div>
    </div>

    <div class="matrix-wrap">
      <table class="matrix-table">
        <thead>
          <tr>
            <th>实测子站 / 打包管线</th>
            <th>空缓存冷构建耗时 (对数尺度)</th>
            <th>浏览器查看与渲染耗时 (对数尺度)</th>
            <th>整站产物体积与构成拆分</th>
            <th style="text-align:right;">全站 JS (Gzip)</th>
            <th>水合脚本 / 离线检索 / AI</th>
          </tr>
        </thead>
        <tbody>${C}</tbody>
      </table>
    </div>
  `}function v(e){return e===`full`?2:+(e===`partial`)}function y(e,t){return e===`full`?`<span class="recall-pill recall-full mono">✅ 精准召回</span>`:e===`partial`?`<span class="recall-pill recall-partial mono">${t===`cjk`?`⚠️ 粘连 / 单字`:`⚠️ 仅标题 / 部分`}</span>`:`<span class="recall-pill recall-none mono">— 无召回</span>`}function b(){let e=i.landscapeRows.filter(e=>e.mounted&&e.benchmark?.searchAudit),t=e.filter(e=>e.benchmark.searchAudit.supported),n=e.filter(e=>e.benchmark.searchAudit.cjkPhraseRecall===`full`),o=e.filter(e=>e.benchmark.searchAudit.cjkPhraseRecall===`partial`),s=e.filter(e=>!e.benchmark.searchAudit.supported),c=e.filter(e=>e.benchmark.searchAudit.codeSymbolRecall===`full`),l=[...t].filter(e=>e.benchmark.searchAudit.indexBytes>0).sort((e,t)=>e.benchmark.searchAudit.indexBytes-t.benchmark.searchAudit.indexBytes)[0],u=e.filter(e=>{let t=e.benchmark.searchAudit;return f.searchFilter===`cjk-full`?t.cjkPhraseRecall===`full`:f.searchFilter===`cjk-partial`?t.cjkPhraseRecall===`partial`:f.searchFilter!==`unsupported`||!t.supported});u.sort((e,t)=>{let n=e.benchmark.searchAudit,r=t.benchmark.searchAudit;if(f.searchSort===`index-asc`)return n.supported===r.supported?n.indexBytes-r.indexBytes:n.supported?-1:1;if(f.searchSort==="default")return e.order-t.order;let i=v(n.cjkPhraseRecall)*3+v(n.codeSymbolRecall)*2+v(n.mixedQueryRecall),a=v(r.cjkPhraseRecall)*3+v(r.codeSymbolRecall)*2+v(r.mixedQueryRecall);return a===i?n.supported===r.supported?n.indexBytes-r.indexBytes:n.supported?-1:1:a-i});let d=u.map((e,t)=>{let n=e.benchmark.searchAudit,i=n.supported&&n.indexBytes>0?`${a(n.indexBytes)} (${n.indexFiles} 文件)`:`0 B`;return`
        <tr>
          <td class="gen-cell">
            <div class="gen-name-line">
              <span class="mono" style="color:var(--text-muted);font-size:0.74rem;">#${t+1}</span>
              <span>${r(e.name)}</span>
              <span class="status-badge mounted mono">${r(e.id)}</span>
            </div>
            <span class="gen-ver mono">${r(e.versionNote)}</span>
            <div style="margin-top:0.35rem;display:flex;gap:0.3rem;flex-wrap:wrap;">
              <a class="card-act-btn wb mono" href="/workbench/?left=master&right=${encodeURIComponent(e.id)}&doc=05-code-blocks">⇄ 分屏验证</a>
              <button type="button" class="card-act-btn mono" data-open-drawer="${r(e.id)}">🔍 JSON</button>
            </div>
          </td>
          <td class="mono" style="min-width:190px;font-size:0.78rem;">
            <div style="font-weight:700;color:${n.supported?`var(--text-primary)`:`var(--text-muted)`};">${r(n.engine)}</div>
            <div style="font-size:0.72rem;color:var(--text-muted);margin-top:0.18rem;">索引载荷：${r(i)}</div>
          </td>
          <td style="min-width:175px;font-size:0.8rem;">${r(n.cjkStrategy)}</td>
          <td style="white-space:nowrap;">${y(n.cjkPhraseRecall,`cjk`)}</td>
          <td style="white-space:nowrap;">${y(n.mixedQueryRecall,`mixed`)}</td>
          <td style="white-space:nowrap;">${y(n.codeSymbolRecall,`code`)}</td>
          <td style="font-size:0.79rem;color:var(--text-secondary);min-width:260px;">${r(n.note)}</td>
        </tr>
      `}).join(``);return`
    <div class="bench-kpi-grid five-col">
      <div class="telemetry-card">
        <div class="telemetry-val teal mono">${t.length} / ${e.length}</div>
        <div class="telemetry-label">🔍 静态离线检索覆盖率</div>
        <div class="telemetry-sub mono">零后端 API 纯静态索引方案</div>
      </div>
      <div class="telemetry-card">
        <div class="telemetry-val teal mono">${n.length} <span style="font-size:0.88rem;font-weight:600;">座</span></div>
        <div class="telemetry-label">✅ 中文连续词组精准召回</div>
        <div class="telemetry-sub mono">搜“数学公式 / 代码块”精确命中</div>
      </div>
      <div class="telemetry-card">
        <div class="telemetry-val mono" style="color:var(--accent-copper);">${o.length} <span style="font-size:0.88rem;font-weight:600;">座</span></div>
        <div class="telemetry-label">⚠️ 默认英文分词致中文粘连</div>
        <div class="telemetry-sub mono">MiniSearch / Lunr 未配中文切词器</div>
      </div>
      <div class="telemetry-card">
        <div class="telemetry-val mono">${c.length} <span style="font-size:0.88rem;font-weight:600;">座</span></div>
        <div class="telemetry-label">💻 代码块标识符精准召回</div>
        <div class="telemetry-sub mono">搜 resolveRoute / strictZeroCdn</div>
      </div>
      <div class="telemetry-card">
        <div class="telemetry-val mono">${l?r(a(l.benchmark.searchAudit.indexBytes)):`—`}</div>
        <div class="telemetry-label">🪶 最轻量静态搜索索引</div>
        <div class="telemetry-sub mono">${l?`${r(l.name)} (${r(l.benchmark.searchAudit.engine)})`:``}</div>
      </div>
    </div>

    <div class="gh-heatmap-header" style="margin-bottom:0.75rem;">
      <p class="gh-heatmap-sub">
        由 <code>scripts/measure-search-matrix.mjs</code> 直接解包各子站构建产物中的静态索引文件（Pagefind Wasm 分片、MiniSearch JSON、Lunr 倒排树、<code>myst.search.json</code>、<code>search_index.js</code> 等），以三组标准探针——<strong>中文短语（<code>数学公式</code>）</strong>、<strong>中英混排（<code>KaTeX</code>）</strong>与<strong>代码块标识符（<code>resolveRoute</code>）</strong>客观审计真实离线召回能力。
      </p>
      <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <div class="matrix-filters" role="tablist" aria-label="检索召回筛选">
          <button type="button" class="preset-pill${f.searchFilter===`all`?` active`:``}" data-search-filter="all">全部 (${e.length})</button>
          <button type="button" class="preset-pill${f.searchFilter===`cjk-full`?` active`:``}" data-search-filter="cjk-full">✅ 中文精准 (${n.length})</button>
          <button type="button" class="preset-pill${f.searchFilter===`cjk-partial`?` active`:``}" data-search-filter="cjk-partial">⚠️ 粘连/部分 (${o.length})</button>
          <button type="button" class="preset-pill${f.searchFilter===`unsupported`?` active`:``}" data-search-filter="unsupported">❌ 无默认索引 (${s.length})</button>
        </div>
        <select id="search-sort-select" class="sort-select" aria-label="检索榜单排序">
          <option value="recall-desc"${f.searchSort===`recall-desc`?` selected`:``}>排序：中英与代码召回完整度 ↓</option>
          <option value="index-asc"${f.searchSort===`index-asc`?` selected`:``}>排序：静态索引体积最小 ↑</option>
          <option value="default"${f.searchSort==="default"?` selected`:``}>排序：默认流派序</option>
        </select>
      </div>
    </div>

    <div class="matrix-wrap">
      <table class="matrix-table">
        <thead>
          <tr>
            <th>实测子站</th>
            <th>离线检索引擎 &amp; 索引体积</th>
            <th>中文 (CJK) 分词与匹配策略</th>
            <th>中文词组召回</th>
            <th>中英混排召回</th>
            <th>代码符号召回</th>
            <th>实测诊断与工程调优建议</th>
          </tr>
        </thead>
        <tbody>${d}</tbody>
      </table>
    </div>
  `}function x(){if(f.obsTab===`benchmark`)return _();if(f.obsTab===`search`)return b();if(f.obsTab===`heatmap`){let e=h(),t=e.map(e=>{let t=e.createdYear>=2016,n=m(e.pre2016Commits,t),i=t?`·`:e.pre2016Commits.toLocaleString(`en-US`),a=l.displayYears.map(t=>{let n=t<e.createdYear,i=e.yearlyCommits[String(t)]??0,a=m(i,n),o=!n&&t===e.peakYear&&i>0?` is-peak`:``,s=n?`·`:String(i),c=n?`${e.repo} 于 ${e.createdAt} 立项，${t} 年尚未创建`:`${e.repo} · ${t} 年主分支提交 ${i} 次${t===e.peakYear?`（历史最高峰）`:``}`;return`<td class="heat-cell mono ${a}${o}" title="${r(c)}">${r(s)}</td>`}).join(``),s=e.siteIds.map(e=>`<button type="button" class="gh-site-chip mono" data-open-drawer="${r(e)}" style="cursor:pointer;" title="打开 ${r(e)}.json 元数据抽屉">${r(e)}.json</button>`).join(``);return`
          <tr>
            <td class="gh-repo-cell">
              <div class="gh-repo-line">
                <a href="${r(e.url)}" target="_blank" rel="noopener" class="mono gh-repo-link">${r(e.repo)} ↗</a>
                <span class="gh-site-chips">${s}</span>
              </div>
              <div class="gh-repo-meta mono">立项 ${r(e.createdAt)} · 最近推送 ${r(e.pushedAt)}</div>
            </td>
            <td class="mono num-cell">★ ${o(e.stars)}</td>
            <td class="mono num-cell">${e.totalCommits.toLocaleString(`en-US`)}</td>
            <td class="heat-cell mono ${n}" title="2008–2015 年累计主分支提交数">${i}</td>
            ${a}
          </tr>
        `}).join(``);return`
      <div class="gh-heatmap-header" style="margin-bottom:0.75rem;">
        <p class="gh-heatmap-sub">数据聚合自每个站点独立的 <code>docs/sites/&lt;id&gt;.json</code> 中的 <code>github</code> 节点（共 ${e.length} 座上游官方仓库，采样日期：<code>${r(l.fetchedAt)}</code>）。点击仓库旁胶囊可滑出完整 JSON 详情抽屉。</p>
        <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;">
          <select id="heatmap-sort-select" class="sort-select" aria-label="热力表排序">
            <option value="default"${f.heatmapSort==="default"?` selected`:``}>排序：默认流派序</option>
            <option value="commits2026"${f.heatmapSort===`commits2026`?` selected`:``}>排序：2026 年活跃度 ↓</option>
            <option value="total"${f.heatmapSort===`total`?` selected`:``}>排序：历史总提交 ↓</option>
            <option value="stars"${f.heatmapSort===`stars`?` selected`:``}>排序：GitHub Stars ↓</option>
            <option value="oldest"${f.heatmapSort===`oldest`?` selected`:``}>排序：立项时间最早 ↑</option>
          </select>
          <div class="gh-legend mono">
            <span class="heat-legend-chip heat-none">· 未立项</span>
            <span class="heat-legend-chip heat-zero">0 停滞</span>
            <span class="heat-legend-chip heat-1">1–49</span>
            <span class="heat-legend-chip heat-2">50–199</span>
            <span class="heat-legend-chip heat-3">200–599</span>
            <span class="heat-legend-chip heat-4">600+</span>
          </div>
        </div>
      </div>
      <div class="matrix-wrap">
        <table class="matrix-table gh-heatmap-table">
          <thead>
            <tr>
              <th>上游 GitHub 仓库 &amp; 1:1 关联 JSON</th>
              <th style="text-align:right;">Stars</th>
              <th style="text-align:right;">总提交</th>
              <th style="text-align:right;">08–15累计</th>
              ${l.displayYears.map(e=>`<th style="text-align:right;" class="mono">${String(e).slice(2)}年</th>`).join(``)}
            </tr>
          </thead>
          <tbody>${t}</tbody>
        </table>
      </div>
    `}return f.obsTab===`matrix`?`
      <div class="matrix-wrap">
        <table class="matrix-table">
          <thead>
            <tr>
              <th>生成器 / 1:1 标识</th>
              <th>底层技术栈与依赖 Libs</th>
              <th>目录与侧边栏流派</th>
              <th>标注方言与 GFM 兼容</th>
              <th>流程图与公式方案</th>
            </tr>
          </thead>
          <tbody>${i.landscapeRows.map(e=>{let t=e.mounted?`<span class="status-badge mounted mono">★ ${r(e.id)}</span>`:`<span class="status-badge catalog mono">${r(e.id)}</span>`,n=e.mounted?`<a class="card-act-btn wb mono" href="/workbench/?left=master&right=${encodeURIComponent(e.id)}">⇄ 分屏</a>`:``;return`
          <tr>
            <td class="gen-cell">
              <div class="gen-name-line">
                <span>${r(e.name)}</span>
                ${t}
              </div>
              <span class="gen-ver mono">${r(e.versionNote)}</span>
              <div style="margin-top:0.35rem;display:flex;gap:0.3rem;flex-wrap:wrap;">
                ${n}
                <button type="button" class="card-act-btn mono" data-open-drawer="${r(e.id)}">🔍 JSON</button>
                <a class="card-act-btn mono" href="${r(e.profileRoute)}" target="_blank" rel="noopener">.md ↗</a>
              </div>
            </td>
            <td class="mono" style="font-size:0.75rem;max-width:220px;">
              <div>${r(e.stack)}</div>
              <div class="libs-sub">Libs: ${r(e.coreLibs.join(`, `))}</div>
            </td>
            <td>${r(e.directoryModel)}</td>
            <td>${r(e.calloutDialect)}</td>
            <td>${r(e.diagramAndMath)}</td>
          </tr>
        `}).join(``)}</tbody>
        </table>
      </div>
    `:`
    <div style="margin-bottom:0.85rem;display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
      <p class="gh-heatmap-sub">初代 Markdown 仅定义基础散文排版，现代文档必需的提示框、公式、图表与组件均由各生态独立扩展，演化出互不兼容的语法方言（同一句“升级警告”写法对比如下）：</p>
      <a class="open-subsite-btn mono" href="/master/00-dialects" target="_blank" rel="noopener">阅读完整六层方言谱系 (/master/00-dialects) ↗</a>
    </div>
    <div class="dialect-grid">
      <article class="dialect-card">
        <div>
          <span class="dialect-layer-tag mono">Layer 1 · 基础内核</span>
          <h3 class="dialect-name">初代 Markdown / CommonMark</h3>
          <p class="dialect-desc">2004 初代与 2014 严格化标准。仅含标题、列表、链接、代码块；<strong>无表格、无公式、无 Frontmatter、无提示块</strong>。</p>
        </div>
        <pre class="dialect-snippet mono">&gt; **升级注意**：请先备份配置。</pre>
      </article>
      <article class="dialect-card is-canonical">
        <div>
          <span class="dialect-layer-tag mono">Layer 2 · ★ 本站母版基准</span>
          <h3 class="dialect-name">GitHub Flavored (GFM)</h3>
          <p class="dialect-desc">扩展表格与任务列表，并在 GitHub 平台层支持 <code>[!NOTE]</code> 五类警报、<code>mermaid</code> 代码块与 <code>$...$</code> 公式。</p>
        </div>
        <pre class="dialect-snippet mono">&gt; [!WARNING]
&gt; **升级注意**：请先备份配置。</pre>
      </article>
      <article class="dialect-card">
        <div>
          <span class="dialect-layer-tag mono">Layer 3A · markdown-it 派</span>
          <h3 class="dialect-name">三冒号空格容器 + Vue SFC</h3>
          <p class="dialect-desc">代表：<strong>VuePress / VitePress</strong>。整篇文档编译为 Vue 组件（可直接写 <code>&lt;Badge/&gt;</code>，但裸写泛型 <code>&lt;T&gt;</code> 易报错）。</p>
        </div>
        <pre class="dialect-snippet mono">::: warning 升级注意
请先备份配置。
:::</pre>
      </article>
      <article class="dialect-card">
        <div>
          <span class="dialect-layer-tag mono">Layer 3B · MDX / Svelte 5 vs 反 MDX</span>
          <h3 class="dialect-name">JSX 组件车间 vs Markdoc Schema</h3>
          <p class="dialect-desc"><strong>Starlight / Docusaurus / Vocs / Storybook / dumi</strong> 拥抱 JSX；而 Stripe <strong>Markdoc</strong> 严禁任意 JS，强制 <code>{% callout %}</code> 接受静态 Schema 校验。</p>
        </div>
        <pre class="dialect-snippet mono">:::caution[升级注意] / &lt;Callout&gt;
{% callout type="warning" title="升级注意" %}</pre>
      </article>
      <article class="dialect-card">
        <div>
          <span class="dialect-layer-tag mono">Layer 4 · 缩进与多语言经典模板派</span>
          <h3 class="dialect-name">MkDocs / Julia / Rust / Ruby 双轨</h3>
          <p class="dialect-desc"><strong>MkDocs / Zensical / Documenter.jl</strong> 用 <code>!!!</code> 缩进；Rust <strong>Zola</strong> (Tera) 对照 <strong>Cobalt</strong> (Liquid)；Ruby 演化出 Liquid / ERB / Serbea 三代。</p>
        </div>
        <pre class="dialect-snippet mono">!!! warning "升级注意"
{% &lt;callout&gt; %} vs {% include "callout.liquid" %}
{%= render Callout.new(type: "warning") %}</pre>
      </article>
      <article class="dialect-card">
        <div>
          <span class="dialect-layer-tag mono">Layer 5 · 函数式编译与非 MD 异构派</span>
          <h3 class="dialect-name">Hakyll / Quarto / MyST / Antora / Typst</h3>
          <p class="dialect-desc"><strong>Hakyll</strong> 以 Haskell EDSL 直连 Pandoc；<strong>Quarto</strong> 用 <code>.qmd</code>；Sphinx/JB 用 MyST；<strong>Antora</strong> 用 <code>*.adoc</code>；<strong>Shiroa</strong> 用纯正 <code>*.typ</code>。</p>
        </div>
        <pre class="dialect-snippet mono">::: {.callout .callout-warning}
[WARNING] / \`\`\`{warning} 升级注意
#callout(kind: "warning")[请先备份配置。]</pre>
      </article>
    </div>
  `}function S(){let e=document.getElementById(`observatory-tab-body`);e&&(e.innerHTML=x()),document.querySelectorAll(`[data-obs-tab]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.obsTab===f.obsTab)}),document.getElementById(`heatmap-sort-select`)?.addEventListener(`change`,e=>{f.heatmapSort=e.target.value,S()}),document.getElementById(`bench-sort-select`)?.addEventListener(`change`,e=>{f.benchSort=e.target.value,S()}),document.getElementById(`search-sort-select`)?.addEventListener(`change`,e=>{f.searchSort=e.target.value,S()}),p()}function C(){let e=`
    <div class="page-hero-compact">
      <div>
        <span class="section-step-tag mono">03 · Cross-Generator Observatory (/observatory/)</span>
        <h1 class="section-heading">全景演化、构建渲染性能与中文检索观测台</h1>
        <p class="section-sub" style="margin-bottom:0;">从时间维度（2008–2026 提交热力图）、工程维度（冷构建 × 浏览器渲染 × 产物体积）、检索维度（CJK 与代码符号离线召回审计）、空间维度（${i.landscapeRows.length} 款五维对照）与语法维度全景审视。</p>
      </div>
      <div class="segmented-tabs" role="tablist" aria-label="观测台维度切换">
        <button type="button" class="seg-btn" data-obs-tab="heatmap" id="obs-tab-heatmap">📊 GitHub 提交热力表</button>
        <button type="button" class="seg-btn" data-obs-tab="benchmark" id="obs-tab-benchmark">⚡ 构建与渲染性能</button>
        <button type="button" class="seg-btn" data-obs-tab="search" id="obs-tab-search">🔍 离线与中文检索审计</button>
        <button type="button" class="seg-btn" data-obs-tab="matrix" id="obs-tab-matrix">🧬 五维架构对照表</button>
        <button type="button" class="seg-btn" data-obs-tab="dialects" id="obs-tab-dialects">📜 方言分裂谱系</button>
      </div>
    </div>

    <section id="observatory-page-body" style="padding-bottom:2.5rem;">
      <div id="observatory-tab-body"></div>
    </section>
  `;s(`observatory`,e),S(),document.getElementById(`page-main`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-obs-tab]`);if(t?.dataset.obsTab){f.obsTab=t.dataset.obsTab,S();return}let r=e.target.closest(`[data-search-filter]`);if(r?.dataset.searchFilter){f.searchFilter=r.dataset.searchFilter,S();return}let i=e.target.closest(`[data-open-drawer]`);i?.dataset.openDrawer&&n(i.dataset.openDrawer)})}C();