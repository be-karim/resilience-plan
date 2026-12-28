import {
  DAY_TAGS,
  NEURO_RESET_EXERCISES,
  PLAN_DAYS,
  READINESS_LEVELS,
  WARMUP_BLOCK,
  resolveExerciseForReadiness
} from './data/plan.js';
import { getLocalDateKey } from './storage/adapter.js';
import { createLocalAdapter } from './storage/localAdapter.js';
import { createTimerController } from './components/timer.js';
import { formatDateTimeDE, renderProgressPanel } from './components/progress.js';
import { buildThreePartDetail, renderLibraryView } from './components/library.js';

const adapter = createLocalAdapter();
const loadResult = adapter.loadState();
let state = loadResult.state;
let activeTab = 'today'; // 'today' | 'library' | 'progress'
let warmupOpen = false;
let neuroOpen = false;
let storageNotice = loadResult.warning || '';
let toastTimer = null;

const libraryState = {
  category: 'all',
  query: '',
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
  }, 3600);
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
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    const isDark = root.dataset.theme === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Hellen Modus aktivieren' : 'Dunklen Modus aktivieren');
    btn.setAttribute('aria-pressed', String(isDark));
    btn.textContent = isDark ? 'Hell' : 'Dunkel';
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

const timerModal = document.getElementById('timer-modal');
const timer = createTimerController({ modalEl: timerModal });

const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightboxModal.hidden = false;
  document.body.classList.add('modal-open');
  lightboxClose.focus();
}

function closeLightbox() {
  lightboxModal.hidden = true;
  lightboxImg.removeAttribute('src');
  document.body.classList.remove('modal-open');
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!lightboxModal.hidden) closeLightbox();
    if (timer.isOpen()) timer.close();
  }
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
  return day.exercises.reduce((sum, ex) => sum + (dayLog[ex.id]?.done ? 1 : 0), 0);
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
  const next = {
    ...prev,
    ...patch
  };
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

