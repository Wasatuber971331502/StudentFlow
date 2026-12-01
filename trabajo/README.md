# ✨ StudentFlow — Agenda Digital & Dashboard para Estudiantes

StudentFlow es una aplicación web interactiva, moderna y completa diseñada para acompañar a los estudiantes en su día a día. Combina agenda académica, gestor de tareas con prioridades, seguimiento de cursos, notas rápidas, horario semanal interactivo, cálculo de promedios, reproductor de música para concentrarse y medidor de hábitos y productividad.

---

## 🚀 Características Principales

1. **Dashboard Académico Inteligente**
   - Saludo dinámico según la hora del día ("¡Buenos días / tardes / noches, estudiante!").
   - Reloj digital en vivo y fecha actual formateada en español.
   - Frases motivacionales rotativas.
   - Tarjetas estadísticas automáticas (tareas pendientes, próximo examen, promedio vigesimal, cursos y progreso).

2. **Doble Navegación & IntersectionObserver**
   - **Índice 1 (Hero/Dashboard)**: Barra de acceso rápido con botones píldora a cada sección.
   - **Índice 2 (Sticky Subnav)**: Aparece automáticamente al hacer scroll hacia abajo con fondo translúcido (`backdrop-filter: blur()`).
   - Detección activa mediante `IntersectionObserver` que resalta la sección visible tanto en la barra lateral como en ambos índices.

3. **Horario Semanal Interactivo**
   - Vista de Lunes a Domingo con franjas horarias.
   - Añadir, editar y eliminar clases con aula, docente y color identificativo.
   - Contenedor con desplazamiento horizontal amigable para dispositivos móviles.

4. **Gestión de Tareas (Hoy & Próximas)**
   - Checkboxes interactivos con animación de tachado y actualización del porcentaje de progreso.
   - Filtros dinámicos: *Todas*, *Pendientes* y *Completadas*.
   - Clasificación por prioridad (🔴 Alta, 🟡 Media, 🟢 Baja).
   - Cálculo automático de días restantes ("Hoy", "Mañana", "En X días", "Vencida").
   - **Efecto de Celebración**: Al completar todas las tareas del día se lanza una animación de confeti festivo no invasivo.

5. **Próximos Exámenes con Cuenta Regresiva**
   - Cálculo automático en tiempo real de días restantes ("⏳ Faltan X días", "¡Es hoy!", "¡Mañana!").
   - Formulario para registrar fecha, hora, curso y temas a evaluar.

6. **Mis Cursos & Espacio de Apuntes**
   - Cursos predeterminados (*Matemática*, *Comunicación*, *Ciencia y Tecnología*, *Ciencias Sociales*, *Inglés*, *DPCC*, *Educación Física*).
   - Vista detallada del curso con estadísticas vinculadas (tareas, exámenes, notas).
   - Espacio editable para "¿Qué estoy aprendiendo?", "Temas importantes", "Apuntes generales", "Metas" y "Observaciones".

7. **Notas Rápidas (Post-it / Notion)**
   - Tarjetas coloridas con buscador en tiempo real.
   - Marcador de notas favoritas/importantes (⭐).
   - Selección de paleta pastel.

8. **Resumen de Clase**
   - Síntesis organizada: Tema, Resumen, Conceptos importantes, Fórmulas/Apuntes clave y Tareas relacionadas.

9. **Calificaciones y Cálculo de Promedios**
   - Registro de notas en escala vigesimal (0 a 20).
   - Cálculo instantáneo del promedio general del estudiante y promedios individuales por curso.
   - Indicador cualitativo de desempeño (Excelente, Bueno, Regular, Riesgo).

10. **Study Music Player**
    - Generador de sonidos ambientales mediante **Web Audio API** (Lluvia, Ruido Rosa, Ondas Alfa) 100% funcional sin conexión.
    - Integración de streams oficiales de estudio (Lofi Girl 24/7, Classical Focus, Chillhop, Cozy Coffee Shop).
    - Animación de vinilo girando y ecualizador de ondas activo durante la reproducción.

11. **Tracker de Productividad y Hábitos**
    - Contadores incrementales: Páginas leídas, Vasos de agua y Minutos estudiados.
    - **Temporizador Pomodoro** (25 minutos) con inicio, pausa y reinicio.
    - Tracker de hábitos diarios con cálculo porcentual y celebración al llegar al 100%.

12. **Calendario Mensual Interactivo**
    - Visualización mensual con indicadores de tareas y exámenes en cada fecha.
    - Clic en cualquier día para ver la lista de actividades programadas.

13. **Personalización & Modos Visuales**
    - **Modo Claro (Light Mode) ☀️ / Modo Oscuro (Dark Mode) 🌙**.
    - **Dos Variantes de Diseño**: Minimalista 🤍 y Colorida 🎨.
    - Interruptor para activar/desactivar animaciones.
    - Persistencia integral en `localStorage`.

---

## 📁 Estructura del Proyecto

```text
student-agenda/
│
├── index.html              # Estructura semántica HTML5
├── css/
│   └── style.css           # Sistema de diseño, tokens, temas, animaciones y responsive
├── js/
│   └── script.js           # Lógica JavaScript, estado, localStorage, audio, modales
├── assets/
│   ├── images/
│   │   ├── hero.jpg        # Ilustración 3D del escritorio de estudio
│   │   └── playlist.jpg    # Portada de la Study Playlist
│   └── icons/
│       └── favicon.svg     # Favicon vectorial de la marca
└── README.md               # Documentación completa
```

---

## 💻 Cómo Ejecutar el Proyecto

1. Simplemente abre `index.html` en cualquier navegador web moderno (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).
2. No requiere servidor Node.js ni librerías pesadas externas.
3. Todo el funcionamiento está construido con **HTML5 semántico, CSS3 nativo y JavaScript moderno**.
