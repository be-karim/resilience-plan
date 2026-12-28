# Resilience Plan

Mobile-First Web-App (PWA) mit nativer 4-Tab-Handy-Navigation, eigenem Nervensystem-Reset-Bereich (inkl. 1-Tipp Morgen-Sehnen-Check) & schlanker Übungs-Bibliothek: Kraft, Sehnen-Aufbau, 50-km-Laufvorbereitung (inkl. Shin-Splints-Schutz), Kampfsport-Ausgleich, Animal Flow, Budokon, Turnen, Breaking sowie Alltags-Stretches.

## Funktionen
- **Native 4-Tab-Navigation:** `Heute`, `Reset`, `Bibliothek` und `Verlauf` mit Frosted-Glass Bottom Bar, URL-Hashes, Zurück-Tasten-Support (`history.pushState` / `popstate`) und **Swipe links/rechts** zwischen `Tag 1`–`Tag 7`.
- **Fokussierte „Heute“-Ansicht:** Kompakte Übungskarten mit `Anleitung` (*Ausführung*, *Wofür es gut ist*, *Hinweise & typische Fehler*) und `Gewicht & Notiz` per 1 Tipp aufklappbar, sowie **`Tauschen`** / **Ausblenden** für jede Standard-Übung und **`+ Übung für Tag X hinzufügen`**.
- **Eigener „Reset“-Bereich:** 10-Sek.-Tagesform-Ampel, **1-Tipp Morgen-Sehnen-Check (24h-Regel)**, Sofort-Atem-Reset (1/2 Min. 4/6-Atmung), heutige Belastung und die 3 Nerve-Glide-/Vagus-Karten.
- **Schlanke Übungs-Bibliothek (50 Übungen):** Sofort-Suche, **6 trennscharfe Kategorien** (*Alle*, *Shin Splints & 50 km*, *Schulter, Bizeps & Achsel*, *Hüfte & Hintere Kette*, *Animal Flow, Budokon & Turnen*, *Alltag & Neuro-Reset*), **`+ Für Tag X`**-Modus (blendet bereits enthaltene automatisch aus) und **`Ersetzen`**-Modus beim Tauschen.
- **Optimierte Offline-Assets:** 33 komprimierte JPEGs + 17 Vektor-SVGs (inkl. Animal-Flow Warm-up-Bilder, mit Großansicht per Tipp).
- **Lokale Speicherung** (`localStorage`) über einen gekapselten Speicher-Adapter inkl. JSON-Export/Import (vorbereitet für späteren Cloud-Sync).

## Lokal starten & testen
```bash
node --test tests/app.test.mjs
python3 -m http.server 8765 --bind 127.0.0.1
```
Danach `http://127.0.0.1:8765/` im Browser öffnen.

## GitHub Pages
Statisches Hosting ohne Build-Schritt (`main` / `/` mit relativen Pfaden).
