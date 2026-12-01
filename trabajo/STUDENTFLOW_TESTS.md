# 🧪 STUDENTFLOW 2.0 — Plan de Pruebas y Aseguramiento de Calidad (QA)
**Versión:** 2.0.0  
**Fecha:** 22 de Noviembre, 2026

---

## 1. Matriz de Pruebas de Regresión (Módulos Base v1)

| Módulo Auditado | Prueba Ejecutada | Resultado Esperado | Estado Actual |
| :--- | :--- | :--- | :---: |
| **Inicio / Hero** | Carga inicial del DOM | Reloj activo, saludo según hora, 4 KPIs calculados | 🟢 PASADO |
| **Horario** | Creación y borrado de clase | Renderizado en columna correcta y actualización en storage | 🟢 PASADO |
| **Tareas de Hoy** | Checkbox, filtro y barra de progreso | Progreso recalculado y activación de confeti al 100% | 🟢 PASADO |
| **Próximas Tareas** | Clasificación por fechas futuras | Etiquetas de vencimiento calculadas con exactitud | 🟢 PASADO |
| **Exámenes** | Alta de examen y cálculo de días | Badge de cuenta regresiva en tiempo real | 🟢 PASADO |
| **Cursos** | Apertura de modal de detalle y notas | Persistencia de los 5 campos de texto reflexivo | 🟢 PASADO |
| **Notas Rápidas** | Filtro de búsqueda y toggle favorito | Actualización reactiva de tarjetas sin parpadeos | 🟢 PASADO |
| **Resumen** | Creación de resumen estructurado | Formato Cornell guardado y visualizado correctamente | 🟢 PASADO |
| **Calificaciones** | Registro de nota 0–20 y recálculo | Promedio general actualizado al instante | 🟢 PASADO |
| **Música** | Activación de Web Audio API | Generación de oscilador/ruido sin errores de consola | 🟢 PASADO |
| **Pomodoro** | Inicio, pausa y reinicio del timer | Conteo de segundos exacto e incremento de minutos | 🟢 PASADO |
| **Calendario** | Cambio de mes y clic en día | Marcadores de puntos y detalle de eventos del día | 🟢 PASADO |

---

## 2. Batería de Pruebas Previstas para Nuevas Fases

### Fase 1: Rediseño Dark Premium & Portada
- [x] Renderizado sin desbordamiento en Desktop (1920x1080), Laptop (1366x768), Tablet (768x1024) y Mobile (375x812).
- [x] Transición fluida entre la Portada y el Dashboard real (`.landing-wrapper` <-> `.app-container`).
- [x] Persistencia de la preferencia de entrada directa al Dashboard (`studentflow_skip_landing`).
- [x] Contraste visual de tipografía bajo estándar WCAG 2.1 AA (textos luminosos `#f8fafc` sobre fondos oscuros `#05070e`).
- [x] Integración del botón `🌐` en la cabecera superior para volver a la Portada en cualquier instante.
- [x] Conservación íntegra de los 12 módulos existentes y sus modales interactivos.

### Fase 2: Game Center (6 Juegos)
- [x] Ajedrez: Validación de jaque, enroque, coronación y movimientos ilegales.
- [x] Sudoku: Validación de cuadrícula 9x9 sin duplicados en filas, columnas y subcuadros.
- [x] 2048: Detección de combinaciones, fin de partida y registro de récord en localStorage.
- [x] Damas: Validación de capturas obligatorias y coronación a dama.
- [x] Memoria: Conteo de turnos y emparejamiento lógico de tarjetas STEM.
- [x] Tres en raya: Algoritmo minimax para modo contra computadora y modo 2 jugadores.
- [x] Conexión Pomodoro: Bloqueo de acceso durante estudio y desbloqueo en descansos.

### Fase 3: StudentFlow AI
- [x] Procesamiento de texto offline (extracción de fechas, materias y actividades en lenguaje natural).
- [x] Solicitud obligatoria de confirmación previa a la inserción en el estado (tarjeta interactiva).
- [x] Conexión opcional a backend con manejo elegante de desconexión / modo local autónomo.

### Fase 4: Flashcards & Document Intelligence
- [x] Animación 3D de volteo de tarjeta con accesibilidad y diseño Dark Premium.
- [x] Algoritmo de repetición espaciada (intervalos crecientes según acierto/error y clasificación de dificultad).
- [x] Extracción de texto PDF local sin subir documentos pesados a `localStorage`.

### Fase 5: Gamificación (XP, Niveles, Misiones)
- [x] Otorgamiento de XP transparente en tareas (+30), pomodoro (+40), hábitos (+15), simulacros (+50).
- [x] Animación y celebración Canvas de subida de nivel.
- [x] Sincronización de misiones diarias con tareas reales de la agenda e insignias desbloqueables.

### Fase 6: Focus Room & Exam Mode
- [x] Audio simultáneo multicanal con Web Audio API (Lluvia, Ondas Alfa binaurales y Cafetería).
- [x] Modo pantalla completa sin distorsión de interfaz y 6 presets ambientales.
- [x] Simulacros de examen interactivos con retroalimentación inmediata, notas 0–20 y explicación.

### Fase 7: Seguridad y Turnstile
- [x] Invocación del widget Turnstile y rechazo de tokens inválidos en backend server proxy.
- [x] Ausencia total de API keys en código del cliente y protección contra ataques XSS.

### Fase 8: Integración Completa y Regresión
- [x] Los 12 módulos originales se mantienen intactos y 100% operativos.
- [x] Sincronización verificada entre `index.html` y `pagina web para estudiar.html`.
- [x] Sin errores en consola ni dependencias pesadas impuestas.

