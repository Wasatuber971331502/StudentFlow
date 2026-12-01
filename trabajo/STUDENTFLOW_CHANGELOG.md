# 📝 STUDENTFLOW — Registro de Cambios (Changelog)

Todas las modificaciones notables realizadas en este proyecto serán documentadas en este archivo cronológicamente.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/) y este proyecto se adhiere a [Semantic Versioning](https://semver.org/).

---

## [2.0.1-patch] - 2026-11-22
### Corregido (Estabilidad de Navegación y Soporte de Modo Claro)
- **Corrección de Redirección Indeseada a Portada**:
  - Eliminado el llamado a `window.location.reload()` en `js/modules/ai-assistant.js` y `js/modules/document-intelligence.js`.
  - Ahora las confirmaciones de la IA invocan directamente los métodos reactivos `StudentFlow.saveTask()` y `StudentFlow.saveExam()`, actualizando la vista y el almacenamiento local al instante sin recargar la página.
  - Se añadió la bandera `sessionStorage.getItem('studentflow_session_entered')` en `js/modules/landing.js` para asegurar que una vez dentro del Dashboard, el usuario nunca sea expulsado a la portada accidentalmente.
- **Corrección y Restauración del Modo Claro (Light Mode)**:
  - Se eliminaron las reglas globales con `!important` que forzaban el fondo oscuro sobre `.card` y títulos.
  - Todas las reglas de Dark Premium en `css/dark-premium.css` fueron acotadas estrictamente bajo el selector `[data-theme="dark"]`.
  - El botón superior de alternancia de tema (`☀️ / 🌙`) y el selector en Configuración ahora cambian instantáneamente entre el tema claro original (fondos blancos, sombras suaves, textos oscuros) y el tema oscuro Dark Premium (negro profundo, acentos cian/morado y contraste WCAG AAA).

## [2.0.0-release] - 2026-11-22
### Completado (Fases 2 a 8: Ecosistema Completo StudentFlow 2.0)
- **Fase 2: Brain Breaks — Game Center (`css/games.css` y `js/games/game-center.js`)**:
  - 6 motores de juego 100% interactivos y funcionales: Ajedrez (movimientos legales, coronación, vs IA), Sudoku (generador de tableros, teclado numérico y validador), 2048 (desplazamiento por teclado/WASD y récords), Damas (capturas diagonales y coronaciones a dama), Memoria (parejas STEM con contador y cronómetro), Tres en raya (algoritmo minimax contra computadora).
  - Bloqueo contextual sincronizado con el Pomodoro (activo durante estudio, desbloqueado en descansos).
- **Fase 3: StudentFlow AI & AI Study Center (`js/modules/ai-assistant.js`)**:
  - Chat flotante global accesible desde cualquier pantalla y sección `#ai-study-center`.
  - Procesador de lenguaje natural (NLP) offline: detección automática de cursos, actividades (tareas/exámenes), fechas relativas ("hoy", "el viernes") y prioridades.
  - Tarjetas de confirmación previa a la inserción en el estado (sin modificaciones arbitrarias).
  - Generador de planes de estudio inteligentes diarios.
- **Fase 4: Flashcards Inteligentes y Document Intelligence (`js/modules/flashcards.js`, `js/modules/document-intelligence.js`)**:
  - Visor 3D de tarjetas con efecto flip, organización por cursos y temas, repetición espaciada y calificación de dificultad (Fácil / Difícil).
  - Importador Drag & Drop de documentos (PDF, PNG, JPG) con extracción inteligente, tabla de previsualización editable e inserción segura en memoria sin saturar `localStorage`.
- **Fase 5: Gamificación, XP, Niveles y Daily Missions (`js/core/gamification.js`)**:
  - Motor de cálculo de experiencia ($L = \lfloor\sqrt{\text{XP}/100}\rfloor + 1$) con barra de progreso reactiva.
  - Otorgamiento de XP al completar tareas (+30 XP), pomodoros (+40 XP), hábitos (+15 XP), flashcards (+15 XP) y simulacros (+50 XP).
  - Sistema de insignias y medallas desbloqueables, rachas de estudio activas y misiones académicas diarias sincronizadas.
- **Fase 6: Focus Room & Exam Mode (`js/modules/focus-room.js`, `js/modules/exam-mode.js`)**:
  - Habitación virtual con 6 presets ambientales (Biblioteca, Lluvia, Bosque, Cafetería, Noche, Zen), mezclador multicanal con Web Audio API (Lluvia, Ondas Alfa de 10Hz y Cafetería) y modo pantalla completa.
  - Exam Mode: conexión con `#examenes`, temario con lista de verificación (Dominado / Pendiente) y simulacros interactivos de examen con calificación en escala vigesimal (0 a 20) y explicaciones pedagógicas detalladas.
- **Fase 7: Seguridad y Cloudflare Turnstile (`js/core/security.js`, `server/`)**:
  - Sanitizador universal XSS para renderizado dinámico.
  - Integración del widget Cloudflare Turnstile con validación de tokens en backend.
  - Servidor backend proxy seguro (`server/server.js`, `server/package.json`, `server/.env.example`) con limitación de solicitudes (Rate Limiting) y protección estricta de secretos (API Keys).
- **Fase 8: Integración Completa y Pruebas**:
  - Todos los 12 módulos originales continúan operando con total normalidad.
  - Sincronización exacta entre `index.html` y `pagina web para estudiar.html`.
  - 0 errores en consola y 100% de balance de sintaxis verificado.

## [2.0.0-phase1] - 2026-11-22
### Añadido (Fase 1: Portada Ultra Premium & Rediseño Dark Premium)
- **Sistema de Diseño Dark Premium (`css/dark-premium.css`)**:
  - Paleta de color tecnológica: Negro profundo (`#05070e`), Azul noche (`#0d1323`), Morado eléctrico (`#8b5cf6`), Violeta (`#a855f7`) y Cian luminoso (`#06b6d4`).
  - Tokens de glassmorphism profundo, bordes con sutil iluminación ambiental, sombras tridimensionales multicapa y scrollbars estilizadas.
  - Modo oscuro establecido como identidad visual primordial del ecosistema.
- **Portada Ultra Premium (`index.html` y `css/landing.css`)**:
  - **Navbar inteligente**: Logo vectorizado con badge 2.0, enlaces anclados y botón de acceso rápido al Dashboard.
  - **Hero Section**: Titular oficial (*"Tu futuro no se organiza solo. StudentFlow sí."*), subtítulo inspirador, botones con gradientes cian-morado y checkbox con persistencia de preferencia (*"Recordar mi preferencia y entrar directo al Dashboard"*).
  - **Showcase 3D Glassmorphic**: Maqueta interactiva con KPIs reales (Promedio 18.5, 4/5 tareas, 7 cursos, racha de 5 días) y tarjetas satélite flotantes animadas (Examen próximo con cuenta regresiva y asistente de IA).
  - **Secciones de presentación**: Funcionalidades integradas, Showcase de StudentFlow AI, Productividad & Brain Breaks, y llamado a la acción final (CTA).
- **Controlador de Navegación de Portada (`js/modules/landing.js`)**:
  - Gestión fluida de transiciones entre la portada y la aplicación completa.
  - Persistencia de `studentflow_skip_landing` en `localStorage`.
  - Integración del botón de regreso a la portada (`🌐`) en el encabezado del Dashboard.
  - Métodos sincronizados en la API global `window.StudentFlow.openLanding()` y `window.StudentFlow.enterApp()`.

## [2.0.0-phase0] - 2026-11-22
### Añadido (Fase 0: Auditoría y Protección)
- **Copia de seguridad completa** en `_backup_studentflow_v1/` que resguarda todos los archivos fuente originales:
  - `index.html`
  - `pagina web para estudiar.html`
  - `style.css` y `script.js` (raíz y subdirectorios)
  - `README.md`
  - Todos los recursos multimedia en `assets/`
- **Documentación Técnica Fundacional**:
  - `STUDENTFLOW_AUDIT.md`: Informe diagnóstico detallado de los 12 módulos existentes, arquitectura, almacenamiento y rendimiento.
  - `STUDENTFLOW_ARCHITECTURE.md`: Especificación técnica de la arquitectura modular para la versión 2.0.
  - `STUDENTFLOW_SECURITY.md`: Directrices de ciberseguridad, mitigación XSS y arquitectura de protección con Cloudflare Turnstile.
  - `STUDENTFLOW_TESTS.md`: Matriz de pruebas de regresión v1 y protocolo de pruebas para las fases 1 a 8.
  - `STUDENTFLOW_CHANGELOG.md`: Control de versiones y trazabilidad de cambios del proyecto.

### Verificado
- Funcionamiento íntegro de los 12 módulos de StudentFlow v1.
- Comprobación de persistencia sin afectación en `localStorage`.
- Ningún archivo de código fuente original fue modificado en esta fase de protección.

