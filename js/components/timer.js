import { hapticSuccess, hapticTap } from './haptics.js';

export function formatSeconds(total) {
  const safe = Math.max(0, Math.floor(total));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function createTimerController({ modalEl, onClose } = {}) {
  let intervalId = null;
  let remaining = 0;
  let duration = 30;
  let mode = 'hold'; // 'hold' | 'rest' | 'breath'
  let running = false;
  let muted = false;
  let titleText = '';
  let breathElapsed = 0;
  let audioCtx = null;

  const titleEl = modalEl.querySelector('[data-timer-title]');
  const displayEl = modalEl.querySelector('[data-timer-display]');
  const phaseEl = modalEl.querySelector('[data-timer-phase]');
  const barEl = modalEl.querySelector('[data-timer-bar]');
  const circleWrap = modalEl.querySelector('[data-timer-breath-wrap]');
  const circleEl = modalEl.querySelector('[data-timer-breath-circle]');
  const toggleBtn = modalEl.querySelector('[data-timer-toggle]');
  const resetBtn = modalEl.querySelector('[data-timer-reset]');
  const muteBtn = modalEl.querySelector('[data-timer-mute]');
  const closeBtn = modalEl.querySelector('[data-timer-close]');

  function playBeep(freq = 520, dur = 0.25) {
    if (muted) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur + 0.02);
    } catch {
      // Audio optional
    }
  }

  function updateUI() {
    titleEl.textContent = titleText || (mode === 'breath' ? 'Atem-Reset (4 / 6)' : 'Hold-Timer');
    displayEl.textContent = formatSeconds(remaining);
    const pct = duration > 0 ? Math.min(100, Math.max(0, ((duration - remaining) / duration) * 100)) : 0;
    barEl.style.width = `${pct}%`;
    toggleBtn.textContent = running ? 'Pause' : remaining === 0 ? 'Nochmal starten' : 'Start';
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.textContent = muted ? 'Ton aus' : 'Ton an';

    if (mode === 'breath') {
      circleWrap.hidden = false;
      const cycle = 10; // 4 Sek. ein, 6 Sek. aus
      const pos = breathElapsed % cycle;
      if (!running && remaining === duration) {
        phaseEl.textContent = 'Bereit: 4 Sek. Nase ein · 6 Sek. ruhig aus';
        circleEl.dataset.phase = 'idle';
      } else if (remaining === 0) {
        phaseEl.textContent = 'Reset fertig — kurz nachspüren';
        circleEl.dataset.phase = 'idle';
      } else if (pos < 4) {
        phaseEl.textContent = 'Einatmen durch die Nase (4 Sek.)';
        circleEl.dataset.phase = 'inhale';
      } else {
        phaseEl.textContent = 'Langsam ausatmen (6 Sek.)';
        circleEl.dataset.phase = 'exhale';
      }
    } else {
      circleWrap.hidden = true;
      if (remaining === 0) {
        phaseEl.textContent = 'Geschafft — sauber absetzen';
      } else if (mode === 'rest') {
        phaseEl.textContent = running ? 'Ruhige Satzpause' : 'Bereit für Pause';
      } else {
        phaseEl.textContent = running ? 'Ruhig halten & weiteratmen' : 'Bereit für Hold';
      }
    }
  }

  function stopLoop() {
    if (intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
    running = false;
  }

  function tick() {
    if (remaining <= 1) {
      remaining = 0;
      breathElapsed += 1;
      stopLoop();
      hapticSuccess();
      playBeep(440, 0.35);
      window.setTimeout(() => playBeep(587.33, 0.45), 180);
      updateUI();
      return;
    }
    remaining -= 1;
    breathElapsed += 1;
    if (mode === 'breath') {
      const pos = breathElapsed % 10;
      if (pos === 0) playBeep(392, 0.14);
      if (pos === 4) playBeep(293.66, 0.18);
    }
    updateUI();
  }

  function toggle() {
    if (running) {
      stopLoop();
      updateUI();
      return;
    }
    if (remaining === 0) {
      remaining = duration;
      breathElapsed = 0;
    }
    running = true;
    hapticTap();
    playBeep(523.25, 0.12);
    intervalId = window.setInterval(tick, 1000);
    updateUI();
  }

  function reset() {
    stopLoop();
    remaining = duration;
    breathElapsed = 0;
    updateUI();
  }

  function open({ title, seconds = 30, timerType = 'hold', autostart = false }) {
    stopLoop();
    titleText = title;
    duration = Math.max(5, Math.floor(seconds));
    remaining = duration;
    mode = timerType;
    breathElapsed = 0;
    modalEl.hidden = false;
    document.body.classList.add('modal-open');
    updateUI();
    closeBtn.focus();
    if (autostart) {
      toggle();
    }
  }

  function close() {
    stopLoop();
    modalEl.hidden = true;
    document.body.classList.remove('modal-open');
    if (typeof onClose === 'function') onClose();
  }

  toggleBtn.addEventListener('click', toggle);
  resetBtn.addEventListener('click', reset);
  muteBtn.addEventListener('click', () => {
    muted = !muted;
    updateUI();
  });
  closeBtn.addEventListener('click', close);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) close();
  });

  // Preset-Buttons
  modalEl.querySelectorAll('[data-timer-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const secs = Number(btn.getAttribute('data-timer-preset'));
      if (!Number.isFinite(secs) || secs < 5) return;
      stopLoop();
      duration = secs;
      remaining = secs;
      breathElapsed = 0;
      updateUI();
    });
  });

  return { open, close, isOpen: () => !modalEl.hidden };
}
