# 🏛️ STUDENTFLOW 2.0 — Arquitectura del Sistema
**Versión:** 2.0.0-draft  
**Enfoque:** Arquitectura Modular, Orientada a Componentes y Escalable para SPA

---

## 1. Visión General de la Arquitectura

STUDENTFLOW 2.0 conserva el modelo SPA (Single Page Application) sin recarga, pero evoluciona su organización interna para aislar responsabilidades, garantizar el rendimiento y prevenir la acumulación de código monolítico en un único archivo.

```
┌────────────────────────────────────────────────────────────────────────┐
│                          STUDENTFLOW 2.0 UI                            │
│  [ Landing Ultra Premium ] ◄─── Selector de Entrada ───► [ Dashboard ] │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │
       ┌─────────────────────────────┼─────────────────────────────┐
       ▼                             ▼                             ▼
┌──────────────┐             ┌──────────────┐              ┌──────────────┐
│  MÓDULOS 1-12│             │ NUEVOS MODULOS│             │ FOCUS & GAME │
│  (Existentes)│             │  (STUDENT 2.0)│             │ (Productiv.) │
│ - Horario    │             │ - SF AI       │             │ - Pomodoro   │
│ - Tareas     │             │ - Study Center│             │ - Focus Room │
│ - Exámenes   │             │ - Flashcards  │             │ - Game Center│
│ - Cursos     │             │ - Doc Intel   │             │   (6 Juegos) │
│ - Notas      │             │ - XP / Logros │             │              │
│ - Promedios  │             │ - Daily Quest │             │              │
│ - Calendario │             │ - Exam Mode   │             │              │
└──────┬───────┘             └──────┬───────┘              └──────┬───────┘
       │                            │                             │
       └────────────────────────────┼─────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   STUDENTFLOW CORE STATE ENGINE                        │
│ - window.StudentFlow (API Unificada)                                   │
│ - Event Bus / Notification System                                      │
│ - Data Migration & Versioning Schema (v1 -> v2)                       │
│ - Sanitization & XSS Firewall                                          │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
       ┌────────────────────────────┴─────────────────────────────┐
       ▼                                                          ▼
┌──────────────┐                                           ┌──────────────┐
│ LOCALSTORAGE │                                           │   BACKEND    │
│ - Datos JSON │                                           │ SERVICE LAYER│
│ - Config/XP  │                                           │ - AI Proxy   │
│ - Metadatos  │                                           │ - Turnstile  │
└──────────────┘                                           │ - OCR seg.   │
                                                           └──────────────┘
```

---

## 2. Mapa de Módulos y Estructura de Directorios Propuesta

Para mantener un proyecto ordenado y evitar romper la compatibilidad existente, los módulos nuevos se estructurarán en submódulos ordenados dentro de `js/` y `css/`, conectados con el núcleo principal:

