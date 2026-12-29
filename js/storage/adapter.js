export const STORAGE_SCHEMA_VERSION = 1;
export const VALID_READINESS = ['fresh', 'medium', 'full'];
export const VALID_TENDON_STATUS = ['', 'free', 'stiff', 'irritated'];
export const VALID_THEMES = ['auto', 'light', 'dark'];
export const VALID_DAY_IDS = ['day-1', 'day-2', 'day-3', 'day-4', 'day-5', 'day-6', 'day-7'];

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyState(selectedDayId = 'day-1') {
  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    theme: 'auto',
    selectedDayId: VALID_DAY_IDS.includes(selectedDayId) ? selectedDayId : 'day-1',
    dayExtras: {},
    dayHidden: {},
    dayOrder: {},
    checkIns: {},
    logs: {},
    exerciseHistory: {}
  };
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function sanitizeString(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeStringArray(arr, maxItems = 20, maxLen = 60) {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((item) => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim().slice(0, maxLen))
    .slice(0, maxItems);
}

function isValidDateKey(key) {
  return typeof key === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(key);
}

/**
 * Validiert und normalisiert einen importierten oder geladenen State.
 * Wirft eine klare Fehlermeldung bei ungültiger Struktur.
 */
export function validateImportedState(raw) {
  if (!isPlainObject(raw)) {
    throw new Error('Backup ist kein gültiges Objekt. Wähle eine unveränderte Resilience-Plan-JSON-Datei.');
  }

  if (raw.schemaVersion !== STORAGE_SCHEMA_VERSION) {
    throw new Error(
      `Backup-Version wird nicht unterstützt (gefunden: ${String(raw.schemaVersion)}, erwartet: ${STORAGE_SCHEMA_VERSION}). Exportiere ein aktuelles Backup.`
    );
  }

  const next = createEmptyState(
    VALID_DAY_IDS.includes(raw.selectedDayId) ? raw.selectedDayId : 'day-1'
  );
  next.theme = VALID_THEMES.includes(raw.theme) ? raw.theme : 'auto';

  if (raw.dayExtras !== undefined && !isPlainObject(raw.dayExtras)) {
    throw new Error('Zusatzübungen pro Tag im Backup sind beschädigt. Bitte wähle eine gültige JSON-Datei.');
  }
  if (isPlainObject(raw.dayExtras)) {
    for (const [dayId, ids] of Object.entries(raw.dayExtras)) {
      if (!VALID_DAY_IDS.includes(dayId) || !Array.isArray(ids)) continue;
      const clean = [];
      for (const id of sanitizeStringArray(ids, 10, 60)) {
        if (!clean.includes(id)) clean.push(id);
      }
      if (clean.length > 0) next.dayExtras[dayId] = clean;
    }
  }

  if (raw.dayHidden !== undefined && !isPlainObject(raw.dayHidden)) {
    throw new Error('Ausgeblendete Tagesübungen im Backup sind beschädigt. Bitte wähle eine gültige JSON-Datei.');
  }
  if (isPlainObject(raw.dayHidden)) {
    for (const [dayId, ids] of Object.entries(raw.dayHidden)) {
      if (!VALID_DAY_IDS.includes(dayId) || !Array.isArray(ids)) continue;
      const clean = [];
      for (const id of sanitizeStringArray(ids, 10, 60)) {
        if (!clean.includes(id)) clean.push(id);
      }
      if (clean.length > 0) next.dayHidden[dayId] = clean;
    }
  }

  if (raw.dayOrder !== undefined && !isPlainObject(raw.dayOrder)) {
    throw new Error('Übungs-Reihenfolge im Backup ist beschädigt. Bitte wähle eine gültige JSON-Datei.');
  }
  if (isPlainObject(raw.dayOrder)) {
    for (const [dayId, ids] of Object.entries(raw.dayOrder)) {
      if (!VALID_DAY_IDS.includes(dayId) || !Array.isArray(ids)) continue;
      const clean = [];
      for (const id of sanitizeStringArray(ids, 20, 60)) {
        if (!clean.includes(id)) clean.push(id);
      }
      if (clean.length > 0) next.dayOrder[dayId] = clean;
    }
  }

  if (raw.checkIns !== undefined && !isPlainObject(raw.checkIns)) {
    throw new Error('Check-in-Daten im Backup sind beschädigt. Bitte wähle eine gültige JSON-Datei.');
  }
  if (isPlainObject(raw.checkIns)) {
    for (const [dateKey, entry] of Object.entries(raw.checkIns)) {
      if (!isValidDateKey(dateKey) || !isPlainObject(entry)) continue;
      next.checkIns[dateKey] = {
        readiness: VALID_READINESS.includes(entry.readiness) ? entry.readiness : 'fresh',
        tendonStatus: VALID_TENDON_STATUS.includes(entry.tendonStatus) ? entry.tendonStatus : '',
        tags: sanitizeStringArray(entry.tags, 10, 40),
        warmupDone: sanitizeStringArray(entry.warmupDone, 10, 40),
        neuroDone: sanitizeStringArray(entry.neuroDone, 10, 40),
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : new Date().toISOString()
      };
    }
  }

  if (raw.logs !== undefined && !isPlainObject(raw.logs)) {
    throw new Error('Trainings-Logs im Backup sind beschädigt. Bitte wähle eine gültige JSON-Datei.');
  }
  if (isPlainObject(raw.logs)) {
    for (const [dateKey, dayLog] of Object.entries(raw.logs)) {
      if (!isValidDateKey(dateKey) || !isPlainObject(dayLog)) continue;
      const cleanDay = {};
      for (const [exId, rec] of Object.entries(dayLog)) {
        if (!isPlainObject(rec)) continue;
        cleanDay[sanitizeString(exId, 60)] = {
          done: Boolean(rec.done),
          load: sanitizeString(rec.load, 120),
          note: sanitizeString(rec.note, 500),
          completedAt: typeof rec.completedAt === 'string' ? rec.completedAt : ''
        };
      }
      next.logs[dateKey] = cleanDay;
    }
  }

  if (raw.exerciseHistory !== undefined && !isPlainObject(raw.exerciseHistory)) {
    throw new Error('Übungsverlauf im Backup ist beschädigt. Bitte wähle eine gültige JSON-Datei.');
  }
  if (isPlainObject(raw.exerciseHistory)) {
    for (const [exId, list] of Object.entries(raw.exerciseHistory)) {
      if (!Array.isArray(list)) continue;
      next.exerciseHistory[sanitizeString(exId, 60)] = list
        .filter((item) => isPlainObject(item) && isValidDateKey(item.date))
        .slice(0, 50)
        .map((item) => ({
          date: item.date,
          completedAt: typeof item.completedAt === 'string' ? item.completedAt : '',
          load: sanitizeString(item.load, 120),
          note: sanitizeString(item.note, 500),
          readiness: VALID_READINESS.includes(item.readiness) ? item.readiness : 'fresh'
        }));
    }
  }

  return next;
}
