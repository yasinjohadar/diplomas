/* ============================================================
   AI-Powered Software Engineering — Interactions
   Reads STAGES / MODULES / TECH_STACK / PLATFORMS / LEVELS from data.js
============================================================ */
(() => {
  'use strict';

  /* ---------------- Helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const icon = (name, cls = '') => `<i data-lucide="${name}"${cls ? ` class="${cls}"` : ''}></i>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const refreshIcons = () => { if (window.lucide) window.lucide.createIcons(); };
  const fmt = (n) => String(n);

  /* Arabic/English normalisation with index map (for highlighting) */
  const DIACRITICS = /[ً-ٰٟـ]/;
  function normMap(str) {
    let out = '';
    const map = [];
    for (let i = 0; i < str.length; i++) {
      let c = str[i];
      if (DIACRITICS.test(c)) continue;
      c = c.toLowerCase();
      if ('أإآٱ'.includes(c)) c = 'ا';
      else if (c === 'ى' || c === 'ئ') c = 'ي';
      else if (c === 'ة') c = 'ه';
      else if (c === 'ؤ') c = 'و';
      out += c;
      map.push(i);
    }
    return { out, map };
  }
  const norm = (s) => normMap(s).out.replace(/\s+/g, ' ').trim();

  /* ---------------- Data model ---------------- */
  const lessonIndex = new Map();
  const modules = MODULES.map((m) => {
    const id = `m${pad(m.n)}`;
    const mod = { ...m, id };
    mod.units = m.units.map((u, ui) => {
      const uid = `${id}-u${pad(ui + 1)}`;
      const unit = { ...u, id: uid, n: ui + 1, module: mod };
      unit.lessons = u.lessons.map(([en, ar], li) => {
        const lesson = { id: `${uid}-l${pad(li + 1)}`, en, ar, n: li + 1, unit, module: mod };
        lesson._s = norm(`${ar} ${en}`);
        lessonIndex.set(lesson.id, lesson);
        return lesson;
      });
      unit._s = norm([u.ar, u.en, u.practical, u.ai, u.outcome].join(' '));
      return unit;
    });
    mod._s = norm([m.ar, m.en, m.desc, ...m.objectives, ...m.exercises, ...m.outcomes, ...m.ai, ...m.tech].join(' '));
    mod.lessonCount = mod.units.reduce((a, u) => a + u.lessons.length, 0);
    return mod;
  });
  const moduleById = new Map(modules.map((m) => [m.id, m]));
  const moduleByNum = new Map(modules.map((m) => [m.n, m]));
  const totals = {
    stages: STAGES.length,
    modules: modules.length,
    units: modules.reduce((a, m) => a + m.units.length, 0),
    lessons: lessonIndex.size,
    hours: modules.reduce((a, m) => a + (m.hours || 0), 0),
    exercises: modules.reduce((a, m) => a + m.units.length + m.exercises.length, 0)
  };
  const allTech = [...new Set(modules.flatMap((m) => m.tech))].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

  /* ---------------- State ---------------- */
  const STORE_KEY = 'cs-aise-progress-v4';
  const state = {
    q: '',
    stage: 'all',
    level: 'all',
    tech: 'all',
    platforms: new Set(),
    openModules: new Set(),
    openUnits: new Set(),
    done: loadProgress(),
    view: null,
    drawerLesson: null,
    drawerOpener: null
  };

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw.filter((id) => lessonIndex.has(id)) : []);
    } catch { return new Set(); }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...state.done])); } catch { /* storage unavailable */ }
  }

  /* ---------------- Search & filter ---------------- */
  function passesFilters(m) {
    if (state.stage !== 'all' && m.stage !== Number(state.stage)) return false;
    if (state.level !== 'all' && m.level !== state.level) return false;
    if (state.tech !== 'all' && !m.tech.includes(state.tech)) return false;
    if (state.platforms.size && !m.platforms.some((p) => state.platforms.has(p))) return false;
    return true;
  }

  function computeView() {
    const q = state.q;
    const view = { visible: new Set(), autoModules: new Set(), autoUnits: new Set(), matchedLessons: new Set() };
    modules.forEach((m) => {
      if (!passesFilters(m)) return;
      if (!q) { view.visible.add(m.id); return; }
      const mHit = m._s.includes(q);
      let unitHit = false;
      m.units.forEach((u) => {
        const hits = u.lessons.filter((l) => l._s.includes(q));
        hits.forEach((l) => view.matchedLessons.add(l.id));
        if (hits.length || u._s.includes(q)) { view.autoUnits.add(u.id); unitHit = true; }
      });
      if (mHit || unitHit) { view.visible.add(m.id); view.autoModules.add(m.id); }
    });
    state.view = view;
    return view;
  }

  /* Highlight query inside original text */
  function hl(text) {
    const q = state.q;
    if (!q) return esc(text);
    const { out, map } = normMap(text);
    const ranges = [];
    let pos = out.indexOf(q);
    while (pos !== -1) {
      ranges.push([map[pos], map[pos + q.length - 1] + 1]);
      pos = out.indexOf(q, pos + q.length);
    }
    if (!ranges.length) return esc(text);
    let html = '';
    let last = 0;
    ranges.forEach(([s, e]) => { html += esc(text.slice(last, s)) + '<mark>' + esc(text.slice(s, e)) + '</mark>'; last = e; });
    return html + esc(text.slice(last));
  }

  /* ---------------- Progress ---------------- */
  function unitProgress(u) {
    const done = u.lessons.filter((l) => state.done.has(l.id)).length;
    return { done, total: u.lessons.length };
  }
  function moduleProgress(m) {
    const done = m.units.reduce((a, u) => a + unitProgress(u).done, 0);
    return { done, total: m.lessonCount, pct: Math.round((done / m.lessonCount) * 100) };
  }
  function statusOf(p) {
    if (p.pct === 100) return { text: 'مكتمل', cls: 'complete' };
    if (p.done > 0) return { text: 'قيد التقدم', cls: 'progress' };
    return { text: 'لم يبدأ', cls: 'none' };
  }

  /* ---------------- Static renders ---------------- */
  function statCard(iconName, value, ar, en) {
    return `<div class="stat"><span class="stat-icon">${icon(iconName)}</span>
      <span class="stat-value">${value}</span>
      <span class="stat-label">${ar}</span><span class="stat-en" lang="en" dir="ltr">${en}</span></div>`;
  }

  function renderStats() {
    const platformsCount = ['web', 'mobile', 'desktop'].length;
    $('#heroStats').innerHTML =
      statCard('route', fmt(totals.stages), 'مراحل تعليمية', 'Learning Stages') +
      statCard('layers', fmt(totals.modules), 'محاور رئيسية', `Core Modules · ${totals.units} units`) +
      statCard('book-open', `${fmt(totals.lessons)}`, 'موضوعاً تعليمياً', 'Learning Topics') +
      statCard('app-window', fmt(platformsCount), 'منصات تطوير', 'Web · Mobile · Desktop');

    $('#overviewStats').innerHTML =
      statCard('layout-grid', fmt(totals.units), 'وحدة تعليمية', 'Learning Units') +
      statCard('list-checks', fmt(totals.lessons), 'درساً', 'Lessons') +
      statCard('clock', fmt(totals.hours), 'ساعة تعلّم تقديرية', 'Estimated Hours') +
      statCard('hammer', fmt(totals.exercises), 'تمريناً ومشروعاً عملياً', 'Practical Exercises');
  }

  function renderRoadmap() {
    $('#roadmap').innerHTML = STAGES.map((s) => {
      const mods = modules.filter((m) => m.stage === s.n);
      return `<li class="stage" data-stage="${s.n}">
        <button type="button" class="stage-btn" aria-expanded="false" aria-controls="stage-${s.n}-details">
          <span class="stage-top"><span class="stage-num">${s.n}</span><span class="stage-icon">${icon(s.icon)}</span></span>
          <span class="stage-h">${esc(s.ar)}</span>
          <span class="en" lang="en" dir="ltr">${esc(s.en)}</span>
          <span class="stage-desc">${esc(s.desc)}</span>
          <span class="stage-more">التفاصيل ${icon('chevron-down')}</span>
        </button>
        <div class="stage-details" id="stage-${s.n}-details" hidden>
          <h4>أهداف المرحلة</h4>
          <ul>${s.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
          <h4>مخرجات التعلّم</h4>
          <ul>${s.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
          <h4>المحاور المرتبطة</h4>
          <div class="stage-modules">${mods.map((m) => `<a href="#${m.id}" data-goto="${m.id}" title="${esc(m.en)}">${pad(m.n)} · ${esc(m.ar)}</a>`).join('')}</div>
        </div>
      </li>`;
    }).join('');
  }

  function renderFilters() {
    $('#filterStage').innerHTML = `<option value="all">كل المراحل</option>` +
      STAGES.map((s) => `<option value="${s.n}">المرحلة ${s.n}: ${esc(s.ar)}</option>`).join('');
    $('#filterLevel').innerHTML = `<option value="all">كل المستويات</option>` +
      Object.entries(LEVELS).map(([k, v]) => `<option value="${k}">${v.ar} · ${v.en}</option>`).join('');
    $('#filterTech').innerHTML = `<option value="all">كل التقنيات</option>` +
      allTech.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
    $('#platformChips').innerHTML = Object.entries(PLATFORMS).map(([k, v]) =>
      `<button type="button" class="chip" data-platform="${k}" aria-pressed="false">${esc(v.ar)} <span lang="en" dir="ltr" class="muted">${esc(v.en)}</span></button>`).join('');
  }

  function renderStack() {
    $('#stackGrid').innerHTML = TECH_STACK.map((g) => `
      <div class="stack-card">
        <header><span>${icon(g.icon)}</span><span><h3>${esc(g.ar)}</h3><span class="en" lang="en" dir="ltr">${esc(g.en)}</span></span></header>
        <div class="stack-items">${g.items.map((t) => `<button type="button" data-tech="${esc(t)}" title="عرض المحاور التي تستخدم ${esc(t)}">${esc(t)}</button>`).join('')}</div>
      </div>`).join('');
  }

  function renderCapstone() {
    const capstone = modules.find((m) => m.stage === STAGES[STAGES.length - 1].n);
    const items = capstone ? capstone.units.flatMap((u) => u.lessons) : [];
    $('#capstoneReqs').innerHTML = items.map((l) =>
      `<li><span><strong>${esc(l.ar)}</strong><span lang="en">${esc(l.en)}</span></span></li>`).join('');
  }

  /* ---------------- Curriculum explorer (accordion) ---------------- */
  function lessonHTML(l) {
    const done = state.done.has(l.id);
    const match = state.view && state.view.matchedLessons.has(l.id);
    return `<li class="topic${done ? ' done' : ''}${match ? ' match' : ''}" data-lesson="${l.id}">
      <span class="topic-num" aria-hidden="true">${pad(l.n)}</span>
      <button type="button" class="topic-main" data-open="${l.id}" aria-haspopup="dialog" title="عرض تفاصيل الدرس">
        <span class="topic-ar">${hl(l.ar)}</span>
        <span class="topic-en" lang="en" dir="ltr">${hl(l.en)}</span>
      </button>
      <input type="checkbox" class="topic-check" data-check="${l.id}"${done ? ' checked' : ''} aria-label="تحديد «${esc(l.ar)}» كمكتمل" title="تحديد كمكتمل">
    </li>`;
  }

  function unitHTML(u) {
    const open = state.openUnits.has(u.id);
    const p = unitProgress(u);
    return `<div class="unit${open ? ' open' : ''}${p.done === p.total ? ' complete' : ''}" data-unit="${u.id}">
      <h4 class="unit-h"><button type="button" class="unit-head" data-toggle-unit="${u.id}" aria-expanded="${open}" aria-controls="${u.id}-body">
        <span class="unit-num">${u.module.n}.${u.n}</span>
        <span class="unit-title"><strong>${hl(u.ar)}</strong><span class="en" lang="en" dir="ltr">${hl(u.en)}</span></span>
        <span class="unit-count" data-unit-count="${u.id}">${p.done}/${p.total}</span>
        ${icon('chevron-down', 'chev')}
      </button></h4>
      <div class="panel" id="${u.id}-body"><div class="panel-inner"><div class="unit-body">
        <ol class="topics">${u.lessons.map(lessonHTML).join('')}</ol>
        <div class="unit-practical">
          <div class="p-ex">${icon('hammer')}<span><strong>التمرين العملي:</strong> ${hl(u.practical)}</span></div>
          <div class="p-ai">${icon('sparkles')}<span><strong>تطبيق الذكاء الاصطناعي:</strong> ${hl(u.ai)}</span></div>
        </div>
      </div></div></div>
    </div>`;
  }

  function listBox(title, iconName, items, cls = '') {
    return `<div class="info-box ${cls}"><h4>${icon(iconName)} ${title}</h4><ul>${items.map((i) => `<li>${hl(i)}</li>`).join('')}</ul></div>`;
  }

  function moduleHTML(m) {
    const open = state.openModules.has(m.id);
    const p = moduleProgress(m);
    const level = LEVELS[m.level];
    const prereq = m.prereq.map((n) => moduleByNum.get(n)).filter(Boolean);
    return `<article class="module${open ? ' open' : ''}${p.pct === 100 ? ' complete' : ''}" id="${m.id}" data-module="${m.id}">
      <h3 class="module-h"><button type="button" class="module-head" data-toggle-module="${m.id}" aria-expanded="${open}" aria-controls="${m.id}-body">
        <span class="module-num">${pad(m.n)}</span>
        <span class="module-title">
          <span class="t">${hl(m.ar)}</span>
          <span class="en" lang="en" dir="ltr">${hl(m.en)}</span>
          <span class="module-sub">
            <span>${m.units.length} وحدات</span><span>${m.lessonCount} درساً</span><span>${m.hours} ساعة</span>
            <span class="pct" data-module-pct="${m.id}">${p.done ? `${statusOf(p).text} ${p.pct}%` : ''}</span>
          </span>
        </span>
        ${icon('chevron-down', 'chev')}
        <span class="module-bar" aria-hidden="true"><span data-module-bar="${m.id}" style="width:${p.pct}%"></span></span>
      </button></h3>
      <div class="panel" id="${m.id}-body"><div class="panel-inner"><div class="module-body">
        <p class="module-desc">${hl(m.desc)}</p>
        <div class="module-tags">
          <span class="tag stage-tag">المرحلة ${m.stage}</span>
          <span class="tag level-${m.level}">${level.ar} · <span lang="en">${level.en}</span></span>
          ${m.platforms.map((k) => `<span class="tag">${esc(PLATFORMS[k].ar)}</span>`).join('')}
          <span class="tag">المتطلبات: ${prereq.length ? prereq.map((pm) => `<a href="#${pm.id}" data-goto="${pm.id}" title="${esc(pm.ar)}">${pad(pm.n)}</a>`).join('، ') : 'لا يوجد'}</span>
        </div>
        <details class="module-more">
          <summary>${icon('target')} الأهداف والتمارين والمخرجات وتطبيقات الذكاء الاصطناعي ${icon('chevron-down', 'chev')}</summary>
          <div class="module-more-body">
            <div class="info-grid">
              ${listBox('أهداف التعلّم', 'target', m.objectives)}
              ${listBox('التمارين العملية', 'hammer', m.exercises)}
              ${listBox('المخرجات المتوقعة', 'badge-check', m.outcomes)}
              ${listBox('تطبيقات الذكاء الاصطناعي', 'sparkles', m.ai, 'ai')}
            </div>
            <div class="tech-line">${icon('cpu')} التقنيات: <span class="tech-list">${m.tech.map((t) => `<button type="button" data-tech="${esc(t)}" title="تصفية حسب ${esc(t)}">${esc(t)}</button>`).join('')}</span></div>
          </div>
        </details>
        <h4 class="units-title">${icon('layers')} الوحدات والدروس</h4>
        <div class="units">${m.units.map(unitHTML).join('')}</div>
      </div></div></div>
    </article>`;
  }

  function renderModules() {
    const view = computeView();
    const list = modules.filter((m) => view.visible.has(m.id));
    $('#modules').innerHTML = STAGES.map((s) => {
      const mods = list.filter((m) => m.stage === s.n);
      if (!mods.length) return '';
      return `<section class="stage-group" data-stage="${s.n}" aria-labelledby="sg-${s.n}">
        <header class="stage-group-head"><span class="sg-num">${s.n}</span>
          <div><h3 id="sg-${s.n}">${esc(s.ar)}</h3><span class="en" lang="en" dir="ltr">Stage ${s.n} · ${esc(s.en)}</span></div>
        </header>
        ${mods.map(moduleHTML).join('')}
      </section>`;
    }).join('');
    $('#emptyState').hidden = list.length > 0;
    const lessonsInView = list.reduce((a, m) => a + m.lessonCount, 0);
    $('#resultCount').textContent = state.q
      ? `${list.length} محور · ${view.matchedLessons.size} درس مطابق لـ «${$('#searchInput').value.trim()}»`
      : `${list.length} من ${modules.length} محاور · ${lessonsInView} درساً`;
    updateFilterBadge();
    refreshIcons();
  }

  function setOpen(el, open) {
    if (!el) return;
    el.classList.toggle('open', open);
    const btn = el.querySelector('.module-head, .unit-head');
    if (btn) btn.setAttribute('aria-expanded', String(open));
  }
  function toggleModule(id, force) {
    const open = typeof force === 'boolean' ? force : !state.openModules.has(id);
    if (open) state.openModules.add(id); else state.openModules.delete(id);
    setOpen(document.getElementById(id), open);
  }
  function toggleUnit(id, force) {
    const open = typeof force === 'boolean' ? force : !state.openUnits.has(id);
    if (open) state.openUnits.add(id); else state.openUnits.delete(id);
    setOpen($(`[data-unit="${id}"]`), open);
  }

  function updateFilterBadge() {
    const n = (state.stage !== 'all') + (state.level !== 'all') + (state.tech !== 'all') + state.platforms.size;
    const badge = $('#filterBadge');
    badge.hidden = n === 0;
    badge.textContent = String(n);
  }

  function updateOverallProgress() {
    const done = state.done.size;
    const total = totals.lessons;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const completeModules = modules.filter((m) => moduleProgress(m).pct === 100).length;
    $('#progressPercent').textContent = `${pct}%`;
    $('#progressCount').textContent = `${done} من ${total} درساً`;
    $('#progressModules').textContent = `${completeModules} من ${modules.length} محاور مكتملة`;
    $('#progressBar').style.width = `${pct}%`;
    $('#progressRing').setAttribute('aria-valuenow', String(pct));
  }

  function updateLessonProgress(lesson) {
    const done = state.done.has(lesson.id);
    $$(`[data-lesson="${lesson.id}"]`).forEach((li) => {
      li.classList.toggle('done', done);
      const cb = $('.topic-check', li);
      if (cb) cb.checked = done;
    });
    const u = lesson.unit;
    const up = unitProgress(u);
    const uc = $(`[data-unit-count="${u.id}"]`);
    if (uc) uc.textContent = `${up.done}/${up.total}`;
    const unitEl = $(`[data-unit="${u.id}"]`);
    if (unitEl) unitEl.classList.toggle('complete', up.done === up.total);

    const m = lesson.module;
    const mp = moduleProgress(m);
    const bar = $(`[data-module-bar="${m.id}"]`);
    if (bar) bar.style.width = `${mp.pct}%`;
    const pctEl = $(`[data-module-pct="${m.id}"]`);
    if (pctEl) pctEl.textContent = mp.done ? `${statusOf(mp).text} ${mp.pct}%` : '';
    const modEl = document.getElementById(m.id);
    if (modEl) modEl.classList.toggle('complete', mp.pct === 100);
    updateOverallProgress();
    if (state.drawerLesson === lesson.id) updateDrawerButton();
  }

  function toggleLesson(id, force) {
    const lesson = lessonIndex.get(id);
    if (!lesson) return;
    const next = typeof force === 'boolean' ? force : !state.done.has(id);
    if (next) state.done.add(id); else state.done.delete(id);
    saveProgress();
    updateLessonProgress(lesson);
  }

  function gotoModule(id) {
    if (!moduleById.has(id)) return;
    closeMobileMenus();
    if (!state.view.visible.has(id)) resetFilters();
    toggleModule(id, true);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      const head = $('.module-head', el);
      if (head) head.focus({ preventScroll: true });
    }
    history.replaceState(null, '', `#${id}`);
  }

  function resetFilters(render = true) {
    state.q = ''; state.stage = 'all'; state.level = 'all'; state.tech = 'all'; state.platforms.clear();
    $('#searchInput').value = '';
    $('#filterStage').value = 'all';
    $('#filterLevel').value = 'all';
    $('#filterTech').value = 'all';
    $$('#platformChips .chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    if (render) renderModules();
  }

  function setTechFilter(tech) {
    if (!allTech.includes(tech)) return;
    state.tech = tech;
    $('#filterTech').value = tech;
    renderModules();
    document.getElementById('curriculum').scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast(`عرض المحاور التي تستخدم ${tech}`);
  }

  /* ---------------- Lesson drawer ---------------- */
  function lessonDetails(l) {
    const u = l.unit;
    const m = l.module;
    const prevLesson = u.lessons[l.n - 2];
    const prereqModules = m.prereq.map((n) => moduleByNum.get(n)).filter(Boolean);
    return {
      description: `يتناول هذا الدرس موضوع «${l.ar}» (${l.en}) ضمن وحدة «${u.ar}» في محور «${m.ar}»، ويُدرَّس بأسلوب تطبيقي يربط المفهوم بالتمرين العملي للوحدة وبطرق توظيف الذكاء الاصطناعي فيه.`,
      objectives: [
        `فهم «${l.ar}» (${l.en}) ومتى ولماذا يُستخدم.`,
        `تطبيق «${l.ar}» عملياً ضمن تمرين وحدة «${u.ar}».`,
        `استخدام الذكاء الاصطناعي لتسريع تعلّم الموضوع ثم التحقق من صحة مخرجاته.`
      ],
      outcomes: [u.outcome, `يشرح «${l.ar}» بكلماته ويطبّقه في مشروع حقيقي.`],
      prevLesson,
      prereqModules
    };
  }

  function openDrawer(id, opener) {
    const l = lessonIndex.get(id);
    if (!l) return;
    const d = lessonDetails(l);
    const u = l.unit;
    const m = l.module;
    state.drawerLesson = id;
    if (opener) state.drawerOpener = opener;

    $('#drawerCrumb').textContent = `المحور ${pad(m.n)} · ${m.ar} ← الوحدة ${m.n}.${u.n} · ${u.ar}`;
    $('#drawerTitle').textContent = l.ar;
    $('#drawerEn').textContent = l.en;
    $('#drawerBody').innerHTML = `
      <section class="d-sec"><h3>${icon('file-text')} الوصف</h3><p>${esc(d.description)}</p></section>
      <section class="d-sec"><h3>${icon('target')} أهداف الدرس</h3><ul>${d.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
      <section class="d-sec"><h3>${icon('network')} المفاهيم الرئيسية في الوحدة</h3>
        <div class="concepts">${u.lessons.map((x) => `<button type="button" data-drawer-lesson="${x.id}" class="${x.id === id ? 'current' : ''}"${x.id === id ? ' aria-current="true"' : ''} title="${esc(x.en)}">${esc(x.ar)}</button>`).join('')}</div>
      </section>
      <section class="d-sec ex"><h3>${icon('hammer')} التمرين العملي</h3><p>${esc(u.practical)}</p></section>
      <section class="d-sec ai"><h3>${icon('sparkles')} تطبيق الذكاء الاصطناعي</h3><p>${esc(u.ai)}</p></section>
      <section class="d-sec"><h3>${icon('badge-check')} المخرجات المتوقعة</h3><ul>${d.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
      <section class="d-sec prereq-list"><h3>${icon('git-branch')} المتطلبات المسبقة</h3>
        <ul>
          ${d.prevLesson ? `<li>الدرس السابق: <a href="#" data-drawer-lesson="${d.prevLesson.id}">${esc(d.prevLesson.ar)}</a></li>` : ''}
          ${d.prereqModules.length ? `<li>المحاور: ${d.prereqModules.map((pm) => `<a href="#${pm.id}" data-goto="${pm.id}">${pad(pm.n)} · ${esc(pm.ar)}</a>`).join('، ')}</li>` : ''}
          ${!d.prevLesson && !d.prereqModules.length ? '<li>لا توجد متطلبات مسبقة — يمكن البدء مباشرة.</li>' : ''}
        </ul>
      </section>
      <section class="d-sec"><h3>${icon('info')} معلومات</h3>
        <ul><li>المرحلة ${m.stage}: ${esc(STAGES.find((s) => s.n === m.stage).ar)}</li><li>المستوى: ${LEVELS[m.level].ar}</li><li>ساعات المحور التقديرية: ${m.hours}</li></ul>
      </section>`;
    updateDrawerButton();

    $('#drawerBackdrop').hidden = false;
    const drawer = $('#lessonDrawer');
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    refreshIcons();
    $('#drawerBody').scrollTop = 0;
    drawer.focus();
  }

  function updateDrawerButton() {
    const btn = $('#drawerComplete');
    const done = state.done.has(state.drawerLesson);
    btn.classList.toggle('is-done', done);
    btn.innerHTML = done ? `${icon('check-circle')} مكتمل — إلغاء التحديد` : `${icon('circle')} تحديد كمكتمل`;
    refreshIcons();
  }

  function closeDrawer() {
    if ($('#lessonDrawer').hidden) return;
    $('#lessonDrawer').hidden = true;
    $('#drawerBackdrop').hidden = true;
    document.body.style.overflow = '';
    state.drawerLesson = null;
    const opener = state.drawerOpener;
    state.drawerOpener = null;
    if (opener && document.contains(opener)) opener.focus();
  }

  function trapFocus(e) {
    const drawer = $('#lessonDrawer');
    if (drawer.hidden || e.key !== 'Tab') return;
    const f = $$('button, a[href], input, [tabindex]:not([tabindex="-1"])', drawer).filter((el) => !el.hidden && el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === drawer)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------- Utilities ---------------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    toast('تم نسخ العنوان');
  }
  const copyLesson = (id) => { const l = lessonIndex.get(id); if (l) copyText(`${l.ar} — ${l.en}`); };

  function exportJSON() {
    const data = {
      title: { ar: 'هندسة البرمجيات باستخدام الذكاء الاصطناعي', en: 'AI-Powered Software Engineering' },
      academy: 'CloudSoft Academy',
      exportedAt: new Date().toISOString(),
      totals,
      stages: STAGES.map((s) => ({ ...s, modules: modules.filter((m) => m.stage === s.n).map((m) => m.id) })),
      modules: modules.map((m) => ({
        id: m.id, number: m.n, titleAr: m.ar, titleEn: m.en, stage: m.stage, level: m.level, hours: m.hours,
        platforms: m.platforms, technologies: m.tech, description: m.desc, objectives: m.objectives,
        exercises: m.exercises, outcomes: m.outcomes, aiExamples: m.ai, prerequisites: m.prereq.map((n) => `m${pad(n)}`),
        units: m.units.map((u) => ({
          id: u.id, titleAr: u.ar, titleEn: u.en, practical: u.practical, aiApplication: u.ai, outcome: u.outcome,
          lessons: u.lessons.map((l) => ({ id: l.id, titleAr: l.ar, titleEn: l.en, completed: state.done.has(l.id) }))
        }))
      }))
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ai-powered-software-engineering-curriculum.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('تم تصدير المنهج بصيغة JSON');
  }

  function closeMobileMenus() {
    $('#mainNav').classList.remove('open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  }

  function setThemeIcon() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const btn = $('#themeToggle');
    btn.innerHTML = icon(dark ? 'sun' : 'moon');
    btn.setAttribute('aria-label', dark ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي');
    btn.title = btn.getAttribute('aria-label');
    refreshIcons();
  }

  /* ---------------- Events ---------------- */
  function bindEvents() {
    // Header
    const header = $('#siteHeader');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    $('#menuToggle').addEventListener('click', () => {
      const open = $('#mainNav').classList.toggle('open');
      $('#menuToggle').setAttribute('aria-expanded', String(open));
    });
    $$('#mainNav a').forEach((a) => a.addEventListener('click', () => closeMobileMenus()));

    $('#themeToggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch { /* ignore */ }
      setThemeIcon();
    });

    $('#searchShortcut').addEventListener('click', () => {
      document.getElementById('curriculum').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => $('#searchInput').focus({ preventScroll: true }), 350);
    });

    // Active section highlight
    const links = new Map($$('#mainNav a[data-section]').map((a) => [a.dataset.section, a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove('active'));
        const a = links.get(en.target.id);
        if (a) a.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });

    // Roadmap
    $('#roadmap').addEventListener('click', (e) => {
      const btn = e.target.closest('.stage-btn');
      if (!btn) return;
      const li = btn.closest('.stage');
      const open = !li.classList.contains('open');
      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      $('.stage-details', li).hidden = !open;
    });

    // Global delegated: goto links, tech buttons
    document.addEventListener('click', (e) => {
      const go = e.target.closest('[data-goto]');
      if (go) { e.preventDefault(); closeDrawer(); gotoModule(go.dataset.goto); return; }
      const tech = e.target.closest('[data-tech]');
      if (tech) { e.preventDefault(); setTechFilter(tech.dataset.tech); }
    });

    // Search (debounced)
    let t;
    $('#searchInput').addEventListener('input', (e) => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.q = norm(e.target.value);
        const view = computeView();
        if (state.q) {
          state.openModules = new Set(view.autoModules);
          state.openUnits = new Set(view.autoUnits);
        }
        renderModules();
      }, 180);
    });

    // Filters
    $('#filterStage').addEventListener('change', (e) => { state.stage = e.target.value; renderModules(); });
    $('#filterLevel').addEventListener('change', (e) => { state.level = e.target.value; renderModules(); });
    $('#filterTech').addEventListener('change', (e) => { state.tech = e.target.value; renderModules(); });
    $('#platformChips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-platform]');
      if (!chip) return;
      const k = chip.dataset.platform;
      if (state.platforms.has(k)) state.platforms.delete(k); else state.platforms.add(k);
      chip.setAttribute('aria-pressed', String(state.platforms.has(k)));
      renderModules();
    });
    $('#clearFilters').addEventListener('click', () => resetFilters());

    // Toolbar actions
    $('#expandAll').addEventListener('click', () => {
      modules.filter((m) => state.view.visible.has(m.id)).forEach((m) => {
        toggleModule(m.id, true);
        m.units.forEach((u) => toggleUnit(u.id, true));
      });
    });
    $('#collapseAll').addEventListener('click', () => {
      [...state.openModules].forEach((id) => toggleModule(id, false));
      [...state.openUnits].forEach((id) => toggleUnit(id, false));
    });
    $('#printBtn').addEventListener('click', () => window.print());
    $('#exportBtn').addEventListener('click', exportJSON);
    $('#resetProgress').addEventListener('click', () => {
      if (!state.done.size) { toast('لا يوجد تقدّم محفوظ بعد'); return; }
      if (!confirm('هل تريد إعادة ضبط كل التقدّم المحفوظ؟ لا يمكن التراجع عن ذلك.')) return;
      state.done.clear();
      saveProgress();
      renderModules();
      updateOverallProgress();
      toast('تمت إعادة ضبط التقدّم');
    });

    // Explorer delegated
    const modulesEl = $('#modules');
    modulesEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-toggle-module]');
      if (mBtn) {
        toggleModule(mBtn.dataset.toggleModule);
        return;
      }
      const uBtn = e.target.closest('[data-toggle-unit]');
      if (uBtn) {
        toggleUnit(uBtn.dataset.toggleUnit);
        return;
      }
      const open = e.target.closest('[data-open]');
      if (open) { openDrawer(open.dataset.open, open); return; }
      const copy = e.target.closest('[data-copy]');
      if (copy) copyLesson(copy.dataset.copy);
    });
    modulesEl.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-check]');
      if (cb) toggleLesson(cb.dataset.check, cb.checked);
    });

    // Filters panel toggle
    $('#filterToggle').addEventListener('click', () => {
      const panel = $('#filterPanel');
      panel.hidden = !panel.hidden;
      $('#filterToggle').setAttribute('aria-expanded', String(!panel.hidden));
    });

    // Drawer
    $('#drawerClose').addEventListener('click', closeDrawer);
    $('#drawerBackdrop').addEventListener('click', closeDrawer);
    $('#drawerComplete').addEventListener('click', () => toggleLesson(state.drawerLesson));
    $('#drawerCopy').addEventListener('click', () => copyLesson(state.drawerLesson));
    $('#drawerBody').addEventListener('click', (e) => {
      const b = e.target.closest('[data-drawer-lesson]');
      if (b) { e.preventDefault(); openDrawer(b.dataset.drawerLesson); }
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('#lessonDrawer').hidden) { closeDrawer(); return; }
        if (document.activeElement === $('#searchInput') && $('#searchInput').value) {
          $('#searchInput').value = '';
          $('#searchInput').dispatchEvent(new Event('input'));
        }
        closeMobileMenus();
        return;
      }
      trapFocus(e);
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && $('#lessonDrawer').hidden) {
        e.preventDefault();
        document.getElementById('curriculum').scrollIntoView({ behavior: 'smooth', block: 'start' });
        $('#searchInput').focus({ preventScroll: true });
      }
    });

    // Print: render everything expanded
    let closedDetails = [];
    window.addEventListener('beforeprint', () => {
      closedDetails = $$('.module-more:not([open])');
      closedDetails.forEach((d) => { d.open = true; });
    });
    window.addEventListener('afterprint', () => {
      closedDetails.forEach((d) => { d.open = false; });
      closedDetails = [];
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    renderStats();
    renderRoadmap();
    renderFilters();
    renderStack();
    renderCapstone();
    // open first module by default for discoverability
    state.openModules.add(modules[0].id);
    state.openUnits.add(modules[0].units[0].id);
    const hash = location.hash.slice(1);
    if (moduleById.has(hash)) state.openModules.add(hash);
    renderModules();
    updateOverallProgress();
    if (window.matchMedia('(min-width: 1025px)').matches) {
      $('#filterPanel').hidden = false;
      $('#filterToggle').setAttribute('aria-expanded', 'true');
    }
    bindEvents();
    setThemeIcon();
    refreshIcons();
    if (moduleById.has(hash)) requestAnimationFrame(() => document.getElementById(hash).scrollIntoView({ block: 'start' }));
  }

  init();
})();