```text
trabajo/
│
├── index.html                       # Entrada principal (Landing + Dashboard + Modales)
├── css/
│   ├── style.css                    # Estilos globales y tokens base (v1 + Dark Premium)
│   ├── dark-premium.css             # Nueva paleta y componentes visuales ultra premium
│   ├── landing.css                  # Estilos de la portada de presentación
│   ├── games.css                    # Estilos y tableros interactivos del Game Center
│   └── ai-study.css                 # Interfaz de StudentFlow AI, Flashcards y Focus Room
│
├── js/
│   ├── script.js                    # Núcleo y despacho principal (conservando compatibilidad)
│   ├── core/
│   │   ├── state.js                 # Gestor de estado v2 y migraciones seguras
│   │   ├── gamification.js          # Motor de XP, niveles, rachas y logros
│   │   └── security.js              # Sanitizador XSS y cliente Turnstile
│   │
│   ├── modules/
│   │   ├── landing.js               # Lógica de la portada interactiva
│   │   ├── ai-assistant.js          # Chat flotante y AI Study Center (offline/online)
│   │   ├── flashcards.js            # Sistema de tarjetas con repetición espaciada
│   │   ├── document-intelligence.js # Importador y extractor seguro (PDF/Imágenes)
│   │   ├── focus-room.js            # Ambientes inmersivos y audio multicanal
│   │   ├── exam-mode.js             # Simulacros, cronómetro y planes de estudio
│   │   └── daily-missions.js        # Misiones académicas diarias sincronizadas
│   │
│   └── games/                       # Game Center (Brain Breaks conectados con Pomodoro)
│       ├── chess.js                 # Ajedrez con motor de movimientos legales y minimax IA
│       ├── sudoku.js                # Generador y validador de Sudoku
│       ├── game2048.js              # 2048 interactivo
│       ├── checkers.js              # Damas con capturas y coronaciones
│       ├── memory.js                # Juego de parejas y memoria visual
│       └── tictactoe.js             # Tres en raya con IA invencible/casual
│
├── server/                          # Capa de servicios backend opcional y ligera
│   ├── package.json
│   ├── server.js                    # API Proxy seguro para AI y validación Turnstile
│   └── .env.example                 # Plantilla de variables de entorno (claves protegidas)
│
├── _backup_studentflow_v1/          # Copia de seguridad intacta de la versión original
├── STUDENTFLOW_AUDIT.md
├── STUDENTFLOW_ARCHITECTURE.md
├── STUDENTFLOW_CHANGELOG.md
├── STUDENTFLOW_TESTS.md
└── STUDENTFLOW_SECURITY.md
```

---

## 3. Esquema de Datos y Persistencia (Versión 2.0)

Para no perder datos existentes, la clave del almacenamiento se actualizará con migración transparente:

```javascript
// Esquema de migración automático v1 -> v2
{
  version: 2,
  student: { /* Conserva nombre, carrera, avatar y preferencias */ },
  courses: [ /* Conserva asignaturas existentes */ ],
  tasks: [ /* Conserva tareas existentes */ ],
  exams: [ /* Conserva exámenes existentes */ ],
  schedule: [ /* Conserva horario semanal */ ],
  notes: [ /* Conserva notas */ ],
  summaries: [ /* Conserva resúmenes */ ],
  grades: [ /* Conserva calificaciones */ ],
  habits: [ /* Conserva hábitos */ ],
  progress: [ /* Conserva métricas de lectura, agua y estudio */ ],
  
  // Extensiones v2.0:
  gamification: {
    xp: 0,
    level: 1,
    streak: 1,
    lastActiveDate: "2026-11-22",
    unlockedBadges: [],
    history: []
  },
  flashcards: [],
  dailyMissions: [],
  focusRoomPreferences: {
    ambient: "library",
    volume: 0.7,
    ambientMix: { rain: 0.3, alphaWaves: 0.5 }
  },
  examModeState: {},
  gameStats: {
    chess: { played: 0, won: 0 },
    sudoku: { bestTime: null },
    game2048: { bestScore: 0 },
    checkers: { played: 0, won: 0 },
    memory: { bestMoves: null },
    tictactoe: { played: 0, won: 0 }
  }
}
```

---

## 4. Estrategia de Conectividad con la IA

1. **Modo Autónomo / Offline (Garantizado):**
   * El sistema incluye heurísticas y algoritmos locales basados en reglas para parsear lenguaje natural (ej. detectar cursos, fechas relativas *"el viernes"*, actividades *"examen"*, *"tarea"*).
   * Generación de flashcards y planes de estudio mediante plantillas lógicas inteligentes locales.

2. **Modo Aumentado con LLM (Servicio Cloud / API):**
   * Conexión desacoplada mediante un cliente de servicios `AIServiceClient`.
   * Petición enviada al backend proxy local/serverless (Node.js/Python).
   * El backend inyecta la API Key privada (Gemini / OpenAI / Anthropic) y valida tokens de seguridad antes de consultar al modelo.
   * La respuesta se procesa como propuesta estructurada JSON que el usuario **siempre debe confirmar** antes de insertarse en el estado.

