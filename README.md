# Resilience Plan

Mobile-First Web-App (PWA) mit persönlichem Wochenplan & Übungs-Bibliothek: Kraft, Sehnen-Aufbau, 50-km-Laufvorbereitung (inkl. Shin-Splints-Schutz), Kampfsport-Ausgleich, Turnen- & Breaking-Grundlagen, Lat-/Achsel-Durchblutung, Alltags-Stretches sowie Nervensystem-Reset.

## Funktionen
- **Schnelle 3-Tab-Navigation:** `Heute`, `Bibliothek` und `Verlauf` + Schnell-Sprung-Leiste (`Warm-up`, `Neuro-Reset`, `Übungen`, `Bibliothek →`).
- **Übungs-Bibliothek (45 Übungen):** Sofort-Suche und 8 Vorbeugungs-Filter (*Shin Splints & 50 km*, *Bizepssehne & Ellbogen*, *Außen- & Innenrotation*, *Lat & Achsel*, *Hintere Kette & Hüfte*, *Turnen, Breaking & Budokon*, *Alltag & Büro*, *Nervensystem & Glides*).
- **3-teilige Struktur je Karte:** `Ausführung`, `Wofür es gut ist` und `Hinweise & typische Fehler`.
- **10-Sek.-Nervensystem-Ampel** (`Frisch` / `Mittel` / `Nervensystem voll`) mit automatischer Satz-Anpassung und Übungs-Tausch (inkl. passender Bilder).
- **45 einheitliche Übungs-Illustrationen** offline verfügbar (mit Großansicht per Tipp).
- **Hold- & 4/6-Atem-Timer** direkt aus jeder Karte startbar.
- **Lokale Speicherung** (`localStorage`) über einen gekapselten Speicher-Adapter inkl. JSON-Export/Import (vorbereitet für späteren Cloud-Sync).
- **Ruhiger Light- & Dark-Modus**, installierbar auf dem Handy (PWA).

## Lokal starten & testen
```bash
node --test tests/app.test.mjs
python3 -m http.server 8765 --bind 127.0.0.1
```
Danach `http://127.0.0.1:8765/` im Browser öffnen.

## GitHub Pages
Statisches Hosting ohne Build-Schritt (`main` / `/` mit relativen Pfaden).
