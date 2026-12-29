export const WARMUP_BLOCK = {
  id: 'animal-flow-warmup',
  title: 'Animal-Flow Warm-up',
  duration: '5–6 Min.',
  tip: 'Im Beast/Crab-Stütz die Hände wie Schraubdeckel leicht nach außen in den Boden drehen (Ellbogenbeugen zeigen nach vorn) — entlastet Bizepssehne & Ellbogen sofort.',
  steps: [
    {
      id: 'wu-beast-crab',
      label: 'Beast & Crab Switches (langsam, Schultern aktiv)',
      detail: '60–90 Sek. ruhiges Wechseln ohne in die Schultern zu sacken.',
      image: './assets/exercises/af-beast-crab-switch.jpg'
    },
    {
      id: 'wu-hip-cars',
      label: 'Hip CARs im Vierfüßler (Hüft-Entroster)',
      detail: '3 sehr langsame 360°-Kreise je Richtung/Seite — Rücken bleibt komplett ruhig.',
      image: './assets/exercises/hip-cars-quadruped.jpg'
    },
    {
      id: 'wu-chest-open',
      label: 'Brust- & Lat-Öffnung an Türrahmen oder Stange',
      detail: '45 Sek. pro Seite — schaltet die Außenrotation vorab frei.',
      image: './assets/exercises/doorway-pec-lat-stretch.jpg'
    },
    {
      id: 'wu-wrists',
      label: 'Handgelenk-Pulses & Finger-Spannung (Turnen / Breaking)',
      detail: '10× leicht vor/zurück + Faust-Öffner für Stütz & Balance.',
      image: './assets/exercises/af-wrist-mobilization.jpg'
    },
    {
      id: 'wu-breath',
      label: '5 ruhige Nasenatemzüge (4 Sek. ein / 6 Sek. aus)',
      detail: 'Fährt Grundspannung runter, bevor die erste Übung startet.',
      image: './assets/exercises/neuro-vagus-salamander.jpg'
    }
  ]
};

export const TENDON_STATUS_LEVELS = [
  { key: 'free', label: 'Frei', color: 'green', hint: 'Sehnen ruhig — regulärer Plan passt.' },
  { key: 'stiff', label: 'Leicht steif', color: 'amber', hint: 'Warm-up sauber durchziehen, keine Maximal-Holds erzwingen.' },
  { key: 'irritated', label: 'Gereizt', color: 'rust', hint: '24h-Regel: Last heute um 20 % senken oder nur sanfte Isometrie.' }
];

export const LIBRARY_CATEGORIES = [
  { key: 'all', label: 'Alle', description: 'Komplette Sammlung (56 Übungen)' },
  { key: 'shin-splints', label: 'Shin Splints & 50 km', description: 'Schienbein, Soleus, Achillessehne & Sprunggelenk' },
  { key: 'shoulder-elbow', label: 'Schulter, Bizeps & Achsel', description: 'Rotatoren, Bizepssehne, Ellbogen, Lat & Achsel' },
  { key: 'posterior-hip', label: 'Hüfte & Hintere Kette', description: 'Hamstrings, Gesäß, Hüftbeuger & -strecker' },
  { key: 'animal-gym', label: 'Animal Flow, Budokon & Turnen', description: 'Animal Movements, Seitkette, Barren, Ringe & Breaking' },
  { key: 'daily-reset', label: 'Alltag & Neuro-Reset', description: 'Büro-Stretches ohne Equipment, Nerve Glides & Vagus' }
];

export const NEURO_RESET_EXERCISES = [
  {
    id: 'neuro-sciatic-glide',
    name: 'Ischias-Nerve-Glide (Slider)',
    image: './assets/exercises/neuro-sciatic-glide.jpg',
    target: 'Hintere Beinkette',
    dose: '8–10× sehr langsam/Seite',
    defaultDose: '8–10× langsam / Seite',
    tags: ['Nerve Glide', 'Hintere Kette'],
    libraryCategories: ['daily-reset', 'posterior-hip'],
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Aufrecht auf Stuhl/Box sitzen: beim Strecken des Beins schaut der Blick gleichzeitig sanft nach oben (weiches Gleiten).',
      'Beim Beugen des Knies und Entspannen des Fußes senkt sich das Kinn leicht Richtung Brust.',
      'Bewegung flüssig im Atemrhythmus durchlaufen — nicht im Endpunkt verharren.'
    ],
    benefit: 'Löst neurale Schutzspannung in der hinteren Beinkette, damit Hamstrings sich wieder elastischer („flauschiger“) anfühlen.',
    hints: [
      'Nur sanftes Gleiten (Intensität 2–3/10) — niemals in Kribbeln, Brennen oder Taubheit ziehen.',
      'Typischer Fehler: Bein hochreißen und Kopf gleichzeitig nach unten drücken (das spannt den Nerv statt ihn zu gleiten).'
    ]
  },
  {
    id: 'neuro-median-glide',
    name: 'Arm- & Ellbogen-Nerve-Glide (Medianus)',
    image: './assets/exercises/neuro-median-glide.jpg',
    target: 'Ellbogen & Bizeps-Kette',
    dose: '8–10× weich/Seite',
    defaultDose: '8–10× weich / Seite',
    tags: ['Nerve Glide', 'Ellbogen'],
    libraryCategories: ['daily-reset', 'shoulder-elbow'],
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Arm seitlich auf Schulterhöhe, Handfläche nach oben; Schulterblatt bleibt entspannt tief.',
      'Handgelenk sanft nach unten öffnen und Kopf gleichzeitig ZUR selben Armseite neigen (Slider, kein Zug).',
      'Zurück: Finger locker schließen und Kopf sanft zur Gegenseite kippen.'
    ],
    benefit: 'Entlastet das steife Gefühl entlang Bizepssehne, Ellbogenbeuge und Unterarm nach Kampfsport oder Laptop-Arbeit.',
    hints: [
      'Kein starkes Kribbeln in den Fingern erzwingen — bei Druckgefühl Radius sofort halbieren.',
      'Typischer Fehler: Schulter beim Öffnen nach oben zum Ohr ziehen.'
    ]
  },
  {
    id: 'neuro-vagus-salamander',
    name: 'Vagus-Reset: Salamander & 4-8 Atmung',
    image: './assets/exercises/neuro-vagus-salamander.jpg',
    target: 'Nervensystem-Reset',
    dose: '30–60 Sek./Seite + 2 Min. Atmung',
    defaultDose: '30–60 Sek. / Seite + 2 Min. Atmung',
    tags: ['Vagus', 'Reset'],
    libraryCategories: ['daily-reset'],
    timerSeconds: 120,
    timerType: 'breath',
    execution: [
      'Ruhig sitzen oder lockerer Vierfüßlerstand: zuerst nur die Augen entspannt zur rechten Seite wandern lassen.',
      'Dann den Nacken minimal zur selben Seite neigen und ruhig atmen (4 Sek. ein / 6–8 Sek. aus).',
      'Warten, bis ein spontanes Gähnen, Seufzen oder tiefes Durchatmen einsetzt, dann Seite wechseln.'
    ],
    benefit: 'Schaltet ein überlastetes Nervensystem spürbar aus dem Stress- in den Regenerationsmodus um.',
    hints: [
      'Die Bewegung bleibt winzig und völlig mühelos — kein Nacken-Dehnen erzwingen.',
      'Typischer Fehler: Luft anhalten oder zu tief/hektisch in die Brust einatmen.'
    ]
  }
];

export const READINESS_LEVELS = [
  {
    key: 'fresh',
    label: 'Frisch',
    sublabel: 'Aufbau & Aktivierung',
    description: 'Volle Sätze, kontrolliertes Tempo und 2–3 saubere Wdh. in Reserve.',
    color: 'green'
  },
  {
    key: 'medium',
    label: 'Mittel',
    sublabel: 'Technisch & kontrolliert',
    description: '1 Satz weniger bei Hauptübungen, Fokus auf Ansteuerung statt Last.',
    color: 'amber'
  },
  {
    key: 'full',
    label: 'Nervensystem voll',
    sublabel: 'Down-Regulation',
    description: 'Ruhige 2 Sätze, längere Ausatmung (4/6–8) und automatischer Tausch anstrengender ZNS-Übungen.',
    color: 'rust'
  }
];

export const DAY_TAGS = [
  'Lauf',
  'Kampfsport',
  'Turnen / Breaking',
  'Kraft',
  'Ruhetag'
];

