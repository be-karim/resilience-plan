import { DAY_TAGS, NEURO_RESET_EXERCISES, READINESS_LEVELS, TENDON_STATUS_LEVELS } from '../data/plan.js';
import { buildThreePartDetail } from './library.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

export function renderResetView({
  container,
  checkIn,
  openNeuroIds,
  onSetReadiness,
  onSetTendonStatus,
  onToggleTag,
  onToggleNeuroOpen,
  onToggleNeuroDone,
  onOpenLightbox,
  onOpenTimer
}) {
  container.textContent = '';
  const readiness = checkIn.readiness || 'fresh';

  // 1. Ruhiger Intro-Kopf
  const intro = el('section', 'reset-intro');
  intro.appendChild(
    el('p', 'reset-intro-copy', 'Steuere deine Tagesform, fahre ein überlastetes Nervensystem herunter und halte deine Nervenbahnen geschmeidig.')
  );
  container.appendChild(intro);

  // 2. 10-Sek.-Tagesform-Check (Ampel)
  const ampelCard = el('section', 'panel-card reset-card-spaced');
  const ampelHead = el('div', 'panel-head');
  ampelHead.appendChild(el('h2', 'section-title', 'Tagesform-Check (10 Sek.)'));
  ampelHead.appendChild(el('span', 'section-eyebrow', 'Passt „Heute“ an'));
  ampelCard.appendChild(ampelHead);

  const ampelGrid = el('div', 'ampel-grid');
  for (const lvl of READINESS_LEVELS) {
    const shortLabel = lvl.key === 'full' ? 'Voll (Reset)' : lvl.label;
    const btn = el('button', `ampel-btn ampel-btn-${lvl.color}`);
    btn.type = 'button';
    const isActive = readiness === lvl.key;
    btn.setAttribute('aria-pressed', String(isActive));
    if (isActive) btn.classList.add('is-active');
    btn.appendChild(el('span', 'ampel-btn-title', shortLabel));
    btn.appendChild(el('span', 'ampel-btn-sub', lvl.sublabel));
    btn.addEventListener('click', () => onSetReadiness(lvl.key, lvl.label));
    ampelGrid.appendChild(btn);
  }
  ampelCard.appendChild(ampelGrid);

  const activeLvl = READINESS_LEVELS.find((l) => l.key === readiness) || READINESS_LEVELS[0];
  ampelCard.appendChild(el('p', 'ampel-hint', activeLvl.description));
  container.appendChild(ampelCard);

  // 2b. 1-Tipp Morgen-Sehnen-Check (24h-Regel)
  const tendonStatus = checkIn.tendonStatus || '';
  const tendonCard = el('section', 'panel-card reset-card-spaced');
  const tendonHead = el('div', 'panel-head');
  tendonHead.appendChild(el('h2', 'section-title', 'Morgen-Sehnen-Check (24h-Regel)'));
  tendonHead.appendChild(el('span', 'section-eyebrow', 'Bizeps · Ellbogen · Achilles'));
  tendonCard.appendChild(tendonHead);

  const tendonGrid = el('div', 'tendon-grid');
  for (const t of TENDON_STATUS_LEVELS) {
    const isSelected = tendonStatus === t.key;
    const tBtn = el('button', `ampel-btn tendon-btn ampel-btn-${t.color}${isSelected ? ' is-active' : ''}`);
    tBtn.type = 'button';
    tBtn.setAttribute('aria-pressed', String(isSelected));
    tBtn.appendChild(el('span', 'ampel-btn-title', t.label));
    tBtn.addEventListener('click', () => onSetTendonStatus(isSelected ? '' : t.key, t.label));
    tendonGrid.appendChild(tBtn);
  }
  tendonCard.appendChild(tendonGrid);

  const activeTendon = TENDON_STATUS_LEVELS.find((t) => t.key === tendonStatus);
  tendonCard.appendChild(
    el(
      'p',
      'ampel-hint',
      activeTendon
        ? activeTendon.hint
        : 'Tippe morgens 1×, wie sich deine Sehnen im Vergleich zu gestern anfühlen.'
    )
  );
  container.appendChild(tendonCard);

  // 3. Sofort-Atem-Reset
  const breathCard = el('section', 'panel-card breath-hero-card reset-card-spaced');
  const breathCopy = el('div', 'breath-hero-copy');
  breathCopy.appendChild(el('span', 'section-eyebrow', 'Sofort-Entlastung · 4 / 6 Atmung'));
  breathCopy.appendChild(el('h2', 'breath-hero-title', 'Kurz runterfahren'));
  breathCopy.appendChild(
    el(
      'p',
      'muted-copy',
      '4 Sek. ruhig durch die Nase ein, 6 Sek. langsam aus — senkt Grundspannung vor oder nach harten Einheiten.'
    )
  );
  const breathActions = el('div', 'breath-hero-actions');
  const btn2 = el('button', 'btn btn-primary', '2-Min. Atem-Reset starten');
  btn2.type = 'button';
  btn2.addEventListener('click', () => {
    onOpenTimer({
      title: 'Atem-Reset (4 / 6)',
      seconds: 120,
      timerType: 'breath',
      autostart: true
    });
  });
  const btn1 = el('button', 'btn btn-secondary', '1 Min.');
  btn1.type = 'button';
  btn1.addEventListener('click', () => {
    onOpenTimer({
      title: 'Kurzer Atem-Reset (4 / 6)',
      seconds: 60,
      timerType: 'breath',
      autostart: true
    });
  });
  breathActions.appendChild(btn2);
  breathActions.appendChild(btn1);
  breathCard.appendChild(breathCopy);
  breathCard.appendChild(breathActions);
  container.appendChild(breathCard);

  // 4. Heutige Zusatzbelastung (Tages-Tags)
  const tagCard = el('section', 'panel-card reset-card-spaced');
  const tagHead = el('div', 'panel-head');
  tagHead.appendChild(el('h2', 'section-title', 'Heutige Belastung'));
  tagHead.appendChild(el('span', 'section-eyebrow', 'Für deinen Verlauf'));
  tagCard.appendChild(tagHead);

  const tagsRow = el('div', 'tag-picker');
  for (const tag of DAY_TAGS) {
    const active = checkIn.tags.includes(tag);
    const tagBtn = el('button', `tag-chip${active ? ' is-selected' : ''}`, tag);
    tagBtn.type = 'button';
    tagBtn.setAttribute('aria-pressed', String(active));
    tagBtn.addEventListener('click', () => onToggleTag(tag));
    tagsRow.appendChild(tagBtn);
  }
  tagCard.appendChild(tagsRow);
  container.appendChild(tagCard);

  // 5. Neuronale Mobilisation & Vagus-Reset (3 kompakte, aufklappbare Karten)
  const neuroHead = el('div', 'reset-section-head');
  neuroHead.appendChild(el('h2', 'section-title', 'Nerve Glides & Vagus-Reset'));
  neuroHead.appendChild(
    el('span', 'module-count', `${checkIn.neuroDone.length}/${NEURO_RESET_EXERCISES.length}`)
  );
  container.appendChild(neuroHead);

  container.appendChild(
    el(
      'p',
      'tip-box tip-box-neuro',
      'Sanftes Gleiten (2–3/10) löst Schutzspannung in Nerven und Gewebe — niemals in Kribbeln oder Taubheit ziehen!'
    )
  );

  const list = el('div', 'neuro-list');
  for (const nr of NEURO_RESET_EXERCISES) {
    const done = checkIn.neuroDone.includes(nr.id);
    const isOpen = openNeuroIds.has(nr.id);
    const card = el('article', `library-card neuro-compact-card${done ? ' is-done' : ''}${isOpen ? ' is-open' : ''}`);

    const headBtn = el('button', 'library-card-head');
    headBtn.type = 'button';
    headBtn.setAttribute('aria-expanded', String(isOpen));

    const thumb = document.createElement('img');
    thumb.src = nr.image;
    thumb.alt = nr.name;
    thumb.className = 'library-thumb';
    thumb.loading = 'lazy';

    const sum = el('div', 'library-summary');
    const meta = el('div', 'ex-meta-row');
    meta.appendChild(el('span', 'mini-tag', nr.target));
    if (done) meta.appendChild(el('span', 'mini-tag done-pill', 'Heute ✓'));
    sum.appendChild(meta);
    sum.appendChild(el('h3', 'library-title', nr.name));
    sum.appendChild(el('p', 'library-teaser', nr.dose));

    const chevron = el('span', 'library-chevron', isOpen ? '−' : '+');
    chevron.setAttribute('aria-hidden', 'true');

    headBtn.appendChild(thumb);
    headBtn.appendChild(sum);
    headBtn.appendChild(chevron);
    headBtn.addEventListener('click', () => onToggleNeuroOpen(nr.id));
    card.appendChild(headBtn);

    if (isOpen) {
      const body = el('div', 'library-card-body');
      const imgBtn = el('button', 'ex-image-btn ex-image-compact');
      imgBtn.type = 'button';
      imgBtn.setAttribute('aria-label', `${nr.name} groß anzeigen`);
      const big = document.createElement('img');
      big.src = nr.image;
      big.alt = nr.name;
      imgBtn.appendChild(big);
      imgBtn.appendChild(el('span', 'zoom-hint', 'Tippen für Großansicht'));
      imgBtn.addEventListener('click', () => onOpenLightbox(nr.image, `${nr.name} · ${nr.dose}`));
      body.appendChild(imgBtn);

      buildThreePartDetail(body, nr);

      const actions = el('div', 'neuro-actions');
      const tBtn = el(
        'button',
        'btn btn-secondary btn-sm',
        nr.timerType === 'breath' ? 'Atem-Timer (2 Min.)' : `Timer (${nr.timerSeconds}s)`
      );
      tBtn.type = 'button';
      tBtn.addEventListener('click', () =>
        onOpenTimer({
          title: nr.name,
          seconds: nr.timerSeconds,
          timerType: nr.timerType,
          autostart: false
        })
      );

      const dBtn = el('button', `btn ${done ? 'btn-done' : 'btn-primary'} btn-sm`, done ? 'Erledigt ✓' : 'Heute abhaken');
      dBtn.type = 'button';
      dBtn.setAttribute('aria-pressed', String(done));
      dBtn.addEventListener('click', () => onToggleNeuroDone(nr, done));
      actions.appendChild(tBtn);
      actions.appendChild(dBtn);
      body.appendChild(actions);

      card.appendChild(body);
    }

    list.appendChild(card);
  }
  container.appendChild(list);
}
