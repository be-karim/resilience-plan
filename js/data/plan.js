export const WARMUP_BLOCK = {
  id: 'animal-flow-warmup',
  title: 'Animal-Flow Warm-up',
  duration: '5 Min.',
  tip: 'Im Beast/Crab-Stütz die Hände wie Schraubdeckel leicht nach außen in den Boden drehen (Ellbogenbeugen zeigen nach vorn) — entlastet Bizepssehne & Ellbogen sofort.',
  steps: [
    {
      id: 'wu-beast-crab',
      label: 'Beast & Crab Switches (langsam, schultern aktiv)',
      detail: '60–90 Sek. ruhiges Wechseln ohne in die Schultern zu sacken.'
    },
    {
      id: 'wu-chest-open',
      label: 'Brust- & Lat-Öffnung an Türrahmen oder Stange',
      detail: '45 Sek. pro Seite — schaltet die Außenrotation vorab frei.'
    },
    {
      id: 'wu-wrists',
      label: 'Handgelenk-Pulses & Finger-Spannung (Turnen / Breaking)',
      detail: '10× leicht vor/zurück + Faust-Öffner für Stütz & Balance.'
    },
    {
      id: 'wu-breath',
      label: '5 ruhige Nasenatemzüge (4 Sek. ein / 6 Sek. aus)',
      detail: 'Fährt Grundspannung runter, bevor die erste Übung startet.'
    }
  ]
};

