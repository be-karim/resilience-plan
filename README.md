# Resilience Plan

Mobile-First Web-App (PWA) für den persönlichen Wochenplan: Kraft, Sehnen-Aufbau, 50-km-Laufvorbereitung, Kampfsport-Ausgleich, Turnen- & Breaking-Grundlagen sowie Nervensystem-Reset (Nerve Glides & Vagus-Atmung).

## Funktionen
- **10-Sek.-Nervensystem-Ampel** (`Frisch` / `Mittel` / `Nervensystem voll`) mit automatischer Satz-Anpassung und Übungs-Tausch bei hoher Belastung.
- **7-Tage-Rotation** (4–5 Übungen pro Tag, inkl. Budokon Bridge Side-Kickthrough, Side Kickthrough, Crab Reach, Scorpion Reach, Hüftbeuger/-strecker, Außenrotation, Turnen & Breaking Prep).
- **Animal-Flow Warm-up** (4 abhakbare Schritte) & **Neuro-Reset / Nerve Glides** (Ischias-Slider, Medianus-Slider, Vagus-Salamander).
- **33 einheitliche Übungs-Illustrationen** offline verfügbar (mit Großansicht per Tipp).
- **Hold- & 4/6-Atem-Timer** direkt aus jeder Übungskarte startbar.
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
