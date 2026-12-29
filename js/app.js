import {
  PLAN_DAYS,
  READINESS_LEVELS,
  WARMUP_BLOCK,
  getDayExercises,
  getHiddenBaseCount,
  hasCustomDayOrder,
  resolveExerciseForReadiness
} from './data/plan.js';
import { getLocalDateKey } from './storage/adapter.js';
import { createLocalAdapter } from './storage/localAdapter.js';
import { createTimerController } from './components/timer.js';
import { formatDateTimeDE, renderProgressPanel } from './components/progress.js';
import { buildThreePartDetail, renderLibraryView } from './components/library.js';
import { renderResetView } from './components/reset.js';
import { hapticSoft, hapticSuccess, hapticTap } from './components/haptics.js';

const TAB_HASH = {
  today: '#heute',
  reset: '#reset',
  library: '#bibliothek',
  progress: '#verlauf'
};

const HASH_TAB = {
  '#heute': 'today',
  '#reset': 'reset',
  '#bibliothek': 'library',
  '#verlauf': 'progress'
};

const TAB_TITLES = {
  today: 'Heute',
  reset: 'Nervensystem & Reset',
  library: 'Bibliothek',
  progress: 'Verlauf'
};

const adapter = createLocalAdapter();
const loadResult = adapter.loadState();
let state = loadResult.state;
let activeTab = HASH_TAB[window.location.hash] || 'today';
let warmupOpen = false;
let reorderMode = false;
let storageNotice = loadResult.warning || '';
let toastTimer = null;
let modalHistoryDepth = 0;
let shouldCenterDayPill = true;

// Progressive-Disclosure-Zustände (bleiben während der Sitzung erhalten)
const openGuideIds = new Set();
const openLogIds = new Set();
const openNeuroIds = new Set();
const libraryState = {
  category: 'all',
  query: '',
  hideInDay: true,
  targetDayId: '',
  swapTarget: null,
  openIds: new Set()
};

function todayKey() {
  return getLocalDateKey();
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function ensureTodayCheckIn() {
  const key = todayKey();
  if (!state.checkIns[key]) {
    state.checkIns[key] = {
      readiness: 'fresh',
      tendonStatus: '',
      tags: [],
      warmupDone: [],
      neuroDone: [],
      updatedAt: new Date().toISOString()
    };
  }
  return state.checkIns[key];
}

function getExerciseLog(exId, dateKey = todayKey()) {
  return state.logs[dateKey]?.[exId] || { done: false, load: '', note: '', completedAt: '' };
}

function persistState() {
  const res = adapter.saveState(state);
  if (res.warning) {
    storageNotice = res.warning;
    renderBanner();
  }
}

function showToast(message, isError = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.dataset.type = isError ? 'error' : 'info';
  toast.hidden = false;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.dataset.theme = 'dark';
  } else if (theme === 'light') {
    root.dataset.theme = 'light';
  } else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = prefersDark ? 'dark' : 'light';
  }
  const metaTheme = document.getElementById('meta-theme-color');
  if (metaTheme) {
    metaTheme.setAttribute('content', root.dataset.theme === 'dark' ? '#111618' : '#F6F4EF');
  }
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    const isDark = root.dataset.theme === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Hellen Modus aktivieren' : 'Dunklen Modus aktivieren');
    btn.setAttribute('aria-pressed', String(isDark));
    const label = btn.querySelector('[data-theme-label]');
    if (label) label.textContent = isDark ? 'Hell' : 'Dunkel';
    const icon = btn.querySelector('[data-theme-icon]');
    if (icon) {
      icon.innerHTML = isDark
        ? '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
        : '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
    }
  }
}

function renderBanner() {
  const banner = document.getElementById('storage-banner');
  if (!banner) return;
  if (!storageNotice) {
    banner.hidden = true;
    banner.textContent = '';
    return;
  }
  banner.hidden = false;
  banner.textContent = storageNotice;
}

// Native History Integration für Modals (Zurück-Geste schließt zuerst Lightbox / Timer)
function pushModalHistory(modalName) {
  try {
    window.history.pushState({ tab: activeTab, modal: modalName }, '', TAB_HASH[activeTab]);
    modalHistoryDepth += 1;
  } catch {
    // Optional in restriktiven Umgebungen
  }
}

function popModalHistoryIfActive() {
  if (modalHistoryDepth > 0) {
    modalHistoryDepth -= 1;
    try {
      window.history.back();
    } catch {
      // Ignore
    }
  }
}

const timerModal = document.getElementById('timer-modal');
const timer = createTimerController({
  modalEl: timerModal,
  onClose: () => {
    // Nur History zurückrollen, wenn per Button/Escape geschlossen wurde (nicht durch popstate)
    if (!handlingPopState) popModalHistoryIfActive();
  }
});

let handlingPopState = false;

function openTimer(opts) {
  pushModalHistory('timer');
  timer.open(opts);
}

const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, caption) {
  pushModalHistory('lightbox');
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightboxModal.hidden = false;
  document.body.classList.add('modal-open');
  lightboxClose.focus();
}

function closeLightbox({ fromPopState = false } = {}) {
  if (lightboxModal.hidden) return;
  lightboxModal.hidden = true;
  lightboxImg.removeAttribute('src');
  document.body.classList.remove('modal-open');
  if (!fromPopState) popModalHistoryIfActive();
}

lightboxClose.addEventListener('click', () => closeLightbox());
lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!lightboxModal.hidden) closeLightbox();
    else if (timer.isOpen()) timer.close();
  }
});