export const PLAN_DAYS = [
  {
    id: 'day-1',
    dayNumber: 1,
    title: 'Unterer Rücken & Hintere Kette',
    subtitle: 'Isometrie & Ansteuerung für 50 km',
    focusTags: ['Hintere Kette', 'Isometrie'],
    estimatedMinutes: 20,
    downRegNote: 'Heute kein schweres Ziehen vom Boden — Länge, Ansteuerung und ruhige Haltearbeit bringen Blutfluss ohne das Nervensystem zu grillen.',
    exercises: [
      {
        id: 'kb-b-stance-rdl',
        name: 'Kettlebell B-Stance RDL',
        image: './assets/exercises/kb-b-stance-rdl.jpg',
        tags: ['Hamstrings', 'Hüftstrecker'],
        libraryCategories: ['posterior-hip', 'shin-splints'],
        defaultDose: '3 × 8 / Seite',
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 8 / Seite', tempo: '3 Sek. runter, 1 Sek. Pause unten' },
          medium: { dose: '2 × 8 / Seite', tempo: '3 Sek. runter, kontrolliert hoch' },
          full: {
            dose: '2 × 6 / Seite (leicht)',
            tempo: '4 Sek. runter, Nasenatmung',
            swapNote: 'Heute mit leichtem Gewicht oder ohne KB nur als saubere Hüftbeuge.'
          }
        },
        execution: [
          'Hinteres Bein dient nur als Stütze auf der Zehenspitze (80–90 % Last auf dem vorderen Bein).',
          'Hüfte weit nach hinten schieben, Brust stolz, Kettlebell nah am Schienbein führen.',
          'Kontrolliert aus dem Gesäß aufrichten, ohne die Lendenwirbelsäule ins Hohlkreuz zu drücken.'
        ],
        benefit: 'Stärkt Hamstrings und Hüftstrecker in der Dehnung — bringt elastische Ansteuerung statt steifem unterem Rücken.',
        hints: [
          '24h-Regel: Wenn der untere Rücken morgens steifer ist, Last beim nächsten Mal um 20 % reduzieren.',
          'Typischer Fehler: Kettlebell zu weit vom Körper wegführen oder den Rücken rund machen.'
        ]
      },
      {
        id: 'prone-snow-angels',
        name: 'Prone Floor Snow Angels (0,5–1 kg)',
        image: './assets/exercises/prone-snow-angels.jpg',
        tags: ['Außenrotation', 'Schulterblatt'],
        libraryCategories: ['shoulder-elbow'],
        defaultDose: '3 × 6–8 Wdh.',
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 6–8 Wdh.', tempo: 'sehr langsam, kein Schwung' },
          medium: { dose: '2 × 6 Wdh.', tempo: 'langsam, Fokus Schulterblatt' },
          full: {
            dose: '2 × 5 Wdh. ohne Gewicht',
            tempo: 'ruhig mit 4/6-Atmung',
            swapNote: 'Ohne Scheiben ausführen — reine Bewegungswahrnehmung ohne Spannung.'
          }
        },
        execution: [
          'Bauchlage, Stirn locker ablegen oder 1 cm über der Matte, Nacken bleibt lang.',
          'Daumen aktiv nach oben drehen, Arme im weiten Bogen nach hinten zur Hüfte führen.',
          'Kurz über dem Gesäß halten, Schulterblätter sanft zusammen- und nach unten ziehen.'
        ],
        benefit: 'Aktiviert hintere Schulter, untere Trapezmuskeln und Schulterblatt-Kontrolle als Gegenpol zur Kampfsport-Deckung.',
        hints: [
          'Bei Ziehen in der vorderen Schulter zuerst komplett ohne Gewicht arbeiten.',
          'Typischer Fehler: Hohlkreuz ziehen oder den Kopf nach oben in den Nacken legen.'
        ]
      },
      {
        id: 'neutral-pullup-hold',
        name: 'Neutral-Grip Klimmzug-Hold (90°)',
        image: './assets/exercises/neutral-pullup-hold.jpg',
        tags: ['Isometrie', 'Oberkörper'],
        libraryCategories: ['shoulder-elbow'],
        defaultDose: '3–4 × 15–25 Sek.',
        timerSeconds: 20,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3–4 × 15–25 Sek.', tempo: 'Körpergewicht im Parallelgriff' },
          medium: { dose: '2–3 × 15 Sek.', tempo: 'saubere Schulterposition' },
          full: {
            dose: '2 × 25 Sek.',
            tempo: 'locker mit tiefer Ausatmung',
            swapName: 'Sanfter Scapula-Hang (Ringe/Stange)',
            swapImage: './assets/exercises/active-dead-hang.jpg',
            swapNote: 'Ersetzt den 90°-Hold heute durch gelenkschonende Dekompression.'
          }
        },
        execution: [
          'Im Parallel-/Neutralgriff oder an Ringen in den 90°-Ellbogenwinkel ziehen.',
          'Schultern aktiv weg von den Ohren nach unten drücken, Brustbein leicht heben.',
          'Statisch halten, Kiefer locker lassen und gleichmäßig durch die Nase atmen.'
        ],
        benefit: 'Baut isometrische Zugkraft und Sehnen-Toleranz in Lat, Bizepssehne und Ellbogen auf — gelenkschonender als Obergriff.',
        hints: [
          'Kein Zusatzgewicht, solange Bizepssehne oder Ellbogen sich steif anfühlen.',
          'Typischer Fehler: Schultern zu den Ohren hochziehen und die Luft anhalten.'
        ]
      },
      {
        id: 'long-lever-bridge',
        name: 'Long-Lever Glute Bridge Hold',
        image: './assets/exercises/long-lever-bridge.jpg',
        tags: ['Durchblutung', 'Gesäß'],
        libraryCategories: ['posterior-hip', 'shin-splints'],
        defaultDose: '3 × 30–40 Sek.',
        timerSeconds: 35,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30–40 Sek.', tempo: 'ruhig halten, Fersen ziehen leicht ran' },
          medium: { dose: '2 × 30 Sek.', tempo: 'gleichmäßige Spannung' },
          full: { dose: '2 × 25 Sek.', tempo: '4 Sek. ein / 6 Sek. aus' }
        },
        execution: [
          'Rückenlage, Fersen weit vom Gesäß wegstellen (Knie nur leicht gebeugt), Zehen leicht anheben.',
          'Becken anheben bis Schulter, Hüfte und Knie eine gerade Linie bilden.',
          'Fersen sanft in den Boden drücken und virtuell Richtung Gesäß ziehen.'
        ],
        benefit: 'Bringt schnell Durchblutung und echte Hamstring-Ansteuerung — schützt auf den späten Kilometern eines 50-km-Laufs.',
        hints: [
          'Rippen bleiben unten — kein Hohlkreuz nach oben drücken.',
          'Typischer Fehler: Waden krampfen, weil die Füße zu flach oder zu nah stehen (leicht anpassen).'
        ]
      }
    ]
  },
  {
    id: 'day-2',
    dayNumber: 2,
    title: 'Schulter, Ellbogen & Stütz',
    subtitle: 'Außenrotation, Bizepssehne & Turnen-Fundament',
    focusTags: ['Außenrotation', 'Barren/Ringe'],
    estimatedMinutes: 20,
    downRegNote: 'Gegenbewegung zur Kampfsport-Deckung und Vorbereitung auf Turnen-Elemente am Barren/Ring.',
    exercises: [
      {
        id: 'sidelying-ext-rot',
        name: 'Side-Lying External Rotation',
        image: './assets/exercises/sidelying-ext-rot.jpg',
        tags: ['Außenrotation', 'Rotatoren'],
        libraryCategories: ['shoulder-elbow'],
        defaultDose: '3 × 12–15 / Seite',
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 12–15 / Seite', tempo: '3 Sek. kontrolliert ablassen' },
          medium: { dose: '2 × 12 / Seite', tempo: '3 Sek. ablassen, kleine Last' },
          full: { dose: '2 × 10 / Seite (leicht)', tempo: 'ruhiges Gleiten ohne Schmerz' }
        },
        execution: [
          'Seitenlage, zusammengerolltes Handtuch fest zwischen oberen Ellbogen und Rippen klemmen.',
          'Schulterblatt vorab leicht nach hinten-unten setzen.',
          'Nur den Unterarm im 90°-Winkel zur Decke drehen und 3 Sek. kontrolliert ablassen.'
        ],
        benefit: 'Isolierte Kräftigung der schwachen Außenrotatoren — zentriert den Oberarmkopf und entlastet die Bizepssehne.',
        hints: [
          'Wenn dir Seitenlage nicht liegt: nutze in der Bibliothek eine der 5 sportlicheren Rotatoren-Alternativen.',
          'Typischer Fehler: Mit dem Oberkörper nach hinten aufdrehen oder zu schweres Gewicht nehmen.'
        ]
      },
      {
        id: 'kb-arm-bar',
        name: 'Kettlebell Arm Bar',
        image: './assets/exercises/kb-arm-bar.jpg',
        tags: ['Zentrierung', 'BWS'],
        libraryCategories: ['shoulder-elbow'],
        defaultDose: '3 × 30 Sek. / Seite',
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30 Sek. / Seite', tempo: 'langsam reinrollen, ruhig atmen' },
          medium: { dose: '2 × 25 Sek. / Seite', tempo: 'mit moderater KB' },
          full: {
            dose: '2 × 30 Sek. / Seite',
            tempo: '4/6-Atmung, Schulter einsinken lassen',
            swapNote: 'Ohne KB nur mit Faust/leichter Flasche als sanfte Mobilisation.'
          }
        },
        execution: [
          'Aus der Rückenlage eine Kettlebell senkrecht nach oben über der Schulter stabilisieren.',
          'Gegenarm über Kopf legen und langsam über die Seite abrollen, oberes Bein gebeugt vorn ablegen.',
          'Bei jedem Ausatmen Brustkorb und Achsel weich Richtung Matte sinken lassen.'
        ],
        benefit: 'Athletische Schulter-Zentrierung mit gleichzeitiger Brustwirbelsäulen- und Achsel-Öffnung (viel dynamischer als reine Reha).',
        hints: [
          'Gewicht so wählen, dass die Schulter ohne Zittern stabil tief bleibt.',
          'Typischer Fehler: Ellbogen leicht beugen oder die KB aus der Senkrechten kippen.'
        ]
      },
      {
        id: 'eccentric-hammer-curl',
        name: 'Exzentrischer Hammer-Curl',
        image: './assets/exercises/eccentric-hammer-curl.jpg',
        tags: ['Bizepssehne', 'Ellbogen'],
        libraryCategories: ['shoulder-elbow'],
        defaultDose: '3 × 10–12 Wdh.',
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 10–12 Wdh.', tempo: '4 Sek. langsam ablassen' },
          medium: { dose: '2 × 10 Wdh.', tempo: '4 Sek. ablassen, moderat' },
          full: { dose: '2 × 8 Wdh. (leicht)', tempo: 'weich, ohne Unterarm-Pump' }
        },
        execution: [
          'Aufrecht stehen, Hanteln im Neutralgriff (Daumen zeigen nach vorn/oben) halten.',
          'Zügig beugen, dann die Arme sehr langsam über 4 volle Sekunden absenken.',
          'Ellbogen bleiben ruhig neben den Rippen ohne Schwung aus der Hüfte.'
        ],
        benefit: 'Sehnen lieben langsame exzentrische Last: baut gezielt die Bizepssehne und Ellbogenbeuger gegen das steife Gefühl auf.',
        hints: [
          'Bei Morgensteifigkeit am nächsten Tag Last oder Satzanzahl leicht senken.',
          'Typischer Fehler: Schulter beim Hochheben nach vorn einrollen.'
        ]
      },
      {
        id: 'ring-support-hold',
        name: 'Barren- / Ring-Support Hold',
        image: './assets/exercises/ring-support-hold.jpg',
        tags: ['Turnen', 'Stütz'],
        libraryCategories: ['animal-gym', 'shoulder-elbow'],
        defaultDose: '3 × 20–30 Sek.',
        timerSeconds: 25,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 20–30 Sek.', tempo: 'Arme gestreckt, Hände leicht außen (RTO)' },
          medium: { dose: '2 × 20 Sek.', tempo: 'saubere Schulter-Depression' },
          full: {
            dose: '2 × 15 Sek. (Füße leicht stützen)',
            tempo: 'Fokus langer Hals & ruhige Atmung',
            swapNote: 'Mit leicht aufgestellten Zehenspitzen entlasten, kein Kraft-Grind.'
          }
        },
        execution: [
          'In den Stütz auf Turnringen oder Barren gehen, Ellbogen vollständig strecken.',
          'Schultern kraftvoll nach unten weg von den Ohren drücken (langer Hals).',
          'Hände bzw. Ringe sanft nach außen drehen (RTO) und ruhigen Core halten.'
        ],
        benefit: 'Das Fundament für alle späteren Turnen-Skills (Dips, L-Sit, Muscle-up) — trainiert zugleich gestreckte Bizepssehne & Außenrotation.',
        hints: [
          'Erst sauber halten ohne zu zittern, bevor du die Ringe weiter nach außen drehst.',
          'Typischer Fehler: In die Schultern einsinken oder die Ellbogen minimal gebeugt lassen.'
        ]
      }
    ]
  },
  {
    id: 'day-3',
    dayNumber: 3,
    title: '50-km-Fundament: Sehnen & Elastizität',
    subtitle: 'Soleus, Achilles, Fuß & federnde Hüfte',
    focusTags: ['Lauf-Prehab', 'Sehnen'],
    estimatedMinutes: 20,
    downRegNote: 'Starke Waden- und Achillessehnen machen jeden Kilometer leichter und beugen Shin Splints zuverlässig vor.',
    exercises: [
      {
        id: 'soleus-iso-hold',
        name: 'Seated Bent-Knee Calf Raise Hold',
        image: './assets/exercises/soleus-iso-hold.jpg',
        tags: ['Soleus', 'Isometrie'],
        libraryCategories: ['shin-splints', 'posterior-hip'],
        defaultDose: '3 × 35–45 Sek.',
        timerSeconds: 40,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 35–45 Sek.', tempo: 'KB auf Knien, ruhig halten' },
          medium: { dose: '2 × 35 Sek.', tempo: 'konstante Fersenhöhe' },
          full: { dose: '2 × 30 Sek.', tempo: 'Körpergewicht + 4/6-Atmung' }
        },
        execution: [
          'Aufrecht auf Bank oder Stuhl sitzen, Knie im 90°-Winkel, Gewicht auf den Oberschenkeln.',
          'Fersen maximal hoch auf den Vorfuß drücken und isometrisch halten.',
          'Last gleichmäßig über Groß- und Kleinzehenballen verteilen.'
        ],
        benefit: 'Der tiefe Soleus trägt beim 50-km-Lauf den größten Teil der Dauerlast und dämpft Zugkräfte vom Schienbein (Shin-Splints-Schutz).',
        hints: [
          'Isometrisches Halten beruhigt auch leicht gereizte Achillessehnen.',
          'Typischer Fehler: Über die Außenkante des Fußes wegkippen.'
        ]
      },
      {
        id: 'sl-calf-raise',
        name: 'Single-Leg Calf Raise (Stufe)',
        image: './assets/exercises/sl-calf-raise.jpg',
        tags: ['Achillessehne', 'Kraft'],
        libraryCategories: ['shin-splints'],
        defaultDose: '3 × 10–12 / Seite',
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 10–12 / Seite', tempo: '3 Sek. runter, 1 Sek. oben' },
          medium: { dose: '2 × 10 / Seite', tempo: '3 Sek. runter' },
          full: { dose: '2 × 10 beidbeinig', tempo: 'sehr langsam & sanft' }
        },
        execution: [
          'Einbeinig mit dem Vorfuß auf eine Stufenkante stellen, Hand leicht an die Wand.',
          'Knie gestreckt halten, hoch auf den Ballen drücken und oben kurz stoppen.',
          'Über 3 Sekunden kontrolliert tief unter Stufenniveau absenken.'
        ],
        benefit: 'Erhöht die Belastbarkeit von Wade und Achillessehne für lange Distanzen und explosive Kampfsport-Schrittarbeit.',
        hints: [
          'Wenn die Achillessehne morgens zwickt, auf die Soleus-Isometrie beschränken.',
          'Typischer Fehler: Knie leicht beugen oder unten in die Dehnung federn.'
        ]
      },
      {
        id: 'kb-swings',
        name: 'Two-Handed Kettlebell Swing',
        image: './assets/exercises/kb-swings.jpg',
        tags: ['Elastizität', 'Hüft-Snap'],
        libraryCategories: ['posterior-hip', 'shin-splints'],
        defaultDose: '4 × 12 Wdh.',
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '4 × 12 Wdh.', tempo: 'knackiger Hüft-Impuls, locker atmen' },
          medium: { dose: '3 × 10 Wdh.', tempo: 'submaximal, volle Pause' },
          full: {
            dose: '2 × 30 Sek.',
            tempo: 'ruhige Spannung, keine Explosivität',
            swapName: 'Sanfte Glute-Bridge-Holds',
            swapImage: './assets/exercises/long-lever-bridge.jpg',
            swapNote: 'Ersetzt explosive Swings heute, um das Nervensystem nicht hochzufahren.'
          }
        },
        execution: [
          'Aus einer tiefen Hüftbeuge (gerader Rücken) die Kettlebell eng zwischen die Beine führen.',
          'Hüfte explosiv strecken bis du wie in einer stehenden Plank aufrichtest.',
          'Die Arme bleiben lockere Seile — die KB schwebt von selbst bis Brusthöhe.'
        ],
        benefit: 'Trainiert genau das elastische „Gummi-Gefühl“ und massive Durchblutung in Gesäß und hinterer Beinkette.',
        hints: [
          'Mit voller Satzpause arbeiten — Swings sind Explosivität, kein gehetztes Cardio.',
          'Typischer Fehler: In eine Kniebeuge fallen oder oben ins Hohlkreuz zurücklehnen.'
        ]
      },
      {
        id: 'tibialis-short-foot',
        name: 'Wall Tibialis Raises & Short-Foot',
        image: './assets/exercises/tibialis-short-foot.jpg',
        tags: ['Schienbein', 'Fuß'],
        libraryCategories: ['shin-splints', 'daily-reset'],
        defaultDose: '3 × 15–20 Wdh.',
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 15–20 Wdh.', tempo: '1 Sek. oben halten' },
          medium: { dose: '2 × 15 Wdh.', tempo: 'saubere Kontrolle' },
          full: { dose: '2 × 12 Wdh.', tempo: 'entspannt, kein Brennen erzwingen' }
        },
        execution: [
          'Rücken an die Wand lehnen, Füße zwei Fußlängen nach vorn setzen.',
          'Vorfüße und Zehen aktiv zu den Schienbeinen hochziehen, kurz oben halten.',
          'Kontrolliert absenken; im Anschluss kurz im Stand das Fußgewölbe leicht spannen (Short-Foot).'
        ],
        benefit: 'Direkte Nummer-1-Vorbeugung gegen Shin Splints (Schienbeinkantensyndrom) und stärkt den Vorfuß-Aufsatz beim Laufen.',
        hints: [
          'Füße näher zur Wand = leichter, weiter weg = intensiver.',
          'Typischer Fehler: Hüfte von der Wand ablösen oder Schwung holen.'
        ]
      }
    ]
  },
  {
    id: 'day-4',
    dayNumber: 4,
    title: 'Budokon & Hüft-Aktivierung',
    subtitle: 'Seitliche Kette, Hüftbeuger & -strecker',
    focusTags: ['Budokon', 'Hüfte'],
    estimatedMinutes: 22,
    downRegNote: 'Dein Büro-Gegengift: aktiviert Hüftbeuger, Hüftstrecker und die seitliche Kette mit deinen Budokon-Übungen.',
    exercises: [
      {
        id: 'budokon-bridge-kickthrough',
        name: 'Budokon Bridge Side-Kickthrough',
        image: './assets/exercises/budokon-bridge-kickthrough.jpg',
        tags: ['Seitliche Kette', 'Brücke'],
        libraryCategories: ['animal-gym', 'posterior-hip'],
        defaultDose: '3 × 15–20 Sek. / Seite',
        timerSeconds: 20,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 15–20 Sek. / Seite', tempo: 'stabil aufbauen, kraftvoll wegdrücken' },
          medium: { dose: '2 × 15 Sek. / Seite', tempo: 'saubere Ausrichtung & Atmung' },
          full: { dose: '2 × 12 Sek. / Seite', tempo: 'ruhig halten, ohne Maximalspannung' }
        },
        execution: [
          'Aus der Brücke einen Arm unter dem Körper durchfädeln, Gegenhand stützt stabil neben der Brust.',
          'Gegenbein Richtung Stützarm ziehen und kontrolliert komplett seitlich ausstrecken.',
          'Standbein drückt den ganzen Körper aktiv vom Boden weg.'
        ],
        benefit: 'Weckt die gesamte seitliche Kette, Hüftstrecker und Rumpfstabilität — deine Referenzübung aus dem Budokon.',
        hints: [
          'Schulter der Stützhand aktiv nach außen rotieren (Schraubdeckel-Gefühl), nicht einsinken.',
          'Typischer Fehler: Hüfte absacken lassen oder die Luft anhalten.'
        ]
      },
      {
        id: 'kb-hip-flexor-march',
        name: 'Kettlebell Hip Flexor Lift (Psoas)',
        image: './assets/exercises/kb-hip-flexor-march.jpg',
        tags: ['Hüftbeuger', 'Aktivierung'],
        libraryCategories: ['posterior-hip', 'shin-splints'],
        defaultDose: '3 × 8 / Seite',
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 8 / Seite', tempo: '2 Sek. oben halten, langsam runter' },
          medium: { dose: '2 × 8 / Seite', tempo: 'ruhiger Stand, kein Ausweichen' },
          full: { dose: '2 × 6 / Seite (ohne KB)', tempo: 'reine Ansteuerung & Atmung' }
        },
        execution: [
          'Aufrecht stehen (oder sitzen), Fuß in leichten KB-Griff einhaken oder ohne Gewicht starten.',
          'Knie aktiv über Hüfthöhe hochziehen — Oberkörper bleibt komplett gerade.',
          'Oben 2 Sekunden sauber halten, dann kontrolliert absenken.'
        ],
        benefit: 'Stärkt schwache, durchs Sitzen „eingeschlafene“ Hüftbeuger — wichtig für Kicks, L-Sit und langen Laufschritt.',
        hints: [
          'Bei Bedarf mit einer Hand leicht an Wand oder Stuhl stützen.',
          'Typischer Fehler: Oberkörper nach hinten lehnen, um das Knie höher zu mogeln.'
        ]
      },
      {
        id: 'half-kneeling-hip-stretch',
        name: 'Aktiver Halbkniender Hüftbeuger-Stretch',
        image: './assets/exercises/half-kneeling-hip-stretch.jpg',
        tags: ['Hüftöffnung', 'Büro-Ausgleich'],
        libraryCategories: ['posterior-hip', 'daily-reset'],
        defaultDose: '3 × 30–40 Sek. / Seite',
        timerSeconds: 35,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30–40 Sek. / Seite', tempo: 'Gesäß fest, leichtes Atmen' },
          medium: { dose: '2 × 30 Sek. / Seite', tempo: 'saubere Beckenkippung' },
          full: { dose: '2 × 40 Sek. / Seite', tempo: '4/6-Atmung, entspannen' }
        },
        execution: [
          'Im 90/90-Kniestand das Becken bewusst nach hinten kippen (Gesäß hinten fest anspannen).',
          'Erst dann wenige Zentimeter nach vorn schieben bis ein sanfter Zug vorn entsteht.',
          'Arm der gedehnten Seite optional leicht über Kopf strecken.'
        ],
        benefit: 'Löst die Dauerverkürzung vom Bürojob und lässt Gesäß und Hamstrings danach wieder viel freier arbeiten.',
        hints: [
          'Hinteres Knie bequem auf gefalteter Matte abpolstern.',
          'Typischer Fehler: Weit nach vorn fallen und dabei ins Hohlkreuz ausweichen.'
        ]
      },
      {
        id: 'copenhagen-plank',
        name: 'Copenhagen Side Plank (kurzer Hebel)',
        image: './assets/exercises/copenhagen-plank.jpg',
        tags: ['Adduktoren', 'Becken'],
        libraryCategories: ['posterior-hip', 'shin-splints'],
        defaultDose: '3 × 20–30 Sek. / Seite',
        timerSeconds: 25,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 20–30 Sek. / Seite', tempo: 'Becken hoch, gerade Linie' },
          medium: { dose: '2 × 20 Sek. / Seite', tempo: 'sauberer Unterarmstütz' },
          full: {
            dose: '2 × 15 Sek. / Seite',
            tempo: 'unteres Bein leicht am Boden mitstützen',
            swapNote: 'Weniger Hebel für einen ruhigen Beckenstabi-Reiz.'
          }
        },
        execution: [
          'Seitenstütz auf dem Unterarm, oberes gebeugtes Knie liegt flach auf Bank oder Box.',
          'Becken anheben bis eine gerade Seitenlinie entsteht, unteres Bein schwebt frei.',
          'Stützschulter kraftvoll vom Boden wegdrücken, Hals bleibt lang.'
        ],
        benefit: 'Schützt Leiste, Hüftgelenk und Beinachse bei Kicks, Grappling, Trails und schnellen Richtungswechseln.',
        hints: [
          'Bei Ziehen in der Innenseite Knie näher Richtung Hüfte auf die Bank legen.',
          'Typischer Fehler: Hüfte nach hinten rausdrehen oder in der Stützschulter einsinken.'
        ]
      },
      {
        id: 'budokon-side-kickthrough',
        name: 'Loaded Beast → Side Kickthrough',
        image: './assets/exercises/budokon-side-kickthrough.jpg',
        tags: ['Seitliche Kette', 'Flow'],
        libraryCategories: ['animal-gym', 'posterior-hip'],
        defaultDose: '3 × 6 / Seite',
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 6 / Seite', tempo: 'langsam durchfädeln, 1 Sek. halten' },
          medium: { dose: '2 × 5 / Seite', tempo: 'saubere Stütz-Außenrotation' },
          full: { dose: '2 × 4 / Seite', tempo: 'sehr langsam, Knie zwischendurch absetzen' }
        },
        execution: [
          'Aus dem schwebenden Vierfüßler (Loaded Beast) löst eine Hand eng an die Rippen.',
          'Das diagonale Bein kickt komplett gestreckt seitlich unter dem Körper durch.',
          'Endposition 1 Sekunde sauber über dem Boden halten und flüssig zurückkehren.'
        ],
        benefit: 'Dynamische Ergänzung zur Budokon-Brücke: trainiert schräge Rumpfkette, Hüftkontrolle und Stütz-Außenrotation in einem Flow.',
        hints: [
          'Stützarm aktiv nach außen in den Boden drehen — schützt Ellbogen & Bizepssehne.',
          'Typischer Fehler: Mit zu hohem Gesäß durchhüpfen statt tief und leise zu drehen.'
        ]
      }
    ]
  },
  {
    id: 'day-5',
    dayNumber: 5,
    title: 'Turnen & Breaking Prep',
    subtitle: 'Hollow, L-Sit, Balance & Schulter-Dekompression',
    focusTags: ['Turnen', 'Breaking'],
    estimatedMinutes: 22,
    downRegNote: 'Spielerische Skill-Vorbereitung für Barren, Ringe und Freezes — technisch, frisch und niemals bis zum Zittern.',
    exercises: [
      {
        id: 'hollow-body-hold',
        name: 'Turnen Hollow Body Hold',
        image: './assets/exercises/hollow-body-hold.jpg',
        tags: ['Core', 'Turnen'],
        libraryCategories: ['animal-gym'],
        defaultDose: '3 × 20–30 Sek.',
        timerSeconds: 25,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 20–30 Sek.', tempo: 'Lendenwirbel fest am Boden' },
          medium: { dose: '2 × 20 Sek.', tempo: 'Knie leicht anziehen für Kontrolle' },
          full: { dose: '2 × 20 Sek. (Tuck)', tempo: 'ruhige Ausatmung, Spannung halten' }
        },
        execution: [
          'Rückenlage: unteren Rücken fest in die Matte pressen (keine Hand darf darunter passen).',
          'Schulterblätter und Beine knapp über dem Boden anheben in eine saubere Bananenform.',
          'Position mit ruhiger kurzer Bauchatmung halten.'
        ],
        benefit: 'Universelles Core-Fundament für Handstand, Ring-Elemente, Barren und kontrollierte Breaking-Freezes.',
        hints: [
          'Sobald der untere Rücken leicht abhebt, Knie weiter anziehen (Tuck-Variante).',
          'Typischer Fehler: Beine zu tief halten und aus der Lendenwirbelsäule überstrecken.'
        ]
      },
      {
        id: 'tuck-lsit-prep',
        name: 'Barren / Boden Tuck-L-Sit Prep',
        image: './assets/exercises/tuck-lsit-prep.jpg',
        tags: ['Parallettes', 'Kompression'],
        libraryCategories: ['animal-gym', 'posterior-hip'],
        defaultDose: '4 × 10–15 Sek.',
        timerSeconds: 15,
        timerType: 'hold',
        modes: {
          fresh: { dose: '4 × 10–15 Sek.', tempo: 'Arme gestreckt, Knie hoch' },
          medium: { dose: '3 × 10 Sek.', tempo: 'Fersen optional kurz absetzen' },
          full: {
            dose: '2 × 10 Sek. (Füße leicht abstützen)',
            tempo: 'reine Schulter-Depression üben',
            swapNote: 'Füße auf den Boden/Blöcken leicht entlasten.'
          }
        },
        execution: [
          'Hände auf Parallettes, Barren oder Yogablöcken abstützen, Arme komplett strecken.',
          'Schultern aktiv tief weg von den Ohren drücken — Brust leicht nach vorn.',
          'Gesäß anheben und Knie fest Richtung Brust ziehen.'
        ],
        benefit: 'Verbindet Barren-Stützkraft, Schulter-Depression (Lat/Serratus) und aktive Hüftbeuger-Kraft.',
        hints: [
          'Lieber kurze, saubere 10-Sek.-Versuche mit gestreckten Armen als Durchkämpfen.',
          'Typischer Fehler: Schultern einsinken lassen oder die Ellbogen leicht beugen.'
        ]
      },
      {
        id: 'frog-stand-wrist-prep',
        name: 'Frog Stand (Baby-Freeze Prep)',
        image: './assets/exercises/frog-stand-wrist-prep.jpg',
        tags: ['Breaking', 'Balance'],
        libraryCategories: ['animal-gym', 'shoulder-elbow'],
        defaultDose: '4 × 10–20 Sek.',
        timerSeconds: 20,
        timerType: 'hold',
        modes: {
          fresh: { dose: '4 × 10–20 Sek.', tempo: 'Finger krallen, Blick leicht vor' },
          medium: { dose: '3 × 10 Sek.', tempo: 'mit Zehenspitzen-Taps' },
          full: {
            dose: '2 × 10 Sek. (Zehen bleiben am Boden)',
            tempo: 'ruhiges Gewichtsverlagern',
            swapNote: 'Heute reine Balance-Wahrnehmung ohne Risiko.'
          }
        },
        execution: [
          'Tiefe Hocke, Hände schulterbreit mit weit gespreizten Fingern fest am Boden.',
          'Knie außen auf die Oberarme/Ellbogen legen, Blick ca. 30 cm nach vorn richten.',
          'Gewicht langsam nach vorn verlagern bis die Füße sanft abheben.'
        ],
        benefit: 'Spielerischer Einstieg in Balance, Handgelenks-Kontrolle und erste Breaking-Freezes.',
        hints: [
          'Weiches Kissen vor den Kopf legen — nimmt sofort die Angst vorm Kippen.',
          'Typischer Fehler: Nach unten auf die Hände schauen (dadurch fällt man leichter nach vorn).'
        ]
      },
      {
        id: 'active-dead-hang',
        name: 'Aktiver Dead Hang (Scapula Pull)',
        image: './assets/exercises/active-dead-hang.jpg',
        tags: ['Dekompression', 'Griffkraft'],
        libraryCategories: ['shoulder-elbow'],
        defaultDose: '3 × 30–45 Sek.',
        timerSeconds: 35,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30–45 Sek.', tempo: 'Schultern aktiv tief ziehen' },
          medium: { dose: '2 × 30 Sek.', tempo: 'ruhig & kontrolliert' },
          full: { dose: '2 × 30 Sek. (locker passiv)', tempo: 'lange Ausatmung, Wirbelsäule lösen' }
        },
        execution: [
          'An Ringen oder Stange mit gestreckten Armen aushängen.',
          'Schulterblätter bewusst nach unten-hinten ziehen ohne die Ellbogen zu beugen.',
          'Langsam und tief durchatmen — Brustkorb und Achseln werden lang.'
        ],
        benefit: 'Öffnet den engen Schulter- und Achselbereich, fördert Durchblutung im Lat und entlastet nach Stütz-/Freeze-Übungen.',
        hints: [
          'Bei Reizung in der vorderen Schulter Füße leicht aufstellen (~30 % weniger Last).',
          'Typischer Fehler: Ellbogen anbeugen statt rein aus den Schulterblättern zu arbeiten.'
        ]
      },
      {
        id: 'crab-reach-bridge',
        name: 'Crab Reach (Einarmige Brücke)',
        image: './assets/exercises/crab-reach-bridge.jpg',
        tags: ['Hüftstrecker', 'Seitliche Kette'],
        libraryCategories: ['animal-gym', 'posterior-hip'],
        defaultDose: '3 × 5 / Seite',
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 5 / Seite', tempo: 'oben 2 Sek. öffnen & atmen' },
          medium: { dose: '2 × 4 / Seite', tempo: 'kontrolliert hochdrücken' },
          full: { dose: '2 × 4 / Seite', tempo: '4/6-Atmung, halbe Brückenhöhe' }
        },
        execution: [
          'Aus dem Crab-Sitz die Hüfte kraftvoll aus den Fersen nach oben in die Brücke drücken.',
          'Ein Arm stützt gestreckt am Boden, der andere greift im weiten Bogen über das Gesicht.',
          'Brustkorb und Hüfte 2 Sekunden lang öffnen, dann kontrolliert zurücksetzen.'
        ],
        benefit: 'Verbindet Hüftstrecker, Brustwirbelsäule, Achsel-Öffnung und einarmige Stütz-Stabilität — starker Baustein für Budokon & Breaking.',
        hints: [
          'Stützhand leicht nach außen ausrichten, Nacken entspannt der Hand folgen lassen.',
          'Typischer Fehler: Nur den unteren Rücken durchbiegen statt die Hüfte aus dem Gesäß hochzuschieben.'
        ]
      }
    ]
  },
  {
    id: 'day-6',
    dayNumber: 6,
    title: 'Einbeinige Kraft & Rotation',
    subtitle: 'Beinachse, Hüftmobilität & Anti-Rotation',
    focusTags: ['Stabilität', 'Rotation'],
    estimatedMinutes: 20,
    downRegNote: 'Verbindet Laufkraft, Kicks und Clinch-Stabilität in vier ruhigen, kontrollierten Bewegungen.',
    exercises: [
      {
        id: 'bulgarian-split-squat',
        name: 'Bulgarian Split Squat (mit Iso-Hold)',
        image: './assets/exercises/bulgarian-split-squat.jpg',
        tags: ['Einbeinig', 'Hüftbeuger'],
        libraryCategories: ['posterior-hip', 'shin-splints'],
        defaultDose: '3 × 6 Wdh. / Seite',
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 6 Wdh. (+10s Hold unten)', tempo: 'ruhig runter, sauber hoch' },
          medium: { dose: '2 × 6 Wdh.', tempo: 'kontrolliert, ohne Extra-Hold' },
          full: {
            dose: '2 × 20 Sek. / Seite',
            tempo: '4/6-Atmung, aufrecht',
            swapName: 'Unterstützter Split-Stance-Hold',
            swapNote: 'Beide Füße am Boden, entspannteres Gleichgewicht für volle Regeneration.'
          }
        },
        execution: [
          'Hinteres Bein entspannt auf einer Bank ablegen, KB optional vor der Brust halten.',
          'Kontrolliert absenken bis das hintere Knie knapp über dem Boden schwebt.',
          'Vorderes Knie bleibt sauber über der Fußmitte, kraftvoll aus der vorderen Ferse hochdrücken.'
        ],
        benefit: 'Öffnet den hinteren Hüftbeuger unter Last und baut enorme einbeinige Lauf- und Kick-Stabilität auf.',
        hints: [
          'Erst mit sauberem Körpergewicht beherrschen, bevor eine Kettlebell dazukommt.',
          'Typischer Fehler: Zu enger Stand oder das vordere Knie fällt nach innen.'
        ]
      },
      {
        id: 'cossack-squat',
        name: 'Kettlebell Cossack Squat',
        image: './assets/exercises/cossack-squat.jpg',
        tags: ['Hüftöffnung', 'Kicks'],
        libraryCategories: ['posterior-hip', 'animal-gym'],
        defaultDose: '3 × 6–8 / Seite',
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 6–8 / Seite', tempo: 'fließend & kontrolliert tief' },
          medium: { dose: '2 × 6 / Seite', tempo: 'halbe Tiefe falls nötig' },
          full: { dose: '2 × 5 / Seite (ohne KB)', tempo: 'Hände leicht stützen, sanft öffnen' }
        },
        execution: [
          'Breiter Stand, Gewicht komplett auf eine Seite verlagern (Standferse bleibt am Boden).',
          'Das gestreckte Bein dreht mit den Zehenspitzen aktiv nach oben zur Decke.',
          'Mit aufrechter Brust flüssig zur Mitte und auf die Gegenseite wechseln.'
        ],
        benefit: 'Hüftöffnung, Adduktoren-Kraft und Kniekontrolle für hohe Kicks, Trail-Läufe und tiefes Footwork.',
        hints: [
          'Nur so tief gehen, wie die Ferse fest am Boden bleibt.',
          'Typischer Fehler: Oberkörper stark nach vorn klappen oder auf den Ballen kippen.'
        ]
      },
      {
        id: 'kb-halo-kneeling',
        name: 'Half-Kneeling Kettlebell Halo',
        image: './assets/exercises/kb-halo-kneeling.jpg',
        tags: ['BWS', 'Schulter'],
        libraryCategories: ['shoulder-elbow'],
        defaultDose: '3 × 6 / Richtung',
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 6 / Richtung', tempo: 'eng & ruhig um den Kopf' },
          medium: { dose: '2 × 5 / Richtung', tempo: 'Rumpf bewegt sich keinen Millimeter' },
          full: { dose: '2 × 4 / Richtung (leicht)', tempo: 'ruhige Atmung, Rippen unten' }
        },
        execution: [
          'Halbkniend mit festem Gesäß, KB kopfüber vor der Brust an den Hörnern greifen.',
          'KB eng um Ohr, Hinterkopf und anderes Ohr führen — Kopf bleibt aufrecht.',
          'Nach der Hälfte der Wiederholungen die Richtung wechseln.'
        ],
        benefit: 'Athletische 360°-Schulter- & Rotatoren-Erwärmung, schmiert die Gelenkkapsel und löst eine feste Brustwirbelsäule.',
        hints: [
          'Eine leichte KB reicht völlig — Fokus auf ruhiger, enger Kreisbahn.',
          'Typischer Fehler: Mit dem Kopf ausweichen oder ins Hohlkreuz fallen.'
        ]
      },
      {
        id: 'suitcase-carry',
        name: 'Heavy Single-Arm Suitcase Carry',
        image: './assets/exercises/suitcase-carry.jpg',
        tags: ['Anti-Rotation', 'Griffkraft'],
        libraryCategories: ['shoulder-elbow', 'posterior-hip'],
        defaultDose: '3 × 30–40 m / Seite',
        timerSeconds: 35,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30–40 m / Seite', tempo: 'langsame, stolze Schritte' },
          medium: { dose: '2 × 25 m / Seite', tempo: 'komplett gerade Schultern' },
          full: { dose: '2 × 20 m / Seite (moderat)', tempo: 'ruhige Nasenatmung' }
        },
        execution: [
          'Eine Kettlebell seitlich wie einen Koffer greifen und aufrecht aufrichten.',
          'Langsame kontrollierte Schritte gehen — Schultern und Becken bleiben waagerecht.',
          'Rippen leicht nach unten verankern, Nasenatmung beibehalten.'
        ],
        benefit: 'Baut tiefe seitliche Rumpf- und Griffkraft sowie dynamische Schulter-Zentrierung für Clinch, Schläge und späte Lauf-Kilometer.',
        hints: [
          'Wenn du die Luft anhalten musst, ist die KB zu schwer.',
          'Typischer Fehler: Zur Lastseite kippen oder zu hastig laufen.'
        ]
      }
    ]
  },
  {
    id: 'day-7',
    dayNumber: 7,
    title: 'Mobility, Flow & Nervensystem-Reset',
    subtitle: 'Regeneration nach langem Lauf oder Sparring',
    focusTags: ['Regeneration', 'Neuro-Reset'],
    estimatedMinutes: 18,
    downRegNote: 'Dein aktiver Reset-Tag: macht Wirbelsäule, Achsel und Hüfte geschmeidig und fährt das Nervensystem herunter.',
    exercises: [
      {
        id: 'thoracic-open-books',
        name: 'Thoracic Open Books (Seitenlage)',
        image: './assets/exercises/thoracic-open-books.jpg',
        tags: ['BWS', 'Außenrotation'],
        libraryCategories: ['shoulder-elbow', 'daily-reset'],
        defaultDose: '2 × 8 / Seite',
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '2 × 8 / Seite', tempo: 'Ausatmen beim Öffnen' },
          medium: { dose: '2 × 6 / Seite', tempo: '2 Sek. offen bleiben' },
          full: { dose: '2 × 6 / Seite', tempo: 'tiefes 4/6-Ausatmen hinten' }
        },
        execution: [
          'Seitenlage, Knie bei 90° fest aufeinander am Boden (gern leicht beschweren/fixieren).',
          'Oberer Arm streicht im weiten Bogen nach hinten über den Kopf zur Gegenseite auf.',
          'Blick folgt ruhig der Hand, tief ausatmen im geöffneten Bereich.'
        ],
        benefit: 'Eine mobile Brustwirbelsäule gibt deiner Außenrotation und Achsel sofort mehr Bewegungsspielraum ohne Kraftaufwand.',
        hints: [
          'Nur so weit öffnen, wie beide Knie ruhig liegen bleiben.',
          'Typischer Fehler: Das obere Knie abheben lassen (dann dreht nur die Hüfte statt die BWS).'
        ]
      },
      {
        id: 'hip-90-90-flow',
        name: '90/90 Hip Switches (Boden-Flow)',
        image: './assets/exercises/hip-90-90-flow.jpg',
        tags: ['Hüft-Flow', 'Rotation'],
        libraryCategories: ['posterior-hip', 'animal-gym'],
        defaultDose: '2 × 8 / Seite',
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '2 × 8 / Seite', tempo: 'aufrecht, möglichst ohne Hände' },
          medium: { dose: '2 × 6 / Seite', tempo: 'Hände bei Bedarf leicht stützen' },
          full: { dose: '2 × 5 / Seite', tempo: 'langsam & mühelos' }
        },
        execution: [
          'Aufrecht sitzen, beide Beine im 90°-Winkel links abgelegt.',
          'Fersen bleiben am Boden während die Knie kontrolliert zur Gegenseite rüberwandern.',
          'Brust stolz halten — gern zuerst leicht die Hände hinter dem Rücken abstützen.'
        ],
        benefit: 'Hält Hüft-Innen- und Außenrotation geschmeidig für Kampfsport, Breaking-Footwork und lockeres Laufen.',
        hints: [
          'Kein scharfer Druck im Knie — Winkel leicht anpassen oder abstützen.',
          'Typischer Fehler: Rund werden und sich mit Schwung rüberwerfen.'
        ]
      },
      {
        id: 'budokon-rolling-wave',
        name: 'Budokon Rolling Wave → Cobra',
        image: './assets/exercises/budokon-rolling-wave.jpg',
        tags: ['Wirbelsäule', 'Budokon'],
        libraryCategories: ['animal-gym', 'shoulder-elbow'],
        defaultDose: '3 × 5 Zyklen',
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 5 Zyklen', tempo: 'Wirbel für Wirbel fließend' },
          medium: { dose: '2 × 5 Zyklen', tempo: 'ruhige Welle mit Nasenatmung' },
          full: { dose: '2 × 4 Zyklen', tempo: 'sanft, ohne Handgelenks-Überlast' }
        },
        execution: [
          'Aus dem herabschauenden Hund auf die Zehen kommen und mit rundem Rücken wellenförmig nach vorn rollen.',
          'In der offenen Cobra Schultern tief weg von den Ohren schieben, Hände leicht nach außen drehen.',
          'Kinn zuerst einrollen und Welle langsam zurück in den Hund führen.'
        ],
        benefit: 'Mobilisiert jeden Wirbelsäulen-Abschnitt und fördert Durchblutung in Schultern, Achseln und Handgelenken.',
        hints: [
          'Kein Druckgefühl in der Lendenwirbelsäule erzwingen — Gesäß leicht aktiv lassen.',
          'Typischer Fehler: Mit steifem Rücken vorwippen statt Segment für Segment zu rollen.'
        ]
      },
      {
        id: 'neuro-vagus-salamander',
        name: 'Vagus-Reset: Salamander & 4-8 Atmung',
        image: './assets/exercises/neuro-vagus-salamander.jpg',
        tags: ['Vagus', 'Nervensystem'],
        libraryCategories: ['daily-reset'],
        defaultDose: '30–60 Sek. / Seite + 2 Min. Atmung',
        timerSeconds: 120,
        timerType: 'breath',
        modes: {
          fresh: { dose: '30–60 Sek. / Seite + 2 Min. Atmung', tempo: '4 Sek. ein / 6–8 Sek. aus' },
          medium: { dose: '45 Sek. / Seite + 2 Min. Atmung', tempo: '4 Sek. ein / 7 Sek. aus' },
          full: { dose: '60 Sek. / Seite + 3 Min. Atmung', tempo: '4 Sek. ein / 8 Sek. aus' }
        },
        execution: [
          'Zuerst nur die Augen entspannt zur Seite blicken lassen, dann Nacken leicht neigen.',
          'Ruhig atmen bis ein spontanes Gähnen oder tiefes Seufzen einsetzt.',
          'Danach 2 Min. mit verlängerter Ausatmung (4/6–8) abschließen.'
        ],
        benefit: 'Fährt das autonome Nervensystem nach harten Trainingswochen spürbar in den Erholungsmodus zurück.',
        hints: [
          'Völlig entspannt bleiben — kein Dehnen, kein Leistungsdruck.',
          'Typischer Fehler: Ungeduldig den Kopf zu stark kippen statt auf die Augenbewegung zu vertrauen.'
        ]
      },
      {
        id: 'scorpion-reach-flow',
        name: 'Scorpion Reach (Hüftstrecker-Flow)',
        image: './assets/exercises/scorpion-reach-flow.jpg',
        tags: ['Hüftstrecker', 'Rotation'],
        libraryCategories: ['animal-gym', 'posterior-hip'],
        defaultDose: '3 × 5 / Seite',
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 5 / Seite', tempo: '2 Sek. oben weit öffnen' },
          medium: { dose: '2 × 4 / Seite', tempo: 'ruhiger Atem, stabile Schulter' },
          full: { dose: '2 × 4 / Seite', tempo: 'langsam & mühelos ohne Zug' }
        },
        execution: [
          'Aus dem herabschauenden Hund ein Knie ruhig Richtung Brust ziehen.',
          'Dasselbe Bein hochführen und die Hüfte weit zur Gegenseite öffnen (Ferse Richtung gegenüberliegendes Gesäß).',
          'Oben 2 Sekunden kontrolliert halten und zurückrollen.'
        ],
        benefit: 'Weckt Hüftstrecker, vordere Hüfte und diagonale Rumpfkette — perfekt als dynamischer Begleiter zur Budokon-Brücke.',
        hints: [
          'Beide Hände schieben gleichmäßig fest in den Boden.',
          'Typischer Fehler: Nur im unteren Rücken abknicken statt die Hüfte aus dem Gesäß zu öffnen.'
        ]
      }
    ]
  }
];

