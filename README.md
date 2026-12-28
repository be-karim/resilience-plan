# Resilience Plan

Mobile-First Web-App (PWA) mit nativer 4-Tab-Handy-Navigation, eigenem Nervensystem-Reset-Bereich & Übungs-Bibliothek: Kraft, Sehnen-Aufbau, 50-km-Laufvorbereitung (inkl. Shin-Splints-Schutz), Kampfsport-Ausgleich, Turnen- & Breaking-Grundlagen, Lat-/Achsel-Durchblutung sowie Alltags-Stretches.

## Funktionen
- **Native 4-Tab-Navigation:** `Heute`, `Reset`, `Bibliothek` und `Verlauf` mit Frosted-Glass Bottom Bar, Inline-Icons, URL-Hashes (`#heute`, `#reset`, `#bibliothek`, `#verlauf`), Zurück-Tasten-Support (`history.pushState` / `popstate`) und **Wisch-Geste (Swipe links/rechts)** zwischen `Tag 1`–`Tag 7`.
- **Luftige „Heute“-Ansicht:** Fokus auf Training mit kompakten Übungskarten; `Anleitung` (*Ausführung*, *Wofür es gut ist*, *Hinweise & typische Fehler*) und `Gewicht & Notiz` per 1 Tipp aufklappbar.
- **Eigener „Reset“-Bereich (Nervensystem):** 10-Sek.-Tagesform-Ampel, Sofort-Atem-Reset (1/2 Min. 4/6-Atmung), heutige Zusatzbelastung und die 3 Nerve-Glide-/Vagus-Karten.
- **Übungs-Bibliothek (50 Übungen):** Sofort-Suche, 8 Vorbeugungs-Filter (*Shin Splints & 50 km*, *Bizepssehne & Ellbogen*, *Außen- & Innenrotation*, *Lat & Achsel*, *Hintere Kette & Hüfte*, *Animal Flow, Budokon & Turnen*, *Alltag & Büro*, *Nervensystem & Glides*) sowie **`+ Für Tag X`-Modus** (blendet bereits enthaltene Übungen automatisch aus) und direktes Hinzufügen/Entfernen pro Tag.
- **50 Übungs-Illustrationen** offline verfügbar (33 KI-PNGs + 17 Vektor-SVGs inkl. aller 5 Animal-Flow-Bewegungen im Warm-up, mit Großansicht per Tipp).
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
