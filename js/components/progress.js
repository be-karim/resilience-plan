import { ALL_EXERCISES_MAP, READINESS_LEVELS, TENDON_STATUS_LEVELS } from '../data/plan.js';
import { getLocalDateKey } from '../storage/adapter.js';

export function formatDateTimeDE(isoString) {
  if (!isoString) return '';
  const dt = new Date(isoString);
  if (Number.isNaN(dt.getTime())) return '';
  return new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(dt);
}

export function formatDateDE(dateKey) {
  if (!dateKey || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return dateKey || '';
  const [y, m, d] = dateKey.split('-');
  return `${d}.${m}.${y}`;
}

export function getReadinessMeta(key) {
  return READINESS_LEVELS.find((lvl) => lvl.key === key) || READINESS_LEVELS[0];
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

export function renderProgressPanel({
  container,
  state,
  syncMeta,
  onExport,
  onImportFile,
  onResetAll
}) {
  container.textContent = '';

  const allDates = new Set([
    ...Object.keys(state.checkIns || {}),
    ...Object.keys(state.logs || {})
  ]);

  // Letzte 7 Tage berechnen
  const now = new Date();
  const weekKeys = new Set();
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    weekKeys.add(getLocalDateKey(d));
  }

  let weekExercisesDone = 0;
  let activeDays = 0;
  let fullDaysCount = 0;
  const timeline = [];

  const sortedDates = Array.from(allDates).sort((a, b) => (a < b ? 1 : -1));
  for (const dateKey of sortedDates) {
    const checkIn = state.checkIns?.[dateKey];
    const dayLog = state.logs?.[dateKey] || {};
    const doneEntries = Object.entries(dayLog).filter(([, rec]) => rec && rec.done);
    const hasActivity =
      doneEntries.length > 0 ||
      (checkIn &&
        (checkIn.tendonStatus ||
          checkIn.tags?.length > 0 ||
          checkIn.warmupDone?.length > 0 ||
          checkIn.neuroDone?.length > 0));

    if (!hasActivity) continue;
    activeDays += 1;

    if (weekKeys.has(dateKey)) {
      weekExercisesDone += doneEntries.length;
      if (checkIn?.readiness === 'full') fullDaysCount += 1;
    }

    // Neuesten Zeitstempel des Tages bestimmen
    let latestIso = checkIn?.updatedAt || '';
    for (const [, rec] of doneEntries) {
      if (rec.completedAt && (!latestIso || rec.completedAt > latestIso)) {
        latestIso = rec.completedAt;
      }
    }

    timeline.push({
      dateKey,
      latestIso,
      readiness: checkIn?.readiness || 'fresh',
      tendonStatus: checkIn?.tendonStatus || '',
      tags: checkIn?.tags || [],
      warmupCount: checkIn?.warmupDone?.length || 0,
      neuroCount: checkIn?.neuroDone?.length || 0,
      doneEntries
    });
  }

  // Kennzahlen
  const statsGrid = el('div', 'stats-grid');
  const makeStat = (value, label) => {
    const card = el('div', 'stat-card');
    card.appendChild(el('div', 'stat-value', value));
    card.appendChild(el('div', 'stat-label', label));
    return card;
  };
  statsGrid.appendChild(makeStat(String(weekExercisesDone), 'Übungen (7 Tage)'));
  statsGrid.appendChild(makeStat(String(activeDays), 'Aktive Tage gesamt'));
  statsGrid.appendChild(makeStat(String(fullDaysCount), 'Reset-Tage (7 T.)'));
  container.appendChild(statsGrid);

  // Backup- & Sync-Sektion
  const backupCard = el('section', 'panel-card');
  const backupHead = el('div', 'panel-head');
  backupHead.appendChild(el('h2', 'section-title', 'Speicher & Backup'));
  const syncBadge = el('span', 'sync-badge', `${syncMeta.label} · Cloud-Sync vorbereitet`);
  backupHead.appendChild(syncBadge);
  backupCard.appendChild(backupHead);

  backupCard.appendChild(
    el(
      'p',
      'muted-copy',
      'Alle Trainings-Logs, Gewichte und Ampel-Checks liegen aktuell sicher in deinem Browser. Exportiere regelmäßig ein JSON-Backup, um es auf ein anderes Gerät zu übernehmen.'
    )
  );

  const btnRow = el('div', 'backup-actions');
  const exportBtn = el('button', 'btn btn-primary', 'Backup exportieren (JSON)');
  exportBtn.type = 'button';
  exportBtn.addEventListener('click', onExport);

  const importLabel = el('label', 'btn btn-secondary file-btn', 'Backup importieren');
  const importInput = document.createElement('input');
  importInput.type = 'file';
  importInput.accept = '.json,application/json';
  importInput.className = 'sr-only';
  importInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) onImportFile(file);
    importInput.value = '';
  });
  importLabel.appendChild(importInput);

  const resetBtn = el('button', 'btn btn-danger', 'Alle Daten zurücksetzen');
  resetBtn.type = 'button';
  resetBtn.addEventListener('click', onResetAll);

  btnRow.appendChild(exportBtn);
  btnRow.appendChild(importLabel);
  btnRow.appendChild(resetBtn);
  backupCard.appendChild(btnRow);
  container.appendChild(backupCard);

  // Historie
  const historyCard = el('section', 'panel-card');
  historyCard.appendChild(el('h2', 'section-title', 'Trainings-Historie'));

  if (timeline.length === 0) {
    const empty = el('div', 'empty-state');
    empty.appendChild(el('p', 'empty-title', 'Noch keine Einträge gespeichert'));
    empty.appendChild(
      el(
        'p',
        'muted-copy',
        'Hake im Tab „Heute“ deine erste Übung oder ein Neuro-Reset ab — hier siehst du dann deinen Verlauf mit Datum und Uhrzeit.'
      )
    );
    historyCard.appendChild(empty);
  } else {
    const list = el('div', 'history-list');
    for (const day of timeline) {
      const item = el('article', 'history-item');
      const head = el('div', 'history-head');

      const dateGroup = el('div', 'history-date-group');
      const formattedStamp = day.latestIso ? formatDateTimeDE(day.latestIso) : formatDateDE(day.dateKey);
      dateGroup.appendChild(el('strong', 'history-date', formattedStamp));
      const meta = getReadinessMeta(day.readiness);
      const pill = el('span', `ampel-pill ampel-${meta.color}`, meta.label);
      head.appendChild(dateGroup);
      head.appendChild(pill);
      item.appendChild(head);

      if (day.tendonStatus || day.tags.length > 0 || day.warmupCount > 0 || day.neuroCount > 0) {
        const subRow = el('div', 'tag-row');
        if (day.tendonStatus) {
          const tMeta = TENDON_STATUS_LEVELS.find((t) => t.key === day.tendonStatus);
          if (tMeta) {
            subRow.appendChild(el('span', `ampel-pill ampel-${tMeta.color}`, `Sehnen: ${tMeta.label}`));
          }
        }
        for (const tag of day.tags) {
          subRow.appendChild(el('span', 'mini-tag', tag));
        }
        if (day.warmupCount > 0) {
          subRow.appendChild(el('span', 'mini-tag mini-tag-subtle', `Warm-up ${day.warmupCount}/4`));
        }
        if (day.neuroCount > 0) {
          subRow.appendChild(el('span', 'mini-tag mini-tag-subtle', `Neuro-Reset ${day.neuroCount}/3`));
        }
        item.appendChild(subRow);
      }

      if (day.doneEntries.length > 0) {
        const ul = el('ul', 'history-exercises');
        for (const [exId, rec] of day.doneEntries) {
          const exMeta = ALL_EXERCISES_MAP.get(exId);
          const li = el('li', 'history-ex-row');
          const top = el('div', 'history-ex-top');
          top.appendChild(el('span', 'history-ex-name', exMeta ? exMeta.name : exId));
          if (rec.completedAt) {
            top.appendChild(el('span', 'history-ex-time', formatDateTimeDE(rec.completedAt)));
          }
          li.appendChild(top);
          if (rec.load) {
            li.appendChild(el('div', 'history-ex-load', `Last/Variante: ${rec.load}`));
          }
          if (rec.note) {
            li.appendChild(el('div', 'history-ex-note', rec.note));
          }
          ul.appendChild(li);
        }
        item.appendChild(ul);
      }

      list.appendChild(item);
    }
    historyCard.appendChild(list);
  }

  container.appendChild(historyCard);
}
