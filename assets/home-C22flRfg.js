import{a as e,d as t,f as n,h as r,n as i,o as a,s as o,u as s}from"./shell-DPzBIkFt.js";function c(){let e=window.location.hash,t=new URLSearchParams(window.location.search);return e===`#directory`?(window.location.replace(`/directory/`),!0):e===`#observatory`?(window.location.replace(`/observatory/`),!0):e===`#benchmark`?(window.location.replace(`/observatory/?tab=benchmark`),!0):e===`#matrix`?(window.location.replace(`/observatory/?tab=matrix`),!0):e===`#dialects`?(window.location.replace(`/observatory/?tab=dialects`),!0):e===`#architecture`?(window.location.replace(`/architecture/`),!0):e===`#workbench`||t.has(`left`)||t.has(`right`)?(window.location.replace(`/workbench/${window.location.search}`),!0):!1}window.addEventListener(`hashchange`,()=>{c()});function l(){if(c())return;let l=i.landscapeRows.length,u=i.landscapeRows.filter(e=>e.mounted),d=u.length,f=l-d,p=i.githubSummary.totalTrackedCommits,m=i.githubSummary.repoCount,h=u.map(t=>`
        <article class="ssg-card is-mounted">
          <div>
            <div class="ssg-card-head">
              <div>
                <div class="ssg-card-title">
                  <span>${r(t.name)}</span>
                  <span class="status-badge mounted mono">${r(t.id)}</span>
                </div>
                <div class="ssg-card-ver mono">${r(t.versionNote)} · ${r(t.lifecycle)}</div>
              </div>
              <span class="lifecycle-pill${t.isEol?` eol`:``}">${t.isEol?`EOL`:`实测就绪`}</span>
            </div>
            <div class="spark-strip" style="margin-top:0.6rem;">
              <div class="spark-metrics mono">
                <span class="spark-metrics-top">★ ${o(t.stars)} · 26年 ${t.commits2026} 次</span>
                <span class="spark-metrics-sub">${t.benchmark?`⚡ ${r(e(t.benchmark.coldBuildMs,t.benchmark.isRuntimeSpa))} · JS ${r(a(t.benchmark.jsGzipBytes))}`:r(t.libs.bundler)}</span>
              </div>
              ${n(t)}
            </div>
            <p class="ssg-card-tagline" style="margin-top:0.55rem;">${r(t.tagline)}</p>
          </div>
          <div class="ssg-card-foot">
            <div class="ssg-ext-links mono">
              <a href="${r(t.subsiteUrl||`/`)}" target="_blank" rel="noopener" style="color:var(--accent-teal);">打开子站 ↗</a>
              <a href="${r(t.profileRoute)}" target="_blank" rel="noopener">.md ↗</a>
            </div>
            <div class="ssg-card-actions">
              <a class="card-act-btn wb" href="/workbench/?left=master&right=${encodeURIComponent(t.id)}">⇄ 与母版对比</a>
              <button type="button" class="card-act-btn mono" data-open-drawer="${r(t.id)}">🔍 JSON</button>
            </div>
          </div>
        </article>
      `).join(``),g=`
    <section class="hero-observatory">
      <div class="hero-grid">
        <div>
          <p class="intro-eyebrow mono">Canonical GFM Master · Per-Site JSON Metadata · Polyglot Git Submodules</p>
          <h1 class="intro-title">跨语言静态网站生成器（SSG）全景生态图谱与多版本实测平台</h1>
          <p class="intro-desc">
            围绕<strong>一套纯正 GFM 母版（<code>docs/*.md</code>）</strong>、<strong>${l} 份独立站点 JSON 元数据图谱（<code>docs/sites/*.json</code>）</strong>与 <strong>${d} 座跨语言同源实测子模块（Node / Go / Rust / Python / Julia / Haskell / Ruby / OpenAPI）</strong>构建，涵盖双栏渲染、源码派生与冷构建性能实测。
          </p>
          <div class="hero-actions">
            <a href="/workbench/" class="hero-cta primary">⚡ 进入 02 分屏实测工作台</a>
            <a href="/converter/" class="hero-cta">🔄 04 跨方言双向转换器</a>
            <a href="/observatory/?tab=benchmark" class="hero-cta">🚀 构建渲染与中文检索榜</a>
            <a href="/directory/" class="hero-cta">🗂️ 检索 01 生态目录 (${l} 款)</a>
          </div>
        </div>

        <div class="telemetry-grid">
          <div class="telemetry-card">
            <div class="telemetry-val teal mono">${l} <span style="font-size:0.9rem;font-weight:600;">款</span></div>
            <div class="telemetry-label">1:1 独立站点元数据档案</div>
            <div class="telemetry-sub mono">${d} 实测子站 · ${f} 商业云 SaaS 图鉴</div>
          </div>
          <div class="telemetry-card">
            <div class="telemetry-val mono">${(p/1e3).toFixed(1)}k+</div>
            <div class="telemetry-label">追踪 GitHub 历史主分支提交</div>
            <div class="telemetry-sub mono">${m} 座上游官方仓 · 2008–2026</div>
          </div>
          <div class="telemetry-card">
            <div class="telemetry-val mono">10 <span style="font-size:0.9rem;font-weight:600;">大方言</span></div>
            <div class="telemetry-label">在线 AST 双向互转引擎</div>
            <div class="telemetry-sub mono">GFM · MDX · Markdoc · Julia · Typst</div>
          </div>
          <div class="telemetry-card">
            <div class="telemetry-val mono">${i.chapters.length} <span style="font-size:0.9rem;font-weight:600;">章</span></div>
            <div class="telemetry-label">同源基准测试章节套件</div>
            <div class="telemetry-sub mono">标注 · 图表 · 公式 · 目录 · 代码块</div>
          </div>
        </div>
      </div>
    </section>

    <section aria-label="五大独立功能频道入口">
      <div class="portal-channels-grid">
        <a class="channel-card" href="/directory/">
          <div>
            <div class="channel-card-top">
              <span class="channel-num mono">01 · DIRECTORY</span>
              <span class="channel-route mono">/directory/</span>
            </div>
            <h2 class="channel-title">生态目录与选型决策器（${l} 款）</h2>
            <p class="channel-desc">按技术派系、活跃/EOL 状态与热门 #tag 多维过滤，支持 11 年提交微曲线预览、网格/表格双视图与滑出式 JSON 元数据详情抽屉。</p>
          </div>
          <span class="channel-Enter">进入 01 生态目录 →</span>
        </a>

        <a class="channel-card" href="/workbench/">
          <div>
            <div class="channel-card-top">
              <span class="channel-num mono">02 · WORKBENCH</span>
              <span class="channel-route mono">/workbench/</span>
            </div>
            <h2 class="channel-title">跨语言双栏同源实测工作台（${d} 子站）</h2>
            <p class="channel-desc">沉浸式并排对比 Pure GFM 母版与 Node / Go / Rust / Python / Julia / Haskell / Ruby / OpenAPI 实测子站的网页渲染、目录树与相似 *.md 差异。</p>
          </div>
          <span class="channel-Enter">进入 02 分屏工作台 →</span>
        </a>

        <a class="channel-card" href="/observatory/">
          <div>
            <div class="channel-card-top">
              <span class="channel-num mono">03 · OBSERVATORY</span>
              <span class="channel-route mono">/observatory/</span>
            </div>
            <h2 class="channel-title">演化观测台：性能、中文检索与热力图</h2>
            <p class="channel-desc">聚合 ${m} 座上游仓库历年提交热力图、冷构建 × 浏览器渲染双维榜单、中文离线检索召回审计与方言谱系。</p>
          </div>
          <span class="channel-Enter">进入 03 演化观测台 →</span>
        </a>

        <a class="channel-card" href="/converter/">
          <div>
            <div class="channel-card-top">
              <span class="channel-num mono">04 · CONVERTER</span>
              <span class="channel-route mono">/converter/</span>
            </div>
            <h2 class="channel-title">跨方言双向迁移转换器（10 × 10）</h2>
            <p class="channel-desc">纯前端实时在 GFM、VitePress、Starlight、MDX、Stripe Markdoc、MkDocs、Documenter.jl、AsciiDoc 与纯 Typst 之间双向互转。</p>
          </div>
          <span class="channel-Enter">进入 04 方言转换器 →</span>
        </a>
      </div>
    </section>

    <section class="section-block">
      <div class="section-head-row">
        <div>
          <span class="section-step-tag mono">Mounted Live Submodules (${d})</span>
          <h2 class="section-heading">已挂载跨语言同源实测子站速览</h2>
          <p class="section-sub" style="margin-bottom:0;">以下 ${d} 座子站均已完成独立仓库构建与 GitHub Pages 同源挂载，可一键进入双栏工作台与母版对照。</p>
        </div>
        <a class="open-subsite-btn mono" href="/directory/">查看全部 ${l} 款（含 ${f} 款商业云 SaaS 图鉴）→</a>
      </div>
      <div class="catalog-cards-grid" id="home-mounted-grid">
        ${h}
      </div>
    </section>
  `;s(`home`,g),document.getElementById(`home-mounted-grid`)?.addEventListener(`click`,e=>{let n=e.target.closest(`[data-open-drawer]`);n?.dataset.openDrawer&&t(n.dataset.openDrawer)})}l();