export const EXTRA_LIBRARY_EXERCISES = [
  // 5 Rotatoren-Alternativen (athletischer als klassische Reha)
  {
    id: 'club-kb-shield-cast',
    name: 'Bottoms-Up KB 90/90 Press',
    sourceLabel: 'Rotatoren-Alternative',
    image: './assets/exercises/club-kb-shield-cast.jpg',
    tags: ['Außenrotation', 'Griffkraft'],
    libraryCategories: ['shoulder-elbow'],
    defaultDose: '3 × 5–6 / Seite (leicht)',
    timerSeconds: 45,
    timerType: 'rest',
    execution: [
      'Leichte Kettlebell kopfüber (Bauch zeigt nach oben) im 90°-Winkel vor der Schulter balancieren.',
      'Handgelenk komplett gerade lassen, Griffkraft fest, Schulterblatt tief nach unten verankern.',
      'Langsam senkrecht nach oben drücken und kontrolliert zurück zur Schulter führen.'
    ],
    benefit: 'Aktiviert die gesamte Rotatorenmanschette reflektorisch durch Instabilität — fühlt sich sportlich an statt langweiliger Reha.',
    hints: [
      'Klein starten (4–8 kg): die Balance macht den Reiz, nicht das Gewicht.',
      'Typischer Fehler: Handgelenk nach hinten abknicken oder Schulter zum Ohr ziehen.'
    ]
  },
  {
    id: 'band-pull-apart-er',
    name: 'Band Pull-Apart (No-Money-Drill)',
    sourceLabel: 'Rotatoren-Alternative',
    image: './assets/exercises/band-pull-apart-er.jpg',
    tags: ['Außenrotation', 'Band'],
    libraryCategories: ['shoulder-elbow', 'daily-reset'],
    defaultDose: '3 × 12–15 Wdh.',
    timerSeconds: 45,
    timerType: 'rest',
    execution: [
      'Aufrecht stehen, Ellbogen locker an den Rippen im 90°-Winkel, Handflächen zeigen nach oben.',
      'Leichtes Band greifen und beide Unterarme gleichzeitig weit nach außen aufdrehen.',
      'Außen 2 Sek. bewusst die Schulterblätter zusammenziehen, dann langsam lösen.'
    ],
    benefit: 'Perfekt für zwischendurch im Büro oder vor Kampfsport: trainiert Außenrotation im Stehen ohne Matte und mit sofortigem Warm-Gefühl.',
    hints: [
      'Rippen bleiben unten — Bewegung kommt nur aus Schultergelenk und Schulterblatt.',
      'Typischer Fehler: Ellbogen von den Rippen lösen und mit den Armen rudern.'
    ]
  },
  {
    id: 'wall-slide-foam-roller',
    name: 'Wall Slides mit Foam Roller',
    sourceLabel: 'Rotatoren-Alternative',
    image: './assets/exercises/wall-slide-foam-roller.jpg',
    tags: ['Serratus', 'Außenrotation'],
    libraryCategories: ['shoulder-elbow', 'daily-reset'],
    defaultDose: '3 × 8–10 Wdh.',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Beide Unterarme parallel gegen eine kleine Rolle an der Wand lehnen, Schultern tief.',
      'Leichten Druck nach vorn gegen die Rolle halten (spürbar unter den Achseln).',
      'Rolle langsam über Kopfhöhe hochschieben und kontrolliert zurückgleiten lassen.'
    ],
    benefit: 'Verbindet Außenrotation mit Serratus-Aktivierung direkt unter der Achsel — ideal als Vorbereitung für Überkopf & Turnen.',
    hints: [
      'Bauch leicht fest halten — kein Hohlkreuz beim Hochschieben.',
      'Typischer Fehler: Ellbogen nach außen aufwandern lassen (sollen parallel bleiben).'
    ]
  },
  {
    id: 'sleeper-stretch-pails',
    name: 'Sanfter Sleeper-Stretch (Innenrotation)',
    sourceLabel: 'Rotatoren-Alternative',
    image: './assets/exercises/sleeper-stretch-pails.jpg',
    tags: ['Innenrotation', 'Schulterkapsel'],
    libraryCategories: ['shoulder-elbow'],
    defaultDose: '2 × 45 Sek. / Seite',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Seitenlage, unterer Arm 90° vorn gebeugt (Ellbogen etwas tiefer als Schulterhöhe).',
      'Mit der oberen Hand den unteren Unterarm sehr sanft Richtung Matte drücken (2–3/10 Zug).',
      'Optional 5 Sek. leicht gegen die obere Hand drücken, dann ausatmend minimal weiter sinken.'
    ],
    benefit: 'Schafft Raum in der hinteren Schulterkapsel — gleicht die Balance zwischen Innen- und Außenrotation aus.',
    hints: [
      'Niemals bei stechendem Schmerz vorn in der Schulter erzwingen.',
      'Typischer Fehler: Zu weit nach vorn auf die Schulter rollen oder mit Gewalt drücken.'
    ]
  },
  {
    id: 'seated-kb-ext-rot',
    name: 'Knie-gestützte Außenrotation (Poliquin)',
    sourceLabel: 'Rotatoren-Alternative',
    image: './assets/exercises/seated-kb-ext-rot.jpg',
    tags: ['Außenrotation', 'Präzision'],
    libraryCategories: ['shoulder-elbow'],
    defaultDose: '3 × 10–12 / Seite',
    timerSeconds: 60,
    timerType: 'rest',
    execution: [
      'Aufrecht auf Bank sitzen, ein Fuß erhöht auf der Bank, Ellbogen derselben Seite auf das Knie stützen.',
      'Kleine Hantel kontrolliert nach vorn-unten ablassen (3 Sek. Exzentrik).',
      'Unterarm ruhig bis in die Senkrechte nach oben drehen ohne Schulterhochziehen.'
    ],
    benefit: 'Deutlich angenehmer als Seitenlage am Boden und erlaubt super sauberes, messbares Steigern der Außenrotation.',
    hints: [
      'Kleine Schritte wählen (1–3 kg reichen anfangs völlig).',
      'Typischer Fehler: Den Ellbogen nach außen vom Knie wegrutschen lassen.'
    ]
  },

  // 3 Lat- & Achsel-Durchblutungs-Übungen
  {
    id: 'lat-prayer-stretch',
    name: 'Kniender Lat- & Achsel-Stretch',
    sourceLabel: 'Lat & Achsel',
    image: './assets/exercises/lat-prayer-stretch.jpg',
    tags: ['Latissimus', 'Achsel'],
    libraryCategories: ['shoulder-elbow'],
    defaultDose: '2–3 × 45 Sek.',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Vor einer niedrigen Bank knien, Ellbogen schulterbreit ablegen, Daumen zeigen nach oben.',
      'Gesäß weit nach hinten zu den Fersen schieben, Brustkorb weich zwischen die Arme sinken lassen.',
      'Bei jedem Ausatmen Hände leicht Richtung Nacken beugen — intensiver Zug unter der Achsel.'
    ],
    benefit: 'Öffnet den festen Latissimus & Teres major direkt unter der Achsel — bringt spürbar Luft für Außenrotation und Überkopf-Bewegungen.',
    hints: [
      'Außenrotation beibehalten (Ellbogen bleiben eher eng, Daumen hoch).',
      'Typischer Fehler: Lendenwirbelsäule durchhängen lassen statt sanft aus der Achsel zu öffnen.'
    ]
  },
  {
    id: 'lat-ball-release-sweep',
    name: 'Lat-/Achsel-Release mit Arm-Sweep',
    sourceLabel: 'Lat & Achsel',
    image: './assets/exercises/lat-ball-release-sweep.jpg',
    tags: ['Durchblutung', 'Achsel'],
    libraryCategories: ['shoulder-elbow'],
    defaultDose: '60–90 Sek. / Seite',
    timerSeconds: 60,
    timerType: 'hold',
    execution: [
      'Seitenlage: kleine Rolle oder Massageball direkt an der seitlichen Schulterblattkante unterhalb der Achsel platzieren.',
      'Auf dem empfindlichen, festen Punkt ruhig liegen und 2–3 tiefe Atemzüge nehmen.',
      'Dann den unteren Arm langsam vor und zurück über den Kopf schwingen — aktive Durchblutung!'
    ],
    benefit: 'Fördert gezielt die Durchblutung in dem steifen, oft verkaterten Bereich unter den Achseln (Lat, Teres major, Subscapularis).',
    hints: [
      'Maximal 5–6/10 Druckgefühl — bei Taubheit oder Pulsieren in den Fingern sofort Position wechseln.',
      'Typischer Fehler: Wild hin- und herrollen statt den Punkt mit ruhiger Atmung und Armbewegung zu lösen.'
    ]
  },
  {
    id: 'scapula-pushup-serratus',
    name: 'Serratus / Scapula Push-Ups',
    sourceLabel: 'Lat & Achsel',
    image: './assets/exercises/scapula-pushup-serratus.jpg',
    tags: ['Serratus', 'Schulterblatt'],
    libraryCategories: ['shoulder-elbow', 'animal-gym'],
    defaultDose: '3 × 10–12 Wdh.',
    timerSeconds: 45,
    timerType: 'rest',
    execution: [
      'Im Vierfüßlerstand oder in der Plank die Arme komplett gestreckt halten.',
      'Ohne die Ellbogen zu beugen sinkt die Brust sanft zwischen die Schulterblätter.',
      'Dann den oberen Rücken kraftvoll auseinander- und hochdrücken, 1 Sek. oben halten.'
    ],
    benefit: 'Aktiviert und durchblutet den Serratus direkt unter der Achsel — entscheidend für saubere Stütz-Kraft im Kampfsport & Turnen.',
    hints: [
      'Für leichteren Einstieg erst im Vierfüßlerstand starten, später in die Plank.',
      'Typischer Fehler: Ellbogen leicht anwinkeln oder die Lendenwirbelsäule durchhängen lassen.'
    ]
  },

  // 3 Alltags- & Büro-Stretches (ohne Equipment)
  {
    id: 'doorway-pec-lat-stretch',
    name: 'Türrahmen-Öffner (Brust & Achsel)',
    sourceLabel: 'Alltag / Büro',
    image: './assets/exercises/doorway-pec-lat-stretch.jpg',
    tags: ['Alltag', 'Bizepssehne'],
    libraryCategories: ['daily-reset', 'shoulder-elbow'],
    defaultDose: '45 Sek. / Seite (2× täglich)',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Unterarm im 90°-Winkel seitlich an den Türrahmen legen (Höhe variieren: Mitte oder leicht höher).',
      'Mit dem körperfernen Fuß einen kleinen Schritt nach vorn machen bis Brust & Achsel sanft öffnen.',
      'Schulterblatt locker tief lassen und 6 lange Atemzüge nehmen.'
    ],
    benefit: 'Schnellster Büro-Reset gegen Rundrücken, vordere Schulterspannung und steife Bizepssehne.',
    hints: [
      'Nur ein sanfter 3–4/10 Zug — kein taubes Gefühl in der Hand auslösen.',
      'Typischer Fehler: Schulter nach vorn-oben schieben und das Kinn vorstrecken.'
    ]
  },
  {
    id: 'standing-couch-hip-opener',
    name: 'Stehender Büro-Hüftbeuger- & Seit-Stretch',
    sourceLabel: 'Alltag / Büro',
    image: './assets/exercises/standing-couch-hip-opener.jpg',
    tags: ['Alltag', 'Hüftbeuger'],
    libraryCategories: ['daily-reset', 'posterior-hip'],
    defaultDose: '30–45 Sek. / Seite',
    timerSeconds: 40,
    timerType: 'hold',
    execution: [
      'Direkt neben dem Schreibtisch einen Ausfallschritt einnehmen (hintere Ferse leicht angehoben).',
      'Hinteres Gesäß fest anspannen (Becken leicht nach hinten kippen) bis die Leiste öffnet.',
      'Arm derselben Seite lang nach oben ziehen und sanft zur Gegenseite neigen.'
    ],
    benefit: 'Öffnet in 60 Sekunden gleichzeitig verkürzte Büro-Hüftbeuger und die feste Achsel/Lat-Seite — komplett ohne Boden.',
    hints: [
      'Perfekt nach jeweils 60–90 Min. Laptop-Arbeit.',
      'Typischer Fehler: Ohne Gesäßspannung ins Hohlkreuz fallen.'
    ]
  },
  {
    id: 'desk-hamstring-nerve-glide',
    name: 'Schreibtisch-Kante: Hintere Kette & Wippen',
    sourceLabel: 'Alltag / Büro',
    image: './assets/exercises/desk-hamstring-nerve-glide.jpg',
    tags: ['Alltag', 'Hamstrings'],
    libraryCategories: ['daily-reset', 'posterior-hip'],
    defaultDose: '10× Wippen / Seite',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Eine Ferse mit leicht weichem Knie auf einen Stuhl oder eine niedrige Kante legen.',
      'Mit langem geradem Rücken minimal aus der Hüfte nach vorn neigen.',
      'Fußspitze 10× sanft anziehen und wieder entspannen — bringt sofort Fluss in Wade und Hamstring.'
    ],
    benefit: 'Weckt Durchblutung in der hinteren Beinkette zwischendurch im Alltag, ohne die empfindlichen Nerven aggressiv zu dehnen.',
    hints: [
      'Wenn es zu stark zieht, Knie etwas mehr beugen.',
      'Typischer Fehler: Den oberen Rücken rund machen um mit den Händen zum Fuß zu kommen.'
    ]
  },

  // 1 Shin-Splints- & Sprunggelenk-Übung
  {
    id: 'bent-knee-wall-calf-stretch',
    name: 'Knee-to-Wall Sprunggelenk-Mobilisation',
    sourceLabel: 'Shin Splints',
    image: './assets/exercises/bent-knee-wall-calf-stretch.jpg',
    tags: ['Sprunggelenk', 'Soleus'],
    libraryCategories: ['shin-splints', 'daily-reset'],
    defaultDose: '10× sanft / Seite',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Im kurzen Ausfallschritt vor einer Wand stehen, Hände locker abstützen.',
      'Vorderes Knie gerade nach vorn über die 2. Zehe Richtung Wand schieben.',
      'Vordere Ferse bleibt dabei zu 100 % fest am Boden — 2 Sek. vorn halten und zurück.'
    ],
    benefit: 'Entlastet Schienbein, Achillessehne und Knie beim Laufen und macht tiefe Kniebeugen/Cossack Squats deutlich leichter.',
    hints: [
      'Auch super vor einem Lauf oder barfuß im Flur.',
      'Typischer Fehler: Ferse abheben oder das Knie nach innen wegkippen lassen.'
    ]
  },

  // 5 Animal-Flow-Bewegungen (auch im Warm-up genutzt)
  {
    id: 'af-beast-crab-switch',
    name: 'Loaded Beast & Crab Switch',
    sourceLabel: 'Animal Flow',
    image: './assets/exercises/af-beast-crab-switch.jpg',
    tags: ['Animal Flow', 'Ganzkörper'],
    libraryCategories: ['animal-gym', 'posterior-hip'],
    defaultDose: '60–90 Sek. ruhige Wechsel',
    timerSeconds: 60,
    timerType: 'hold',
    execution: [
      'Im Loaded Beast starten: Knie schweben knapp über der Matte, Hände wie Schraubdeckel leicht nach außen drehen.',
      'Langsam über ein Bein in den offenen Crab-Stütz drehen (Brust zeigt nach oben, Finger leicht nach außen-hinten).',
      'Hüfte bleibt kontrolliert knapp über dem Boden, fließend zurück in den Beast wechseln.'
    ],
    benefit: 'Weckt Core, Schulter-Außenrotation, Hüftmobilität und Koordination in einer einzigen fließenden Bewegung.',
    hints: [
      'Hände aktiv in den Boden schrauben — schützt Bizepssehne & Ellbogen.',
      'Typischer Fehler: In die Schultern einsinken oder die Knie zu hoch ziehen.'
    ]
  },
  {
    id: 'af-wrist-mobilization',
    name: 'Animal Flow Wrist Conditioning',
    sourceLabel: 'Animal Flow',
    image: './assets/exercises/af-wrist-mobilization.jpg',
    tags: ['Handgelenke', 'Animal Flow'],
    libraryCategories: ['animal-gym', 'shoulder-elbow'],
    defaultDose: '10× Palm Pulses + 30s Belastung',
    timerSeconds: 40,
    timerType: 'hold',
    execution: [
      'Im Vierfüßlerstand Finger weit spreizen und sanft in den Boden krallen.',
      'Gewicht leicht nach vorn über die Fingerknöchel verlagern und die Handballen kontrolliert 1 cm abheben.',
      'Langsam absenken und 10× ruhig pulsen; anschließend kurz auf den Handrücken gegen-entlasten.'
    ],
    benefit: 'Macht Handgelenke und Unterarme robust für Animal Flow, Budokon, Handstand, Barren und Breaking-Freezes.',
    hints: [
      'Mit wenig Druck starten (Knie nah unter der Hüfte).',
      'Typischer Fehler: Die Ellbogen anbeugen statt den Arm gestreckt zu lassen.'
    ]
  },
  {
    id: 'af-ape-reach',
    name: 'Deep Ape Reach (Hüfte & BWS)',
    sourceLabel: 'Animal Flow',
    image: './assets/exercises/af-ape-reach.jpg',
    tags: ['Animal Flow', 'Hüftöffnung'],
    libraryCategories: ['animal-gym', 'posterior-hip'],
    defaultDose: '6–8× langsam mit Atmung',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'In die tiefe Ape-Hocke sinken (Fersen flach, Knie nach außen, Rücken vorn eingerollt).',
      'Mit dem Einatmen Brust weit öffnen und beide Arme gestreckt nach hinten-außen drehen (Daumen hoch).',
      'Ausatmend wieder geschmeidig nach vorn einrollen — zwischen den Schulterblättern lang werden.'
    ],
    benefit: 'Verbindet tiefe Hüftöffnung, Brustwirbelsäulen-Beweglichkeit und aktive Außenrotation in einem Warm-up-Flow.',
    hints: [
      'Wenn die Fersen abheben, ein gefaltetes Handtuch darunter legen.',
      'Typischer Fehler: Schultern nach oben ziehen statt Brustbein nach vorn-oben zu heben.'
    ]
  },
  {
    id: 'af-underswitch',
    name: 'Underswitch (Beast ↔ Crab)',
    sourceLabel: 'Animal Flow',
    image: './assets/exercises/af-underswitch.jpg',
    tags: ['Animal Flow', 'Rotation'],
    libraryCategories: ['animal-gym', 'posterior-hip'],
    defaultDose: '2 × 4–6 / Seite',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Aus dem schwebenden Beast ein Bein und die diagonale Hand leicht vom Boden lösen.',
      'Das Bein eng unter dem Körper durchfädeln, während sich die Hüfte kontrolliert in den Crab aufdreht.',
      'Leise landen, kurz stabilisieren und denselben Weg flüssig zurückdrehen.'
    ],
    benefit: 'Trainiert diagonale Rumpfstabilität, Hüftkontrolle und Stütz-Kraft — direkter Transfer zu Budokon & Breaking-Footwork.',
    hints: [
      'Je langsamer und leiser du wechselst, desto stärker der Trainingsreiz.',
      'Typischer Fehler: Mit Schwung über den Standfuß hüpfen statt sauber auf dem Ballen zu pivotieren.'
    ]
  },
  {
    id: 'af-front-step',
    name: 'Front Step (Loaded Beast → Ausfallschritt)',
    sourceLabel: 'Animal Flow',
    image: './assets/exercises/af-front-step.jpg',
    tags: ['Animal Flow', 'Hüftbeuger'],
    libraryCategories: ['animal-gym', 'posterior-hip'],
    defaultDose: '2 × 5 / Seite',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Aus dem tiefen Loaded Beast explosiv aber leise einen Fuß außen neben die gleichseitige Hand setzen.',
      'Die Hand hebt dabei kurz vom Boden ab, der hintere Fuß bleibt aktiv auf den Zehen.',
      '1 Sekunde im tiefen Athleten-Ausfallschritt öffnen, dann kontrolliert zurück in den Beast laden.'
    ],
    benefit: 'Dynamische Aktivierung von Hüftbeuger, Hüftstrecker und Sprunggelenk — geniales Warm-up vor Laufen & Kampfsport.',
    hints: [
      'Vorderer Fuß landet flach mit Knie sauber über dem Fuß.',
      'Typischer Fehler: Zu kurz nach vorn treten oder den oberen Rücken rund hängen lassen.'
    ]
  },

  // 5 Übungen aus deinem Training
  {
    id: 'spiderman-pushup',
    name: 'Spider-Man Push-Ups',
    sourceLabel: 'Kraft & Flow',
    image: './assets/exercises/spiderman-pushup.jpg',
    tags: ['Push-Up', 'Core'],
    libraryCategories: ['animal-gym', 'shoulder-elbow'],
    defaultDose: '3 × 6–8 / Seite',
    timerSeconds: 60,
    timerType: 'rest',
    execution: [
      'Sauberer hoher Liegestütz, Hände leicht nach außen gedreht (Ellbogen zeigen ca. 45° schräg nach hinten).',
      'Beim Absenken zieht ein Knie seitlich aktiv Richtung gleichseitigem Ellbogen.',
      'Bein kontrolliert zurücksetzen während du dich kraftvoll nach oben drückst, dann Seite wechseln.'
    ],
    benefit: 'Verbindet Liegestütz-Kraft, seitliche Rumpfspannung, Hüftöffnung und Kampfsport-/Breaking-Koordination in einer Bewegung.',
    hints: [
      'Schultern tief halten und Becken ruhig auf einer Linie statt nach oben wegzuschieben.',
      'Typischer Fehler: Ellbogen weit nach außen stellen (stresst Schulter & Bizepssehne).'
    ]
  },
  {
    id: 'farmers-walk-bilateral',
    name: "Farmer's Walk (beidseitig)",
    sourceLabel: 'Kraft & Carry',
    image: './assets/exercises/farmers-walk-bilateral.jpg',
    tags: ['Griffkraft', 'Haltung'],
    libraryCategories: ['posterior-hip', 'shoulder-elbow'],
    defaultDose: '3 × 30–40 m',
    timerSeconds: 45,
    timerType: 'hold',
    execution: [
      'Zwei gleich schwere Hanteln oder Kettlebells links und rechts mit geradem Rücken aufheben.',
      'Brust stolz, Schultern entspannt nach hinten-unten, Blick geradeaus.',
      'Mit gleichmäßigen, ruhigen Schritten gehen und weiter durch die Nase atmen.'
    ],
    benefit: 'Baut symmetrische Griffkraft, oberen Rücken, Schulter-Zentrierung und Rumpfstabilität auf — perfekter Partner zum einseitigen Suitcase Carry.',
    hints: [
      'Last so wählen, dass die letzten 5 Meter sauber aufrecht bleiben ohne Vorbeugen.',
      'Typischer Fehler: Schultern nach vorn fallen lassen oder die Luft anhalten.'
    ]
  },
  {
    id: 'parallel-bar-pullup',
    name: 'Parallel-Bar Pull-Ups (Neutralgriff)',
    sourceLabel: 'Kraft & Turnen',
    image: './assets/exercises/parallel-bar-pullup.jpg',
    tags: ['Klimmzug', 'Neutralgriff'],
    libraryCategories: ['shoulder-elbow', 'animal-gym'],
    defaultDose: '3 × 4–6 (saubere Technik)',
    timerSeconds: 90,
    timerType: 'rest',
    execution: [
      'Im Parallel-/Neutralgriff (Handflächen zueinander) an den Griffen starten, Schultern aktiv nach unten ziehen.',
      'Brust Richtung Griffe ziehen, Ellbogen eng nach unten führen — kein Schwung aus den Beinen.',
      'Über 2–3 Sekunden kontrolliert zurück in den langen aktiven Hang absenken.'
    ],
    benefit: 'Die gelenkschonendste Klimmzug-Variante für Bizepssehne und Ellbogen — ideal für den Aufbau hin zu Ring-/Barren-Skills und Muscle-ups.',
    hints: [
      'Erst 3×6 mit Körpergewicht sauber & schmerzfrei beherrschen, bevor du Zusatzgewicht (erst 5–8 kg, dann 10 kg) ergänzt.',
      'Typischer Fehler: Zu schweres Zusatzgewicht (z. B. 16 kg) — das reizt Bizepssehne & Nervensystem sofort.'
    ]
  },
  {
    id: 'box-elevated-cossack',
    name: 'Box-Elevated Cossack Squat',
    sourceLabel: 'Hüfte & Kraft',
    image: './assets/exercises/box-elevated-cossack.jpg',
    tags: ['Adduktoren', 'Beinachse'],
    libraryCategories: ['posterior-hip', 'animal-gym'],
    defaultDose: '3 × 6 / Seite',
    timerSeconds: 60,
    timerType: 'rest',
    execution: [
      'Seitlich neben einer niedrigen Box stehen, ein Bein komplett gestreckt darauf ablegen.',
      'Mit dem Standbein langsam tief in den Squat absenken — Ferse bleibt fest am Boden.',
      'Oberkörper kontrolliert leicht nach vorn lehnen (Rücken gerade), aus der Ferse sauber hochdrücken.'
    ],
    benefit: 'Intensivere Dehnung & Kraft in Adduktoren, Hamstrings und Standbein-Gesäß — schützt Leiste & Knie bei Kicks und Trail-Läufen.',
    hints: [
      'Mit leichtem Gewicht starten (z. B. 4–8 kg vor der Brust) — erst die saubere Tiefe sichern.',
      'Typischer Fehler: Standbein-Knie fällt nach innen oder der untere Rücken rundet ab.'
    ]
  },
  {
    id: 'explosive-pushup-jumps',
    name: 'Explosive Push-Up Jumps (Plyo)',
    sourceLabel: 'Power / Plyo',
    image: './assets/exercises/explosive-pushup-jumps.jpg',
    tags: ['Explosivität', 'Oberkörper'],
    libraryCategories: ['animal-gym', 'shoulder-elbow'],
    defaultDose: '3 × 3–5 Wdh. (90s Pause)',
    timerSeconds: 90,
    timerType: 'rest',
    execution: [
      'Nur an frischen Tagen nach gründlichem Handgelenk-/Schulter-Warm-up starten (leicht erhöht an Box = gelenkschonender).',
      'Kontrolliert tief absenken, dann maximal explosiv nach vorn-oben abdrücken.',
      'Leise und federnd mit leicht gebeugten Ellbogen und festem Core landen — sofort stoppen, wenn Tempo abfällt.'
    ],
    benefit: 'Entwickelt explosive Oberkörper-Schnellkraft für Kampfsport-Stöße, Würfe und dynamische Breaking-/Turnen-Übergänge.',
    hints: [
      'Wichtig bei steifer Bizepssehne/Ellbogen: nicht „die ganze Zeit“ bis zur Erschöpfung springen! Kurze frische Sätze (3–5 Wdh.) oder Hände auf Box erhöht.',
      'Typischer Fehler: Auf müde Arme hart mit gestreckten Ellbogen aufschlagen — das überlastet Ellbogen, Handgelenke & Nervensystem.'
    ]
  },

  // Hüft-Mobilität / Gelenkschmiere
  {
    id: 'hip-cars-quadruped',
    name: 'Hip CARs im Vierfüßler',
    sourceLabel: 'Hüft-Mobilität',
    image: './assets/exercises/hip-cars-quadruped.jpg',
    tags: ['Hüftkapsel', 'Rotation'],
    libraryCategories: ['posterior-hip', 'animal-gym'],
    defaultDose: '3 sehr langsame 360°-Kreise / Richtung & Seite',
    timerSeconds: 60,
    timerType: 'hold',
    execution: [
      'Stabiler Vierfüßlerstand: Hände schrauben leicht nach außen in die Matte, Bauch fest, unterer Rücken komplett ruhig.',
      'Ein Knie langsam maximal hoch zur Brust ziehen → weit zur Seite abspreizen → Ferse hochdrehen (Innenrotation) → gesteuert nach hinten-unten zurückführen.',
      '3 extrem langsame 360°-Kreise vorwärts, dann 3 Kreise exakt rückwärts — erst danach Seite wechseln.'
    ],
    benefit: 'Verteilt Gelenkschmiere in der gesamten Hüftkapsel und „entrostet“ die tiefe Hüftrotation für geschmeidige Spider-Man Push-Ups, Kicks, Läufe und Animal Flow.',
    hints: [
      'Qualität schlägt Radius: lieber etwas kleiner kreisen als mit dem unteren Rücken oder Becken auszuweichen.',
      'Typischer Fehler: Auf die Stand-Seite wegkippen, ins Hohlkreuz fallen oder die Kreise viel zu schnell durchziehen.'
    ]
  }
];

