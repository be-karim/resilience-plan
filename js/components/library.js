import { LIBRARY_CATEGORIES, filterLibraryExercises } from '../data/plan.js';
import { formatDateTimeDE } from './progress.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function buildThreePartDetail(container, ex) {
  const detailWrap = el('div', 'three-part-wrap');

  // 1. Ausführung
  const execBlock = el('div', 'detail-block detail-execution');
  execBlock.appendChild(el('h4', 'detail-heading', 'Ausführung'));
  const ol = el('ol', 'detail-list');
  for (const step of ex.execution || []) {
    ol.appendChild(el('li', '', step));
  }
  execBlock.appendChild(ol);
  detailWrap.appendChild(execBlock);

  // 2. Wofür es gut ist
  const benBlock = el('div', 'detail-block detail-benefit');
  benBlock.appendChild(el('h4', 'detail-heading', 'Wofür es gut ist'));
  benBlock.appendChild(el('p', 'detail-copy', ex.benefit || ''));
  detailWrap.appendChild(benBlock);

  // 3. Hinweise & typische Fehler
  const hintBlock = el('div', 'detail-block detail-hints');
  hintBlock.appendChild(el('h4', 'detail-heading', 'Hinweise & typische Fehler'));
  const ul = el('ul', 'detail-list');
  for (const h of ex.hints || []) {
    ul.appendChild(el('li', '', h));
  }
  hintBlock.appendChild(ul);
  detailWrap.appendChild(hintBlock);

  container.appendChild(detailWrap);
}

export { buildThreePartDetail };

