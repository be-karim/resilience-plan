import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  ALL_LIBRARY_EXERCISES,
  LIBRARY_CATEGORIES,
  NEURO_RESET_EXERCISES,
  PLAN_DAYS,
  WARMUP_BLOCK,
  filterLibraryExercises,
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

test('Plan & library integrity: 45 unique exercises, 3-part texts, all images > 5 KB', () => {
  assert.equal(PLAN_DAYS.length, 7, 'Must have 7 days');
  assert.equal(NEURO_RESET_EXERCISES.length, 3, 'Must have 3 neuro-reset exercises');
  assert.equal(WARMUP_BLOCK.steps.length, 4, 'Must have 4 warmup steps');
  assert.equal(ALL_LIBRARY_EXERCISES.length, 45, 'Expected 45 unique library exercises');

  const seenIds = new Set();
  const seenImages = new Set();

  for (const ex of ALL_LIBRARY_EXERCISES) {
    assert.ok(!seenIds.has(ex.id), `Duplicate exercise id: ${ex.id}`);
    seenIds.add(ex.id);
    assert.ok(Array.isArray(ex.execution) && ex.execution.length >= 2, `${ex.id} must have execution steps`);
    assert.ok(typeof ex.benefit === 'string' && ex.benefit.trim().length > 10, `${ex.id} must have benefit text`);
    assert.ok(Array.isArray(ex.hints) && ex.hints.length >= 1, `${ex.id} must have hints`);
    assert.ok(Array.isArray(ex.libraryCategories) && ex.libraryCategories.length >= 1, `${ex.id} must have libraryCategories`);
    assert.ok(ex.image.startsWith('./assets/exercises/'), `${ex.id} must use relative image path`);
    seenImages.add(ex.image);
  }

  assert.equal(seenImages.size, 45, 'Expected exactly 45 distinct exercise illustration paths');

  for (const rel of seenImages) {
    const abs = path.join(rootDir, rel.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(abs), `Missing illustration file: ${abs}`);
    const stat = fs.statSync(abs);
    const minBytes = rel.endsWith('.svg') ? 1000 : 5000;
    assert.ok(stat.size > minBytes, `Illustration file too small (${stat.size} bytes): ${abs}`);
  }
});

test('Library categories and filtering work accurately', () => {
  const realCats = LIBRARY_CATEGORIES.filter((c) => c.key !== 'all');
  assert.equal(realCats.length, 8);
  for (const cat of realCats) {
    const list = filterLibraryExercises({ category: cat.key });
    assert.ok(list.length >= 3, `Category ${cat.key} should have at least 3 exercises, got ${list.length}`);
  }

  assert.ok(filterLibraryExercises({ category: 'rotators' }).length >= 6, 'Should include rotator alternatives');
  assert.ok(filterLibraryExercises({ query: 'Achsel' }).length >= 4, 'Search for Achsel should match lat/axilla items');
  assert.ok(filterLibraryExercises({ query: 'Shin' }).length >= 3, 'Search for Shin should match shin-splints items');
  assert.ok(filterLibraryExercises({ query: 'Budokon' }).length >= 3, 'Search for Budokon should match flow items');
  assert.equal(filterLibraryExercises({ query: 'xyz-nicht-da' }).length, 0);
});

test('Readiness resolver adapts doses, images, and 3-part texts', () => {
  const pullupDay = PLAN_DAYS[0].exercises.find((e) => e.id === 'neutral-pullup-hold');
  const swingDay = PLAN_DAYS[2].exercises.find((e) => e.id === 'kb-swings');
  assert.ok(pullupDay);
  assert.ok(swingDay);

  const freshPull = resolveExerciseForReadiness(pullupDay, 'fresh');
  assert.equal(freshPull.isSwapped, false);
  assert.ok(freshPull.execution.length >= 2);
  assert.ok(freshPull.benefit.length > 10);
  assert.ok(freshPull.hints.length >= 1);

  const fullPull = resolveExerciseForReadiness(pullupDay, 'full');
  assert.equal(fullPull.isSwapped, true);
  assert.match(fullPull.displayName, /Scapula-Hang/);
  assert.match(fullPull.image, /active-dead-hang\.png$/);

  const fullSwing = resolveExerciseForReadiness(swingDay, 'full');
  assert.equal(fullSwing.isSwapped, true);
  assert.match(fullSwing.image, /long-lever-bridge\.png$/);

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
    'lat-prayer-stretch': {
      done: true,
      load: 'Bank',
      note: 'Achsel deutlich freier',
      completedAt: '2026-12-28T17:15:00.000Z'
    }
  };
  state.exerciseHistory['lat-prayer-stretch'] = [
    {
      date: '2026-12-28',
      completedAt: '2026-12-28T17:15:00.000Z',
      load: 'Bank',
      note: 'Achsel deutlich freier',
      readiness: 'full'
    }
  ];

  const saved = adapter.saveState(state);
  assert.equal(saved.ok, true);

  const reloaded = adapter.loadState();
  assert.equal(reloaded.state.logs['2026-12-28']['lat-prayer-stretch'].done, true);

  const exported = adapter.exportJSON(reloaded.state);
  adapter.clearAll();
  assert.equal(Object.keys(adapter.loadState().state.logs).length, 0);

  const imported = adapter.importJSON(exported);
  assert.equal(imported.checkIns['2026-12-28'].neuroDone[0], 'neuro-sciatic-glide');

  assert.throws(() => adapter.importJSON(''), /leer/);
  assert.throws(() => adapter.importJSON('{broken'), /gültiges JSON/);
  assert.throws(() => validateImportedState({ schemaVersion: 999 }), /Backup-Version/);
  assert.throws(() => validateImportedState(['not-an-object']), /kein gültiges Objekt/);
});
