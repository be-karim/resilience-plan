import {
  ALL_LIBRARY_EXERCISES,
  LIBRARY_CATEGORIES,
  PLAN_DAYS,
  filterLibraryExercises,
  getDayExercises
} from '../data/plan.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

export function buildThreePartDetail(container, ex) {
  const detailWrap = el('div', 'three-part-wrap');

  const execBlock = el('div', 'detail-block detail-execution');
  execBlock.appendChild(el('h4', 'detail-heading', 'Ausführung'));
  const ol = el('ol', 'detail-list');
  for (const step of ex.execution || []) {
    ol.appendChild(el('li', '', step));
  }
  execBlock.appendChild(ol);
  detailWrap.appendChild(execBlock);

  const benBlock = el('div', 'detail-block detail-benefit');
  benBlock.appendChild(el('h4', 'detail-heading', 'Wofür es gut ist'));
  benBlock.appendChild(el('p', 'detail-copy', ex.benefit || ''));
  detailWrap.appendChild(benBlock);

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

/**
 * Reine Nachschlage- & Auswahl-Bibliothek (kein doppeltes Log-Formular mehr).
 * Abgehakt und geloggt wird ausschließlich in „Heute“ und „Reset“.
 */
export function renderLibraryView({
  container,
  state,
  libraryState,
  onQueryChange,
  onCategoryChange,
  onModeChange,
  onTargetDayChange,
  onAddToDay,
  onRemoveFromDay,
  onReplaceInDay,
  onHideBaseOnly,
  onCancelSwap,
  onToggleOpen,
  onOpenLightbox,
  onOpenTimer
}) {
  container.textContent = '';

  const swap = libraryState.swapTarget || null;
  const targetDayId = swap ? swap.dayId : libraryState.targetDayId || state.selectedDayId || 'day-1';
  const targetDay = PLAN_DAYS.find((d) => d.id === targetDayId) || PLAN_DAYS[0];
  const dayExercises = getDayExercises(targetDay, state.dayExtras, state.dayHidden);
  const inTargetIds = new Set(dayExercises.map((ex) => ex.id));
  const customInTargetIds = new Set(
    Array.isArray(state.dayExtras?.[targetDay.id]) ? state.dayExtras[targetDay.id] : []
  );
  const hideInDay = swap ? true : Boolean(libraryState.hideInDay);
  const excludeIds = hideInDay ? inTargetIds : null;
  if (swap && excludeIds) {
    excludeIds.add(swap.replaceId);
  }

  // Tauschen-Banner (nur aktiv, wenn in „Heute“ auf „Tauschen“ getippt wurde)
  if (swap) {
    const banner = el('section', 'panel-card swap-banner');
    const txt = el('div', 'swap-banner-text');
    txt.appendChild(el('span', 'section-eyebrow', `Tag ${swap.dayNumber} anpassen`));
    txt.appendChild(el('strong', 'swap-banner-title', `Ersatz für „${swap.replaceName}“ wählen`));
    banner.appendChild(txt);

    const actions = el('div', 'swap-banner-actions');
    const hideBtn = el('button', 'btn btn-secondary btn-sm', 'Nur ausblenden');
    hideBtn.type = 'button';
    hideBtn.addEventListener('click', () => onHideBaseOnly(swap.dayId, swap.replaceId, swap.replaceName));

    const cancelBtn = el('button', 'btn btn-danger btn-sm', 'Abbrechen');
    cancelBtn.type = 'button';
    cancelBtn.addEventListener('click', onCancelSwap);

    actions.appendChild(hideBtn);
    actions.appendChild(cancelBtn);
    banner.appendChild(actions);
    container.appendChild(banner);
  }

  const headerCard = el('section', 'panel-card library-head-card');
  headerCard.appendChild(el('h2', 'section-title', swap ? 'Alternative auswählen' : 'Übungs-Bibliothek'));

  // Modus-Umschalter nur außerhalb des Tauschen-Modus
  if (!swap) {
    const modeBar = el('div', 'library-mode-bar');
    const toggle = el('div', 'segmented-toggle');
    toggle.setAttribute('role', 'group');
    toggle.setAttribute('aria-label', 'Anzeigemodus Bibliothek');

    const btnForDay = el('button', `seg-btn${hideInDay ? ' is-active' : ''}`, `+ Für Tag ${targetDay.dayNumber}`);
    btnForDay.type = 'button';
    btnForDay.setAttribute('aria-pressed', String(hideInDay));
    btnForDay.addEventListener('click', () => onModeChange(true));

    const btnAll = el('button', `seg-btn${!hideInDay ? ' is-active' : ''}`, `Alle (${ALL_LIBRARY_EXERCISES.length})`);
    btnAll.type = 'button';
    btnAll.setAttribute('aria-pressed', String(!hideInDay));
    btnAll.addEventListener('click', () => onModeChange(false));

    toggle.appendChild(btnForDay);
    toggle.appendChild(btnAll);

    const daySelect = document.createElement('select');
    daySelect.className = 'day-select';
    daySelect.setAttribute('aria-label', 'Ziel-Tag auswählen');
    for (const d of PLAN_DAYS) {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = `Tag ${d.dayNumber}`;
      if (d.id === targetDay.id) opt.selected = true;
      daySelect.appendChild(opt);
    }
    daySelect.addEventListener('change', () => onTargetDayChange(daySelect.value));

    modeBar.appendChild(toggle);
    modeBar.appendChild(daySelect);
    headerCard.appendChild(modeBar);

    if (hideInDay) {
      headerCard.appendChild(
        el(
          'p',
          'mode-helper-copy',
          `Bereits in Tag ${targetDay.dayNumber} enthaltene Übungen werden automatisch ausgeblendet.`
        )
      );
    }
  }

  // Suchfeld
  const searchWrap = el('div', 'library-search-wrap');
  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.className = 'library-search-input';
  searchInput.placeholder = 'Suchen: z. B. Animal, Achsel, Shin, Bizeps…';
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

  // 6 trennscharfe Kategorie-Chips
  const stripWrap = el('div', 'category-strip-wrap');
  stripWrap.setAttribute('aria-label', 'Kategorien');
  const strip = el('div', 'category-strip');

  for (const cat of LIBRARY_CATEGORIES) {
    const count = filterLibraryExercises({ category: cat.key, query: '', excludeIds }).length;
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
    query: libraryState.query,
    excludeIds
  });

  const activeCat = LIBRARY_CATEGORIES.find((c) => c.key === libraryState.category) || LIBRARY_CATEGORIES[0];
  const metaRow = el('div', 'library-meta-row');
  metaRow.appendChild(
    el(
      'span',
      'library-result-count',
      swap
        ? `${results.length} mögliche Alternativen · „${activeCat.label}“`
        : hideInDay
          ? `${results.length} weitere für Tag ${targetDay.dayNumber} · „${activeCat.label}“`
          : `${results.length} ${results.length === 1 ? 'Übung' : 'Übungen'} in „${activeCat.label}“`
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
      el(
        'p',
        'muted-copy',
        hideInDay
          ? 'Probiere eine andere Kategorie oder einen kürzeren Begriff.'
          : 'Setze die Filter zurück, um alle 50 Übungen zu sehen.'
      )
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
    const isInTargetDay = inTargetIds.has(ex.id);
    const isCustomInTarget = customInTargetIds.has(ex.id);

    const card = el('article', `library-card${isOpen ? ' is-open' : ''}`);
    const topRow = el('div', 'library-top-row');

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
    if (isInTargetDay && !hideInDay) {
      topMeta.appendChild(el('span', 'mini-tag in-day-pill', `In Tag ${targetDay.dayNumber}`));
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
    topRow.appendChild(headBtn);

    if (swap) {
      const repBtn = el('button', 'quick-add-btn', 'Ersetzen');
      repBtn.type = 'button';
      repBtn.setAttribute('aria-label', `${swap.replaceName} durch ${ex.name} ersetzen`);
      repBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        onReplaceInDay(swap.dayId, swap.replaceId, swap.replaceName, ex);
      });
      topRow.appendChild(repBtn);
    } else if (!isInTargetDay) {
      const addBtn = el('button', 'quick-add-btn', `+ Tag ${targetDay.dayNumber}`);
      addBtn.type = 'button';
      addBtn.setAttribute('aria-label', `${ex.name} zu Tag ${targetDay.dayNumber} hinzufügen`);
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        onAddToDay(targetDay.id, ex);
      });
      topRow.appendChild(addBtn);
    }

    card.appendChild(topRow);

    if (isOpen) {
      const body = el('div', 'library-card-body');

      const imgBtn = el('button', 'ex-image-btn ex-image-compact');
      imgBtn.type = 'button';
      imgBtn.setAttribute('aria-label', `${ex.name} vergrößern`);
      const bigImg = document.createElement('img');
      bigImg.src = ex.image;
      bigImg.alt = `${ex.name} Start- und Endposition`;
      imgBtn.appendChild(bigImg);
      imgBtn.appendChild(el('span', 'zoom-hint', 'Großansicht'));
      imgBtn.addEventListener('click', () => onOpenLightbox(ex.image, `${ex.name} · ${ex.defaultDose || ''}`));
      body.appendChild(imgBtn);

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

      buildThreePartDetail(body, ex);

      const libActions = el('div', 'lib-detail-actions');
      if (swap) {
        const repFootBtn = el('button', 'btn btn-primary', `Als Ersatz für Tag ${swap.dayNumber} nehmen`);
        repFootBtn.type = 'button';
        repFootBtn.addEventListener('click', () => onReplaceInDay(swap.dayId, swap.replaceId, swap.replaceName, ex));
        libActions.appendChild(repFootBtn);
      } else if (isCustomInTarget) {
        const remBtn = el('button', 'btn btn-danger', `Aus Tag ${targetDay.dayNumber} entfernen`);
        remBtn.type = 'button';
        remBtn.addEventListener('click', () => onRemoveFromDay(targetDay.id, ex));
        libActions.appendChild(remBtn);
      } else if (!isInTargetDay) {
        const addFootBtn = el('button', 'btn btn-primary', `+ Zu Tag ${targetDay.dayNumber} hinzufügen`);
        addFootBtn.type = 'button';
        addFootBtn.addEventListener('click', () => onAddToDay(targetDay.id, ex));
        libActions.appendChild(addFootBtn);
      }
      if (libActions.childNodes.length > 0) body.appendChild(libActions);

      card.appendChild(body);
    }

    list.appendChild(card);
  }

  container.appendChild(list);
}
