(function () {
  'use strict';

  const data = window.SITE_DATA;
  const app = document.getElementById('app');
  const chapterNav = document.getElementById('chapter-nav');
  const searchInput = document.getElementById('global-search');
  const sidebar = document.getElementById('sidebar');
  const menuButton = document.getElementById('menu-button');
  const scrim = document.getElementById('sidebar-scrim');
  const archiveState = { year: 'all', chapter: 'all', query: '' };
  let activeCleanup = null;
  let toastTimer = null;

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
  }

  function safeUrl(value) {
    try {
      const url = new URL(value);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '#';
    } catch { return '#'; }
  }

  function arrowIcon() {
    return '<svg class="button-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>';
  }

  function externalIcon() {
    return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11 3h6v6M17 3l-8 8M15 11v6H3V5h6"/></svg>';
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function typeset(element = app) {
    if (window.MathJax?.typesetPromise) {
      window.MathJax.typesetClear?.([element]);
      window.MathJax.typesetPromise([element]).catch(() => {});
    }
  }

  function renderChapterNav() {
    chapterNav.innerHTML = data.chapters.map(chapter => `
      <a href="#/chapter/${chapter.id}" data-chapter-link="${chapter.id}">
        <span class="nav-number">${String(chapter.number).padStart(2, '0')}</span>
        <span>${escapeHTML(chapter.shortTitle)}</span>
      </a>`).join('');
  }

  function setActiveNavigation(route, chapterId) {
    document.querySelectorAll('[data-nav]').forEach(link => link.classList.toggle('active', link.dataset.nav === route));
    document.querySelectorAll('[data-chapter-link]').forEach(link => link.classList.toggle('active', link.dataset.chapterLink === chapterId));
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    scrim.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  function renderHome() {
    setActiveNavigation('home');
    const years = [...new Set(data.questions.map(question => question.year))].sort();
    app.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">GAOKAO · SOLID GEOMETRY</div>
          <h1>把空间关系，<br>看得更清楚。</h1>
          <p>以 ${years[0]}—${years.at(-1)} 年高考真题为线索，将立体几何拆解为八类核心题型。先读懂结构，再掌握方法，最后用真题检验。</p>
          <div class="hero-actions">
            <a class="primary-button" href="#/chapter/${data.chapters[0].id}">开始第一讲 ${arrowIcon()}</a>
            <a class="secondary-button" href="#/archive">按年份查找真题</a>
          </div>
        </div>
        <div class="hero-visual"><div id="hero-geometry"></div></div>
        <span class="hero-stamp">LECTURE NOTES · 2007—2024</span>
      </section>
      <div class="stats-row">
        <div class="stat"><strong>08</strong><span>核心题型 · 从结构到综合</span></div>
        <div class="stat"><strong>${String(data.questions.length).padStart(2, '0')}</strong><span>道来源可回查的真题典例</span></div>
        <div class="stat"><strong>100%</strong><span>几何图按坐标参数生成</span></div>
      </div>
      <section>
        <div class="section-heading">
          <div><span class="section-index">Contents / 目录</span><h2>八类题型，建立完整空间观</h2><p>每一讲均包含知识梳理、解题流程、易错提醒与真题精讲。</p></div>
        </div>
        <div class="chapter-grid">
          ${data.chapters.map(chapter => {
            const count = data.questions.filter(question => question.chapter === chapter.id).length;
            return `<a class="chapter-card" href="#/chapter/${chapter.id}">
              <span class="card-number">${String(chapter.number).padStart(2, '0')}</span>
              <span class="card-tag">${escapeHTML(chapter.english)}</span>
              <h3>${escapeHTML(chapter.title)}</h3>
              <p>${escapeHTML(chapter.summary)}</p>
              <div class="card-footer"><span>${count} 道真题精讲</span>${arrowIcon()}</div>
            </a>`;
          }).join('')}
        </div>
      </section>
      <section class="method-strip" aria-label="推荐学习路径">
        ${[
          ['01', '识体', '辨认柱、锥、台、球及其组合关系'],
          ['02', '译题', '把文字条件落到点、线、面与长度'],
          ['03', '定法', '几何论证优先，坐标向量兜底'],
          ['04', '复核', '检查定义、计算与图形是否一致']
        ].map(([number, title, text]) => `<div class="method-step"><small>STEP ${number}</small><h3>${title}</h3><p>${text}</p></div>`).join('')}
      </section>`;
    window.Geo.renderFigure(document.getElementById('hero-geometry'), { preset: 'cube', title: '正方体参数化线框图', view: { azimuth: 42, elevation: 24 } });
    document.title = '几何观象｜高考立体几何题型讲义';
  }

  function renderChapter(chapter) {
    if (!chapter) return renderNotFound();
    setActiveNavigation('', chapter.id);
    const questions = data.questions.filter(question => question.chapter === chapter.id);
    app.innerHTML = `
      <header class="chapter-header">
        <div class="eyebrow">TYPE ${String(chapter.number).padStart(2, '0')} · ${escapeHTML(chapter.english)}</div>
        <h1>${escapeHTML(chapter.title)}</h1>
        <p>${escapeHTML(chapter.description)}</p>
        <div class="chapter-meta">${chapter.tags.map(tag => `<span class="meta-chip">${escapeHTML(tag)}</span>`).join('')}<span class="meta-chip">${questions.length} 道典例</span></div>
      </header>
      <div class="chapter-layout">
        <section class="knowledge-card">
          <div class="knowledge-intro">
            <div>
              <div class="eyebrow">01 · 方法讲解</div>
              <h2>先掌握这些核心结论</h2>
              <ul class="knowledge-list">${chapter.knowledge.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
              <div class="formula-box">${escapeHTML(chapter.formula)}</div>
            </div>
            <div class="diagram-panel">
              <div data-chapter-figure="${chapter.id}"></div>
              <p class="figure-caption">${escapeHTML(chapter.figureCaption || '示意图由三维坐标投影生成，点线连接关系与标注可逐项复核。')}</p>
            </div>
          </div>
        </section>
        <section class="process-card">
          <div class="eyebrow">02 · 解题流程</div>
          <h2>把方法变成稳定的四个步骤</h2>
          <ol class="process-list">${chapter.flow.map(step => `<li><strong>${escapeHTML(step.title)}</strong><span>${escapeHTML(step.text)}</span></li>`).join('')}</ol>
        </section>
        <aside class="pitfall"><strong>易错提醒</strong><p>${escapeHTML(chapter.pitfall)}</p></aside>
        ${chapter.lab ? sectionLabMarkup() : ''}
      </div>
      <section class="question-section">
        <div class="section-heading"><div><span class="section-index">03 · Past Exam Questions</span><h2>真题精讲</h2><p>先独立作答，再展开解析；点击出处可回查原题页面。</p></div><span class="question-count">本章 ${questions.length} 题</span></div>
        <div>${questions.length ? questions.map(questionTemplate).join('') : '<div class="empty-state">本章真题正在复核，暂未上线。</div>'}</div>
      </section>`;
    const figureContainer = app.querySelector('[data-chapter-figure]');
    window.Geo.renderFigure(figureContainer, chapter.figure);
    if (chapter.lab) {
      const demo = window.Geo.mountSectionDemo(document.getElementById('section-demo'), {
        input: document.getElementById('section-range'),
        button: document.getElementById('section-play'),
        readout: document.getElementById('section-readout'),
        status: document.getElementById('section-status')
      });
      activeCleanup = () => demo.stop();
    }
    document.title = `${chapter.title}｜几何观象`;
  }

  function sectionLabMarkup() {
    return `<section class="section-lab">
      <div class="section-lab-header"><div><div class="eyebrow">INTERACTIVE · 截面实验</div><h2>一个平面，如何截出三角形与六边形？</h2><p>单位正方体 \\(ABCD-A_1B_1C_1D_1\\)，截面为 \\(x+y+z=t\\)。拖动滑块或播放演示，观察截面变化。</p></div></div>
      <div class="lab-layout">
        <div id="section-demo"></div>
        <div class="lab-controls">
          <label for="section-range">截面参数 \\(t\\)，取值范围 \\(0&lt;t&lt;3\\)</label>
          <input id="section-range" type="range" min="0.05" max="2.95" step="0.01" value="1.50">
          <div class="lab-readout" id="section-readout">t = 1.50</div>
          <button class="primary-button" id="section-play" aria-pressed="false">播放演示</button>
          <div class="lab-status" id="section-status"></div>
          <div class="lab-check">运行校验：截面顶点须位于正方体棱上。<br>二次校验：所有顶点须满足同一平面方程，并按凸多边形顺序连接。</div>
        </div>
      </div>
    </section>`;
  }

  function questionTemplate(question) {
    const chapter = data.chapters.find(item => item.id === question.chapter);
    return `<article class="question-card" id="question-${question.id}" data-question-card="${question.id}">
      <div class="question-topline">
        <div class="question-source"><span class="year-badge">${question.year}</span><span>${escapeHTML(question.paper)} · 第 ${escapeHTML(question.number)} 题</span></div>
        <span class="question-type">${escapeHTML(question.subtype)}</span>
      </div>
      <div class="question-body">
        <div class="question-statement">${question.statement.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div>
        ${question.options?.length ? `<div class="options-grid">${question.options.map((option, index) => `<div class="option">${String.fromCharCode(65 + index)}. ${escapeHTML(option)}</div>`).join('')}</div>` : ''}
        ${question.figure ? `<figure class="question-figure"><div data-question-figure="${question.id}"></div><figcaption class="figure-caption">${escapeHTML(question.figureCaption || '根据题干条件绘制的示意图，非等比例作图；几何关系以题目文字为准。')}</figcaption></figure>` : ''}
        <div class="question-actions">
          <button class="solution-toggle" data-solution-toggle="${question.id}" aria-expanded="false" aria-controls="solution-${question.id}"><span>展开解析</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></button>
          <a class="source-link" href="${safeUrl(question.source.url)}" target="_blank" rel="noopener noreferrer">原题出处：${escapeHTML(question.source.title)} ${externalIcon()}</a>
        </div>
      </div>
      <div class="solution" id="solution-${question.id}">
        <h3>思路与解答</h3>
        <ol class="solution-steps">${question.solution.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol>
        <p class="answer-line"><strong>结论：</strong>${escapeHTML(question.answer)}</p>
        <p class="verification-note">内容归属：${escapeHTML(chapter.title)}。题干、题号、答案与来源已核对；配图仅还原题设中的空间关系。</p>
      </div>
    </article>`;
  }

  function renderFigures(container = app) {
    container.querySelectorAll('[data-question-figure]').forEach(element => {
      const question = data.questions.find(item => item.id === element.dataset.questionFigure);
      if (question?.figure) window.Geo.renderFigure(element, question.figure);
    });
  }

  function filteredQuestions() {
    const query = archiveState.query.trim().toLowerCase();
    return data.questions.filter(question => {
      if (archiveState.year !== 'all' && String(question.year) !== archiveState.year) return false;
      if (archiveState.chapter !== 'all' && question.chapter !== archiveState.chapter) return false;
      if (!query) return true;
      const chapter = data.chapters.find(item => item.id === question.chapter);
      const haystack = [question.year, question.paper, question.number, question.subtype, chapter?.title, ...question.statement, ...(question.options || [])].join(' ').toLowerCase();
      return haystack.includes(query);
    }).sort((a, b) => b.year - a.year || a.id.localeCompare(b.id));
  }

  function renderArchive() {
    setActiveNavigation('archive');
    const years = [...new Set(data.questions.map(question => question.year))].sort((a, b) => b - a);
    app.innerHTML = `
      <header class="archive-header"><div class="eyebrow">PAST EXAM ARCHIVE</div><h1>真题档案</h1><p>按年份、题型或关键词定位典例。本站收录的是按讲编排的代表题，不宣称穷尽所有试卷；题目出处均随题给出。</p></header>
      <section class="filter-panel" aria-label="真题筛选">
        <div class="filter-field"><label for="year-filter">年份</label><select id="year-filter"><option value="all">全部年份</option>${years.map(year => `<option value="${year}">${year} 年</option>`).join('')}</select></div>
        <div class="filter-field"><label for="type-filter">题型</label><select id="type-filter"><option value="all">全部题型</option>${data.chapters.map(chapter => `<option value="${chapter.id}">${escapeHTML(chapter.shortTitle)}</option>`).join('')}</select></div>
        <div class="filter-field"><label for="archive-query">关键词</label><input id="archive-query" type="search" placeholder="如：外接球、二面角、体积"></div>
        <button class="filter-reset" id="filter-reset">重置筛选</button>
      </section>
      <div class="archive-summary" id="archive-summary"></div>
      <div id="archive-results"></div>`;
    const yearFilter = document.getElementById('year-filter');
    const typeFilter = document.getElementById('type-filter');
    const query = document.getElementById('archive-query');
    yearFilter.value = archiveState.year;
    typeFilter.value = archiveState.chapter;
    query.value = archiveState.query;
    yearFilter.addEventListener('change', () => { archiveState.year = yearFilter.value; updateArchiveResults(); });
    typeFilter.addEventListener('change', () => { archiveState.chapter = typeFilter.value; updateArchiveResults(); });
    query.addEventListener('input', () => { archiveState.query = query.value; updateArchiveResults(); });
    document.getElementById('filter-reset').addEventListener('click', () => {
      archiveState.year = 'all'; archiveState.chapter = 'all'; archiveState.query = '';
      yearFilter.value = 'all'; typeFilter.value = 'all'; query.value = ''; searchInput.value = '';
      updateArchiveResults();
    });
    updateArchiveResults();
    document.title = '真题档案｜几何观象';
  }

  function updateArchiveResults() {
    const results = document.getElementById('archive-results');
    if (!results) return;
    const questions = filteredQuestions();
    document.getElementById('archive-summary').textContent = `找到 ${questions.length} 道符合条件的真题`;
    results.innerHTML = questions.length ? questions.map(questionTemplate).join('') : '<div class="empty-state">没有找到匹配的真题，请更换年份、题型或关键词。</div>';
    renderFigures(results);
    typeset(results);
  }

  function renderMethod() {
    setActiveNavigation('method');
    app.innerHTML = `
      <header class="method-header"><div class="eyebrow">METHOD OVERVIEW</div><h1>方法总览</h1><p>立体几何的核心不是背模型，而是完成三次翻译：把图形翻译为关系，把关系翻译为定理或坐标，再把计算结果翻译回几何结论。</p></header>
      <div class="method-table"><table><thead><tr><th>题型</th><th>优先识别</th><th>核心方法</th><th>复核重点</th></tr></thead><tbody>
        ${data.chapters.map(chapter => `<tr><td><a class="text-link" href="#/chapter/${chapter.id}">${escapeHTML(chapter.shortTitle)}</a></td><td>${escapeHTML(chapter.method.identify)}</td><td>${escapeHTML(chapter.method.solve)}</td><td>${escapeHTML(chapter.method.check)}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="principle-grid">
        <div class="principle-card"><small>01 / GEOMETRY</small><h3>综合几何法</h3><p>适合结构清晰、辅助线自然的题。关键是把异面、线面、面面问题转化到同一平面内。</p></div>
        <div class="principle-card"><small>02 / VECTOR</small><h3>空间向量法</h3><p>适合存在两两垂直直线或可建立直角坐标系的题。方向向量、法向量与角公式必须一一对应。</p></div>
        <div class="principle-card"><small>03 / CHECK</small><h3>双重检验</h3><p>计算后检查角的范围、余弦符号、距离非负与数量级；图形检查点线面关系，不用视觉猜测代替证明。</p></div>
      </div>`;
    document.title = '方法总览｜几何观象';
  }

  function renderNotFound() {
    setActiveNavigation('');
    app.innerHTML = '<div class="empty-state"><h1>没有找到这一页</h1><p>目录可能已调整，请返回学习首页。</p><a class="primary-button" href="#/">返回首页</a></div>';
  }

  function route() {
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    closeSidebar();
    const path = location.hash.replace(/^#/, '') || '/';
    const parts = path.split('/').filter(Boolean);
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (parts.length === 0) renderHome();
    else if (parts[0] === 'chapter') renderChapter(data.chapters.find(chapter => chapter.id === parts[1]));
    else if (parts[0] === 'archive') renderArchive();
    else if (parts[0] === 'method') renderMethod();
    else renderNotFound();
    renderFigures();
    typeset();
  }

  app.addEventListener('click', event => {
    const button = event.target.closest('[data-solution-toggle]');
    if (!button) return;
    const solution = document.getElementById(`solution-${button.dataset.solutionToggle}`);
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? '收起解析' : '展开解析';
    solution.classList.toggle('open', open);
    if (open) typeset(solution);
  });

  menuButton.addEventListener('click', () => {
    const open = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });
  scrim.addEventListener('click', closeSidebar);
  document.getElementById('print-button').addEventListener('click', () => window.print());

  function performGlobalSearch() {
    archiveState.query = searchInput.value;
    archiveState.year = 'all';
    archiveState.chapter = 'all';
    if (location.hash !== '#/archive') location.hash = '#/archive';
    else renderArchive();
  }

  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') performGlobalSearch();
    if (event.key === 'Escape') { searchInput.value = ''; searchInput.blur(); }
  });
  document.querySelector('.search-box').addEventListener('click', () => {
    if (window.innerWidth <= 600) {
      document.querySelector('.search-box').classList.add('mobile-open');
      searchInput.focus();
    }
  });
  searchInput.addEventListener('blur', () => {
    if (!searchInput.value) document.querySelector('.search-box')?.classList.remove('mobile-open');
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      event.preventDefault();
      document.querySelector('.search-box').classList.add('mobile-open');
      searchInput.focus();
    }
    if (event.key === 'Escape') closeSidebar();
  });

  renderChapterNav();
  window.addEventListener('hashchange', route);
  route();
})();
