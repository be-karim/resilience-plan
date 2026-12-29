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
  TENDON_STATUS_LEVELS,
  WARMUP_BLOCK,
  filterLibraryExercises,
  getDayExercises,
  getHiddenBaseCount,
  hasCustomDayOrder,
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

test('Plan & asset integrity: 56 unique exercises, 56 uniform JPEGs, 0 SVGs, 0 PNGs left', () => {
  assert.equal(PLAN_DAYS.length, 7);
  assert.equal(NEURO_RESET_EXERCISES.length, 3);
  assert.equal(WARMUP_BLOCK.steps.length, 5);
  assert.equal(TENDON_STATUS_LEVELS.length, 3);
  assert.equal(ALL_LIBRARY_EXERCISES.length, 56);

  const assetDir = path.join(rootDir, 'assets/exercises');
  const filesOnDisk = fs.readdirSync(assetDir);
  assert.equal(filesOnDisk.filter((f) => f.endsWith('.png')).length, 0, 'No uncompressed PNGs should remain');
  assert.equal(filesOnDisk.filter((f) => f.endsWith('.jpg')).length, 56);
  assert.equal(filesOnDisk.filter((f) => f.endsWith('.svg')).length, 0, 'No exercise SVGs should remain');

  for (const step of WARMUP_BLOCK.steps) {
    assert.ok(step.image && step.image.startsWith('./assets/exercises/') && step.image.endsWith('.jpg'));
    assert.ok(fs.existsSync(path.join(rootDir, step.image.replace(/^\.\//, ''))));
  }

  const seenIds = new Set();
  const seenImages = new Set();

  for (const ex of ALL_LIBRARY_EXERCISES) {
    assert.ok(!seenIds.has(ex.id), `Duplicate id: ${ex.id}`);
    seenIds.add(ex.id);
    assert.ok(ex.execution.length >= 2);
    assert.ok(ex.benefit.trim().length > 10);
    assert.ok(ex.hints.length >= 1);
    assert.ok(ex.libraryCategories.length >= 1 && ex.libraryCategories.length <= 2, `${ex.id} should have 1-2 crisp categories`);
    seenImages.add(ex.image);
  }

  assert.equal(seenImages.size, 56);
  for (const rel of seenImages) {
    assert.ok(rel.endsWith('.jpg'), `Expected .jpg asset: ${rel}`);
    const abs = path.join(rootDir, rel.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(abs), `Missing asset: ${abs}`);
    const stat = fs.statSync(abs);
    assert.ok(stat.size > 5000, `Asset too small (${stat.size}): ${abs}`);
  }
});

test('6 crisp library categories, excludeIds, and swap/hide day exercises work cleanly', () => {
  assert.equal(LIBRARY_CATEGORIES.length, 6, 'Expected Alle + 5 crisp categories');
  const realCats = LIBRARY_CATEGORIES.filter((c) => c.key !== 'all');
  for (const cat of realCats) {
    const list = filterLibraryExercises({ category: cat.key });
    assert.ok(list.length >= 4, `Category ${cat.key} too small: ${list.length}`);
  }

  assert.equal(filterLibraryExercises({ query: 'xyz-nicht-da' }).length, 0);

  // Swap Side-Lying External Rotation on Tag 2 with Bottoms-Up KB 90/90 Press
  const day2 = PLAN_DAYS[1];
  const hidden = { 'day-2': ['sidelying-ext-rot'] };
  const extras = { 'day-2': ['club-kb-shield-cast'] };
  const swapped = getDayExercises(day2, extras, hidden);
  assert.equal(swapped.length, day2.exercises.length, 'Swap keeps day length identical');
  assert.ok(!swapped.some((e) => e.id === 'sidelying-ext-rot'));
  assert.ok(swapped.some((e) => e.id === 'club-kb-shield-cast' && e.isCustomAdded));
  assert.equal(getHiddenBaseCount(day2, hidden), 1);

  const filteredOut = filterLibraryExercises({ excludeIds: new Set(swapped.map((e) => e.id)) });
  assert.equal(filteredOut.length, 56 - swapped.length);

  // New session exercises & Hip CARs searchable
  for (const term of ['Spider-Man', 'Farmer', 'Parallel-Bar', 'Box-Elevated', 'Explosive', 'Hip CARs']) {
    assert.ok(filterLibraryExercises({ query: term }).length >= 1, `Expected search match for ${term}`);
  }

  // dayOrder sorting
  const day1 = PLAN_DAYS[0];
  const customOrder = { 'day-1': ['long-lever-bridge', 'kb-b-stance-rdl'] };
  const ordered = getDayExercises(day1, {}, {}, customOrder);
  assert.equal(ordered[0].id, 'long-lever-bridge');
  assert.equal(ordered[1].id, 'kb-b-stance-rdl');
  assert.equal(ordered.length, day1.exercises.length);
  assert.equal(hasCustomDayOrder(day1, customOrder), true);
  assert.equal(hasCustomDayOrder(day1, {}), false);
});

test('Readiness resolver adapts doses, jpg swap images, and 3-part texts', () => {
  const pullupDay = PLAN_DAYS[0].exercises.find((e) => e.id === 'neutral-pullup-hold');
  const fullPull = resolveExerciseForReadiness(pullupDay, 'full');
  assert.equal(fullPull.isSwapped, true);
  assert.match(fullPull.image, /active-dead-hang\.jpg$/);
  assert.ok(fullPull.execution.length >= 2 && fullPull.benefit.length > 10);
});

test('LocalAdapter persists dayHidden, dayExtras, tendonStatus & stays backward-compatible', () => {
  const mockStore = createMockStorage();
  const adapter = createLocalAdapter(mockStore);

  const state = createEmptyState('day-2');
  state.dayHidden['day-2'] = ['sidelying-ext-rot'];
  state.dayExtras['day-2'] = ['club-kb-shield-cast'];
  state.dayOrder['day-2'] = ['club-kb-shield-cast', 'kb-arm-bar'];
  state.checkIns['2026-12-28'] = {
    readiness: 'medium',
    tendonStatus: 'stiff',
    tags: ['Lauf'],
    warmupDone: ['wu-beast-crab'],
    neuroDone: [],
    updatedAt: '2026-12-28T18:25:00.000Z'
  };

  assert.equal(adapter.saveState(state).ok, true);
  const reloaded = adapter.loadState().state;
  assert.deepEqual(reloaded.dayHidden['day-2'], ['sidelying-ext-rot']);
  assert.deepEqual(reloaded.dayExtras['day-2'], ['club-kb-shield-cast']);
  assert.deepEqual(reloaded.dayOrder['day-2'], ['club-kb-shield-cast', 'kb-arm-bar']);
  assert.equal(reloaded.checkIns['2026-12-28'].tendonStatus, 'stiff');

  // Legacy backup without dayHidden / dayOrder / tendonStatus
  const legacy = JSON.parse(adapter.exportJSON(reloaded));
  delete legacy.dayHidden;
  delete legacy.dayOrder;
  delete legacy.checkIns['2026-12-28'].tendonStatus;
  const migrated = validateImportedState(legacy);
  assert.deepEqual(migrated.dayHidden, {});
  assert.deepEqual(migrated.dayOrder, {});
  assert.equal(migrated.checkIns['2026-12-28'].tendonStatus, '');

  assert.throws(() => adapter.importJSON('{broken'), /gültiges JSON/);
});