window.addEventListener('popstate', (event) => {
  handlingPopState = true;
  if (!lightboxModal.hidden) {
    modalHistoryDepth = Math.max(0, modalHistoryDepth - 1);
    closeLightbox({ fromPopState: true });
    handlingPopState = false;
    return;
  }
  if (timer.isOpen()) {
    modalHistoryDepth = Math.max(0, modalHistoryDepth - 1);
    timer.close();
    handlingPopState = false;
    return;
  }
  const nextTab = event.state?.tab || HASH_TAB[window.location.hash] || 'today';
  if (nextTab !== activeTab) {
    activeTab = nextTab;
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  handlingPopState = false;
});

function formatTodayHeader() {
  return new Intl.DateTimeFormat('de-DE', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(new Date());
}

function countDoneForDay(day, dateKey = todayKey()) {
  const dayLog = state.logs[dateKey] || {};
  const list = getDayExercises(day, state.dayExtras, state.dayHidden, state.dayOrder);
  return list.reduce((sum, ex) => sum + (dayLog[ex.id]?.done ? 1 : 0), 0);
}

function shortExLabel(name) {
  const clean = String(name || '').replace(/\(.*?\)/g, '').trim();
  return clean.length > 16 ? `${clean.slice(0, 15).trim()}…` : clean;
}

function moveExerciseInDay(dayId, fromIdx, toIdx) {
  const dayObj = PLAN_DAYS.find((d) => d.id === dayId);
  if (!dayObj || fromIdx === toIdx) return;
  const list = getDayExercises(dayObj, state.dayExtras, state.dayHidden, state.dayOrder);
  if (fromIdx < 0 || toIdx < 0 || fromIdx >= list.length || toIdx >= list.length) return;
  const ids = list.map((ex) => ex.id);
  const [moved] = ids.splice(fromIdx, 1);
  ids.splice(toIdx, 0, moved);
  if (!state.dayOrder) state.dayOrder = {};
  state.dayOrder[dayId] = ids;
  persistState();
  hapticSoft();
  render();
}

function addExerciseToDay(dayId, ex) {
  if (!state.dayExtras) state.dayExtras = {};
  if (!state.dayHidden) state.dayHidden = {};
  // Falls die Übung ausgeblendet war, wieder sichtbar machen statt doppelt zu legen
  if (Array.isArray(state.dayHidden[dayId]) && state.dayHidden[dayId].includes(ex.id)) {
    state.dayHidden[dayId] = state.dayHidden[dayId].filter((id) => id !== ex.id);
    if (state.dayHidden[dayId].length === 0) delete state.dayHidden[dayId];
  } else {
    if (!Array.isArray(state.dayExtras[dayId])) state.dayExtras[dayId] = [];
    if (!state.dayExtras[dayId].includes(ex.id)) {
      state.dayExtras[dayId].push(ex.id);
    }
  }
  persistState();
  const dayObj = PLAN_DAYS.find((d) => d.id === dayId);
  hapticSuccess();
  showToast(`„${ex.name}“ zu Tag ${dayObj ? dayObj.dayNumber : ''} hinzugefügt`);
}

function removeExerciseFromDay(dayId, ex) {
  if (!state.dayExtras || !Array.isArray(state.dayExtras[dayId])) return;
  state.dayExtras[dayId] = state.dayExtras[dayId].filter((id) => id !== ex.id);
  if (state.dayExtras[dayId].length === 0) delete state.dayExtras[dayId];
  persistState();
  const dayObj = PLAN_DAYS.find((d) => d.id === dayId);
  showToast(`„${ex.name}“ aus Tag ${dayObj ? dayObj.dayNumber : ''} entfernt`);
}

function hideBaseExerciseInDay(dayId, oldId, oldName) {
  if (!state.dayHidden) state.dayHidden = {};
  if (!Array.isArray(state.dayHidden[dayId])) state.dayHidden[dayId] = [];
  if (!state.dayHidden[dayId].includes(oldId)) {
    state.dayHidden[dayId].push(oldId);
  }
  persistState();
  libraryState.swapTarget = null;
  const dayObj = PLAN_DAYS.find((d) => d.id === dayId);
  showToast(`„${oldName}“ in Tag ${dayObj ? dayObj.dayNumber : ''} ausgeblendet`);
  switchTab('today');
}

function replaceExerciseInDay(dayId, oldId, oldName, newEx) {
  if (!state.dayHidden) state.dayHidden = {};
  if (!state.dayExtras) state.dayExtras = {};
  const dayObj = PLAN_DAYS.find((d) => d.id === dayId);
  const isBase = dayObj ? dayObj.exercises.some((e) => e.id === oldId) : false;

  if (isBase) {
    if (!Array.isArray(state.dayHidden[dayId])) state.dayHidden[dayId] = [];
    if (!state.dayHidden[dayId].includes(oldId)) state.dayHidden[dayId].push(oldId);
  } else if (Array.isArray(state.dayExtras[dayId])) {
    state.dayExtras[dayId] = state.dayExtras[dayId].filter((id) => id !== oldId);
  }

  if (Array.isArray(state.dayHidden[dayId]) && state.dayHidden[dayId].includes(newEx.id)) {
    state.dayHidden[dayId] = state.dayHidden[dayId].filter((id) => id !== newEx.id);
    if (state.dayHidden[dayId].length === 0) delete state.dayHidden[dayId];
  } else {
    if (!Array.isArray(state.dayExtras[dayId])) state.dayExtras[dayId] = [];
    if (!state.dayExtras[dayId].includes(newEx.id)) state.dayExtras[dayId].push(newEx.id);
  }

  persistState();
  libraryState.swapTarget = null;
  libraryState.category = 'all';
  libraryState.query = '';
  hapticSuccess();
  showToast(`Getauscht: „${newEx.name}“ statt „${oldName}“`);
  switchTab('today');
}

function restoreDayDefaults(dayId) {
  let changed = false;
  if (state.dayHidden && state.dayHidden[dayId]) {
    delete state.dayHidden[dayId];
    changed = true;
  }
  if (state.dayExtras && state.dayExtras[dayId]) {
    delete state.dayExtras[dayId];
    changed = true;
  }
  if (state.dayOrder && state.dayOrder[dayId]) {
    delete state.dayOrder[dayId];
    changed = true;
  }
  if (changed) {
    reorderMode = false;
    persistState();
    render();
    showToast('Tag auf Standard zurückgesetzt');
  }
}

function pushExerciseHistory(exId, { load, note, completedAt, readiness }) {
  const dateKey = todayKey();
  if (!Array.isArray(state.exerciseHistory[exId])) {
    state.exerciseHistory[exId] = [];
  }
  const list = state.exerciseHistory[exId];
  const existingIdx = list.findIndex((item) => item.date === dateKey);
  const record = { date: dateKey, completedAt, load, note, readiness };
  if (existingIdx >= 0) {
    list[existingIdx] = record;
  } else {
    list.unshift(record);
  }
  if (list.length > 50) list.length = 50;
}

function saveExerciseLog(exId, patch) {
  const dateKey = todayKey();
  if (!state.logs[dateKey]) state.logs[dateKey] = {};
  const prev = getExerciseLog(exId, dateKey);
  const next = { ...prev, ...patch };
  if (patch.done === true) {
    next.completedAt = new Date().toISOString();
    const readiness = ensureTodayCheckIn().readiness;
    pushExerciseHistory(exId, {
      load: next.load,
      note: next.note,
      completedAt: next.completedAt,
      readiness
    });
  } else if (patch.done === false) {
    next.completedAt = '';
  } else if (next.done) {
    const readiness = ensureTodayCheckIn().readiness;
    pushExerciseHistory(exId, {
      load: next.load,
      note: next.note,
      completedAt: next.completedAt || new Date().toISOString(),
      readiness
    });
  }
  state.logs[dateKey][exId] = next;
  persistState();
  return next;
}

function getLatestEntryDisplay(exId) {
  const list = state.exerciseHistory[exId];
  if (!Array.isArray(list) || list.length === 0) return null;
  return list[0];
}

function switchTab(nextTab, { pushHistory = true } = {}) {
  if (!TAB_HASH[nextTab]) return;
  if (pushHistory && nextTab !== activeTab) {
    hapticSoft();
    try {
      window.history.pushState({ tab: nextTab }, '', TAB_HASH[nextTab]);
    } catch {
      window.location.hash = TAB_HASH[nextTab];
    }
  }
  activeTab = nextTab;
  reorderMode = false;
  if (nextTab === 'today') shouldCenterDayPill = true;
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function selectDayByOffset(delta) {
  const idx = PLAN_DAYS.findIndex((d) => d.id === state.selectedDayId);
  const cur = idx >= 0 ? idx : 0;
  const nextIdx = cur + delta;
  if (nextIdx < 0 || nextIdx >= PLAN_DAYS.length) return;
  const target = PLAN_DAYS[nextIdx];
  state.selectedDayId = target.id;
  reorderMode = false;
  shouldCenterDayPill = true;
  persistState();
  hapticTap();
  render();
  showToast(`Tag ${target.dayNumber}: ${target.title}`);
}

// Wisch-Geste (Swipe links/rechts) auf „Heute“ für nativen Tag-Wechsel
function attachDaySwipe(targetEl) {
  let startX = 0;
  let startY = 0;
  let tracking = false;

  targetEl.addEventListener(
    'touchstart',
    (e) => {
      if (activeTab !== 'today' || e.touches.length !== 1) return;
      const t = e.target;
      if (t.closest('.day-strip-wrap, .category-strip-wrap, input, textarea, button, summary, details')) {
        tracking = false;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    },
    { passive: true }
  );

  targetEl.addEventListener(
    'touchend',
    (e) => {
      if (!tracking || e.changedTouches.length !== 1) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0) selectDayByOffset(1);
        else selectDayByOffset(-1);
      }
    },
    { passive: true }
  );
}

function renderTodayView(container) {
  container.textContent = '';
  const checkIn = ensureTodayCheckIn();
  const readiness = checkIn.readiness || 'fresh';
  const lvlMeta = READINESS_LEVELS.find((l) => l.key === readiness) || READINESS_LEVELS[0];
  const currentDay = PLAN_DAYS.find((d) => d.id === state.selectedDayId) || PLAN_DAYS[0];

  // 1. Schlanke 1-Zeilen-Status-Leiste (Tagesform wird im eigenen Reset-Tab gepflegt)
  const modeBar = el('button', `mode-pill-bar mode-${lvlMeta.color}`);
  modeBar.type = 'button';
  modeBar.setAttribute('aria-label', 'Nervensystem-Modus im Reset-Bereich anpassen');
  const modeLeft = el('span', 'mode-pill-left');
  modeLeft.appendChild(el('span', `mode-dot mode-dot-${lvlMeta.color}`));
  modeLeft.appendChild(
    el(
      'span',
      'mode-pill-text',
      readiness === 'full'
        ? 'Reset-Modus · leicht angepasst'
        : readiness === 'medium'
          ? 'Modus: Mittel · kontrolliert'
          : 'Modus: Frisch · voller Plan'
    )
  );
  modeBar.appendChild(modeLeft);
  modeBar.appendChild(el('span', 'mode-pill-action', 'Reset →'));
  modeBar.addEventListener('click', () => switchTab('reset'));
  container.appendChild(modeBar);

  // 2. 7-Tage-Wechsler mit scroll-snap
  const dayNavWrap = el('div', 'day-strip-wrap');
  dayNavWrap.setAttribute('aria-label', 'Wochenrotation Tag 1 bis 7');
  const dayStrip = el('div', 'day-strip');
  let activePillEl = null;

  for (const day of PLAN_DAYS) {
    const dayExList = getDayExercises(day, state.dayExtras, state.dayHidden, state.dayOrder);
    const doneCount = countDoneForDay(day);
    const isCurrent = day.id === currentDay.id;
    const pill = el('button', `day-pill${isCurrent ? ' is-active' : ''}${doneCount === dayExList.length ? ' is-complete' : ''}`);
    pill.type = 'button';
    pill.setAttribute('aria-pressed', String(isCurrent));
    pill.appendChild(el('span', 'day-pill-num', `Tag ${day.dayNumber}`));
    pill.appendChild(el('span', 'day-pill-count', `${doneCount}/${dayExList.length}`));
    pill.addEventListener('click', () => {
      state.selectedDayId = day.id;
      libraryState.targetDayId = day.id;
      reorderMode = false;
      shouldCenterDayPill = true;
      hapticSoft();
      persistState();
      render();
    });
    if (isCurrent) activePillEl = pill;
    dayStrip.appendChild(pill);
  }
  dayNavWrap.appendChild(dayStrip);
  container.appendChild(dayNavWrap);

  // NUR beim echten Tag- oder Tab-Wechsel zentrieren — verhindert Scroll-Springen beim Öffnen von Drawern/Abhaken!
  if (shouldCenterDayPill && activePillEl) {
    shouldCenterDayPill = false;
    window.requestAnimationFrame(() => {
      const targetLeft =
        activePillEl.offsetLeft - dayNavWrap.clientWidth / 2 + activePillEl.clientWidth / 2;
      dayNavWrap.scrollLeft = Math.max(0, targetLeft);
    });
  }

  // 3. Kompakter Tages-Kopf
  const currentExercises = getDayExercises(currentDay, state.dayExtras, state.dayHidden, state.dayOrder);
  const dayHero = el('section', 'day-hero');
  const heroTop = el('div', 'day-hero-top');
  heroTop.appendChild(el('span', 'section-eyebrow', `Tag ${currentDay.dayNumber} · ca. ${currentDay.estimatedMinutes} Min.`));
  heroTop.appendChild(el('span', 'progress-counter', `${countDoneForDay(currentDay)} / ${currentExercises.length} erledigt`));
  dayHero.appendChild(heroTop);
  dayHero.appendChild(el('h2', 'day-title', currentDay.title));
  dayHero.appendChild(el('p', 'day-subtitle', currentDay.downRegNote));
  container.appendChild(dayHero);

  // 4. Schlankes Animal-Flow Warm-up mit Bildern (einklappbar)
  const warmupDoneCount = checkIn.warmupDone.length;
  const wuAcc = el('details', 'module-accordion');
  wuAcc.open = warmupOpen;
  wuAcc.addEventListener('toggle', () => {
    warmupOpen = wuAcc.open;
  });
  const wuSum = el('summary', 'module-summary');
  const wuTitleWrap = el('div', 'module-sum-left');
  wuTitleWrap.appendChild(el('span', 'module-title', `${WARMUP_BLOCK.title} (${WARMUP_BLOCK.duration})`));
  wuTitleWrap.appendChild(el('span', 'module-sub', 'Hände nach außen drehen — schützt Bizepssehne'));
  wuSum.appendChild(wuTitleWrap);
  wuSum.appendChild(el('span', 'module-count', `${warmupDoneCount}/${WARMUP_BLOCK.steps.length}`));
  wuAcc.appendChild(wuSum);

  const wuBody = el('div', 'module-body');
  wuBody.appendChild(el('p', 'tip-box', WARMUP_BLOCK.tip));
  for (const step of WARMUP_BLOCK.steps) {
    const checked = checkIn.warmupDone.includes(step.id);
    const row = el('div', `warmup-step-row${checked ? ' is-checked' : ''}`);

    if (step.image) {
      const thumbBtn = el('button', 'warmup-thumb-btn');
      thumbBtn.type = 'button';
      thumbBtn.setAttribute('aria-label', `${step.label} groß anzeigen`);
      const tImg = document.createElement('img');
      tImg.src = step.image;
      tImg.alt = step.label;
      tImg.loading = 'lazy';
      thumbBtn.appendChild(tImg);
      thumbBtn.addEventListener('click', () => openLightbox(step.image, step.label));
      row.appendChild(thumbBtn);
    }

    const label = el('label', `check-row warmup-check-label${checked ? ' is-checked' : ''}`);
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = checked;
    cb.addEventListener('change', () => {
      const ci = ensureTodayCheckIn();
      if (cb.checked && !ci.warmupDone.includes(step.id)) ci.warmupDone.push(step.id);
      if (!cb.checked) ci.warmupDone = ci.warmupDone.filter((id) => id !== step.id);
      ci.updatedAt = new Date().toISOString();
      persistState();
      render();
    });
    const textCol = el('div', 'check-text');
    textCol.appendChild(el('span', 'check-label', step.label));
    textCol.appendChild(el('span', 'check-detail', step.detail));
    label.appendChild(cb);
    label.appendChild(textCol);
    row.appendChild(label);
    wuBody.appendChild(row);
  }
  wuAcc.appendChild(wuBody);
  container.appendChild(wuAcc);

  // 4b. Übungs-Sprungnavigation + Reihenfolge-Schalter (Ziehen & ↑/↓)
  if (currentExercises.length > 0) {
    const jumpWrap = el('div', 'ex-jump-wrap');
    const jumpBar = el('div', 'ex-jump-bar');
    jumpBar.setAttribute('aria-label', 'Zu Übung springen');

    currentExercises.forEach((exItem, idx) => {
      const resolved = resolveExerciseForReadiness(exItem, readiness);
      const exLog = getExerciseLog(exItem.id);
      const jPill = el(
        'button',
        `ex-jump-pill${exLog.done ? ' is-done' : ''}`,
        `${idx + 1}. ${shortExLabel(resolved.displayName)}${exLog.done ? ' ✓' : ''}`
      );
      jPill.type = 'button';
      jPill.addEventListener('click', () => {
        hapticSoft();
        const cardEl = document.getElementById(`ex-card-${exItem.id}`);
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          cardEl.classList.add('is-highlighted');
          window.setTimeout(() => cardEl.classList.remove('is-highlighted'), 800);
        }
      });
      jumpBar.appendChild(jPill);
    });

    const reorderToggle = el(
      'button',
      `reorder-toggle-btn${reorderMode ? ' is-active' : ''}`,
      reorderMode ? 'Fertig' : '⇅ Sort.'
    );
    reorderToggle.type = 'button';
    reorderToggle.setAttribute('aria-pressed', String(reorderMode));
    reorderToggle.setAttribute('aria-label', reorderMode ? 'Sortieren beenden' : 'Übungsreihenfolge ändern');
    reorderToggle.addEventListener('click', () => {
      hapticSoft();
      reorderMode = !reorderMode;
      render();
    });

    jumpWrap.appendChild(jumpBar);
    jumpWrap.appendChild(reorderToggle);
    container.appendChild(jumpWrap);

    if (reorderMode) {
      const rPanel = el('section', 'panel-card reorder-panel');
      rPanel.setAttribute('aria-label', 'Übungsreihenfolge anpassen');
      rPanel.appendChild(el('p', 'reorder-hint', 'Ziehe am Griff ☰ oder nutze ↑ / ↓ für die Reihenfolge.'));
      const rList = el('div', 'reorder-list');

      currentExercises.forEach((exItem, idx) => {
        const resolved = resolveExerciseForReadiness(exItem, readiness);
        const row = el('div', 'reorder-row');
        row.dataset.index = String(idx);

        const handle = el('button', 'drag-handle', '☰');
        handle.type = 'button';
        handle.setAttribute('aria-label', `${resolved.displayName} ziehen`);

        handle.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          const startIdx = idx;
          let currentTargetIdx = startIdx;
          row.classList.add('is-dragging');
          handle.setPointerCapture(e.pointerId);
          hapticTap();

          const onMove = (ev) => {
            const rows = Array.from(rList.querySelectorAll('.reorder-row'));
            for (let i = 0; i < rows.length; i += 1) {
              const rect = rows[i].getBoundingClientRect();
              if (ev.clientY >= rect.top && ev.clientY <= rect.bottom) {
                currentTargetIdx = i;
                rows.forEach((r, rIdx) => r.classList.toggle('is-drop-target', rIdx === i && i !== startIdx));
                break;
              }
            }
          };

          const onEnd = () => {
            handle.removeEventListener('pointermove', onMove);
            handle.removeEventListener('pointerup', onEnd);
            handle.removeEventListener('pointercancel', onEnd);
            row.classList.remove('is-dragging');
            rList.querySelectorAll('.reorder-row').forEach((r) => r.classList.remove('is-drop-target'));
            if (currentTargetIdx !== startIdx) {
              moveExerciseInDay(currentDay.id, startIdx, currentTargetIdx);
            }
          };

          handle.addEventListener('pointermove', onMove);
          handle.addEventListener('pointerup', onEnd);
          handle.addEventListener('pointercancel', onEnd);
        });

        const label = el('span', 'reorder-label', `${idx + 1}. ${resolved.displayName}`);
        const arrows = el('div', 'reorder-arrows');

        const upBtn = el('button', 'reorder-arrow-btn', '↑');
        upBtn.type = 'button';
        upBtn.disabled = idx === 0;
        upBtn.setAttribute('aria-label', `${resolved.displayName} nach oben`);
        upBtn.addEventListener('click', () => moveExerciseInDay(currentDay.id, idx, idx - 1));

        const downBtn = el('button', 'reorder-arrow-btn', '↓');
        downBtn.type = 'button';
        downBtn.disabled = idx === currentExercises.length - 1;
        downBtn.setAttribute('aria-label', `${resolved.displayName} nach unten`);
        downBtn.addEventListener('click', () => moveExerciseInDay(currentDay.id, idx, idx + 1));

        arrows.appendChild(upBtn);
        arrows.appendChild(downBtn);
        row.appendChild(handle);
        row.appendChild(label);
        row.appendChild(arrows);
        rList.appendChild(row);
      });

      rPanel.appendChild(rList);
      container.appendChild(rPanel);
    }
  }

  // 5. Luftige Übungskarten (Details & Logging per 1 Tipp aufklappbar)
  const exList = el('div', 'exercise-list');
  currentExercises.forEach((rawEx, idx) => {
    const resolved = resolveExerciseForReadiness(rawEx, readiness);
    const log = getExerciseLog(rawEx.id);
    const latest = getLatestEntryDisplay(rawEx.id);
    const guideOpen = openGuideIds.has(rawEx.id);
    const logOpen = openLogIds.has(rawEx.id);

    const card = el('article', `exercise-card${log.done ? ' is-done' : ''}${resolved.isSwapped ? ' is-swapped' : ''}`);
    card.id = `ex-card-${rawEx.id}`;

    // Kopfzeile
    const cardHead = el('div', 'ex-head');
    const titleWrap = el('div', 'ex-title-wrap');
    const metaRow = el('div', 'ex-meta-row');
    metaRow.appendChild(el('span', 'ex-index', `${idx + 1}/${currentExercises.length}`));
    for (const t of resolved.tags.slice(0, 2)) {
      metaRow.appendChild(el('span', 'mini-tag', t));
    }
    if (rawEx.isCustomAdded) {
      metaRow.appendChild(el('span', 'mini-tag in-day-pill', 'Hinzugefügt'));
    }
    titleWrap.appendChild(metaRow);
    titleWrap.appendChild(el('h3', 'ex-title', resolved.displayName));
    if (resolved.isSwapped) {
      titleWrap.appendChild(el('span', 'swap-badge', `Reset-Tausch statt ${resolved.originalName}`));
    }
    cardHead.appendChild(titleWrap);
    const headActions = el('div', 'ex-head-actions');
    if (rawEx.isCustomAdded) {
      const remBtn = el('button', 'remove-custom-btn', 'Entfernen');
      remBtn.type = 'button';
      remBtn.setAttribute('aria-label', `${resolved.displayName} aus Tag ${currentDay.dayNumber} entfernen`);
      remBtn.addEventListener('click', () => {
        removeExerciseFromDay(currentDay.id, rawEx);
        render();
      });
      headActions.appendChild(remBtn);
    } else {
      const swapBtn = el('button', 'swap-action-btn', 'Tauschen');
      swapBtn.type = 'button';
      swapBtn.setAttribute('aria-label', `${rawEx.name} an Tag ${currentDay.dayNumber} tauschen oder ausblenden`);
      swapBtn.addEventListener('click', () => {
        libraryState.swapTarget = {
          dayId: currentDay.id,
          dayNumber: currentDay.dayNumber,
          replaceId: rawEx.id,
          replaceName: rawEx.name
        };
        libraryState.targetDayId = currentDay.id;
        libraryState.hideInDay = true;
        libraryState.query = '';
        libraryState.category = (rawEx.libraryCategories && rawEx.libraryCategories[0]) || 'all';
        switchTab('library');
      });
      headActions.appendChild(swapBtn);
    }
    cardHead.appendChild(headActions);
    card.appendChild(cardHead);

    // Bild (kompakt auf Mobile, tippbar für Lightbox)
    const imgBtn = el('button', 'ex-image-btn ex-image-compact');
    imgBtn.type = 'button';
    imgBtn.setAttribute('aria-label', `${resolved.displayName} vergrößern`);
    const img = document.createElement('img');
    img.src = resolved.image;
    img.alt = `${resolved.displayName} Start- und Endposition`;
    img.loading = 'eager';
    imgBtn.appendChild(img);
    imgBtn.appendChild(el('span', 'zoom-hint', 'Großansicht'));
    imgBtn.addEventListener('click', () => openLightbox(resolved.image, `${resolved.displayName} · ${resolved.dose}`));
    card.appendChild(imgBtn);

    // Dosis & Timer
    const doseBar = el('div', 'dose-bar');
    const doseText = el('div', 'dose-text');
    doseText.appendChild(el('strong', 'dose-value', resolved.dose));
    doseText.appendChild(el('span', 'dose-tempo', resolved.tempo));
    if (resolved.swapNote) {
      doseText.appendChild(el('span', 'swap-note', resolved.swapNote));
    }
    const timerBtn = el(
      'button',
      'btn btn-secondary timer-launch-btn',
      resolved.timerType === 'breath'
        ? 'Atem-Timer'
        : resolved.timerType === 'rest'
          ? `Pause ${resolved.timerSeconds}s`
          : `Hold ${resolved.timerSeconds}s`
    );
    timerBtn.type = 'button';
    timerBtn.addEventListener('click', () =>
      openTimer({
        title: resolved.displayName,
        seconds: resolved.timerSeconds,
        timerType: resolved.timerType,
        autostart: false
      })
    );
    doseBar.appendChild(doseText);
    doseBar.appendChild(timerBtn);
    card.appendChild(doseBar);

    // Kompakte Drawer-Schalter (Progressive Disclosure)
    const drawerRow = el('div', 'card-drawer-row');
    const guideBtn = el('button', `drawer-pill${guideOpen ? ' is-open' : ''}`, guideOpen ? 'Anleitung −' : 'Anleitung +');
    guideBtn.type = 'button';
    guideBtn.setAttribute('aria-expanded', String(guideOpen));
    guideBtn.addEventListener('click', () => {
      hapticSoft();
      if (guideOpen) openGuideIds.delete(rawEx.id);
      else openGuideIds.add(rawEx.id);
      render();
    });

    const hasSavedMeta = Boolean(log.load || log.note);
    const logLabelBase = log.load ? `Notiz · ${log.load}` : hasSavedMeta ? 'Notiz ✓' : 'Gewicht & Notiz';
    const logBtn = el(
      'button',
      `drawer-pill${logOpen ? ' is-open' : ''}${hasSavedMeta ? ' has-data' : ''}`,
      logOpen ? `${logLabelBase} −` : `${logLabelBase} +`
    );
    logBtn.type = 'button';
    logBtn.setAttribute('aria-expanded', String(logOpen));
    logBtn.addEventListener('click', () => {
      hapticSoft();
      if (logOpen) openLogIds.delete(rawEx.id);
      else openLogIds.add(rawEx.id);
      render();
    });

    drawerRow.appendChild(guideBtn);
    drawerRow.appendChild(logBtn);
    card.appendChild(drawerRow);

    if (guideOpen) {
      buildThreePartDetail(card, resolved);
    }

    // Eingabefelder (bei geöffnetem Drawer sichtbar)
    let loadVal = log.load || '';
    let noteVal = log.note || '';
    if (logOpen) {
      const logGrid = el('div', 'log-grid drawer-log-grid');
      const loadField = el('label', 'field');
      loadField.appendChild(el('span', 'field-label', 'Gewicht / Variante'));
      const loadInput = document.createElement('input');
      loadInput.type = 'text';
      loadInput.maxLength = 120;
      loadInput.placeholder = 'z. B. 12 kg KB, Band leicht';
      loadInput.value = loadVal;
      loadInput.addEventListener('change', () => {
        loadVal = loadInput.value.trim();
        saveExerciseLog(rawEx.id, { load: loadVal });
        showToast('Gewicht gespeichert');
      });
      loadField.appendChild(loadInput);

      const noteField = el('label', 'field');
      noteField.appendChild(el('span', 'field-label', 'Gefühl / Notiz'));
      const noteInput = document.createElement('input');
      noteInput.type = 'text';
      noteInput.maxLength = 500;
      noteInput.placeholder = 'z. B. Schulter frei, 2/10 Zug';
      noteInput.value = noteVal;
      noteInput.addEventListener('change', () => {
        noteVal = noteInput.value.trim();
        saveExerciseLog(rawEx.id, { note: noteVal });
        showToast('Notiz gespeichert');
      });
      noteField.appendChild(noteInput);

      logGrid.appendChild(loadField);
      logGrid.appendChild(noteField);
      card.appendChild(logGrid);
    }

    // Footer: Letzter Stand + Abhaken
    const foot = el('div', 'ex-foot');
    const lastBox = el('div', 'last-entry');
    if (log.done && log.completedAt) {
      lastBox.textContent = `Heute · ${formatDateTimeDE(log.completedAt)}`;
    } else if (latest && latest.completedAt) {
      lastBox.textContent = `Zuletzt: ${formatDateTimeDE(latest.completedAt)}`;
    } else {
      lastBox.textContent = 'Offen';
    }

    const doneBtn = el('button', `btn ${log.done ? 'btn-done' : 'btn-primary'} done-btn`, log.done ? 'Erledigt ✓' : 'Übung abhaken');
    doneBtn.type = 'button';
    doneBtn.setAttribute('aria-pressed', String(log.done));
    doneBtn.addEventListener('click', () => {
      const nextDone = !log.done;
      const loadInput = card.querySelector('.drawer-log-grid input:nth-of-type(1)');
      const noteInput = card.querySelector('.drawer-log-grid input:nth-of-type(2)');
      saveExerciseLog(rawEx.id, {
        done: nextDone,
        load: loadInput ? loadInput.value.trim() : loadVal,
        note: noteInput ? noteInput.value.trim() : noteVal
      });
      if (nextDone) hapticSuccess();
      else hapticSoft();
      render();
      showToast(nextDone ? `${resolved.displayName} erledigt` : 'Haken entfernt');
    });

    foot.appendChild(lastBox);
    foot.appendChild(doneBtn);
    card.appendChild(foot);

    exList.appendChild(card);
  });
  container.appendChild(exList);

  // Button: Weitere Übungen für diesen Tag aus der Bibliothek hinzufügen
  const addMoreBtn = el(
    'button',
    'add-day-exercise-btn',
    `+ Übung für Tag ${currentDay.dayNumber} hinzufügen`
  );
  addMoreBtn.type = 'button';
  addMoreBtn.addEventListener('click', () => {
    libraryState.swapTarget = null;
    libraryState.hideInDay = true;
    libraryState.targetDayId = currentDay.id;
    libraryState.category = 'all';
    libraryState.query = '';
    switchTab('library');
  });
  container.appendChild(addMoreBtn);

  const hiddenCount = getHiddenBaseCount(currentDay, state.dayHidden);
  const extraCount = Array.isArray(state.dayExtras?.[currentDay.id]) ? state.dayExtras[currentDay.id].length : 0;
  const customOrder = hasCustomDayOrder(currentDay, state.dayOrder);
  if (hiddenCount > 0 || extraCount > 0 || customOrder) {
    const restoreBtn = el(
      'button',
      'restore-defaults-btn',
      hiddenCount > 0 || customOrder
        ? `Tag ${currentDay.dayNumber} auf Standard zurücksetzen`
        : `Zusatzübungen in Tag ${currentDay.dayNumber} zurücksetzen (${extraCount})`
    );
    restoreBtn.type = 'button';
    restoreBtn.addEventListener('click', () => restoreDayDefaults(currentDay.id));
    container.appendChild(restoreBtn);
  }
}