export const ALL_LIBRARY_EXERCISES = (() => {
  const list = [];
  const seen = new Set();

  for (const day of PLAN_DAYS) {
    for (const ex of day.exercises) {
      if (seen.has(ex.id)) continue;
      seen.add(ex.id);
      list.push({
        ...ex,
        dayId: day.id,
        dayNumber: day.dayNumber,
        dayTitle: day.title,
        sourceLabel: `Tag ${day.dayNumber}`
      });
    }
  }

  for (const nr of NEURO_RESET_EXERCISES) {
    if (seen.has(nr.id)) continue;
    seen.add(nr.id);
    list.push({
      ...nr,
      dayId: 'neuro-reset',
      dayNumber: 0,
      dayTitle: 'Neuro-Reset',
      sourceLabel: 'Neuro-Reset'
    });
  }

  for (const extra of EXTRA_LIBRARY_EXERCISES) {
    if (seen.has(extra.id)) continue;
    seen.add(extra.id);
    list.push({
      ...extra,
      dayId: 'library',
      dayNumber: 0,
      dayTitle: extra.sourceLabel
    });
  }

  return list;
})();

export const ALL_EXERCISES_MAP = (() => {
  const map = new Map();
  for (const ex of ALL_LIBRARY_EXERCISES) {
    map.set(ex.id, ex);
  }
  return map;
})();