export const NEURO_RESET_EXERCISES = [
  {
    id: 'neuro-sciatic-glide',
    name: 'Ischias-Nerve-Glide (Slider)',
    image: './assets/exercises/neuro-sciatic-glide.png',
    target: 'Hintere Beinkette',
    dose: '8–10× sehr langsam/Seite',
    timerSeconds: 45,
    timerType: 'hold',
    cues: [
      'Aufrecht auf Stuhl/Box sitzen: beim Strecken des Beins schaut der Blick gleichzeitig sanft nach oben (weiches Gleiten).',
      'Beim Beugen des Knies und Entspannen des Fußes senkt sich das Kinn leicht Richtung Brust.',
      'Bewegung bleibt flüssig ohne Halten im maximalen Zug.'
    ],
    safetyNote: 'Nur sanftes Gleiten (2–3/10) — niemals in Kribbeln, Brennen oder Taubheit ziehen!'
  },
  {
    id: 'neuro-median-glide',
    name: 'Arm- & Ellbogen-Nerve-Glide (Medianus)',
    image: './assets/exercises/neuro-median-glide.png',
    target: 'Ellbogen & Bizeps-Kette',
    dose: '8–10× weich/Seite',
    timerSeconds: 45,
    timerType: 'hold',
    cues: [
      'Arm seitlich auf Schulterhöhe, Handfläche nach oben; Schulterblatt bleibt entspannt tief.',
      'Handgelenk sanft nach unten öffnen und Kopf gleichzeitig ZUR selben Armseite neigen (Slider, kein Zug).',
      'Zurück: Finger locker schließen und Kopf sanft zur Gegenseite kippen.'
    ],
    safetyNote: 'Kein starkes Kribbeln in den Fingern erzwingen — bei Druckgefühl Bewegungsradius sofort halbieren.'
  },
  {
    id: 'neuro-vagus-salamander',
    name: 'Vagus-Reset: Salamander & 4-8 Atmung',
    image: './assets/exercises/neuro-vagus-salamander.png',
    target: 'Nervensystem-Reset',
    dose: '30–60 Sek./Seite + 2 Min. Atmung',
    timerSeconds: 120,
    timerType: 'breath',
    cues: [
      'Ruhig sitzen oder lockerer Vierfüßlerstand: zuerst nur die Augen sanft zur rechten Seite wandern lassen.',
      'Dann den Nacken leicht zur selben Seite neigen und ruhig weiteratmen (4 Sek. ein / 6–8 Sek. aus).',
      'Warten, bis ein spontanes Gähnen, Seufzen oder tiefes Durchatmen einsetzt, dann Seite wechseln.'
    ],
    safetyNote: 'Bewegung bleibt winzig und vollkommen entspannt — kein Dehnen erzwingen.'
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
        image: './assets/exercises/kb-b-stance-rdl.png',
        tags: ['Hamstrings', 'Hüftstrecker'],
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
        cues: [
          'Hinteres Bein dient nur als Stütze auf der Zehenspitze (80–90 % Last auf dem vorderen Bein).',
          'Hüfte weit nach hinten schieben, Brust stolz, Kettlebell nah am Schienbein führen.',
          'Spüre die elastische Dehnung im hinteren Oberschenkel — kein Rundrücken.'
        ],
        safetyNote: '24h-Regel: Wenn der untere Rücken morgens steifer ist, Last beim nächsten Mal um 20 % reduzieren.'
      },
      {
        id: 'prone-snow-angels',
        name: 'Prone Floor Snow Angels (0,5–1 kg)',
        image: './assets/exercises/prone-snow-angels.png',
        tags: ['Außenrotation', 'Schulterblatt'],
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
        cues: [
          'Stirn locker ablegen oder 1 cm über der Matte, Nacken bleibt lang.',
          'Daumen aktiv nach oben drehen, Arme im weiten Bogen bis zur Hüfte führen.',
          'Kein Hohlkreuz ziehen — Bauchnabel sanft nach innen halten.'
        ],
        safetyNote: 'Bei Ziehen in der vorderen Schulter zuerst ohne Gewicht arbeiten.'
      },
      {
        id: 'neutral-pullup-hold',
        name: 'Neutral-Grip Klimmzug-Hold (90°)',
        image: './assets/exercises/neutral-pullup-hold.png',
        tags: ['Isometrie', 'Oberkörper'],
        timerSeconds: 20,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3–4 × 15–25 Sek.', tempo: 'Körpergewicht im Parallelgriff' },
          medium: { dose: '2–3 × 15 Sek.', tempo: 'saubere Schulterposition' },
          full: {
            dose: '2 × 25 Sek.',
            tempo: 'locker mit tiefer Ausatmung',
            swapName: 'Sanfter Scapula-Hang (Ringe/Stange)',
            swapImage: './assets/exercises/active-dead-hang.png',
            swapNote: 'Ersetzt den 90°-Hold heute durch gelenkschonende Dekompression.'
          }
        },
        cues: [
          'Parallel-/Neutralgriff oder Ringe nutzen — schont Bizepssehne & Ellbogen.',
          'Schultern aktiv weg von den Ohren nach unten ziehen.',
          'Gleichmäßig weiteratmen, Kiefer und Gesicht locker lassen.'
        ],
        safetyNote: 'Kein Zusatzgewicht, solange die Bizepssehne oder Ellbogen sich steif anfühlen.'
      },
      {
        id: 'long-lever-bridge',
        name: 'Long-Lever Glute Bridge Hold',
        image: './assets/exercises/long-lever-bridge.png',
        tags: ['Durchblutung', 'Gesäß'],
        timerSeconds: 35,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30–40 Sek.', tempo: 'ruhig halten, Fersen ziehen leicht ran' },
          medium: { dose: '2 × 30 Sek.', tempo: 'gleichmäßige Spannung' },
          full: { dose: '2 × 25 Sek.', tempo: '4 Sek. ein / 6 Sek. aus' }
        },
        cues: [
          'Fersen weit vom Gesäß wegstellen (Knie nur leicht gebeugt), Zehen leicht anheben.',
          'Fersen sanft in den Boden drücken und virtuell Richtung Gesäß ziehen.',
          'Hüfte nicht ins Hohlkreuz überstrecken — Rippen bleiben unten.'
        ],
        safetyNote: 'Weckt Durchblutung und „Gummi-Gefühl“ in Hamstrings & Gesäß ohne Knie- oder Sehnenstress.'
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
        image: './assets/exercises/sidelying-ext-rot.png',
        tags: ['Außenrotation', 'Rotatoren'],
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 12–15 / Seite', tempo: '3 Sek. kontrolliert ablassen' },
          medium: { dose: '2 × 12 / Seite', tempo: '3 Sek. ablassen, kleine Last' },
          full: { dose: '2 × 10 / Seite (leicht)', tempo: 'ruhiges Gleiten ohne Schmerz' }
        },
        cues: [
          'Zusammengerolltes Handtuch zwischen oberen Ellbogen und Rippen klemmen.',
          'Schulterblatt vor jedem Satz leicht nach hinten-unten setzen.',
          'Nur den Unterarm zur Decke drehen — Oberkörper bleibt ruhig.'
        ],
        safetyNote: 'Mit 1–2 kg starten; bei mehr als 3/10 Ziehen Gewicht halbieren.'
      },
      {
        id: 'kb-arm-bar',
        name: 'Kettlebell Arm Bar',
        image: './assets/exercises/kb-arm-bar.png',
        tags: ['Zentrierung', 'BWS'],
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
        cues: [
          'KB-Arm bleibt die ganze Zeit senkrecht stabil über dem Schultergelenk.',
          'Langsam auf die Gegenseite rollen und das gebeugte Bein entspannt vorn ablegen.',
          'Bei jedem Ausatmen den Brustkorb etwas weicher öffnen.'
        ],
        safetyNote: 'Wähle ein Gewicht, bei dem du die Schulter ohne Zittern tief halten kannst.'
      },
      {
        id: 'eccentric-hammer-curl',
        name: 'Exzentrischer Hammer-Curl',
        image: './assets/exercises/eccentric-hammer-curl.png',
        tags: ['Bizepssehne', 'Ellbogen'],
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 10–12 Wdh.', tempo: '4 Sek. langsam ablassen' },
          medium: { dose: '2 × 10 Wdh.', tempo: '4 Sek. ablassen, moderat' },
          full: { dose: '2 × 8 Wdh. (leicht)', tempo: 'weich, ohne Unterarm-Pump' }
        },
        cues: [
          'Neutralgriff (Daumen nach vorn/oben) schont die Bizepssehne und den Ellbogen.',
          'Ellbogen bleiben ruhig neben den Rippen — Schulter nicht nach vorn ziehen.',
          'Fokus auf die langsame 4-Sekunden-Absenkphase für belastbare Sehnen.'
        ],
        safetyNote: 'Bei Morgensteifigkeit am nächsten Tag Last oder Satzanzahl senken.'
      },
      {
        id: 'ring-support-hold',
        name: 'Barren- / Ring-Support Hold',
        image: './assets/exercises/ring-support-hold.png',
        tags: ['Turnen', 'Stütz'],
        timerSeconds: 25,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 20–30 Sek.', tempo: 'Arme gestreckt, Hände leicht außen (RTO)' },
          medium: { dose: '2 × 20 Sek.', tempo: 'saubere Schulter-Depression' },
          full: {
            dose: '2 × 15 Sek. (leicht erhöht/Füße stützen)',
            tempo: 'Fokus langer Hals & ruhige Atmung',
            swapNote: 'Mit leicht aufgestellten Zehenspitzen entlasten, kein Kraft-Grind.'
          }
        },
        cues: [
          'Ellbogen ganz strecken und Schultern kraftvoll nach unten weg von den Ohren drücken.',
          'Hände/Ringe sanft nach außen drehen — fördert direkt die Außenrotation.',
          'Bauch und Gesäß leicht aktiv, kein Hohlkreuz.'
        ],
        safetyNote: 'Baut die Basis für alle späteren Barren- und Ring-Skills (Dips, L-Sit, Muscle-up).'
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
    downRegNote: 'Starke Waden- und Achillessehnen machen jeden Kilometer leichter und federn Landungen sauber ab.',
    exercises: [
      {
        id: 'soleus-iso-hold',
        name: 'Seated Bent-Knee Calf Raise Hold',
        image: './assets/exercises/soleus-iso-hold.png',
        tags: ['Soleus', 'Isometrie'],
        timerSeconds: 40,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 35–45 Sek.', tempo: 'KB auf Knien, ruhig halten' },
          medium: { dose: '2 × 35 Sek.', tempo: 'konstante Fersenhöhe' },
          full: { dose: '2 × 30 Sek.', tempo: 'Körpergewicht + 4/6-Atmung' }
        },
        cues: [
          'Knie im 90°-Winkel halten — trifft gezielt den tiefen Soleus-Muskel.',
          'Fersen maximal hoch auf den Vorfuß drücken, Gewicht gleichmäßig über Groß- und Kleinzehe.',
          'Ruhig atmen — isometrische Haltearbeit beruhigt auch gereizte Sehnen.'
        ],
        safetyNote: 'Pflichtbaustein für 50 km: der Soleus übernimmt den Großteil der Lauf-Dauerlast.'
      },
      {
        id: 'sl-calf-raise',
        name: 'Single-Leg Calf Raise (Stufe)',
        image: './assets/exercises/sl-calf-raise.png',
        tags: ['Achillessehne', 'Kraft'],
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 10–12 / Seite', tempo: '3 Sek. runter, 1 Sek. oben' },
          medium: { dose: '2 × 10 / Seite', tempo: '3 Sek. runter' },
          full: { dose: '2 × 10 beidbeinig', tempo: 'sehr langsam & sanft' }
        },
        cues: [
          'Knie bleibt aktiv gestreckt (trifft den Gastrocnemius & die Achillessehne).',
          'Mit einer Hand leicht an der Wand stabilisieren, um volle Höhe zu erreichen.',
          'Kontrolliert tief absenken — nicht in die Dehnung fallen lassen.'
        ],
        safetyNote: 'Wenn die Achillessehne morgens zwickt, auf die Soleus-Isometrie beschränken.'
      },
      {
        id: 'kb-swings',
        name: 'Two-Handed Kettlebell Swing',
        image: './assets/exercises/kb-swings.png',
        tags: ['Elastizität', 'Hüft-Snap'],
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '4 × 12 Wdh.', tempo: 'knackiger Hüft-Impuls, locker atmen' },
          medium: { dose: '3 × 10 Wdh.', tempo: 'submaximal, volle Pause' },
          full: {
            dose: '2 × 30 Sek.',
            tempo: 'ruhige Spannung, keine Explosivität',
            swapName: 'Sanfte Glute-Bridge-Holds',
            swapImage: './assets/exercises/long-lever-bridge.png',
            swapNote: 'Ersetzt explosive Swings heute, um das Nervensystem nicht hochzufahren.'
          }
        },
        cues: [
          'Die Kraft kommt aus dem Hüft-Snap — Arme bleiben wie lockere Seile.',
          'KB tief zwischen den Beinen hindurchführen, gerader Rücken.',
          'Oben kurz vollständig aufrichten (Plank im Stehen), nicht nach hinten lehnen.'
        ],
        safetyNote: 'Trainiert genau das elastische „Gummi-Gefühl“ in Gesäß und Hamstrings.'
      },
      {
        id: 'tibialis-short-foot',
        name: 'Wall Tibialis Raises & Short-Foot',
        image: './assets/exercises/tibialis-short-foot.png',
        tags: ['Schienbein', 'Fuß'],
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 15–20 Wdh.', tempo: '1 Sek. oben halten' },
          medium: { dose: '2 × 15 Wdh.', tempo: 'saubere Kontrolle' },
          full: { dose: '2 × 12 Wdh.', tempo: 'entspannt, kein Brennen erzwingen' }
        },
        cues: [
          'Rücken an die Wand lehnen, Füße ca. zwei Fußlängen nach vorn setzen.',
          'Vorfüße aktiv zu den Schienbeinen hochziehen, kurz oben stoppen.',
          'Danach im Stand kurz das Fußgewölbe leicht anspannen (Short-Foot).'
        ],
        safetyNote: 'Schützt vor Schienbeinkanten-Problemen und stärkt das Fußgewölbe.'
      }
    ]
  },
  {
    id: 'day-4',
    dayNumber: 4,
    title: 'Budokon & Hüft-Aktivierung',
    subtitle: 'Seitliche Kette, Hüftbeuger & -strecker',
    focusTags: ['Budokon', 'Hüfte'],
    estimatedMinutes: 20,
    downRegNote: 'Dein Büro-Gegengift: aktiviert Hüftbeuger, Hüftstrecker und die seitliche Kette mit deiner Budokon-Brücken-Übung.',
    exercises: [
      {
        id: 'budokon-bridge-kickthrough',
        name: 'Budokon Bridge Side-Kickthrough',
        image: './assets/exercises/budokon-bridge-kickthrough.png',
        tags: ['Seitliche Kette', 'Brücke'],
        timerSeconds: 20,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 15–20 Sek. / Seite', tempo: 'stabil aufbauen, kraftvoll wegdrücken' },
          medium: { dose: '2 × 15 Sek. / Seite', tempo: 'saubere Ausrichtung & Atmung' },
          full: { dose: '2 × 12 Sek. / Seite', tempo: 'ruhig halten, ohne Maximalspannung' }
        },
        cues: [
          'Aus der Brücke einen Arm unter dem Körper durchfädeln, Gegenhand stützt stabil neben der Brust.',
          'Gegenbein Richtung Stützarm ziehen und kontrolliert komplett ausstrecken.',
          'Standbein drückt dich kraftvoll vom Boden weg — volle Aktivierung der seitlichen Kette!'
        ],
        safetyNote: 'Schulter der Stützhand aktiv nach außen rotieren (Schraubdeckel-Gefühl), kein Einsinken.'
      },
      {
        id: 'kb-hip-flexor-march',
        name: 'Kettlebell Hip Flexor Lift (Psoas)',
        image: './assets/exercises/kb-hip-flexor-march.png',
        tags: ['Hüftbeuger', 'Aktivierung'],
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 8 / Seite', tempo: '2 Sek. oben halten, langsam runter' },
          medium: { dose: '2 × 8 / Seite', tempo: 'ruhiger Stand, kein Ausweichen' },
          full: { dose: '2 × 6 / Seite (ohne KB)', tempo: 'reine Ansteuerung & Atmung' }
        },
        cues: [
          'Aufrecht stehen (oder aufrecht sitzen), Fuß in leichten KB-Griff einhaken oder ohne Gewicht starten.',
          'Knie aktiv über Hüfthöhe hochziehen — Oberkörper kippt NICHT nach hinten.',
          '2 Sekunden sauber oben halten, bevor du kontrolliert absetzt.'
        ],
        safetyNote: 'Macht kurze, schwache Sitz-Hüftbeuger wieder stark und entlastet die hintere Kette.'
      },
      {
        id: 'half-kneeling-hip-stretch',
        name: 'Aktiver Halbkniender Hüftbeuger-Stretch',
        image: './assets/exercises/half-kneeling-hip-stretch.png',
        tags: ['Hüftöffnung', 'Büro-Ausgleich'],
        timerSeconds: 35,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30–40 Sek. / Seite', tempo: 'Gesäß fest, leichtes Atmen' },
          medium: { dose: '2 × 30 Sek. / Seite', tempo: 'saubere Beckenkippung' },
          full: { dose: '2 × 40 Sek. / Seite', tempo: '4/6-Atmung, entspannen' }
        },
        cues: [
          'Becken bewusst nach hinten kippen (Gesäß hinten fest anspannen).',
          'Erst dann wenige Zentimeter nach vorn schieben — kein Hohlkreuz!',
          'Arm der gedehnten Seite optional leicht nach oben öffnen.'
        ],
        safetyNote: 'Knie auf gefalteter Matte abpolstern; sanfter Zug vorn am Oberschenkel genügt.'
      },
      {
        id: 'copenhagen-plank',
        name: 'Copenhagen Side Plank (kurzer Hebel)',
        image: './assets/exercises/copenhagen-plank.png',
        tags: ['Adduktoren', 'Becken'],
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
        cues: [
          'Oberes Knie liegt stabil auf Bank oder Box, Ellbogen direkt unter der Schulter.',
          'Schulter kraftvoll aus dem Gelenk drücken — Hals bleibt lang.',
          'Schützt Leiste, Hüfte und Knie bei Kicks, Grappling und langen Läufen.'
        ],
        safetyNote: 'Bei Ziehen in der Innenseite Knie näher Richtung Hüfte auf die Bank legen.'
      },
      {
        id: 'budokon-side-kickthrough',
        name: 'Loaded Beast → Side Kickthrough',
        image: './assets/exercises/budokon-side-kickthrough.png',
        tags: ['Seitliche Kette', 'Flow'],
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 6 / Seite', tempo: 'langsam durchfädeln, 1 Sek. halten' },
          medium: { dose: '2 × 5 / Seite', tempo: 'saubere Stütz-Außenrotation' },
          full: { dose: '2 × 4 / Seite', tempo: 'sehr langsam, Knie zwischendurch absetzen' }
        },
        cues: [
          'Aus dem schwebenden Vierfüßler (Loaded Beast) löst eine Hand eng an die Rippen.',
          'Das diagonale Bein kickt komplett gestreckt seitlich unter dem Körper durch.',
          'Unterstützt die Budokon-Brücke: schräge Kette, Hüfte & Stützschulter arbeiten zusammen.'
        ],
        safetyNote: 'Stützarm aktiv nach außen rotieren; bei Ellbogen-Druck kürzer halten.'
      }
    ]
  },
  {
    id: 'day-5',
    dayNumber: 5,
    title: 'Turnen & Breaking Prep',
    subtitle: 'Hollow, L-Sit, Balance & Schulter-Dekompression',
    focusTags: ['Turnen', 'Breaking'],
    estimatedMinutes: 20,
    downRegNote: 'Spielerische Skill-Vorbereitung für Barren, Ringe und Freezes — technisch, frisch und niemals bis zum Zittern.',
    exercises: [
      {
        id: 'hollow-body-hold',
        name: 'Turnen Hollow Body Hold',
        image: './assets/exercises/hollow-body-hold.png',
        tags: ['Core', 'Turnen'],
        timerSeconds: 25,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 20–30 Sek.', tempo: 'Lendenwirbel fest am Boden' },
          medium: { dose: '2 × 20 Sek.', tempo: 'Knie leicht anziehen für Kontrolle' },
          full: { dose: '2 × 20 Sek. (Tuck)', tempo: 'ruhige Ausatmung, Spannung halten' }
        },
        cues: [
          'Unterer Rücken bleibt zu 100 % flach auf der Matte — keine Lücke!',
          'Wenn der Rücken abhebt, Beine höher oder ein Knie enger anziehen.',
          'Fundament für Handstand, Ring-Arbeit, Barren und Freezes.'
        ],
        safetyNote: 'Lieber saubere Tuck-Form als ins Hohlkreuz zu fallen.'
      },
      {
        id: 'tuck-lsit-prep',
        name: 'Barren / Boden Tuck-L-Sit Prep',
        image: './assets/exercises/tuck-lsit-prep.png',
        tags: ['Parallettes', 'Kompression'],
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
        cues: [
          'Hände auf niedrigen Parallettes, Barren oder Yogablöcken abstützen.',
          'Schultern tief weg von den Ohren drücken — Brust leicht nach vorn.',
          'Knie aktiv Richtung Brust ziehen (trainiert gleich den Hüftbeuger mit!).'
        ],
        safetyNote: 'Aufhören, sobald die Ellbogen leicht beugen oder die Schultern hochziehen.'
      },
      {
        id: 'frog-stand-wrist-prep',
        name: 'Frog Stand (Baby-Freeze Prep)',
        image: './assets/exercises/frog-stand-wrist-prep.png',
        tags: ['Breaking', 'Balance'],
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
        cues: [
          'Finger weit spreizen und leicht in den Boden krallen — sie bremsen nach vorn.',
          'Knie sauber auf den Oberarmen/Ellbogen ablegen, Gewicht langsam vorverlagern.',
          'Kopf/Blick ca. 30 cm vor den Händen halten — perfekte Vorstufe für Breaking-Freezes.'
        ],
        safetyNote: 'Weiche Unterlage/Kissen vor den Kopf legen; bei Handgelenksdruck Pause verlängern.'
      },
      {
        id: 'active-dead-hang',
        name: 'Aktiver Dead Hang (Scapula Pull)',
        image: './assets/exercises/active-dead-hang.png',
        tags: ['Dekompression', 'Griffkraft'],
        timerSeconds: 35,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30–45 Sek.', tempo: 'Schultern aktiv tief ziehen' },
          medium: { dose: '2 × 30 Sek.', tempo: 'ruhig & kontrolliert' },
          full: { dose: '2 × 30 Sek. (locker passiv)', tempo: 'lange Ausatmung, Wirbelsäule lösen' }
        },
        cues: [
          'Ringe oder Klimmzugstange — gestreckte Arme bleiben lang.',
          'Schulterblätter sanft nach unten und hinten ziehen, Brust öffnet sich.',
          'Schafft Platz im Schultergelenk und entspannt nach Stütz-/Freeze-Übungen.'
        ],
        safetyNote: 'Bei Reizung in der vorderen Schulter Füße leicht aufstellen, um 30 % Last zu nehmen.'
      },
      {
        id: 'crab-reach-bridge',
        name: 'Crab Reach (Einarmige Brücke)',
        image: './assets/exercises/crab-reach-bridge.png',
        tags: ['Hüftstrecker', 'Seitliche Kette'],
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 5 / Seite', tempo: 'oben 2 Sek. öffnen & atmen' },
          medium: { dose: '2 × 4 / Seite', tempo: 'kontrolliert hochdrücken' },
          full: { dose: '2 × 4 / Seite', tempo: '4/6-Atmung, halbe Brückenhöhe' }
        },
        cues: [
          'Aus dem Crab-Sitz die Hüfte kraftvoll aus den Fersen nach oben drücken.',
          'Ein Arm stützt gestreckt am Boden, der andere greift im Bogen über das Gesicht.',
          'Verbindet Hüftstrecker, Brustwirbelsäule & Außenrotation — top Vorstufe für Turnen/Breaking.'
        ],
        safetyNote: 'Stützhand leicht nach außen ausrichten, Nacken entspannt der Bewegung folgen lassen.'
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
        image: './assets/exercises/bulgarian-split-squat.png',
        tags: ['Einbeinig', 'Hüftbeuger'],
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
        cues: [
          'Vorderes Knie bleibt sauber über der Fußmitte ausgerichtet.',
          'Öffnet aktiv den hinteren Hüftbeuger und baut einbeinige Laufkraft auf.',
          'Unten kurz tief atmen, kein Schwung aus dem unteren Rücken.'
        ],
        safetyNote: 'Erst sauber mit Körpergewicht beherrschen, bevor eine KB dazukommt.'
      },
      {
        id: 'cossack-squat',
        name: 'Kettlebell Cossack Squat',
        image: './assets/exercises/cossack-squat.png',
        tags: ['Hüftöffnung', 'Kicks'],
        timerSeconds: 60,
        timerType: 'rest',
        modes: {
          fresh: { dose: '3 × 6–8 / Seite', tempo: 'fließend & kontrolliert tief' },
          medium: { dose: '2 × 6 / Seite', tempo: 'halbe Tiefe falls nötig' },
          full: { dose: '2 × 5 / Seite (ohne KB)', tempo: 'Hände leicht stützen, sanft öffnen' }
        },
        cues: [
          'Breiter Stand, Gewicht verlagert sich komplett auf eine Ferse (Ferse bleibt unten).',
          'Gestrecktes Bein dreht mit den Zehenspitzen aktiv nach oben.',
          'Stärkt Adduktoren & Kniekontrolle für Trail-Läufe und Kampfsport-Kicks.'
        ],
        safetyNote: 'Nur so tief gehen, wie die Ferse am Boden bleibt und der Rücken aufrecht ist.'
      },
      {
        id: 'kb-halo-kneeling',
        name: 'Half-Kneeling Kettlebell Halo',
        image: './assets/exercises/kb-halo-kneeling.png',
        tags: ['BWS', 'Schulter'],
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 6 / Richtung', tempo: 'eng & ruhig um den Kopf' },
          medium: { dose: '2 × 5 / Richtung', tempo: 'Rumpf bewegt sich keinen Millimeter' },
          full: { dose: '2 × 4 / Richtung (leicht)', tempo: 'ruhige Atmung, Rippen unten' }
        },
        cues: [
          'Halbkniend mit festem Gesäß verhindert ein Hohlkreuz.',
          'KB kopfüber eng um Hinterkopf und Ohren führen — Kopf bleibt aufrecht.',
          'Schmiert das Schultergelenk und löst steife Brustwirbelsäulen-Segmente.'
        ],
        safetyNote: 'Kleine Last reicht völlig; Fokus auf sauberer Kreisbahn ohne Schulterzucken.'
      },
      {
        id: 'suitcase-carry',
        name: 'Heavy Single-Arm Suitcase Carry',
        image: './assets/exercises/suitcase-carry.png',
        tags: ['Anti-Rotation', 'Griffkraft'],
        timerSeconds: 35,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 30–40 m / Seite', tempo: 'langsame, stolze Schritte' },
          medium: { dose: '2 × 25 m / Seite', tempo: 'komplett gerade Schultern' },
          full: { dose: '2 × 20 m / Seite (moderat)', tempo: 'ruhige Nasenatmung' }
        },
        cues: [
          'Schultern und Becken bleiben waagerecht — nicht zur Last oder weg kippen.',
          'Rippen leicht nach unten verankern, langer Hals.',
          'Baut spürbare Stabilität für Clinch, Schläge und späte 50-km-Kilometer auf.'
        ],
        safetyNote: 'Nasenatmung beibehalten: wenn du die Luft anhalten musst, ist die KB zu schwer.'
      }
    ]
  },
  {
    id: 'day-7',
    dayNumber: 7,
    title: 'Mobility, Flow & Nervensystem-Reset',
    subtitle: 'Regeneration nach langem Lauf oder Sparring',
    focusTags: ['Regeneration', 'Neuro-Reset'],
    estimatedMinutes: 15,
    downRegNote: 'Dein aktiver Reset-Tag: macht Wirbelsäule und Hüfte geschmeidig und fährt das Nervensystem spürbar herunter.',
    exercises: [
      {
        id: 'thoracic-open-books',
        name: 'Thoracic Open Books (Seitenlage)',
        image: './assets/exercises/thoracic-open-books.png',
        tags: ['BWS', 'Außenrotation'],
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '2 × 8 / Seite', tempo: 'Ausatmen beim Öffnen' },
          medium: { dose: '2 × 6 / Seite', tempo: '2 Sek. offen bleiben' },
          full: { dose: '2 × 6 / Seite', tempo: 'tiefes 4/6-Ausatmen hinten' }
        },
        cues: [
          'Knie bleiben bei 90° fest aufeinander am Boden (gern leicht fixieren).',
          'Der Blick folgt entspannt der oberen Hand beim Öffnen nach hinten.',
          'Eine mobile Brustwirbelsäule schenkt deiner Außenrotation sofort mehr Spielraum.'
        ],
        safetyNote: 'Nur so weit öffnen, wie der Arm ohne Schulterschmerz sinken kann.'
      },
      {
        id: 'hip-90-90-flow',
        name: '90/90 Hip Switches (Boden-Flow)',
        image: './assets/exercises/hip-90-90-flow.png',
        tags: ['Hüft-Flow', 'Rotation'],
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '2 × 8 / Seite', tempo: 'aufrecht, möglichst ohne Hände' },
          medium: { dose: '2 × 6 / Seite', tempo: 'Hände bei Bedarf leicht stützen' },
          full: { dose: '2 × 5 / Seite', tempo: 'langsam & mühelos' }
        },
        cues: [
          'Beide Knie im 90°-Winkel; Fersen bleiben am Boden während die Knie rüberwandern.',
          'Brust aufrecht halten, sanft in die Innen- und Außenrotation der Hüfte arbeiten.',
          'Wunderbarer Boden-Ausgleich für Büro, Kampfsport und Breaking-Footwork.'
        ],
        safetyNote: 'Kein scharfer Druck im Knie — ggf. Hände hinter dem Rücken abstützen.'
      },
      {
        id: 'budokon-rolling-wave',
        name: 'Budokon Rolling Wave → Cobra',
        image: './assets/exercises/budokon-rolling-wave.png',
        tags: ['Wirbelsäule', 'Budokon'],
        timerSeconds: 45,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 5 Zyklen', tempo: 'Wirbel für Wirbel fließend' },
          medium: { dose: '2 × 5 Zyklen', tempo: 'ruhige Welle mit Nasenatmung' },
          full: { dose: '2 × 4 Zyklen', tempo: 'sanft, ohne Handgelenks-Überlast' }
        },
        cues: [
          'Aus dem herabschauenden Hund mit rundem Rücken nach vorn in die Cobra rollen.',
          'Hände leicht nach außen rotieren, Schultern tief weg von den Ohren.',
          'Mobilisiert die ganze Wirbelsäule und baut sanfte Stütz-Toleranz auf.'
        ],
        safetyNote: 'In der Cobra das Becken weich sinken lassen, keinen Druck in die Lendenwirbelsäule pressen.'
      },
      {
        id: 'neuro-vagus-salamander',
        name: 'Vagus-Reset: Salamander & 4-8 Atmung',
        image: './assets/exercises/neuro-vagus-salamander.png',
        tags: ['Vagus', 'Nervensystem'],
        timerSeconds: 120,
        timerType: 'breath',
        modes: {
          fresh: { dose: '30–60 Sek. / Seite + 2 Min. Atmung', tempo: '4 Sek. ein / 6–8 Sek. aus' },
          medium: { dose: '45 Sek. / Seite + 2 Min. Atmung', tempo: '4 Sek. ein / 7 Sek. aus' },
          full: { dose: '60 Sek. / Seite + 3 Min. Atmung', tempo: '4 Sek. ein / 8 Sek. aus' }
        },
        cues: [
          'Zuerst nur die Augen entspannt zur Seite blicken lassen, dann Nacken leicht neigen.',
          'Warten, bis ein spontanes Gähnen oder tiefes Seufzen einsetzt.',
          'Danach 2 Min. ruhige verlängerte Ausatmung — schaltet in den Erholungsmodus.'
        ],
        safetyNote: 'Völlig entspannt bleiben — kein Dehnen, kein Leistungsdruck.'
      },
      {
        id: 'scorpion-reach-flow',
        name: 'Scorpion Reach (Hüftstrecker-Flow)',
        image: './assets/exercises/scorpion-reach-flow.png',
        tags: ['Hüftstrecker', 'Rotation'],
        timerSeconds: 30,
        timerType: 'hold',
        modes: {
          fresh: { dose: '3 × 5 / Seite', tempo: '2 Sek. oben weit öffnen' },
          medium: { dose: '2 × 4 / Seite', tempo: 'ruhiger Atem, stabile Schulter' },
          full: { dose: '2 × 4 / Seite', tempo: 'langsam & mühelos ohne Zug' }
        },
        cues: [
          'Aus dem herabschauenden Hund (Downward Dog) ein Knie ruhig Richtung Brust ziehen.',
          'Bein dann hoch und zur Gegenseite öffnen — Ferse zieht aktiv Richtung gegenüberliegendes Gesäß.',
          'Weckt Hüftstrecker, vordere Hüfte und diagonale Kette ohne ZNS-Überlastung.'
        ],
        safetyNote: 'Beide Hände schieben gleichmäßig in den Boden, kein Einknicken in der Lendenwirbelsäule.'
      }
    ]
  }
];

export const ALL_EXERCISES_MAP = (() => {
  const map = new Map();
  for (const day of PLAN_DAYS) {
    for (const ex of day.exercises) {
      map.set(ex.id, { ...ex, dayId: day.id, dayNumber: day.dayNumber, dayTitle: day.title });
    }
  }
  for (const ex of NEURO_RESET_EXERCISES) {
    if (!map.has(ex.id)) {
      map.set(ex.id, { ...ex, dayId: 'neuro-reset', dayNumber: 0, dayTitle: 'Neuro-Reset' });
    }
  }
  return map;
})();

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
    cues: exercise.cues || [],
    safetyNote: exercise.safetyNote || '',
    timerSeconds: exercise.timerSeconds || 30,
    timerType: exercise.timerType || 'hold'
  };
}
