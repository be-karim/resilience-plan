import { createEmptyState, validateImportedState } from './adapter.js';

const STORAGE_KEY = 'resilience_plan_state_v1';

/**
 * Lokaler Storage-Adapter (localStorage mit In-Memory-Fallback).
 * Kapselt alle Lese-/Schreibzugriffe, damit später problemlos
 * ein Cloud-Adapter (Supabase / Firebase) angedockt werden kann.
 */
export function createLocalAdapter(storageBackend = null) {
  let memoryFallback = createEmptyState();
  let usingFallback = false;

  function resolveStorage() {
    if (storageBackend) return storageBackend;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage;
      }
    } catch {
      return null;
    }
    return null;
  }

  function loadState() {
    const store = resolveStorage();
    if (!store) {
      usingFallback = true;
      return { state: structuredClone(memoryFallback), warning: 'Browser-Speicher nicht verfügbar. Änderungen gelten nur bis zum Neuladen.' };
    }
    try {
      const raw = store.getItem(STORAGE_KEY);
      if (!raw) {
        const empty = createEmptyState();
        memoryFallback = structuredClone(empty);
        return { state: empty, warning: '' };
      }
      const parsed = JSON.parse(raw);
      const valid = validateImportedState(parsed);
      memoryFallback = structuredClone(valid);
      usingFallback = false;
      return { state: valid, warning: '' };
    } catch (err) {
      const empty = createEmptyState();
      memoryFallback = structuredClone(empty);
      usingFallback = true;
      return {
        state: empty,
        warning: `Gespeicherte Daten konnten nicht gelesen werden (${err.message}). Es wurde sauber neu gestartet — ein JSON-Backup kannst du im Verlauf importieren.`
      };
    }
  }

  function saveState(state) {
    memoryFallback = structuredClone(state);
    const store = resolveStorage();
    if (!store) {
      usingFallback = true;
      return { ok: false, warning: 'Browser-Speicher blockiert — bitte regelmäßig als JSON exportieren.' };
    }
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(state));
      usingFallback = false;
      return { ok: true, warning: '' };
    } catch {
      usingFallback = true;
      return { ok: false, warning: 'Speicher voll oder blockiert — Änderungen sind nur temporär. Exportiere ein JSON-Backup.' };
    }
  }

  function exportJSON(state) {
    const valid = validateImportedState(state);
    return JSON.stringify(valid, null, 2);
  }

  function importJSON(jsonText) {
    if (typeof jsonText !== 'string' || jsonText.trim().length === 0) {
      throw new Error('Die ausgewählte Datei ist leer. Wähle eine exportierte JSON-Backup-Datei aus.');
    }
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      throw new Error('Die Datei enthält kein gültiges JSON. Prüfe die Dateiendung (.json) und versuche es erneut.');
    }
    const valid = validateImportedState(parsed);
    saveState(valid);
    return valid;
  }

  function clearAll() {
    const empty = createEmptyState();
    memoryFallback = structuredClone(empty);
    const store = resolveStorage();
    if (store) {
      try {
        store.removeItem(STORAGE_KEY);
      } catch {
        // Ignorieren, falls blockiert
      }
    }
    return empty;
  }

  function getSyncMeta() {
    return {
      provider: usingFallback ? 'memory' : 'localStorage',
      label: usingFallback ? 'Temporärer Speicher' : 'Lokal gespeichert',
      cloudReady: true
    };
  }

  return {
    loadState,
    saveState,
    exportJSON,
    importJSON,
    clearAll,
    getSyncMeta
  };
}