export function filterLibraryExercises({ category = 'all', query = '', excludeIds = null } = {}) {
  const normCat = category || 'all';
  const normQuery = String(query || '').trim().toLowerCase();
  const excluded = excludeIds instanceof Set ? excludeIds : Array.isArray(excludeIds) ? new Set(excludeIds) : null;

  return ALL_LIBRARY_EXERCISES.filter((ex) => {
    if (excluded && excluded.has(ex.id)) return false;
    if (normCat !== 'all') {
      const cats = ex.libraryCategories || [];
      if (!cats.includes(normCat)) return false;
    }
    if (!normQuery) return true;
    const haystack = [
      ex.name,
      ex.sourceLabel,
      ex.benefit,
      ...(ex.tags || []),
      ...(ex.execution || []),
      ...(ex.hints || [])
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normQuery);
  });
}

function buildFallbackModes(ex) {
  const baseDose = ex.defaultDose || '3 × 30 Sek.';
  return {
    fresh: { dose: baseDose, tempo: 'Sauber & kontrolliert' },
    medium: { dose: baseDose, tempo: 'Ruhiges Tempo, 2 Wdh. Reserve' },
    full: { dose: '2 Sätze leicht / sanft', tempo: '4/6-Nasenatmung, kein Druck' }
  };
}