function switchTab(nextTab) {
  activeTab = nextTab;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTodayView(container) {
  container.textContent = '';
  const checkIn = ensureTodayCheckIn();
  const readiness = checkIn.readiness || 'fresh';
  const currentDay = PLAN_DAYS.find((d) => d.id === state.selectedDayId) || PLAN_DAYS[0];

  // 1. 10-Sek.-Nervensystem-Ampel
  const ampelCard = el('section', 'panel-card ampel-section');
  const ampelHead = el('div', 'panel-head');
  ampelHead.appendChild(el('h2', 'section-title', 'Nervensystem-Check (10 Sek.)'));
  ampelHead.appendChild(el('span', 'section-eyebrow', 'Passt heute automatisch an'));
  ampelCard.appendChild(ampelHead);

  const ampelGrid = el('div', 'ampel-grid');
  for (const lvl of READINESS_LEVELS) {
    const btn = el('button', `ampel-btn ampel-btn-${lvl.color}`);
    btn.type = 'button';
    const isActive = readiness === lvl.key;
    btn.setAttribute('aria-pressed', String(isActive));
    if (isActive) btn.classList.add('is-active');
    btn.appendChild(el('span', 'ampel-btn-title', lvl.label));
    btn.appendChild(el('span', 'ampel-btn-sub', lvl.sublabel));
    btn.addEventListener('click', () => {
      const ci = ensureTodayCheckIn();
      ci.readiness = lvl.key;
      ci.updatedAt = new Date().toISOString();
      if (lvl.key === 'full') {
        neuroOpen = true;
      }
      persistState();
      render();
      showToast(
        lvl.key === 'full'
          ? 'Reset-Modus aktiv — Übungen angepasst & Neuro-Reset geöffnet.'
          : `Modus gesetzt: ${lvl.label}`
      );
    });
    ampelGrid.appendChild(btn);
  }
  ampelCard.appendChild(ampelGrid);

  const activeLvl = READINESS_LEVELS.find((l) => l.key === readiness) || READINESS_LEVELS[0];
  ampelCard.appendChild(el('p', 'ampel-hint', activeLvl.description));

  // Reset-Banner bei "Nervensystem voll"
  if (readiness === 'full') {
    const resetBanner = el('div', 'reset-banner');
    const textWrap = el('div', 'reset-banner-text');
    textWrap.appendChild(el('strong', '', 'Heute zuerst runterfahren'));
    textWrap.appendChild(
      el(
        'span',
        '',
        'Kein Maximal-Grind heute. Starte mit 2 Min. 4/6-Atmung und den sanften Nerve Glides unten.'
      )
    );
    const breathBtn = el('button', 'btn btn-primary btn-sm', '2-Min. Atem-Timer');
    breathBtn.type = 'button';
    breathBtn.addEventListener('click', () => {
      timer.open({
        title: 'Nervensystem-Reset (4/6 Atmung)',
        seconds: 120,
        timerType: 'breath',
        autostart: true
      });
    });
    resetBanner.appendChild(textWrap);
    resetBanner.appendChild(breathBtn);
    ampelCard.appendChild(resetBanner);
  }

  // Tages-Tags
  const tagHeader = el('div', 'sublabel-row');
  tagHeader.appendChild(el('span', 'mini-heading', 'Was steht heute noch an?'));
  ampelCard.appendChild(tagHeader);

  const tagsRow = el('div', 'tag-picker');
  for (const tag of DAY_TAGS) {
    const active = checkIn.tags.includes(tag);
    const tagBtn = el('button', `tag-chip${active ? ' is-selected' : ''}`, tag);
    tagBtn.type = 'button';
    tagBtn.setAttribute('aria-pressed', String(active));
    tagBtn.addEventListener('click', () => {
      const ci = ensureTodayCheckIn();
      const idx = ci.tags.indexOf(tag);
      if (idx >= 0) ci.tags.splice(idx, 1);
      else ci.tags.push(tag);
      ci.updatedAt = new Date().toISOString();
      persistState();
      render();
    });
    tagsRow.appendChild(tagBtn);
  }
  ampelCard.appendChild(tagsRow);
  container.appendChild(ampelCard);

  // 2. 7-Tage-Wechsler
  const dayNavWrap = el('div', 'day-strip-wrap');
  dayNavWrap.setAttribute('aria-label', 'Wochenrotation Tag 1 bis 7');
  const dayStrip = el('div', 'day-strip');
  for (const day of PLAN_DAYS) {
    const doneCount = countDoneForDay(day);
    const isCurrent = day.id === currentDay.id;
    const pill = el('button', `day-pill${isCurrent ? ' is-active' : ''}${doneCount === day.exercises.length ? ' is-complete' : ''}`);
    pill.type = 'button';
    pill.setAttribute('aria-pressed', String(isCurrent));
    pill.appendChild(el('span', 'day-pill-num', `Tag ${day.dayNumber}`));
    pill.appendChild(el('span', 'day-pill-count', `${doneCount}/${day.exercises.length}`));
    pill.addEventListener('click', () => {
      state.selectedDayId = day.id;
      persistState();
      render();
    });
    dayStrip.appendChild(pill);
  }
  dayNavWrap.appendChild(dayStrip);
  container.appendChild(dayNavWrap);

  // 2b. Schnell-Sprung-Leiste
  const quickBar = el('nav', 'quick-jump-bar');
  quickBar.setAttribute('aria-label', 'Schnell-Navigation');

  const mkJump = (label, handler, isLinkStyle = false) => {
    const b = el('button', `quick-jump-btn${isLinkStyle ? ' is-accent' : ''}`, label);
    b.type = 'button';
    b.addEventListener('click', handler);
    return b;
  };

  quickBar.appendChild(
    mkJump('Warm-up', () => {
      warmupOpen = true;
      render();
      document.getElementById('sec-warmup')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    })
  );
  quickBar.appendChild(
    mkJump('Neuro-Reset', () => {
      neuroOpen = true;
      render();
      document.getElementById('sec-neuro')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    })
  );
  quickBar.appendChild(
    mkJump('Übungen', () => {
      document.getElementById('sec-exercises')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    })
  );
  quickBar.appendChild(
    mkJump(
      'Bibliothek →',
      () => {
        switchTab('library');
      },
      true
    )
  );
  container.appendChild(quickBar);

  // 3. Aktiver Tag Kopf
  const dayHero = el('section', 'day-hero');
  const heroTop = el('div', 'day-hero-top');
  heroTop.appendChild(el('span', 'section-eyebrow', `Tag ${currentDay.dayNumber} · ca. ${currentDay.estimatedMinutes} Min.`));
  heroTop.appendChild(el('span', 'progress-counter', `${countDoneForDay(currentDay)} / ${currentDay.exercises.length} erledigt`));
  dayHero.appendChild(heroTop);
  dayHero.appendChild(el('h2', 'day-title', currentDay.title));
  dayHero.appendChild(el('p', 'day-subtitle', currentDay.downRegNote));
  container.appendChild(dayHero);

  // 4. Einklappbare Kurz-Module: Warm-up & Neuro-Reset
  const warmupDoneCount = checkIn.warmupDone.length;
  const wuAcc = el('details', 'module-accordion');
  wuAcc.id = 'sec-warmup';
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
    const label = el('label', `check-row${checked ? ' is-checked' : ''}`);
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
    wuBody.appendChild(label);
  }
  wuAcc.appendChild(wuBody);
  container.appendChild(wuAcc);

  // Neuro-Reset Modul
  const neuroDoneCount = checkIn.neuroDone.length;
  const nrAcc = el('details', 'module-accordion module-neuro');
  nrAcc.id = 'sec-neuro';
  nrAcc.open = neuroOpen;
  nrAcc.addEventListener('toggle', () => {
    neuroOpen = nrAcc.open;
  });
  const nrSum = el('summary', 'module-summary');
  const nrTitleWrap = el('div', 'module-sum-left');
  nrTitleWrap.appendChild(el('span', 'module-title', 'Neuro-Reset & Nerve Glides (3 Min.)'));
  nrTitleWrap.appendChild(el('span', 'module-sub', 'Ischias, Ellbogen/Arm & Vagus-Salamander'));
  nrSum.appendChild(nrTitleWrap);
  nrSum.appendChild(el('span', 'module-count', `${neuroDoneCount}/${NEURO_RESET_EXERCISES.length}`));
  nrAcc.appendChild(nrSum);

  const nrBody = el('div', 'module-body');
  nrBody.appendChild(
    el(
      'p',
      'tip-box tip-box-neuro',
      'Neuronale Mobilisationen gleiten sanft (Intensität 2–3/10) und lösen Schutzspannung im Nervensystem. Niemals in Kribbeln oder Taubheit ziehen!'
    )
  );
  const nrGrid = el('div', 'neuro-list');
  for (const nr of NEURO_RESET_EXERCISES) {
    const done = checkIn.neuroDone.includes(nr.id);
    const card = el('article', `neuro-card${done ? ' is-done' : ''}`);
    const mediaBtn = el('button', 'neuro-img-btn');
    mediaBtn.type = 'button';
    mediaBtn.setAttribute('aria-label', `${nr.name} groß anzeigen`);
    const img = document.createElement('img');
    img.src = nr.image;
    img.alt = nr.name;
    img.loading = 'lazy';
    mediaBtn.appendChild(img);
    mediaBtn.addEventListener('click', () => openLightbox(nr.image, `${nr.name} — ${nr.dose}`));

    const info = el('div', 'neuro-info');
    info.appendChild(el('span', 'mini-tag', nr.target));
    info.appendChild(el('h3', 'neuro-title', nr.name));
    info.appendChild(el('p', 'neuro-dose', nr.dose));

    buildThreePartDetail(info, nr);

    const actions = el('div', 'neuro-actions');
    const tBtn = el(
      'button',
      'btn btn-secondary btn-sm',
      nr.timerType === 'breath' ? 'Atem-Timer (2 Min.)' : `Timer (${nr.timerSeconds}s)`
    );
    tBtn.type = 'button';
    tBtn.addEventListener('click', () => {
      timer.open({
        title: nr.name,
        seconds: nr.timerSeconds,
        timerType: nr.timerType,
        autostart: false
      });
    });

    const dBtn = el('button', `btn ${done ? 'btn-done' : 'btn-primary'} btn-sm`, done ? 'Erledigt' : 'Abhaken');
    dBtn.type = 'button';
    dBtn.setAttribute('aria-pressed', String(done));
    dBtn.addEventListener('click', () => {
      const ci = ensureTodayCheckIn();
      if (done) {
        ci.neuroDone = ci.neuroDone.filter((id) => id !== nr.id);
        saveExerciseLog(nr.id, { done: false });
      } else {
        ci.neuroDone.push(nr.id);
        saveExerciseLog(nr.id, { done: true, load: 'Neuro-Slider sanft', note: '' });
      }
      ci.updatedAt = new Date().toISOString();
      persistState();
      render();
    });
    actions.appendChild(tBtn);
    actions.appendChild(dBtn);
    info.appendChild(actions);

    card.appendChild(mediaBtn);
    card.appendChild(info);
    nrGrid.appendChild(card);
  }
  nrBody.appendChild(nrGrid);
  nrAcc.appendChild(nrBody);
  container.appendChild(nrAcc);

  // 5. Die Tagesübungen
  const exList = el('div', 'exercise-list');
  exList.id = 'sec-exercises';
  currentDay.exercises.forEach((rawEx, idx) => {
    const resolved = resolveExerciseForReadiness(rawEx, readiness);
    const log = getExerciseLog(rawEx.id);
    const latest = getLatestEntryDisplay(rawEx.id);

    const card = el('article', `exercise-card${log.done ? ' is-done' : ''}${resolved.isSwapped ? ' is-swapped' : ''}`);

    // Kopfzeile
    const cardHead = el('div', 'ex-head');
    const titleWrap = el('div', 'ex-title-wrap');
    const metaRow = el('div', 'ex-meta-row');
    metaRow.appendChild(el('span', 'ex-index', `Übung ${idx + 1}/${currentDay.exercises.length}`));
    for (const t of resolved.tags.slice(0, 2)) {
      metaRow.appendChild(el('span', 'mini-tag', t));
    }
    titleWrap.appendChild(metaRow);
    titleWrap.appendChild(el('h3', 'ex-title', resolved.displayName));
    if (resolved.isSwapped) {
      titleWrap.appendChild(el('span', 'swap-badge', `Reset-Tausch statt ${resolved.originalName}`));
    }
    cardHead.appendChild(titleWrap);
    card.appendChild(cardHead);

    // Bild (klickbar für Lightbox)
    const imgBtn = el('button', 'ex-image-btn');
    imgBtn.type = 'button';
    imgBtn.setAttribute('aria-label', `${resolved.displayName} vergrößern`);
    const img = document.createElement('img');
    img.src = resolved.image;
    img.alt = `${resolved.displayName} Start- und Endposition`;
    img.loading = idx < 2 ? 'eager' : 'lazy';
    imgBtn.appendChild(img);
    imgBtn.appendChild(el('span', 'zoom-hint', 'Tippen für Großansicht'));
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
    timerBtn.addEventListener('click', () => {
      timer.open({
        title: resolved.displayName,
        seconds: resolved.timerSeconds,
        timerType: resolved.timerType,
        autostart: false
      });
    });
    doseBar.appendChild(doseText);
    doseBar.appendChild(timerBtn);
    card.appendChild(doseBar);

    // 3-teilige Struktur: Ausführung / Wofür es gut ist / Hinweise & typische Fehler
    buildThreePartDetail(card, resolved);

    // Logging-Inputs
    const logGrid = el('div', 'log-grid');
    const loadField = el('label', 'field');
    loadField.appendChild(el('span', 'field-label', 'Gewicht / Variante'));
    const loadInput = document.createElement('input');
    loadInput.type = 'text';
    loadInput.maxLength = 120;
    loadInput.placeholder = 'z. B. 12 kg KB, Band leicht';
    loadInput.value = log.load || '';
    loadInput.addEventListener('change', () => {
      saveExerciseLog(rawEx.id, { load: loadInput.value.trim() });
      showToast('Gewicht gespeichert');
    });
    loadField.appendChild(loadInput);

    const noteField = el('label', 'field');
    noteField.appendChild(el('span', 'field-label', 'Gefühl / Notiz'));
    const noteInput = document.createElement('input');
    noteInput.type = 'text';
    noteInput.maxLength = 500;
    noteInput.placeholder = 'z. B. Schulter frei, 2/10 Zug';
    noteInput.value = log.note || '';
    noteInput.addEventListener('change', () => {
      saveExerciseLog(rawEx.id, { note: noteInput.value.trim() });
      showToast('Notiz gespeichert');
    });
    noteField.appendChild(noteInput);

    logGrid.appendChild(loadField);
    logGrid.appendChild(noteField);
    card.appendChild(logGrid);

    // Footer: Letzter Stand + Abhaken
    const foot = el('div', 'ex-foot');
    const lastBox = el('div', 'last-entry');
    if (log.done && log.completedAt) {
      lastBox.textContent = `Heute erledigt · ${formatDateTimeDE(log.completedAt)}`;
    } else if (latest && latest.completedAt) {
      lastBox.textContent = `Zuletzt: ${formatDateTimeDE(latest.completedAt)}${latest.load ? ` (${latest.load})` : ''}`;
    } else {
      lastBox.textContent = 'Noch kein Eintrag gespeichert';
    }

    const doneBtn = el('button', `btn ${log.done ? 'btn-done' : 'btn-primary'} done-btn`, log.done ? 'Erledigt ✓' : 'Übung abhaken');
    doneBtn.type = 'button';
    doneBtn.setAttribute('aria-pressed', String(log.done));
    doneBtn.addEventListener('click', () => {
      const nextDone = !log.done;
      saveExerciseLog(rawEx.id, {
        done: nextDone,
        load: loadInput.value.trim(),
        note: noteInput.value.trim()
      });
      render();
      showToast(nextDone ? `${resolved.displayName} erledigt` : 'Haken entfernt');
    });

    foot.appendChild(lastBox);
    foot.appendChild(doneBtn);
    card.appendChild(foot);

    exList.appendChild(card);
  });
  container.appendChild(exList);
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

function updateNavButtons() {
  document.querySelectorAll('[data-nav-tab]').forEach((btn) => {
    const target = btn.getAttribute('data-nav-tab');
    const isActive = target === activeTab;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

function mountLibrary() {
  const mainLibrary = document.getElementById('view-library');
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
    onToggleOpen: (id) => {
      if (libraryState.openIds.has(id)) libraryState.openIds.delete(id);
      else libraryState.openIds.add(id);
      mountLibrary();
    },
    onOpenLightbox: openLightbox,
    onOpenTimer: (opts) => timer.open(opts),
    onSaveLog: (exId, patch) => {
      saveExerciseLog(exId, patch);
      mountLibrary();
    },
    getExerciseLog,
    getLatestEntry: getLatestEntryDisplay,
    onShowToast: showToast
  });
}

function render() {
  updateNavButtons();
  const mainToday = document.getElementById('view-today');
  const mainLibrary = document.getElementById('view-library');
  const mainProgress = document.getElementById('view-progress');

  mainToday.hidden = activeTab !== 'today';
  mainLibrary.hidden = activeTab !== 'library';
  mainProgress.hidden = activeTab !== 'progress';

  if (activeTab === 'today') {
    renderTodayView(mainToday);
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

  render();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Offline-Caching optional
    });
  }
}

init();