function handleExport() {
  try {
    const json = adapter.exportJSON(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resilience-plan-backup-${todayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('JSON-Backup heruntergeladen.');
  } catch (err) {
    showToast(`Export fehlgeschlagen: ${err.message}`, true);
  }
}

function handleImportFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = adapter.importJSON(String(reader.result || ''));
      state = imported;
      applyTheme(state.theme);
      storageNotice = '';
      renderBanner();
      render();
      showToast('Backup erfolgreich importiert.');
    } catch (err) {
      showToast(`Import fehlgeschlagen: ${err.message}`, true);
    }
  };
  reader.onerror = () => {
    showToast('Datei konnte nicht gelesen werden. Prüfe die Dateiberechtigung und versuche es erneut.', true);
  };
  reader.readAsText(file);
}

function handleResetAll() {
  const confirmed = window.confirm('Wirklich alle gespeicherten Trainings-Logs, Gewichte und Check-ins lokal löschen? (Exportiere bei Bedarf vorher ein Backup.)');
  if (!confirmed) return;
  state = adapter.clearAll();
  storageNotice = '';
  renderBanner();
  render();
  showToast('Alle lokalen Daten wurden zurückgesetzt.');
}

function updateNavUI() {
  const titleEl = document.getElementById('header-title');
  if (titleEl) titleEl.textContent = TAB_TITLES[activeTab] || 'Resilience Plan';

  const isResetActive = ensureTodayCheckIn().readiness === 'full';
  document.querySelectorAll('[data-reset-dot]').forEach((dot) => {
    dot.hidden = !isResetActive;
  });

  document.querySelectorAll('[data-nav-tab]').forEach((btn) => {
    const target = btn.getAttribute('data-nav-tab');
    const isActive = target === activeTab;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

function mountLibrary() {
  const mainLibrary = document.getElementById('view-library');
  if (!libraryState.targetDayId) {
    libraryState.targetDayId = state.selectedDayId || 'day-1';
  }
  renderLibraryView({
    container: mainLibrary,
    state,
    libraryState,
    onQueryChange: (nextQ) => {
      libraryState.query = nextQ;
      const active = document.activeElement;
      const selStart = active && active.classList.contains('library-search-input') ? active.selectionStart : null;
      mountLibrary();
      const newInput = mainLibrary.querySelector('.library-search-input');
      if (newInput && selStart !== null) {
        newInput.focus();
        newInput.setSelectionRange(selStart, selStart);
      }
    },
    onCategoryChange: (cat) => {
      libraryState.category = cat;
      mountLibrary();
    },
    onModeChange: (hideInDay) => {
      libraryState.hideInDay = Boolean(hideInDay);
      mountLibrary();
    },
    onTargetDayChange: (dayId) => {
      libraryState.targetDayId = dayId;
      mountLibrary();
    },
    onAddToDay: (dayId, ex) => {
      addExerciseToDay(dayId, ex);
      mountLibrary();
    },
    onRemoveFromDay: (dayId, ex) => {
      removeExerciseFromDay(dayId, ex);
      mountLibrary();
    },
    onReplaceInDay: (dayId, oldId, oldName, newEx) => {
      replaceExerciseInDay(dayId, oldId, oldName, newEx);
    },
    onHideBaseOnly: (dayId, oldId, oldName) => {
      hideBaseExerciseInDay(dayId, oldId, oldName);
    },
    onCancelSwap: () => {
      libraryState.swapTarget = null;
      libraryState.category = 'all';
      mountLibrary();
    },
    onToggleOpen: (id) => {
      if (libraryState.openIds.has(id)) libraryState.openIds.delete(id);
      else libraryState.openIds.add(id);
      mountLibrary();
    },
    onOpenLightbox: openLightbox,
    onOpenTimer: openTimer
  });
}

function mountReset() {
  const mainReset = document.getElementById('view-reset');
  renderResetView({
    container: mainReset,
    checkIn: ensureTodayCheckIn(),
    openNeuroIds,
    onSetReadiness: (key, label) => {
      const ci = ensureTodayCheckIn();
      ci.readiness = key;
      ci.updatedAt = new Date().toISOString();
      persistState();
      hapticTap();
      updateNavUI();
      mountReset();
      showToast(key === 'full' ? 'Reset-Modus aktiv — „Heute“ ist angepasst.' : `Modus gesetzt: ${label}`);
    },
    onSetTendonStatus: (key, label) => {
      const ci = ensureTodayCheckIn();
      ci.tendonStatus = key;
      ci.updatedAt = new Date().toISOString();
      persistState();
      hapticTap();
      mountReset();
      showToast(key ? `Sehnen-Check: ${label}` : 'Sehnen-Check gelöscht');
    },
    onToggleTag: (tag) => {
      const ci = ensureTodayCheckIn();
      const idx = ci.tags.indexOf(tag);
      if (idx >= 0) ci.tags.splice(idx, 1);
      else ci.tags.push(tag);
      ci.updatedAt = new Date().toISOString();
      persistState();
      hapticSoft();
      mountReset();
    },
    onToggleNeuroOpen: (id) => {
      hapticSoft();
      if (openNeuroIds.has(id)) openNeuroIds.delete(id);
      else openNeuroIds.add(id);
      mountReset();
    },
    onToggleNeuroDone: (nr, wasDone) => {
      const ci = ensureTodayCheckIn();
      if (wasDone) {
        ci.neuroDone = ci.neuroDone.filter((id) => id !== nr.id);
        saveExerciseLog(nr.id, { done: false });
        hapticSoft();
      } else {
        ci.neuroDone.push(nr.id);
        saveExerciseLog(nr.id, { done: true, load: 'Neuro-Slider sanft', note: '' });
        hapticSuccess();
      }
      ci.updatedAt = new Date().toISOString();
      persistState();
      mountReset();
      showToast(wasDone ? 'Haken entfernt' : `${nr.name} erledigt`);
    },
    onOpenLightbox: openLightbox,
    onOpenTimer: openTimer
  });
}

function render() {
  updateNavUI();
  const mainToday = document.getElementById('view-today');
  const mainReset = document.getElementById('view-reset');
  const mainLibrary = document.getElementById('view-library');
  const mainProgress = document.getElementById('view-progress');

  mainToday.hidden = activeTab !== 'today';
  mainReset.hidden = activeTab !== 'reset';
  mainLibrary.hidden = activeTab !== 'library';
  mainProgress.hidden = activeTab !== 'progress';

  if (activeTab === 'today') {
    renderTodayView(mainToday);
  } else if (activeTab === 'reset') {
    mountReset();
  } else if (activeTab === 'library') {
    mountLibrary();
  } else {
    renderProgressPanel({
      container: mainProgress,
      state,
      syncMeta: adapter.getSyncMeta(),
      onExport: handleExport,
      onImportFile: handleImportFile,
      onResetAll: handleResetAll
    });
  }
}

function init() {
  document.getElementById('header-date').textContent = formatTodayHeader();
  applyTheme(state.theme);
  renderBanner();

  try {
    window.history.replaceState({ tab: activeTab }, '', TAB_HASH[activeTab]);
  } catch {
    // Ignore
  }

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const currentEffective = document.documentElement.dataset.theme;
    state.theme = currentEffective === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    persistState();
  });

  document.querySelectorAll('[data-nav-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-nav-tab') || 'today');
    });
  });

  attachDaySwipe(document.getElementById('view-today'));
  render();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Offline-Caching optional
    });
  }
}

init();
