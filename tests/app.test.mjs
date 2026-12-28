import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  NEURO_RESET_EXERCISES,
  PLAN_DAYS,
  WARMUP_BLOCK,
  resolveExerciseForReadiness
} from '../js/data/plan.js';
import { createEmptyState, validateImportedState } from '../js/storage/adapter.js';
import { createLocalAdapter } from '../js/storage/localAdapter.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function createMockStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k)
  };
}

test('Plan integrity: 7 days x 4-5 exercises + 3 neuro-reset exercises with unique images > 5 KB', () => {
  assert.equal(PLAN_DAYS.length, 7, 'Must have 7 days');
  assert.equal(NEURO_RESET_EXERCISES.length, 3, 'Must have 3 neuro-reset exercises');
  assert.equal(WARMUP_BLOCK.steps.length, 4, 'Must have 4 warmup steps');

  const seenDayExIds = new Set();
  const seenImages = new Set();

  for (const day of PLAN_DAYS) {
    assert.ok(day.exercises.length >= 4 && day.exercises.length <= 5, `${day.id} must have 4-5 exercises`);
    for (const ex of day.exercises) {
      assert.ok(!seenDayExIds.has(ex.id), `Duplicate exercise id: ${ex.id}`);
      seenDayExIds.add(ex.id);
      assert.ok(ex.cues.length >= 2, `${ex.id} must have coaching cues`);
      assert.ok(ex.image.startsWith('./assets/exercises/'), `${ex.id} must use relative image path`);
      seenImages.add(ex.image);
    }
  }

  for (const nr of NEURO_RESET_EXERCISES) {
    assert.ok(nr.image.startsWith('./assets/exercises/'), `${nr.id} must use relative image path`);
    seenImages.add(nr.image);
  }

  assert.equal(seenDayExIds.size, 31, 'Expected 31 day exercise slots');
  assert.equal(seenImages.size, 33, 'Expected exactly 33 distinct exercise illustration paths');

  for (const rel of seenImages) {
    const abs = path.join(rootDir, rel.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(abs), `Missing illustration file: ${abs}`);
    const stat = fs.statSync(abs);
    assert.ok(stat.size > 5000, `Illustration file too small (${stat.size} bytes): ${abs}`);
  }
});

test('Readiness resolver adapts doses and swaps high-CNS exercises on full', () => {
  const pullupDay = PLAN_DAYS[0].exercises.find((e) => e.id === 'neutral-pullup-hold');
  const swingDay = PLAN_DAYS[2].exercises.find((e) => e.id === 'kb-swings');
  assert.ok(pullupDay);
  assert.ok(swingDay);

  const freshPull = resolveExerciseForReadiness(pullupDay, 'fresh');
  assert.equal(freshPull.isSwapped, false);
  assert.match(freshPull.dose, /3–4/);

  const medPull = resolveExerciseForReadiness(pullupDay, 'medium');
  assert.equal(medPull.isSwapped, false);
  assert.match(medPull.dose, /2–3/);

  const fullPull = resolveExerciseForReadiness(pullupDay, 'full');
  assert.equal(fullPull.isSwapped, true);
  assert.match(fullPull.displayName, /Scapula-Hang/);

  const fullSwing = resolveExerciseForReadiness(swingDay, 'full');
  assert.equal(fullSwing.isSwapped, true);
  assert.match(fullSwing.displayName, /Glute-Bridge/);

  const fallback = resolveExerciseForReadiness(pullupDay, 'unknown-key');
  assert.equal(fallback.readiness, 'fresh');
});

test('LocalAdapter save/load/export/import roundtrip and strict error handling', () => {
  const mockStore = createMockStorage();
  const adapter = createLocalAdapter(mockStore);

  const initial = adapter.loadState();
  assert.equal(initial.warning, '');
  assert.equal(initial.state.schemaVersion, 1);

  const state = createEmptyState('day-4');
  state.theme = 'dark';
  state.checkIns['2026-12-28'] = {
    readiness: 'full',
    tags: ['Lauf', 'Kampfsport'],
    warmupDone: ['wu-beast-crab'],
    neuroDone: ['neuro-sciatic-glide'],
    updatedAt: '2026-12-28T16:45:00.000Z'
  };
  state.logs['2026-12-28'] = {
    'budokon-bridge-kickthrough': {
      done: true,
      load: 'Körpergewicht',
      note: 'Seitliche Kette super aktiv!',
      completedAt: '2026-12-28T16:50:00.000Z'
    }
  };
  state.exerciseHistory['budokon-bridge-kickthrough'] = [
    {
      date: '2026-12-28',
      completedAt: '2026-12-28T16:50:00.000Z',
      load: 'Körpergewicht',
      note: 'Seitliche Kette super aktiv!',
      readiness: 'full'
    }
  ];

  const saved = adapter.saveState(state);
  assert.equal(saved.ok, true);

  const reloaded = adapter.loadState();
  assert.equal(reloaded.state.selectedDayId, 'day-4');
  assert.equal(reloaded.state.theme, 'dark');
  assert.equal(reloaded.state.checkIns['2026-12-28'].readiness, 'full');
  assert.equal(reloaded.state.logs['2026-12-28']['budokon-bridge-kickthrough'].done, true);

  const exported = adapter.exportJSON(reloaded.state);
  adapter.clearAll();
  const afterClear = adapter.loadState();
  assert.equal(Object.keys(afterClear.state.logs).length, 0);

  const imported = adapter.importJSON(exported);
  assert.equal(imported.checkIns['2026-12-28'].neuroDone[0], 'neuro-sciatic-glide');

  assert.throws(() => adapter.importJSON(''), /leer/);
  assert.throws(() => adapter.importJSON('{broken'), /gültiges JSON/);
  assert.throws(() => validateImportedState({ schemaVersion: 999 }), /Backup-Version/);
  assert.throws(() => validateImportedState(['not-an-object']), /kein gültiges Objekt/);
});