/**
 * Liefert alle Übungen eines Tages inkl. benutzerdefiniert hinzugefügter Zusatzübungen.
 */
export function getHiddenBaseCount(day, dayHidden = {}) {
  if (!day) return 0;
  const hidden = Array.isArray(dayHidden?.[day.id]) ? new Set(dayHidden[day.id]) : null;
  if (!hidden || hidden.size === 0) return 0;
  return day.exercises.reduce((sum, ex) => sum + (hidden.has(ex.id) ? 1 : 0), 0);
}

export function hasCustomDayOrder(day, dayOrder = {}) {
  if (!day || !Array.isArray(dayOrder?.[day.id]) || dayOrder[day.id].length === 0) return false;
  return true;
}

export function getDayExercises(day, dayExtras = {}, dayHidden = {}, dayOrder = {}) {
  if (!day) return [];
  const hidden = Array.isArray(dayHidden?.[day.id]) ? new Set(dayHidden[day.id]) : new Set();
  const base = day.exercises
    .filter((ex) => !hidden.has(ex.id))
    .map((ex) => ({ ...ex, isCustomAdded: false }));
  const seen = new Set(base.map((ex) => ex.id));
  const extraIds = Array.isArray(dayExtras?.[day.id]) ? dayExtras[day.id] : [];

  for (const id of extraIds) {
    if (seen.has(id)) continue;
    const found = ALL_EXERCISES_MAP.get(id);
    if (!found) continue;
    seen.add(id);
    base.push({
      ...found,
      modes: found.modes || buildFallbackModes(found),
      isCustomAdded: true
    });
  }

  const orderList = Array.isArray(dayOrder?.[day.id]) ? dayOrder[day.id] : null;
  if (!orderList || orderList.length === 0) return base;

  const orderIndex = new Map(orderList.map((id, idx) => [id, idx]));
  return [...base].sort((a, b) => {
    const ia = orderIndex.has(a.id) ? orderIndex.get(a.id) : 9999;
    const ib = orderIndex.has(b.id) ? orderIndex.get(b.id) : 9999;
    return ia - ib;
  });
}

export function resolveExerciseForReadiness(exercise, readinessKey = 'fresh') {
  const validKey = ['fresh', 'medium', 'full'].includes(readinessKey) ? readinessKey : 'fresh';
  const mode = exercise.modes?.[validKey] || exercise.modes?.fresh || { dose: '', tempo: '' };
  return {
    id: exercise.id,
    displayName: mode.swapName || exercise.name,
    originalName: exercise.name,
    isSwapped: Boolean(mode.swapName),
    swapNote: mode.swapNote || '',
    dose: mode.dose || '',
    tempo: mode.tempo || '',
    readiness: validKey,
    image: mode.swapImage || exercise.image,
    tags: exercise.tags || [],
    execution: exercise.execution || [],
    benefit: exercise.benefit || '',
    hints: exercise.hints || [],
    timerSeconds: exercise.timerSeconds || 30,
    timerType: exercise.timerType || 'hold'
  };
}
