/**
 * Dezentes haptisches Feedback für Mobilgeräte.
 * - Android (Chrome/Edge): spürbare Vibration über navigator.vibrate
 * - iOS Safari: blockiert Web-Vibration systemseitig → stilles No-op
 *   (dort greift das federnde visuelle :active-Feedback in CSS).
 */
function vibrate(pattern) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Still ignorieren
  }
}

export function hapticSoft() {
  vibrate(6);
}

export function hapticTap() {
  vibrate(10);
}

export function hapticSuccess() {
  vibrate([14, 38, 22]);
}