export function renderLibraryView({
  container,
  state,
  libraryState,
  onQueryChange,
  onCategoryChange,
  onToggleOpen,
  onOpenLightbox,
  onOpenTimer,
  onSaveLog,
  getExerciseLog,
  getLatestEntry,
  onShowToast
}) {
  container.textContent = '';

  const headerCard = el('section', 'panel-card library-head-card');
  headerCard.appendChild(el('h2', 'section-title', 'Übungs-Bibliothek'));
  headerCard.appendChild(
    el(
      'p',
      'muted-copy',
      'Suche gezielt nach Übungen oder filtere nach Vorbeugung (Shin Splints, Bizepssehne, Rotatoren, Lat & Achsel, Alltag).'
    )
  );

  // Suchfeld
  const searchWrap = el('div', 'library-search-wrap');
  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.className = 'library-search-input';
  searchInput.placeholder = 'Suchen: z. B. Achsel, Shin, Bizeps, Rotatoren, Budokon…';
  searchInput.setAttribute('aria-label', 'Übungen durchsuchen');
  searchInput.value = libraryState.query || '';

  const clearBtn = el('button', 'library-clear-btn', '×');
  clearBtn.type = 'button';
  clearBtn.setAttribute('aria-label', 'Suche leeren');
  clearBtn.hidden = !searchInput.value;

  searchInput.addEventListener('input', () => {
    clearBtn.hidden = !searchInput.value;
    onQueryChange(searchInput.value);
  });
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.hidden = true;
    onQueryChange('');
    searchInput.focus();
  });

  searchWrap.appendChild(searchInput);
  searchWrap.appendChild(clearBtn);
  headerCard.appendChild(searchWrap);

  // Kategorie-Filter Chips
  const stripWrap = el('div', 'category-strip-wrap');
  stripWrap.setAttribute('aria-label', 'Vorbeugungs-Kategorien');
  const strip = el('div', 'category-strip');

  for (const cat of LIBRARY_CATEGORIES) {
    const count = filterLibraryExercises({ category: cat.key, query: '' }).length;
    const isActive = libraryState.category === cat.key;
    const chip = el('button', `cat-chip${isActive ? ' is-selected' : ''}`);
    chip.type = 'button';
    chip.setAttribute('aria-pressed', String(isActive));
    chip.appendChild(el('span', 'cat-chip-label', cat.label));
    chip.appendChild(el('span', 'cat-chip-count', String(count)));
    chip.addEventListener('click', () => onCategoryChange(cat.key));
    strip.appendChild(chip);
  }
  stripWrap.appendChild(strip);
  headerCard.appendChild(stripWrap);

  container.appendChild(headerCard);

  // Gefilterte Ergebnisse
  const results = filterLibraryExercises({
    category: libraryState.category,
    query: libraryState.query
  });

  const activeCat = LIBRARY_CATEGORIES.find((c) => c.key === libraryState.category) || LIBRARY_CATEGORIES[0];
  const metaRow = el('div', 'library-meta-row');
  metaRow.appendChild(
    el(
      'span',
      'library-result-count',
      `${results.length} ${results.length === 1 ? 'Übung' : 'Übungen'} in „${activeCat.label}“`
    )
  );
  if (activeCat.description) {
    metaRow.appendChild(el('span', 'library-cat-desc', activeCat.description));
  }
  container.appendChild(metaRow);

  if (results.length === 0) {
    const empty = el('section', 'panel-card empty-state');
    empty.appendChild(el('p', 'empty-title', 'Keine passenden Übungen gefunden'));
    empty.appendChild(
      el('p', 'muted-copy', 'Probiere einen kürzeren Begriff (z. B. „Achsel“, „Hüfte“ oder „Sehne“) oder setze die Filter zurück.')
    );
    const resetBtn = el('button', 'btn btn-primary btn-sm', 'Filter zurücksetzen');
    resetBtn.type = 'button';
    resetBtn.addEventListener('click', () => {
      onQueryChange('');
      onCategoryChange('all');
    });
    empty.appendChild(resetBtn);
    container.appendChild(empty);
    return;
  }

  const list = el('div', 'library-list');
  for (const ex of results) {
    const isOpen = libraryState.openIds.has(ex.id);
    const log = getExerciseLog(ex.id);
    const latest = getLatestEntry(ex.id);

    const card = el('article', `library-card${log.done ? ' is-done' : ''}${isOpen ? ' is-open' : ''}`);

    // Kompakter Kopf zum Auf-/Zuklappen
    const headBtn = el('button', 'library-card-head');
    headBtn.type = 'button';
    headBtn.setAttribute('aria-expanded', String(isOpen));

    const thumb = document.createElement('img');
    thumb.src = ex.image;
    thumb.alt = ex.name;
    thumb.className = 'library-thumb';
    thumb.loading = 'lazy';

    const summary = el('div', 'library-summary');
    const topMeta = el('div', 'ex-meta-row');
    topMeta.appendChild(el('span', 'source-badge', ex.sourceLabel || 'Bibliothek'));
    for (const t of (ex.tags || []).slice(0, 1)) {
      topMeta.appendChild(el('span', 'mini-tag', t));
    }
    if (log.done) {
      topMeta.appendChild(el('span', 'mini-tag done-pill', 'Heute ✓'));
    }
    summary.appendChild(topMeta);
    summary.appendChild(el('h3', 'library-title', ex.name));
    summary.appendChild(el('p', 'library-teaser', ex.benefit));

    const chevron = el('span', 'library-chevron', isOpen ? '−' : '+');
    chevron.setAttribute('aria-hidden', 'true');

    headBtn.appendChild(thumb);
    headBtn.appendChild(summary);
    headBtn.appendChild(chevron);
    headBtn.addEventListener('click', () => onToggleOpen(ex.id));
    card.appendChild(headBtn);

    if (isOpen) {
      const body = el('div', 'library-card-body');

      // Großes Bild mit Lightbox
      const imgBtn = el('button', 'ex-image-btn');
      imgBtn.type = 'button';
      imgBtn.setAttribute('aria-label', `${ex.name} vergrößern`);
      const bigImg = document.createElement('img');
      bigImg.src = ex.image;
      bigImg.alt = `${ex.name} Start- und Endposition`;
      imgBtn.appendChild(bigImg);
      imgBtn.appendChild(el('span', 'zoom-hint', 'Tippen für Großansicht'));
      imgBtn.addEventListener('click', () => onOpenLightbox(ex.image, `${ex.name} · ${ex.defaultDose || ''}`));
      body.appendChild(imgBtn);

      // Dosis & Timer
      const doseBar = el('div', 'dose-bar');
      const doseText = el('div', 'dose-text');
      doseText.appendChild(el('strong', 'dose-value', ex.defaultDose || '3 × 30 Sek.'));
      doseText.appendChild(el('span', 'dose-tempo', ex.sourceLabel || ''));
      const timerBtn = el(
        'button',
        'btn btn-secondary timer-launch-btn',
        ex.timerType === 'breath'
          ? 'Atem-Timer'
          : ex.timerType === 'rest'
            ? `Pause ${ex.timerSeconds || 60}s`
            : `Hold ${ex.timerSeconds || 30}s`
      );
      timerBtn.type = 'button';
      timerBtn.addEventListener('click', () =>
        onOpenTimer({
          title: ex.name,
          seconds: ex.timerSeconds || 30,
          timerType: ex.timerType || 'hold',
          autostart: false
        })
      );
      doseBar.appendChild(doseText);
      doseBar.appendChild(timerBtn);
      body.appendChild(doseBar);

      // 3-teilige Struktur
      buildThreePartDetail(body, ex);

      // Logging direkt in der Bibliothek
      const logGrid = el('div', 'log-grid');
      const loadField = el('label', 'field');
      loadField.appendChild(el('span', 'field-label', 'Gewicht / Variante'));
      const loadInput = document.createElement('input');
      loadInput.type = 'text';
      loadInput.maxLength = 120;
      loadInput.placeholder = 'z. B. Band leicht, 8 kg KB';
      loadInput.value = log.load || '';
      loadInput.addEventListener('change', () => {
        onSaveLog(ex.id, { load: loadInput.value.trim() });
        onShowToast('Gewicht gespeichert');
      });
      loadField.appendChild(loadInput);

      const noteField = el('label', 'field');
      noteField.appendChild(el('span', 'field-label', 'Gefühl / Notiz'));
      const noteInput = document.createElement('input');
      noteInput.type = 'text';
      noteInput.maxLength = 500;
      noteInput.placeholder = 'z. B. Achsel deutlich lockerer';
      noteInput.value = log.note || '';
      noteInput.addEventListener('change', () => {
        onSaveLog(ex.id, { note: noteInput.value.trim() });
        onShowToast('Notiz gespeichert');
      });
      noteField.appendChild(noteInput);
      logGrid.appendChild(loadField);
      logGrid.appendChild(noteField);
      body.appendChild(logGrid);

      const foot = el('div', 'ex-foot');
      const lastBox = el('div', 'last-entry');
      if (log.done && log.completedAt) {
        lastBox.textContent = `Heute erledigt · ${formatDateTimeDE(log.completedAt)}`;
      } else if (latest && latest.completedAt) {
        lastBox.textContent = `Zuletzt: ${formatDateTimeDE(latest.completedAt)}${latest.load ? ` (${latest.load})` : ''}`;
      } else {
        lastBox.textContent = 'Noch kein Eintrag gespeichert';
      }

      const doneBtn = el('button', `btn ${log.done ? 'btn-done' : 'btn-primary'} done-btn`, log.done ? 'Erledigt ✓' : 'Heute abhaken');
      doneBtn.type = 'button';
      doneBtn.setAttribute('aria-pressed', String(log.done));
      doneBtn.addEventListener('click', () => {
        const nextDone = !log.done;
        onSaveLog(ex.id, {
          done: nextDone,
          load: loadInput.value.trim(),
          note: noteInput.value.trim()
        });
        onShowToast(nextDone ? `${ex.name} erledigt` : 'Haken entfernt');
      });
      foot.appendChild(lastBox);
      foot.appendChild(doneBtn);
      body.appendChild(foot);

      card.appendChild(body);
    }

    list.appendChild(card);
  }

  container.appendChild(list);
}
