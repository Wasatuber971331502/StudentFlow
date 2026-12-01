/**
 * ============================================================================
 * STUDENTFLOW - Modern Student Productivity Dashboard & Agenda
 * Core Logic: Storage, Navigation, IntersectionObserver, CRUD, Audio, Confetti
 * ============================================================================
 */

(function () {
  'use strict';

  // --- STORAGE KEY ---
  const STORAGE_KEY = 'studentflow_data_v1';

  // --- MOTIVATIONAL QUOTES ---
  const QUOTES = [
    { text: "El éxito es la suma de pequeños esfuerzos repetidos cada día.", author: "Robert Collier" },
    { text: "La disciplina es el puente entre las metas y los logros.", author: "Jim Rohn" },
    { text: "No tienes que ser grande para empezar, pero tienes que empezar para ser grande.", author: "Zig Ziglar" },
    { text: "Cree en ti mismo y en lo que eres. Sé consciente de que hay algo dentro de ti más grande que cualquier obstáculo.", author: "Christian D. Larson" },
    { text: "La educación es el pasaporte hacia el futuro, el mañana pertenece a quien se prepara hoy.", author: "Malcolm X" },
    { text: "Organizar tu tiempo es organizar tu futuro.", author: "StudentFlow" }
  ];

  // --- DEFAULT INITIAL STATE ---
  const DEFAULT_STATE = {
    student: {
      name: "Estudiante",
      role: "Desarrollo de Software",
      avatar: "E"
    },
    theme: "dark",
    variant: "colorida",
    animations: true,
    progress: {
      pagesRead: 25,
      waterGlasses: 5,
      studyMinutes: 45,
      lastDate: new Date().toISOString().split('T')[0]
    },
    courses: [
      {
        id: "c1",
        name: "Matemática",
        teacher: "Prof. Carlos Mendoza",
        classroom: "Aula 201",
        schedule: "Lun y Mié 08:00 - 09:30",
        color: "#6366f1",
        icon: "📐",
        description: "Cálculo diferencial, álgebra lineal y resolución de problemas aplicados.",
        whatLearning: "Funciones y límites matemáticos",
        keyTopics: "Derivadas, integrales, matrices",
        notes: "Repasar ejercicios 12 al 25 de la guía para el examen.",
        goals: "Aprobar con 18 o más",
        observations: "Entregar cuaderno el viernes"
      },
      {
        id: "c2",
        name: "Comunicación",
        teacher: "Prof. Laura Valenzuela",
        classroom: "Aula 104",
        schedule: "Mar y Jue 10:00 - 11:30",
        color: "#8b5cf6",
        icon: "📖",
        description: "Redacción académica, comprensión lectora y técnicas de oratoria.",
        whatLearning: "Textos argumentativos y ensayos científicos",
        keyTopics: "Coherencia, conectores lógicos, citación APA 7",
        notes: "Revisar la bibliografía del ensayo antes de imprimir.",
        goals: "Mejorar fluidez en exposiciones",
        observations: "Participación activa requerida"
      },
      {
        id: "c3",
        name: "Ciencia y Tecnología",
        teacher: "Prof. Roberto Silva",
        classroom: "Lab 3",
        schedule: "Mié y Vie 11:30 - 13:00",
        color: "#10b981",
        icon: "🔬",
        description: "Física moderna, termodinámica y proyectos de investigación tecnológica.",
        whatLearning: "Circuitos y leyes de Kirchhoff",
        keyTopics: "Electricidad, resistencia, leyes de Newton",
        notes: "Traer multímetro para la práctica de laboratorio.",
        goals: "Presentar proyecto en feria de ciencias",
        observations: "Uso obligatorio de bata blanca"
      },
      {
        id: "c4",
        name: "Ciencias Sociales",
        teacher: "Prof. Andrea Paredes",
        classroom: "Aula 302",
        schedule: "Lun 10:00 - 12:00",
        color: "#f59e0b",
        icon: "🌍",
        description: "Historia contemporánea, geopolítica y desarrollo social.",
        whatLearning: "Procesos históricos del siglo XX",
        keyTopics: "Guerras mundiales, economía global, derechos humanos",
        notes: "Buscar fuentes primarias sobre la revolución industrial.",
        goals: "Dominar análisis crítico",
        observations: "Debate programado para fin de mes"
      },
      {
        id: "c5",
        name: "Inglés",
        teacher: "Prof. Sarah Miller",
        classroom: "Lab Idiomas",
        schedule: "Mar y Jue 08:00 - 09:30",
        color: "#0ea5e9",
        icon: "💬",
        description: "Technical English, conversational fluency and academic writing (B2).",
        whatLearning: "Conditionals & Passive Voice",
        keyTopics: "Irregular verbs, listening comprehension, idioms",
        notes: "Prepare a 3-minute speech about technology.",
        goals: "Score 90+ on Pearson exam",
        observations: "Practice speaking every day"
      },
      {
        id: "c6",
        name: "DPCC",
        teacher: "Prof. Manuel Quiroz",
        classroom: "Aula 108",
        schedule: "Vie 08:00 - 09:30",
        color: "#ec4899",
        icon: "🤝",
        description: "Desarrollo Personal, Ciudadanía y Cívica, liderazgo y ética.",
        whatLearning: "Resolución asertiva de conflictos",
        keyTopics: "Identidad, empatía, constitución y leyes",
        notes: "Completar la autoevaluación semanal.",
        goals: "Fortalecer habilidades blandas",
        observations: "Trabajo en parejas"
      },
      {
        id: "c7",
        name: "Educación Física",
        teacher: "Prof. Jorge Morales",
        classroom: "Campo Deportivo",
        schedule: "Sáb 09:00 - 11:00",
        color: "#14b8a6",
        icon: "⚽",
        description: "Acondicionamiento físico, deportes colectivos y hábitos saludables.",
        whatLearning: "Fundamentos de atletismo y resistencia cardiovascular",
        keyTopics: "Nutrición deportiva, estiramientos, trabajo en equipo",
        notes: "Traer uniforme deportivo completo y botella de hidratación.",
        goals: "Mejorar tiempo en 1000m",
        observations: "Puntualidad en cancha"
      }
    ],
    tasks: [
      {
        id: "t1",
        title: "Resolver ejercicios de Matemática (Pág. 45 a 48)",
        course: "Matemática",
        dueDate: getRelativeDate(0), // Hoy
        dueTime: "18:00",
        priority: "high",
        completed: false
      },
      {
        id: "t2",
        title: "Leer capítulo de Comunicación y hacer mapa mental",
        course: "Comunicación",
        dueDate: getRelativeDate(0), // Hoy
        dueTime: "20:00",
        priority: "medium",
        completed: false
      },
      {
        id: "t3",
        title: "Terminar informe de Ciencias Sociales",
        course: "Ciencias Sociales",
        dueDate: getRelativeDate(1), // Mañana
        dueTime: "15:00",
        priority: "high",
        completed: false
      },
      {
        id: "t4",
        title: "Preparar presentación de Inglés sobre IA",
        course: "Inglés",
        dueDate: getRelativeDate(3), // En 3 días
        dueTime: "11:00",
        priority: "low",
        completed: false
      },
      {
        id: "t5",
        title: "Repasar conceptos de DPCC",
        course: "DPCC",
        dueDate: getRelativeDate(5),
        dueTime: "19:00",
        priority: "low",
        completed: true
      }
    ],
    exams: [
      {
        id: "e1",
        course: "Matemática",
        topic: "Examen Parcial de Cálculo Diferencial",
        date: getRelativeDate(3),
        time: "08:30",
        description: "Temas: Límites infinitos, derivadas por regla de la cadena y optimización."
      },
      {
        id: "e2",
        course: "Comunicación",
        topic: "Evaluación Escrita de Redacción APA",
        date: getRelativeDate(6),
        time: "10:15",
        description: "Estructura de citas textuales y elaboración de ensayos argumentativos."
      },
      {
        id: "e3",
        course: "Ciencia y Tecnología",
        topic: "Práctica Calificada de Laboratorio",
        date: getRelativeDate(11),
        time: "11:45",
        description: "Leyes de Ohm y circuitos en serie/paralelo."
      }
    ],
    schedule: [
      { id: "s1", day: "Lunes", course: "Matemática", startTime: "08:00", endTime: "09:30", classroom: "Aula 201", teacher: "Prof. Mendoza", color: "#6366f1" },
      { id: "s2", day: "Lunes", course: "Ciencias Sociales", startTime: "10:00", endTime: "12:00", classroom: "Aula 302", teacher: "Prof. Paredes", color: "#f59e0b" },
      { id: "s3", day: "Martes", course: "Inglés", startTime: "08:00", endTime: "09:30", classroom: "Lab Idiomas", teacher: "Prof. Miller", color: "#0ea5e9" },
      { id: "s4", day: "Martes", course: "Comunicación", startTime: "10:00", endTime: "11:30", classroom: "Aula 104", teacher: "Prof. Valenzuela", color: "#8b5cf6" },
      { id: "s5", day: "Miércoles", course: "Matemática", startTime: "08:00", endTime: "09:30", classroom: "Aula 201", teacher: "Prof. Mendoza", color: "#6366f1" },
      { id: "s6", day: "Miércoles", course: "Ciencia y Tecnología", startTime: "11:30", endTime: "13:00", classroom: "Lab 3", teacher: "Prof. Silva", color: "#10b981" },
      { id: "s7", day: "Jueves", course: "Inglés", startTime: "08:00", endTime: "09:30", classroom: "Lab Idiomas", teacher: "Prof. Miller", color: "#0ea5e9" },
      { id: "s8", day: "Jueves", course: "Comunicación", startTime: "10:00", endTime: "11:30", classroom: "Aula 104", teacher: "Prof. Valenzuela", color: "#8b5cf6" },
      { id: "s9", day: "Viernes", course: "DPCC", startTime: "08:00", endTime: "09:30", classroom: "Aula 108", teacher: "Prof. Quiroz", color: "#ec4899" },
      { id: "s10", day: "Viernes", course: "Ciencia y Tecnología", startTime: "11:30", endTime: "13:00", classroom: "Lab 3", teacher: "Prof. Silva", color: "#10b981" },
      { id: "s11", day: "Sábado", course: "Educación Física", startTime: "09:00", endTime: "11:00", classroom: "Campo Deportivo", teacher: "Prof. Morales", color: "#14b8a6" }
    ],
    notes: [
      {
        id: "n1",
        title: "💡 Fórmulas clave de Cálculo",
        content: "Derivada de un producto: (u*v)' = u'v + uv'\nDerivada del cociente: (u/v)' = (u'v - uv') / v^2\nNo olvidar el signo menos en el cociente!",
        course: "Matemática",
        color: "#fef08a",
        date: getRelativeDate(0),
        important: true
      },
      {
        id: "n2",
        title: "📚 Estructura de Ensayo APA",
        content: "1. Introducción con tesis clara.\n2. Tres argumentos respaldados con citas primarias.\n3. Contraargumento y refutación.\n4. Conclusiones y reflexiones finales.",
        course: "Comunicación",
        color: "#fed7aa",
        date: getRelativeDate(-1),
        important: false
      },
      {
        id: "n3",
        title: "⚡ Leyes de Kirchhoff",
        content: "Ley de nodos: la suma de corrientes entrantes es igual a la suma de salientes.\nLey de mallas: la suma de caídas de tensión en una malla cerrada es cero.",
        course: "Ciencia y Tecnología",
        color: "#bbf7d0",
        date: getRelativeDate(-2),
        important: true
      },
      {
        id: "n4",
        title: "🎧 Podcasts para practicar inglés",
        content: "1. 6 Minute English (BBC)\n2. All Ears English Podcast\n3. TED Radio Hour para vocabulario académico y técnico.",
        course: "Inglés",
        color: "#bae6fd",
        date: getRelativeDate(-3),
        important: false
      }
    ],
    summaries: [
      {
        id: "sm1",
        course: "Matemática",
        topic: "Ecuaciones Diferenciales y Límites",
        date: getRelativeDate(0),
        summary: "Se estudió la noción intuitiva de límite y su formalización epsilon-delta. Vimos cómo evitar indeterminaciones del tipo 0/0 factorizando polinomios y aplicando conjugadas.",
        concepts: "Límite, Indeterminación, Factorización, Asíntota vertical y horizontal.",
        formulas: "lim x->a [f(x)] = L; Teorema del emparedado para funciones trigonométricas.",
        tasks: "Resolver la guía de 10 ejercicios prácticos."
      },
      {
        id: "sm2",
        course: "Comunicación",
        topic: "Estrategias de Argumentación Persuasiva",
        date: getRelativeDate(-1),
        summary: "Analizamos cómo formular argumentos de autoridad, de causa-efecto y analógicos. Se diferenció la opinión subjetiva del argumento sustentado en evidencia empírica.",
        concepts: "Premisa, Tesis, Contraargumento, Falacia lógica, Evidencia.",
        formulas: "Estructura: Afirmación + Razonamiento + Evidencia concreta.",
        tasks: "Escribir un párrafo modelo con cita APA."
      }
    ],
    grades: [
      { id: "g1", course: "Matemática", activity: "Práctica Calificada 01", score: 17, maxScore: 20, date: getRelativeDate(-10) },
      { id: "g2", course: "Matemática", activity: "Examen Parcial", score: 18, maxScore: 20, date: getRelativeDate(-3) },
      { id: "g3", course: "Comunicación", activity: "Ensayo Argumentativo", score: 19, maxScore: 20, date: getRelativeDate(-7) },
      { id: "g4", course: "Ciencia y Tecnología", activity: "Informe de Laboratorio 01", score: 16, maxScore: 20, date: getRelativeDate(-8) },
      { id: "g5", course: "Inglés", activity: "Speaking Presentation", score: 18, maxScore: 20, date: getRelativeDate(-4) },
      { id: "g6", course: "Ciencias Sociales", activity: "Debate Histórico", score: 17, maxScore: 20, date: getRelativeDate(-5) }
    ],
    habits: [
      { id: "h1", name: "Leer 20 minutos", icon: "📖", completed: true },
      { id: "h2", name: "Beber 2 litros de agua", icon: "💧", completed: false },
      { id: "h3", name: "Estudiar materias del día", icon: "✍️", completed: true },
      { id: "h4", name: "Hacer ejercicio / estiramiento", icon: "🏃", completed: false },
      { id: "h5", name: "Dormir 8 horas", icon: "🌙", completed: true },
      { id: "h6", name: "Preparar mochila y escritorio", icon: "🎒", completed: false }
    ]
  };

  // Helper to generate ISO relative dates formatted YYYY-MM-DD
  function getRelativeDate(daysOffset) {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    return d.toISOString().split('T')[0];
  }

  // --- APPLICATION STATE ---
  let state = {};

  // --- AUDIO SYNTHESIZER / MUSIC CONTROLLER ---
  let audioContext = null;
  let ambientNoiseNode = null;
  let ambientGainNode = null;
  let isPlayingMusic = false;
  let currentAmbientSound = 'none';

  // --- STUDY TIMER STATE ---
  let timerInterval = null;
  let timerSeconds = 25 * 60; // default 25 min pomodoro
  let isTimerRunning = false;

  // --- INITIALIZATION ---
  function initializeApp() {
    loadData();
    applyThemeAndVariant();
    setupClockAndGreeting();
    renderAllViews();
    setupEventListeners();
    setupNavigationAndScroll();
    setupIntersectionObserver();
    setupCalendar(new Date().getFullYear(), new Date().getMonth());
  }

  // --- LOCALSTORAGE LOAD & SAVE ---
  function loadData() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        state = JSON.parse(stored);
        // Ensure new properties exist if schema updated
        if (!state.student) state.student = { ...DEFAULT_STATE.student };
        if (!state.courses || state.courses.length === 0) state.courses = [...DEFAULT_STATE.courses];
        if (!state.tasks) state.tasks = [...DEFAULT_STATE.tasks];
        if (!state.exams) state.exams = [...DEFAULT_STATE.exams];
        if (!state.schedule) state.schedule = [...DEFAULT_STATE.schedule];
        if (!state.notes) state.notes = [...DEFAULT_STATE.notes];
        if (!state.summaries) state.summaries = [...DEFAULT_STATE.summaries];
        if (!state.grades) state.grades = [...DEFAULT_STATE.grades];
        if (!state.habits) state.habits = [...DEFAULT_STATE.habits];
        if (!state.progress) state.progress = { ...DEFAULT_STATE.progress };
      } else {
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        saveData(false);
      }
    } catch (e) {
      console.error("Error loading localStorage, using defaults:", e);
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveData(notify = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (notify) {
        updateDashboardStats();
      }
    } catch (e) {
      console.error("Error saving data:", e);
      showToast("Error al guardar en almacenamiento local", "⚠️");
    }
  }

  // --- THEME & VARIANT ---
  function applyThemeAndVariant() {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.theme || 'light');
    root.setAttribute('data-variant', state.variant || 'colorida');

    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = state.theme === 'dark' ? '☀️' : '🌙';
      themeToggleBtn.setAttribute('title', state.theme === 'dark' ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro');
    }

    if (state.animations === false) {
      document.body.classList.add('no-animations');
    } else {
      document.body.classList.remove('no-animations');
    }

    // Settings sync
    const themeSelect = document.getElementById('settingTheme');
    if (themeSelect) themeSelect.value = state.theme;

    const animCheck = document.getElementById('settingAnimations');
    if (animCheck) animCheck.checked = state.animations !== false;

    const studentNameInput = document.getElementById('settingStudentName');
    if (studentNameInput) studentNameInput.value = state.student.name || 'Estudiante';

    const studentRoleInput = document.getElementById('settingStudentRole');
    if (studentRoleInput) studentRoleInput.value = state.student.role || 'Desarrollo de Software';

    // Variant buttons sync
    document.querySelectorAll('.variant-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.variant === state.variant);
    });
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveData(false);
    applyThemeAndVariant();
    showToast(`Modo ${state.theme === 'dark' ? 'Oscuro 🌙' : 'Claro ☀️'} activado`, "✨");
  }

  function setVisualVariant(variant) {
    state.variant = variant;
    saveData(false);
    applyThemeAndVariant();
    showToast(`Variante visual ${variant === 'colorida' ? 'Colorida 🎨' : 'Minimalista 🤍'} activada`, "✨");
  }

  // --- CLOCK, GREETING & MOTIVATION ---
  function setupClockAndGreeting() {
    function update() {
      const now = new Date();
      const hours = now.getHours();
      let greeting = "¡Buenos días";
      let icon = "☀️";

      if (hours >= 12 && hours < 19) {
        greeting = "¡Buenas tardes";
        icon = "🌤️";
      } else if (hours >= 19 || hours < 5) {
        greeting = "¡Buenas noches";
        icon = "🌙";
      }

      const greetingEl = document.getElementById('dynamicGreeting');
      if (greetingEl) {
        const studentName = state.student?.name || "Estudiante";
        greetingEl.innerHTML = `${greeting}, <span class="highlight-text">${studentName}</span>! ${icon}`;
      }

      // Date header formatting in Spanish
      const dateEl = document.getElementById('currentDateText');
      if (dateEl) {
        const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
        const dateStr = now.toLocaleDateString('es-ES', options);
        dateEl.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
      }

      // Live clock
      const clockEl = document.getElementById('liveClock');
      if (clockEl) {
        clockEl.textContent = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }

      // Sidebar student details
      const sidebarName = document.getElementById('sidebarUserName');
      if (sidebarName) sidebarName.textContent = state.student?.name || "Estudiante";
      const sidebarRole = document.getElementById('sidebarUserRole');
      if (sidebarRole) sidebarRole.textContent = state.student?.role || "Desarrollo de Software";
      const sidebarAvatar = document.getElementById('sidebarAvatarLetter');
      if (sidebarAvatar) {
        const initial = (state.student?.name || "E").trim().charAt(0).toUpperCase();
        sidebarAvatar.textContent = initial || "E";
      }
    }

    update();
    setInterval(update, 1000);
    renderRandomQuote();
  }

  function renderRandomQuote() {
    const quoteEl = document.getElementById('motivationalQuote');
    const authorEl = document.getElementById('quoteAuthor');
    if (quoteEl && authorEl) {
      const random = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      quoteEl.textContent = `"${random.text}"`;
      authorEl.textContent = `— ${random.author}`;
    }
  }

  // --- RENDER ALL VIEWS ---
  function renderAllViews() {
    renderDashboardStats();
    renderTasks('all');
    renderUpcomingTasks();
    renderSchedule('all');
    renderCourses();
    renderExams();
    renderNotes('');
    renderSummaries();
    renderGrades();
    renderHabits();
    renderProgressCounters();
    populateCourseSelects();
  }

  // Populate dynamic select dropdowns across all modals
  function populateCourseSelects() {
    const selectIds = ['taskCourseSelect', 'examCourseSelect', 'scheduleCourseSelect', 'noteCourseSelect', 'summaryCourseSelect', 'gradeCourseSelect'];
    selectIds.forEach(id => {
      const select = document.getElementById(id);
      if (!select) return;
      const currentVal = select.value;
      select.innerHTML = '<option value="">Selecciona un curso...</option>';
      state.courses.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.name;
        opt.textContent = `${c.icon || '📚'} ${c.name}`;
        select.appendChild(opt);
      });
      if (currentVal) select.value = currentVal;
    });
  }

  // ==========================================================================
  // VIEW: DASHBOARD STATS
  // ==========================================================================
  function renderDashboardStats() {
    updateDashboardStats();
  }

  function updateDashboardStats() {
    // 1. Pending tasks count
    const pendingTasks = state.tasks.filter(t => !t.completed).length;
    const totalTasks = state.tasks.length;
    const statPendingTasks = document.getElementById('statPendingTasks');
    if (statPendingTasks) statPendingTasks.textContent = pendingTasks;

    // 2. Next exam countdown
    const todayStr = getRelativeDate(0);
    const futureExams = state.exams
      .filter(e => e.date >= todayStr)
      .sort((a, b) => a.date.localeCompare(b.date));

    const statNextExam = document.getElementById('statNextExam');
    if (statNextExam) {
      if (futureExams.length > 0) {
        const days = getDaysDifference(todayStr, futureExams[0].date);
        statNextExam.textContent = days === 0 ? "¡Hoy!" : days === 1 ? "Mañana" : `${days} días`;
      } else {
        statNextExam.textContent = "Sin exámenes";
      }
    }

    // 3. GPA / Promedio General
    const statGPA = document.getElementById('statGPA');
    const calculatedGPA = calculateOverallGPA();
    if (statGPA) statGPA.textContent = calculatedGPA > 0 ? calculatedGPA.toFixed(1) : "—";

    // 4. Cursos count
    const statCoursesCount = document.getElementById('statCoursesCount');
    if (statCoursesCount) statCoursesCount.textContent = state.courses.length;

    // 5. Weekly progress %
    const statProgressWeekly = document.getElementById('statProgressWeekly');
    const taskPercent = totalTasks > 0 ? Math.round(((totalTasks - pendingTasks) / totalTasks) * 100) : 100;
    if (statProgressWeekly) statProgressWeekly.textContent = `${taskPercent}%`;

    // 6. Habits completed
    const completedHabits = state.habits.filter(h => h.completed).length;
    const statHabitsToday = document.getElementById('statHabitsToday');
    if (statHabitsToday) statHabitsToday.textContent = `${completedHabits}/${state.habits.length}`;

    // Hero overview dynamic badge
    const heroStatusText = document.getElementById('heroStatusText');
    if (heroStatusText) {
      heroStatusText.innerHTML = `<span class="pulse-dot"></span> Hoy tienes <strong>${pendingTasks} tareas pendientes</strong> y <strong>${futureExams.length} exámenes próximos</strong>.`;
    }

    // Notification bell counter
    updateNotificationBadges(pendingTasks, futureExams.length);
  }

  function getDaysDifference(date1Str, date2Str) {
    const d1 = new Date(date1Str);
    const d2 = new Date(date2Str);
    const diffTime = d2 - d1;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  function calculateOverallGPA() {
    if (!state.grades || state.grades.length === 0) return 0;
    const sum = state.grades.reduce((acc, curr) => acc + parseFloat(curr.score || 0), 0);
    return sum / state.grades.length;
  }

  function updateNotificationBadges(pendingCount, examsCount) {
    const badge = document.getElementById('notifBadge');
    const list = document.getElementById('notificationsList');
    const totalAlerts = (pendingCount > 0 ? 1 : 0) + (examsCount > 0 ? 1 : 0);

    if (badge) {
      if (totalAlerts > 0) {
        badge.style.display = 'flex';
        badge.textContent = totalAlerts;
      } else {
        badge.style.display = 'none';
      }
    }

    if (list) {
      let itemsHtml = '';
      if (pendingCount > 0) {
        itemsHtml += `
          <div class="panel-item">
            <span class="panel-item-icon">📋</span>
            <div class="panel-item-content">
              <div class="panel-item-text">Tienes ${pendingCount} tareas pendientes por completar hoy.</div>
              <div class="panel-item-time">Recordatorio automático</div>
            </div>
          </div>
        `;
      }
      if (examsCount > 0) {
        itemsHtml += `
          <div class="panel-item">
            <span class="panel-item-icon">🧪</span>
            <div class="panel-item-content">
              <div class="panel-item-text">Tienes ${examsCount} examen(es) programados en tu calendario.</div>
              <div class="panel-item-time">Revisa el temario</div>
            </div>
          </div>
        `;
      }
      if (!itemsHtml) {
        itemsHtml = `
          <div style="padding: 24px; text-align: center; color: var(--text-muted); font-size: 0.85rem;">
            🎉 ¡Estás al día! No tienes notificaciones pendientes.
          </div>
        `;
      }
      list.innerHTML = itemsHtml;
    }
  }

  // ==========================================================================
  // VIEW: TAREAS DE HOY & PRÓXIMAS TAREAS
  // ==========================================================================
  let currentTaskFilter = 'all';

  function renderTasks(filter = currentTaskFilter) {
    currentTaskFilter = filter;
    const container = document.getElementById('tasksContainer');
    if (!container) return;

    let filtered = [...state.tasks];
    if (filter === 'pending') {
      filtered = filtered.filter(t => !t.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(t => t.completed);
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">🎉</span>
          <div class="empty-title">¡Todo al día!</div>
          <div class="empty-desc">No hay tareas pendientes en esta categoría. ¡Buen trabajo!</div>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(task => {
      const priorityClass = task.priority === 'high' ? 'priority-high' : task.priority === 'medium' ? 'priority-medium' : 'priority-low';
      const priorityLabel = task.priority === 'high' ? '🔴 Alta' : task.priority === 'medium' ? '🟡 Media' : '🟢 Baja';

      return `
        <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
          <label class="custom-checkbox" title="Marcar como completada">
            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="StudentFlow.toggleTask('${task.id}')">
            <span class="checkmark"></span>
          </label>
          <div class="task-content">
            <span class="task-title">${escapeHTML(task.title)}</span>
            <div class="task-meta">
              <span class="task-course-badge">${escapeHTML(task.course)}</span>
              <span>⏰ ${task.dueTime || 'Todo el día'}</span>
              <span>📅 ${task.dueDate}</span>
              <span class="priority-badge ${priorityClass}">${priorityLabel}</span>
            </div>
          </div>
          <div class="task-actions">
            <button class="task-action-btn" onclick="StudentFlow.editTaskModal('${task.id}')" title="Editar tarea">✏️</button>
            <button class="task-action-btn delete" onclick="StudentFlow.deleteTask('${task.id}')" title="Eliminar tarea">🗑️</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderUpcomingTasks() {
    const container = document.getElementById('upcomingTasksContainer');
    if (!container) return;

    const todayStr = getRelativeDate(0);
    // Sort upcoming tasks chronologically
    const sorted = [...state.tasks]
      .filter(t => !t.completed)
      .sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''));

    if (sorted.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="padding: 20px;">
          <span class="empty-icon">✨</span>
          <div class="empty-title">Sin tareas pendientes</div>
          <div class="empty-desc">No tienes tareas pendientes para los próximos días.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = sorted.slice(0, 5).map(task => {
      const diff = getDaysDifference(todayStr, task.dueDate);
      let daysTag = '';
      if (diff < 0) {
        daysTag = `<span class="upcoming-days-tag tag-urgent">⚠️ Vencida</span>`;
      } else if (diff === 0) {
        daysTag = `<span class="upcoming-days-tag tag-urgent">Hoy</span>`;
      } else if (diff === 1) {
        daysTag = `<span class="upcoming-days-tag tag-near">Mañana</span>`;
      } else {
        daysTag = `<span class="upcoming-days-tag tag-far">En ${diff} días</span>`;
      }

      return `
        <div class="upcoming-task-card">
          <div>
            <div style="font-weight: 700; font-size: 0.88rem; color: var(--text-primary);">${escapeHTML(task.title)}</div>
            <div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 3px;">
              📚 ${escapeHTML(task.course)} • 📅 ${task.dueDate}
            </div>
          </div>
          ${daysTag}
        </div>
      `;
    }).join('');
  }

  function toggleTask(id) {
    const task = state.tasks.find(t => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    saveData();
    renderTasks();
    renderUpcomingTasks();

    if (task.completed) {
      showToast("Tarea completada 🎉", "✅");
      if (window.StudentFlowGamification) {
        window.StudentFlowGamification.addXP(30, 'Tarea Completada');
        window.StudentFlowGamification.unlockBadge('first_task');
      }
      // Check if all tasks are completed to trigger celebration!
      const pending = state.tasks.filter(t => !t.completed).length;
      if (pending === 0 && state.tasks.length > 0) {
        triggerCelebration("¡Completaste todas tus tareas de hoy! Eres increíble.");
      }
    }
  }

  function saveTask(formData) {
    if (formData.id) {
      const idx = state.tasks.findIndex(t => t.id === formData.id);
      if (idx !== -1) {
        state.tasks[idx] = { ...state.tasks[idx], ...formData };
        showToast("Tarea actualizada correctamente", "📝");
      }
    } else {
      const newTask = {
        id: 't_' + Date.now(),
        ...formData,
        completed: false
      };
      state.tasks.unshift(newTask);
      showToast("Nueva tarea creada", "✅");
    }
    saveData();
    renderTasks();
    renderUpcomingTasks();
    closeModal('taskModal');
  }

  function deleteTask(id) {
    if (confirm("¿Seguro que deseas eliminar esta tarea?")) {
      state.tasks = state.tasks.filter(t => t.id !== id);
      saveData();
      renderTasks();
      renderUpcomingTasks();
      showToast("Tarea eliminada", "🗑️");
    }
  }

  // ==========================================================================
  // VIEW: PRÓXIMOS EXÁMENES
  // ==========================================================================
  function renderExams() {
    const container = document.getElementById('examsContainer');
    if (!container) return;

    const todayStr = getRelativeDate(0);
    const sorted = [...state.exams].sort((a, b) => a.date.localeCompare(b.date));

    if (sorted.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <span class="empty-icon">🧪</span>
          <div class="empty-title">No hay exámenes programados</div>
          <div class="empty-desc">Presiona "+ Nuevo examen" para registrar tu próxima evaluación.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = sorted.map(exam => {
      const diff = getDaysDifference(todayStr, exam.date);
      let countdownText = "";
      if (diff < 0) countdownText = "Evaluado";
      else if (diff === 0) countdownText = "¡Es hoy!";
      else if (diff === 1) countdownText = "¡Mañana!";
      else countdownText = `⏳ Faltan ${diff} días`;

      const courseObj = state.courses.find(c => c.name === exam.course);
      const courseColor = courseObj ? courseObj.color : 'var(--primary)';

      return `
        <div class="card exam-card">
          <div class="exam-card-top">
            <span class="exam-course-badge" style="background: ${courseColor}20; color: ${courseColor};">
              ${escapeHTML(exam.course)}
            </span>
            <span class="exam-countdown-badge">${countdownText}</span>
          </div>
          <h4 class="exam-title">${escapeHTML(exam.topic)}</h4>
          <p class="exam-description">${escapeHTML(exam.description || 'Sin detalles adicionales.')}</p>
          <div class="exam-meta-row">
            <span>📅 ${exam.date}</span>
            <span>⏰ ${exam.time || 'Por definir'}</span>
            <div class="exam-actions">
              <button class="task-action-btn" onclick="StudentFlow.editExamModal('${exam.id}')" title="Editar">✏️</button>
              <button class="task-action-btn delete" onclick="StudentFlow.deleteExam('${exam.id}')" title="Eliminar">🗑️</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function saveExam(formData) {
    if (formData.id) {
      const idx = state.exams.findIndex(e => e.id === formData.id);
      if (idx !== -1) {
        state.exams[idx] = { ...state.exams[idx], ...formData };
        showToast("Examen actualizado", "🧪");
      }
    } else {
      const newExam = {
        id: 'e_' + Date.now(),
        ...formData
      };
      state.exams.push(newExam);
      showToast("Nuevo examen programado", "📅");
    }
    saveData();
    renderExams();
    closeModal('examModal');
  }

  function deleteExam(id) {
    if (confirm("¿Deseas eliminar este examen?")) {
      state.exams = state.exams.filter(e => e.id !== id);
      saveData();
      renderExams();
      showToast("Examen eliminado", "🗑️");
    }
  }

  // ==========================================================================
  // VIEW: MIS CURSOS & DETALLE DE CURSO
  // ==========================================================================
  function renderCourses() {
    const container = document.getElementById('coursesContainer');
    if (!container) return;

    if (state.courses.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <span class="empty-icon">📚</span>
          <div class="empty-title">No hay cursos registrados</div>
          <div class="empty-desc">Comienza agregando tu primer curso académico.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = state.courses.map(course => {
      // Calculate pending tasks and course GPA
      const coursePendingTasks = state.tasks.filter(t => t.course === course.name && !t.completed).length;
      const courseGrades = state.grades.filter(g => g.course === course.name);
      const avg = courseGrades.length > 0
        ? (courseGrades.reduce((a, b) => a + parseFloat(b.score), 0) / courseGrades.length).toFixed(1)
        : '—';
      const lastGrade = courseGrades.length > 0 ? courseGrades[courseGrades.length - 1].score : '—';
      const progressPercent = Math.min(100, Math.round((courseGrades.length > 0 ? (avg / 20) * 100 : 75)));

      return `
        <div class="card course-card">
          <div class="course-color-strip" style="background: ${course.color};"></div>
          <div class="course-card-header">
            <div class="course-icon-wrap" style="background: ${course.color}22; color: ${course.color};">
              ${course.icon || '📚'}
            </div>
            <button class="btn btn-outline btn-sm" onclick="StudentFlow.openCourseDetail('${course.id}')">
              Ver curso →
            </button>
          </div>
          <div>
            <h3 class="course-name">${escapeHTML(course.name)}</h3>
            <div class="course-meta-details" style="margin-top: 6px;">
              <div class="course-meta-item"><span>👨‍🏫</span> ${escapeHTML(course.teacher || 'Docente')}</div>
              <div class="course-meta-item"><span>🏛️</span> ${escapeHTML(course.classroom || 'Aula')}</div>
              <div class="course-meta-item"><span>⏰</span> ${escapeHTML(course.schedule || 'Horario variable')}</div>
            </div>
          </div>
          <div class="course-metrics-row">
            <div class="course-metric">
              <span class="metric-label">Promedio</span>
              <span class="metric-val" style="color: ${course.color};">${avg}</span>
            </div>
            <div class="course-metric">
              <span class="metric-label">Última nota</span>
              <span class="metric-val">${lastGrade}</span>
            </div>
          </div>
          <div class="course-progress-wrap">
            <div class="progress-header">
              <span>Rendimiento del curso</span>
              <span>${progressPercent}%</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" style="width: ${progressPercent}%; background: ${course.color};"></div>
            </div>
          </div>
          <div class="course-card-actions">
            <span style="font-size: 0.74rem; color: var(--text-muted);">
              📋 ${coursePendingTasks} tareas pendientes
            </span>
            <div style="display: flex; gap: 4px;">
              <button class="task-action-btn" onclick="StudentFlow.editCourseModal('${course.id}')" title="Editar">✏️</button>
              <button class="task-action-btn delete" onclick="StudentFlow.deleteCourse('${course.id}')" title="Eliminar">🗑️</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function saveCourse(formData) {
    if (formData.id) {
      const idx = state.courses.findIndex(c => c.id === formData.id);
      if (idx !== -1) {
        state.courses[idx] = { ...state.courses[idx], ...formData };
        showToast("Curso actualizado", "📚");
      }
    } else {
      const newCourse = {
        id: 'c_' + Date.now(),
        ...formData,
        whatLearning: '',
        keyTopics: '',
        notes: '',
        goals: '',
        observations: ''
      };
      state.courses.push(newCourse);
      showToast("Nuevo curso añadido", "✨");
    }
    saveData();
    renderCourses();
    populateCourseSelects();
    closeModal('courseModal');
  }

  function deleteCourse(id) {
    const course = state.courses.find(c => c.id === id);
    if (!course) return;
    if (confirm(`¿Seguro que deseas eliminar el curso "${course.name}"?`)) {
      state.courses = state.courses.filter(c => c.id !== id);
      saveData();
      renderCourses();
      populateCourseSelects();
      showToast("Curso eliminado", "🗑️");
    }
  }

  function openCourseDetail(courseId) {
    const course = state.courses.find(c => c.id === courseId);
    if (!course) return;

    const modal = document.getElementById('courseDetailModal');
    if (!modal) return;

    document.getElementById('detailCourseTitle').textContent = `${course.icon || '📚'} ${course.name}`;
    document.getElementById('detailCourseTeacher').textContent = course.teacher || 'No especificado';
    document.getElementById('detailCourseClassroom').textContent = course.classroom || 'No especificada';
    document.getElementById('detailCourseSchedule').textContent = course.schedule || 'Sin horario fijo';
    document.getElementById('detailCourseDesc').textContent = course.description || 'Sin descripción';

    // Editable fields
    document.getElementById('detailWhatLearning').value = course.whatLearning || '';
    document.getElementById('detailKeyTopics').value = course.keyTopics || '';
    document.getElementById('detailNotes').value = course.notes || '';
    document.getElementById('detailGoals').value = course.goals || '';
    document.getElementById('detailObservations').value = course.observations || '';

    // Linked items
    const linkedTasks = state.tasks.filter(t => t.course === course.name);
    const linkedExams = state.exams.filter(e => e.course === course.name);
    const linkedGrades = state.grades.filter(g => g.course === course.name);

    document.getElementById('detailCourseTasksCount').textContent = linkedTasks.length;
    document.getElementById('detailCourseExamsCount').textContent = linkedExams.length;
    document.getElementById('detailCourseGradesCount').textContent = linkedGrades.length;

    modal.dataset.courseId = courseId;
    openModal('courseDetailModal');
  }

  function saveCourseDetailNotes() {
    const modal = document.getElementById('courseDetailModal');
    const courseId = modal.dataset.courseId;
    const course = state.courses.find(c => c.id === courseId);
    if (!course) return;

    course.whatLearning = document.getElementById('detailWhatLearning').value;
    course.keyTopics = document.getElementById('detailKeyTopics').value;
    course.notes = document.getElementById('detailNotes').value;
    course.goals = document.getElementById('detailGoals').value;
    course.observations = document.getElementById('detailObservations').value;

    saveData();
    showToast("Información del curso guardada correctamente", "💾");
    closeModal('courseDetailModal');
  }

  // ==========================================================================
  // VIEW: HORARIO SEMANAL
  // ==========================================================================
  let currentScheduleDay = 'all';

  function renderSchedule(filterDay = currentScheduleDay) {
    currentScheduleDay = filterDay;
    const container = document.getElementById('scheduleGrid');
    if (!container) return;

    const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    const timeSlots = [
      { start: "08:00", end: "09:30" },
      { start: "10:00", end: "11:30" },
      { start: "11:30", end: "13:00" },
      { start: "14:00", end: "15:30" },
      { start: "15:30", end: "17:00" }
    ];

    // Build grid headers
    let gridHtml = `
      <div class="schedule-header-cell">Hora</div>
      ${days.map(d => `<div class="schedule-header-cell">${d}</div>`).join('')}
    `;

    // Build rows
    timeSlots.forEach(slot => {
      gridHtml += `<div class="schedule-time-cell">${slot.start}<br>${slot.end}</div>`;
      days.forEach(day => {
        // Find if any class matches this day & slot
        const items = state.schedule.filter(s => s.day === day && s.startTime <= slot.start && s.endTime >= slot.end);
        let slotContent = '';
        if (items.length > 0) {
          slotContent = items.map(item => `
            <div class="schedule-item-card" style="background: ${item.color || 'var(--primary)'};">
              <div class="schedule-item-title">
                <span>${escapeHTML(item.course)}</span>
              </div>
              <div class="schedule-item-meta">
                <span>📍 ${escapeHTML(item.classroom || 'Aula')}</span>
              </div>
              <div class="schedule-item-meta">
                <span>👨‍🏫 ${escapeHTML(item.teacher || '')}</span>
              </div>
              <div class="schedule-item-actions">
                <button class="schedule-del-btn" onclick="StudentFlow.deleteScheduleItem('${item.id}')" title="Eliminar clase">✕</button>
              </div>
            </div>
          `).join('');
        }
        gridHtml += `<div class="schedule-slot-cell">${slotContent}</div>`;
      });
    });

    container.innerHTML = gridHtml;
  }

  function saveScheduleItem(formData) {
    const newItem = {
      id: 's_' + Date.now(),
      ...formData
    };
    state.schedule.push(newItem);
    saveData();
    renderSchedule();
    closeModal('scheduleModal');
    showToast("Clase añadida al horario", "📅");
  }

  function deleteScheduleItem(id) {
    if (confirm("¿Eliminar esta clase del horario?")) {
      state.schedule = state.schedule.filter(s => s.id !== id);
      saveData();
      renderSchedule();
      showToast("Clase eliminada del horario", "🗑️");
    }
  }

  // ==========================================================================
  // VIEW: NOTAS RÁPIDAS
  // ==========================================================================
  function renderNotes(searchQuery = '') {
    const container = document.getElementById('notesContainer');
    if (!container) return;

    let filtered = [...state.notes];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(n =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        (n.course && n.course.toLowerCase().includes(q))
      );
    }

    // Sort: important notes first
    filtered.sort((a, b) => (b.important ? 1 : 0) - (a.important ? 1 : 0));

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <span class="empty-icon">📝</span>
          <div class="empty-title">No hay notas que mostrar</div>
          <div class="empty-desc">Crea tu primera nota rápida con ideas, fórmulas o recordatorios.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(note => `
      <div class="note-card" style="background-color: ${note.color || '#fef08a'};">
        <span class="note-pin-badge" onclick="StudentFlow.toggleNoteImportant('${note.id}')" title="${note.important ? 'Desmarcar importante' : 'Marcar como importante'}">
          ${note.important ? '⭐' : '☆'}
        </span>
        <span class="note-course-tag">${escapeHTML(note.course || 'General')}</span>
        <h4 class="note-title">${escapeHTML(note.title)}</h4>
        <div class="note-content">${escapeHTML(note.content)}</div>
        <div class="note-footer">
          <span>📅 ${note.date || ''}</span>
          <div class="note-actions">
            <button class="note-action-btn" onclick="StudentFlow.editNoteModal('${note.id}')" title="Editar">✏️</button>
            <button class="note-action-btn" onclick="StudentFlow.deleteNote('${note.id}')" title="Eliminar">🗑️</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function saveNote(formData) {
    if (formData.id) {
      const idx = state.notes.findIndex(n => n.id === formData.id);
      if (idx !== -1) {
        state.notes[idx] = { ...state.notes[idx], ...formData };
        showToast("Nota actualizada", "📝");
      }
    } else {
      const newNote = {
        id: 'n_' + Date.now(),
        ...formData,
        date: getRelativeDate(0),
        important: false
      };
      state.notes.unshift(newNote);
      showToast("Nueva nota guardada", "💡");
    }
    saveData();
    renderNotes();
    closeModal('noteModal');
  }

  function toggleNoteImportant(id) {
    const note = state.notes.find(n => n.id === id);
    if (!note) return;
    note.important = !note.important;
    saveData();
    renderNotes();
  }

  function deleteNote(id) {
    if (confirm("¿Deseas eliminar esta nota?")) {
      state.notes = state.notes.filter(n => n.id !== id);
      saveData();
      renderNotes();
      showToast("Nota eliminada", "🗑️");
    }
  }

  // ==========================================================================
  // VIEW: RESUMEN DE CLASE
  // ==========================================================================
  function renderSummaries() {
    const container = document.getElementById('summariesContainer');
    if (!container) return;

    if (state.summaries.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <span class="empty-icon">🧠</span>
          <div class="empty-title">Aún no hay resúmenes de clase</div>
          <div class="empty-desc">Registra los temas clave, fórmulas y conceptos aprendidos en cada sesión.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = state.summaries.map(s => `
      <div class="card summary-card">
        <div class="summary-card-header">
          <div>
            <span class="task-course-badge" style="margin-bottom: 6px; display: inline-block;">${escapeHTML(s.course)}</span>
            <h4 class="summary-topic">${escapeHTML(s.topic)}</h4>
          </div>
          <div style="display: flex; gap: 4px;">
            <button class="task-action-btn" onclick="StudentFlow.editSummaryModal('${s.id}')" title="Editar">✏️</button>
            <button class="task-action-btn delete" onclick="StudentFlow.deleteSummary('${s.id}')" title="Eliminar">🗑️</button>
          </div>
        </div>
        <div class="summary-section-block">
          <span class="summary-section-title">Resumen de la clase</span>
          <p class="summary-section-text">${escapeHTML(s.summary)}</p>
        </div>
        ${s.concepts ? `
          <div class="summary-section-block">
            <span class="summary-section-title">Conceptos Importantes</span>
            <p class="summary-section-text">${escapeHTML(s.concepts)}</p>
          </div>
        ` : ''}
        ${s.formulas ? `
          <div class="summary-section-block">
            <span class="summary-section-title">Fórmulas / Apuntes Clave</span>
            <p class="summary-section-text" style="font-family: monospace; background: var(--bg-input); padding: 6px 10px; border-radius: var(--radius-xs);">${escapeHTML(s.formulas)}</p>
          </div>
        ` : ''}
        <div style="font-size: 0.74rem; color: var(--text-muted); border-top: 1px solid var(--border-color); padding-top: 10px; display: flex; justify-content: space-between;">
          <span>📅 ${s.date}</span>
          <span>📋 ${s.tasks ? escapeHTML(s.tasks) : 'Sin tareas pendientes'}</span>
        </div>
      </div>
    `).join('');
  }

  function saveSummary(formData) {
    if (formData.id) {
      const idx = state.summaries.findIndex(s => s.id === formData.id);
      if (idx !== -1) {
        state.summaries[idx] = { ...state.summaries[idx], ...formData };
        showToast("Resumen actualizado", "🧠");
      }
    } else {
      const newSummary = {
        id: 'sm_' + Date.now(),
        ...formData
      };
      state.summaries.unshift(newSummary);
      showToast("Nuevo resumen guardado", "✨");
    }
    saveData();
    renderSummaries();
    closeModal('summaryModal');
  }

  function deleteSummary(id) {
    if (confirm("¿Deseas eliminar este resumen?")) {
      state.summaries = state.summaries.filter(s => s.id !== id);
      saveData();
      renderSummaries();
      showToast("Resumen eliminado", "🗑️");
    }
  }

  // ==========================================================================
  // VIEW: CALIFICACIONES Y PROMEDIOS
  // ==========================================================================
  function renderGrades() {
    const list = document.getElementById('gradesListContainer');
    const overallGpaEl = document.getElementById('overallGpaDisplay');
    const gpaStatusEl = document.getElementById('gpaStatusBadge');
    if (!list) return;

    const gpa = calculateOverallGPA();
    if (overallGpaEl) overallGpaEl.textContent = gpa > 0 ? gpa.toFixed(1) : '—';
    if (gpaStatusEl) {
      if (gpa >= 17) {
        gpaStatusEl.textContent = '🌟 Rendimiento Excelente';
        gpaStatusEl.className = 'gpa-status-badge score-excellent';
      } else if (gpa >= 14) {
        gpaStatusEl.textContent = '👍 Buen Rendimiento';
        gpaStatusEl.className = 'gpa-status-badge score-good';
      } else if (gpa >= 11) {
        gpaStatusEl.textContent = '⚠️ Rendimiento Regular';
        gpaStatusEl.className = 'gpa-status-badge score-regular';
      } else {
        gpaStatusEl.textContent = '🚨 En Riesgo Académico';
        gpaStatusEl.className = 'gpa-status-badge score-low';
      }
    }

    if (state.grades.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">📊</span>
          <div class="empty-title">Sin notas registradas</div>
          <div class="empty-desc">Registra tus calificaciones para ver tu promedio en tiempo real.</div>
        </div>
      `;
      return;
    }

    list.innerHTML = state.grades.map(g => {
      const score = parseFloat(g.score);
      const scoreClass = score >= 17 ? 'score-excellent' : score >= 14 ? 'score-good' : score >= 11 ? 'score-regular' : 'score-low';

      return `
        <div class="grade-row-item">
          <div class="grade-course-info">
            <span class="grade-course-name">${escapeHTML(g.course)}</span>
            <span class="grade-activity-name">${escapeHTML(g.activity)} • 📅 ${g.date}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <span class="grade-score-badge ${scoreClass}">${score} / 20</span>
            <button class="task-action-btn delete" onclick="StudentFlow.deleteGrade('${g.id}')" title="Eliminar nota">🗑️</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function saveGrade(formData) {
    const newGrade = {
      id: 'g_' + Date.now(),
      ...formData,
      score: parseFloat(formData.score) || 0,
      maxScore: 20
    };
    state.grades.unshift(newGrade);
    saveData();
    renderGrades();
    renderCourses(); // Updates course averages too!
    closeModal('gradeModal');
    showToast("Calificación registrada", "📊");
  }

  function deleteGrade(id) {
    if (confirm("¿Deseas eliminar esta calificación?")) {
      state.grades = state.grades.filter(g => g.id !== id);
      saveData();
      renderGrades();
      renderCourses();
      showToast("Calificación eliminada", "🗑️");
    }
  }

  // ==========================================================================
  // VIEW: MI PROGRESO & HÁBITOS
  // ==========================================================================
  function renderProgressCounters() {
    const pagesEl = document.getElementById('progressPagesCount');
    const waterEl = document.getElementById('progressWaterCount');
    const studyEl = document.getElementById('progressStudyCount');

    if (pagesEl) pagesEl.textContent = `${state.progress.pagesRead} pág.`;
    if (waterEl) waterEl.textContent = `${state.progress.waterGlasses} vasos`;
    if (studyEl) studyEl.textContent = `${state.progress.studyMinutes} min`;
  }

  function changeProgressCounter(metric, delta) {
    if (metric === 'pages') {
      state.progress.pagesRead = Math.max(0, (state.progress.pagesRead || 0) + delta);
    } else if (metric === 'water') {
      state.progress.waterGlasses = Math.max(0, (state.progress.waterGlasses || 0) + delta);
      if (state.progress.waterGlasses >= 8) {
        showToast("¡Meta de 8 vasos de agua alcanzada! 💧", "🎉");
      }
    } else if (metric === 'study') {
      state.progress.studyMinutes = Math.max(0, (state.progress.studyMinutes || 0) + delta);
    }
    saveData();
    renderProgressCounters();
  }

  // Study Timer (Pomodoro / Reloj de estudio)
  function toggleStudyTimer() {
    const btn = document.getElementById('studyTimerToggleBtn');
    if (isTimerRunning) {
      clearInterval(timerInterval);
      isTimerRunning = false;
      if (btn) btn.innerHTML = '▶ Iniciar';
      showToast("Temporizador pausado", "⏱️");
    } else {
      isTimerRunning = true;
      if (btn) btn.innerHTML = '⏸ Pausar';
      showToast("¡Sesión de estudio iniciada! Concentración a tope 🎯", "🔥");
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          isTimerRunning = false;
          if (btn) btn.innerHTML = '▶ Iniciar';
          state.progress.studyMinutes += 25;
          saveData();
          renderProgressCounters();
          triggerCelebration("¡Completaste tu sesión de estudio de 25 minutos!");
          if (window.StudentFlowGamification) {
            window.StudentFlowGamification.addXP(40, 'Sesión Pomodoro');
            window.StudentFlowGamification.unlockBadge('pomodoro_master');
          }
          window.dispatchEvent(new CustomEvent('studentflow:pomodoro-break'));
          timerSeconds = 25 * 60;
          updateTimerDisplay();
        }
      }, 1000);
    }
  }

  function resetStudyTimer() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    timerSeconds = 25 * 60;
    const btn = document.getElementById('studyTimerToggleBtn');
    if (btn) btn.innerHTML = '▶ Iniciar';
    updateTimerDisplay();
    showToast("Temporizador restablecido", "🔄");
  }

  function updateTimerDisplay() {
    const display = document.getElementById('studyTimerDisplay');
    if (!display) return;
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // Habits Tracker
  function renderHabits() {
    const list = document.getElementById('habitsListContainer');
    const ringPercent = document.getElementById('habitPercentDisplay');
    if (!list) return;

    const completed = state.habits.filter(h => h.completed).length;
    const total = state.habits.length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    if (ringPercent) ringPercent.textContent = `${percent}%`;

    list.innerHTML = state.habits.map(h => `
      <div class="habit-item ${h.completed ? 'completed' : ''}">
        <div class="habit-label">
          <label class="custom-checkbox">
            <input type="checkbox" ${h.completed ? 'checked' : ''} onchange="StudentFlow.toggleHabit('${h.id}')">
            <span class="checkmark"></span>
          </label>
          <span>${h.icon || '✨'} ${escapeHTML(h.name)}</span>
        </div>
        <span style="font-size: 0.78rem; font-weight: 700; color: ${h.completed ? 'var(--mint)' : 'var(--text-muted)'};">
          ${h.completed ? 'Completado' : 'Pendiente'}
        </span>
      </div>
    `).join('');
  }

  function toggleHabit(id) {
    const habit = state.habits.find(h => h.id === id);
    if (!habit) return;
    habit.completed = !habit.completed;
    saveData();
    renderHabits();

    if (habit.completed) {
      showToast(`Hábito cumplido: "${habit.name}"`, "💧");
      const allDone = state.habits.every(h => h.completed);
      if (window.StudentFlowGamification) {
        window.StudentFlowGamification.addXP(15, 'Hábito Cumplido');
        if (allDone) window.StudentFlowGamification.unlockBadge('hydration_hero');
      }
      if (allDone) {
        triggerCelebration("¡Completaste el 100% de tus hábitos saludables hoy! 🏆");
      }
    }
  }

  // ==========================================================================
  // VIEW: STUDY MUSIC PLAYER & WEB AUDIO BINAURAL / RELAX ENGINE
  // ==========================================================================
  const YOUTUBE_STREAMS = [
    { title: "Lofi Hip Hop Study Stream (24/7)", artist: "Lofi Girl", embedUrl: "https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1" },
    { title: "Deep Focus Ambient Study", artist: "Chillhop Music", embedUrl: "https://www.youtube.com/embed/5qap5aO4i9A?autoplay=1" },
    { title: "Mozart Classical Piano Study", artist: "Classical Focus", embedUrl: "https://www.youtube.com/embed/mIYzp5maRm8?autoplay=1" },
    { title: "Cozy Coffee Shop Beats", artist: "Coffee Lofi", embedUrl: "https://www.youtube.com/embed/7NOSDKb0HlU?autoplay=1" }
  ];

  let currentStreamIndex = 0;

  function initWebAudio() {
    if (!audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioContext = new AudioCtx();
      }
    }
    if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume();
    }
  }

  function playAmbientSound(type) {
    initWebAudio();
    stopAmbientSound();

    if (type === 'none') {
      currentAmbientSound = 'none';
      updatePlayerVisuals(false);
      return;
    }

    if (!audioContext) {
      showToast("Audio no disponible en este navegador", "⚠️");
      return;
    }

    currentAmbientSound = type;
    const bufferSize = audioContext.sampleRate * 2;
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    // Pink / Brown / White noise generation algorithm for calming nature/ambient sound
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'rain') {
        // Brown noise simulated rain
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
      } else if (type === 'binaural') {
        // Soft sine wave harmonic oscillation
        data[i] = Math.sin((i / audioContext.sampleRate) * 220 * Math.PI * 2) * 0.15;
      } else {
        // Soft pink noise
        data[i] = white * 0.12;
      }
    }

    ambientNoiseNode = audioContext.createBufferSource();
    ambientNoiseNode.buffer = buffer;
    ambientNoiseNode.loop = true;

    ambientGainNode = audioContext.createGain();
    const volumeSlider = document.getElementById('musicVolume');
    const vol = volumeSlider ? parseFloat(volumeSlider.value) : 0.5;
    ambientGainNode.gain.setValueAtTime(vol * 0.4, audioContext.currentTime);

    ambientNoiseNode.connect(ambientGainNode);
    ambientGainNode.connect(audioContext.destination);
    ambientNoiseNode.start();

    updatePlayerVisuals(true);
    showToast(`Reproduciendo sonido ambiental: ${type.toUpperCase()}`, "🎵");
  }

  function stopAmbientSound() {
    if (ambientNoiseNode) {
      try {
        ambientNoiseNode.stop();
        ambientNoiseNode.disconnect();
      } catch (e) {}
      ambientNoiseNode = null;
    }
  }

  function toggleMusicPlay() {
    const playBtn = document.getElementById('musicPlayToggleBtn');
    isPlayingMusic = !isPlayingMusic;

    if (isPlayingMusic) {
      if (currentAmbientSound === 'none') {
        playAmbientSound('rain'); // Start soothing rain sound by default
      } else {
        playAmbientSound(currentAmbientSound);
      }
      if (playBtn) playBtn.innerHTML = '⏸';
    } else {
      stopAmbientSound();
      updatePlayerVisuals(false);
      if (playBtn) playBtn.innerHTML = '▶';
    }
  }

  function setMusicVolume(val) {
    if (ambientGainNode && audioContext) {
      ambientGainNode.gain.setValueAtTime(parseFloat(val) * 0.4, audioContext.currentTime);
    }
  }

  function selectYouTubeStream(idx) {
    currentStreamIndex = idx;
    const stream = YOUTUBE_STREAMS[idx];
    const iframe = document.getElementById('studyMusicEmbedFrame');
    const trackNameEl = document.getElementById('playerTrackName');
    const trackArtistEl = document.getElementById('playerTrackArtist');

    if (iframe) iframe.src = stream.embedUrl;
    if (trackNameEl) trackNameEl.textContent = stream.title;
    if (trackArtistEl) trackArtistEl.textContent = stream.artist;

    updatePlayerVisuals(true);
    showToast(`Cargando stream: ${stream.title}`, "🎧");
  }

  function updatePlayerVisuals(isPlaying) {
    const vinylWrap = document.getElementById('vinylDiscWrap');
    const soundWaves = document.getElementById('playerSoundWaves');
    if (vinylWrap) vinylWrap.classList.toggle('spinning', isPlaying);
    if (soundWaves) soundWaves.classList.toggle('active', isPlaying);
  }

  // ==========================================================================
  // VIEW: CALENDARIO MENSUAL
  // ==========================================================================
  let calendarYear = new Date().getFullYear();
  let calendarMonth = new Date().getMonth();

  function setupCalendar(year, month) {
    calendarYear = year;
    calendarMonth = month;
    const titleEl = document.getElementById('calendarMonthTitle');
    const gridEl = document.getElementById('calendarDaysGrid');
    if (!gridEl) return;

    const monthNames = [
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    if (titleEl) titleEl.textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay(); // 0 is Sunday
    // Adjust so week starts on Monday (0: Mon, 6: Sun)
    const adjustedStart = (firstDay + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let gridHtml = '';
    // Empty cells before start of month
    for (let i = 0; i < adjustedStart; i++) {
      gridHtml += `<div class="calendar-day-cell" style="opacity: 0.3; pointer-events: none;"></div>`;
    }

    const todayDate = new Date();
    const isCurrentMonth = todayDate.getFullYear() === year && todayDate.getMonth() === month;

    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = isCurrentMonth && todayDate.getDate() === day;
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      // Check tasks & exams for this day
      const dayTasks = state.tasks.filter(t => t.dueDate === dateStr);
      const dayExams = state.exams.filter(e => e.date === dateStr);

      let dotsHtml = '';
      if (dayTasks.length > 0) {
        dotsHtml += `<span class="calendar-event-dot" style="background: var(--primary-light); color: var(--primary);">📋 ${dayTasks.length} tarea(s)</span>`;
      }
      if (dayExams.length > 0) {
        dotsHtml += `<span class="calendar-event-dot" style="background: var(--coral-light); color: var(--coral);">🧪 Examen</span>`;
      }

      gridHtml += `
        <div class="calendar-day-cell ${isToday ? 'today' : ''}" onclick="StudentFlow.showDayActivities('${dateStr}')">
          <span class="calendar-day-num">${day}</span>
          ${dotsHtml}
        </div>
      `;
    }

    gridEl.innerHTML = gridHtml;
  }

  function changeCalendarMonth(delta) {
    calendarMonth += delta;
    if (calendarMonth > 11) {
      calendarMonth = 0;
      calendarYear++;
    } else if (calendarMonth < 0) {
      calendarMonth = 11;
      calendarYear--;
    }
    setupCalendar(calendarYear, calendarMonth);
  }

  function showDayActivities(dateStr) {
    const tasks = state.tasks.filter(t => t.dueDate === dateStr);
    const exams = state.exams.filter(e => e.date === dateStr);

    let msg = `📅 Actividades para el ${dateStr}:\n`;
    if (tasks.length === 0 && exams.length === 0) {
      msg += "No tienes actividades registradas para este día.";
    } else {
      if (tasks.length > 0) {
        msg += `\n📋 Tareas (${tasks.length}):\n` + tasks.map(t => `• ${t.title} [${t.course}]`).join('\n');
      }
      if (exams.length > 0) {
        msg += `\n\n🧪 Exámenes (${exams.length}):\n` + exams.map(e => `• ${e.topic} [${e.course}] a las ${e.time}`).join('\n');
      }
    }
    alert(msg);
  }

  // ==========================================================================
  // GLOBAL SEARCH ENGINE
  // ==========================================================================
  function setupGlobalSearch() {
    const input = document.getElementById('globalSearchInput');
    const dropdown = document.getElementById('searchResultsDropdown');
    if (!input || !dropdown) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove('show');
        dropdown.innerHTML = '';
        return;
      }

      const matchCourses = state.courses.filter(c => c.name.toLowerCase().includes(q));
      const matchTasks = state.tasks.filter(t => t.title.toLowerCase().includes(q));
      const matchExams = state.exams.filter(e => e.topic.toLowerCase().includes(q) || e.course.toLowerCase().includes(q));
      const matchNotes = state.notes.filter(n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q));

      const totalMatches = matchCourses.length + matchTasks.length + matchExams.length + matchNotes.length;

      if (totalMatches === 0) {
        dropdown.innerHTML = `<div style="padding: 12px; font-size: 0.84rem; color: var(--text-muted); text-align: center;">No se encontraron resultados para "${escapeHTML(q)}"</div>`;
        dropdown.classList.add('show');
        return;
      }

      let html = '';
      if (matchCourses.length > 0) {
        html += `<div class="search-result-group"><div class="search-group-title">Cursos</div>`;
        html += matchCourses.map(c => `
          <div class="search-result-item" onclick="StudentFlow.navigateTo('#cursos'); StudentFlow.openCourseDetail('${c.id}');">
            <span>${c.icon || '📚'}</span>
            <div>
              <div class="search-item-title">${escapeHTML(c.name)}</div>
              <div class="search-item-sub">${escapeHTML(c.teacher || '')}</div>
            </div>
          </div>
        `).join('');
        html += `</div>`;
      }

      if (matchTasks.length > 0) {
        html += `<div class="search-result-group"><div class="search-group-title">Tareas</div>`;
        html += matchTasks.map(t => `
          <div class="search-result-item" onclick="StudentFlow.navigateTo('#tareas');">
            <span>📋</span>
            <div>
              <div class="search-item-title">${escapeHTML(t.title)}</div>
              <div class="search-item-sub">${escapeHTML(t.course)} • ${t.dueDate}</div>
            </div>
          </div>
        `).join('');
        html += `</div>`;
      }

      if (matchExams.length > 0) {
        html += `<div class="search-result-group"><div class="search-group-title">Exámenes</div>`;
        html += matchExams.map(e => `
          <div class="search-result-item" onclick="StudentFlow.navigateTo('#examenes');">
            <span>🧪</span>
            <div>
              <div class="search-item-title">${escapeHTML(e.topic)}</div>
              <div class="search-item-sub">${escapeHTML(e.course)} • 📅 ${e.date}</div>
            </div>
          </div>
        `).join('');
        html += `</div>`;
      }

      if (matchNotes.length > 0) {
        html += `<div class="search-result-group"><div class="search-group-title">Notas</div>`;
        html += matchNotes.map(n => `
          <div class="search-result-item" onclick="StudentFlow.navigateTo('#notas');">
            <span>💡</span>
            <div>
              <div class="search-item-title">${escapeHTML(n.title)}</div>
              <div class="search-item-sub">${escapeHTML(n.course || 'Nota rápida')}</div>
            </div>
          </div>
        `).join('');
        html += `</div>`;
      }

      dropdown.innerHTML = html;
      dropdown.classList.add('show');
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('show');
      }
    });
  }

  // ==========================================================================
  // NAVIGATION, DUAL INDEX & INTERSECTION OBSERVER
  // ==========================================================================
  function setupNavigationAndScroll() {
    // Back to top floating button
    const backToTopBtn = document.getElementById('backToTopBtn');
    const stickySubnav = document.getElementById('stickySubnav');
    const heroSection = document.getElementById('inicio');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;

      // 1. Show back to top button
      if (backToTopBtn) {
        if (scrollY > 400) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      }

      // 2. Dual Navigation - Sticky Subnav 2
      // Appears when user scrolls past the top hero section
      if (stickySubnav && heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        if (heroBottom < 100) {
          stickySubnav.classList.add('visible');
        } else {
          stickySubnav.classList.remove('visible');
        }
      }

      // Shrink top header slightly on scroll
      const header = document.querySelector('.top-header');
      if (header) {
        if (scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    }, { passive: true });

    // Smooth navigation click bindings for all internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId !== '#') {
          e.preventDefault();
          navigateTo(targetId);
          // Close mobile sidebar if open
          closeMobileSidebar();
        }
      });
    });
  }

  function navigateTo(targetSelector) {
    const targetEl = document.querySelector(targetSelector);
    if (!targetEl) return;
    targetEl.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  function setupIntersectionObserver() {
    const sections = document.querySelectorAll('section[id]');
    const sidebarLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const index1Links = document.querySelectorAll('.quick-index-nav .quick-index-link');
    const stickyLinks = document.querySelectorAll('.sticky-subnav .sticky-nav-item');

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = '#' + entry.target.id;

          // Update sidebar
          sidebarLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === currentId);
          });

          // Update Index 1
          index1Links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === currentId);
          });

          // Update Sticky Index 2
          stickyLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === currentId);
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }

  // Mobile drawer controls
  function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('mobile-open');
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.remove('mobile-open');
  }

  // ==========================================================================
  // CELEBRATION CONFETTI ENGINE (Native Canvas Physics)
  // ==========================================================================
  function triggerCelebration(message = "¡Felicidades!") {
    showToast(message, "🎉");
    const canvas = document.getElementById('celebrationCanvas');
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const particles = [];
    const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899', '#06b6d4'];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: canvas.width * 0.5,
        y: canvas.height * 0.4,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.8) * 16,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 10,
        opacity: 1
      });
    }

    let animationFrame;
    function renderConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let aliveCount = 0;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35; // Gravity
        p.rotation += p.rSpeed;
        p.opacity -= 0.012;

        if (p.opacity > 0) {
          aliveCount++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });

      if (aliveCount > 0) {
        animationFrame = requestAnimationFrame(renderConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(animationFrame);
      }
    }

    renderConfetti();
  }

  // ==========================================================================
  // TOAST NOTIFICATIONS
  // ==========================================================================
  function showToast(message, icon = "✨") {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-text">${escapeHTML(message)}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // ==========================================================================
  // MODALS ENGINE
  // ==========================================================================
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }

  // Helper escape
  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // ==========================================================================
  // SETUP EVENT LISTENERS
  // ==========================================================================
  function setupEventListeners() {
    setupGlobalSearch();

    // Theme toggle
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Mobile menu toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if (mobileBtn) mobileBtn.addEventListener('click', toggleMobileSidebar);
    const closeSidebarBtn = document.getElementById('sidebarCloseBtn');
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeMobileSidebar);

    // Quote refresh
    const quoteRefreshBtn = document.getElementById('quoteRefreshBtn');
    if (quoteRefreshBtn) quoteRefreshBtn.addEventListener('click', renderRandomQuote);

    // Notifications toggle
    const notifBtn = document.getElementById('notifToggleBtn');
    const notifPanel = document.getElementById('notificationsPanel');
    if (notifBtn && notifPanel) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanel.classList.toggle('show');
      });
      document.addEventListener('click', (e) => {
        if (!notifPanel.contains(e.target) && !notifBtn.contains(e.target)) {
          notifPanel.classList.remove('show');
        }
      });
    }

    // Modal background click and ESC key
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeModal(overlay.id);
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.show').forEach(m => closeModal(m.id));
      }
    });

    // Notes quick search input
    const notesSearchInput = document.getElementById('notesSearchInput');
    if (notesSearchInput) {
      notesSearchInput.addEventListener('input', (e) => {
        renderNotes(e.target.value);
      });
    }

    // Task filters buttons
    document.querySelectorAll('.task-filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.task-filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasks(btn.dataset.filter);
      });
    });

    // Settings listeners
    const themeSelect = document.getElementById('settingTheme');
    if (themeSelect) {
      themeSelect.addEventListener('change', (e) => {
        state.theme = e.target.value;
        saveData(false);
        applyThemeAndVariant();
      });
    }

    const animCheck = document.getElementById('settingAnimations');
    if (animCheck) {
      animCheck.addEventListener('change', (e) => {
        state.animations = e.target.checked;
        saveData(false);
        applyThemeAndVariant();
      });
    }

    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    if (saveSettingsBtn) {
      saveSettingsBtn.addEventListener('click', () => {
        const nameVal = document.getElementById('settingStudentName').value.trim();
        const roleVal = document.getElementById('settingStudentRole').value.trim();
        if (nameVal) state.student.name = nameVal;
        if (roleVal) state.student.role = roleVal;
        saveData();
        setupClockAndGreeting();
        showToast("Configuración guardada", "💾");
      });
    }

    const resetDefaultsBtn = document.getElementById('resetDefaultsBtn');
    if (resetDefaultsBtn) {
      resetDefaultsBtn.addEventListener('click', () => {
        if (confirm("¿Restablecer los datos de ejemplo predeterminados?")) {
          state = JSON.parse(JSON.stringify(DEFAULT_STATE));
          saveData();
          applyThemeAndVariant();
          renderAllViews();
          showToast("Datos de ejemplo restablecidos", "🔄");
        }
      });
    }

    const clearAllDataBtn = document.getElementById('clearAllDataBtn');
    if (clearAllDataBtn) {
      clearAllDataBtn.addEventListener('click', () => {
        if (confirm("⚠️ ¿Estás COMPLETAMENTE SEGURO de borrar todos tus datos? Esta acción no se puede deshacer.")) {
          localStorage.removeItem(STORAGE_KEY);
          state = JSON.parse(JSON.stringify(DEFAULT_STATE));
          state.tasks = [];
          state.courses = [];
          state.exams = [];
          state.notes = [];
          state.summaries = [];
          state.grades = [];
          state.schedule = [];
          saveData();
          renderAllViews();
          showToast("Todos los datos han sido limpiados", "🧹");
        }
      });
    }
  }

  // ==========================================================================
  // GLOBAL STUDENTFLOW API (Exposed to window for inline HTML onclick/forms)
  // ==========================================================================
  window.StudentFlow = {
    // Navigation
    navigateTo,
    toggleTheme,
    setVisualVariant,
    openLanding: () => window.StudentFlowLanding && window.StudentFlowLanding.showLanding(),
    enterApp: (remember) => window.StudentFlowLanding && window.StudentFlowLanding.enterApp(remember),
    showToast,
    triggerCelebration,

    // Modals
    openModal,
    closeModal,

    // Tasks
    toggleTask,
    deleteTask,
    saveTask,
    renderTasks,
    openNewTaskModal: () => {
      document.getElementById('taskForm').reset();
      document.getElementById('taskIdInput').value = '';
      document.getElementById('taskDueDate').value = getRelativeDate(0);
      document.getElementById('taskModalTitle').textContent = 'Nueva Tarea';
      openModal('taskModal');
    },
    editTaskModal: (id) => {
      const task = state.tasks.find(t => t.id === id);
      if (!task) return;
      document.getElementById('taskIdInput').value = task.id;
      document.getElementById('taskTitleInput').value = task.title;
      document.getElementById('taskCourseSelect').value = task.course;
      document.getElementById('taskDueDate').value = task.dueDate;
      document.getElementById('taskDueTime').value = task.dueTime || '';
      document.getElementById('taskPrioritySelect').value = task.priority;
      document.getElementById('taskModalTitle').textContent = 'Editar Tarea';
      openModal('taskModal');
    },
    submitTaskForm: (e) => {
      e.preventDefault();
      saveTask({
        id: document.getElementById('taskIdInput').value,
        title: document.getElementById('taskTitleInput').value.trim(),
        course: document.getElementById('taskCourseSelect').value,
        dueDate: document.getElementById('taskDueDate').value,
        dueTime: document.getElementById('taskDueTime').value,
        priority: document.getElementById('taskPrioritySelect').value
      });
    },

    // Exams
    deleteExam,
    saveExam,
    renderExams,
    openNewExamModal: () => {
      document.getElementById('examForm').reset();
      document.getElementById('examIdInput').value = '';
      document.getElementById('examDateInput').value = getRelativeDate(3);
      document.getElementById('examModalTitle').textContent = 'Nuevo Examen';
      openModal('examModal');
    },
    editExamModal: (id) => {
      const exam = state.exams.find(e => e.id === id);
      if (!exam) return;
      document.getElementById('examIdInput').value = exam.id;
      document.getElementById('examCourseSelect').value = exam.course;
      document.getElementById('examTopicInput').value = exam.topic;
      document.getElementById('examDateInput').value = exam.date;
      document.getElementById('examTimeInput').value = exam.time || '';
      document.getElementById('examDescInput').value = exam.description || '';
      document.getElementById('examModalTitle').textContent = 'Editar Examen';
      openModal('examModal');
    },
    submitExamForm: (e) => {
      e.preventDefault();
      saveExam({
        id: document.getElementById('examIdInput').value,
        course: document.getElementById('examCourseSelect').value,
        topic: document.getElementById('examTopicInput').value.trim(),
        date: document.getElementById('examDateInput').value,
        time: document.getElementById('examTimeInput').value,
        description: document.getElementById('examDescInput').value.trim()
      });
    },

    // Courses
    deleteCourse,
    openCourseDetail,
    saveCourseDetailNotes,
    openNewCourseModal: () => {
      document.getElementById('courseForm').reset();
      document.getElementById('courseIdInput').value = '';
      document.getElementById('courseModalTitle').textContent = 'Nuevo Curso';
      openModal('courseModal');
    },
    editCourseModal: (id) => {
      const c = state.courses.find(item => item.id === id);
      if (!c) return;
      document.getElementById('courseIdInput').value = c.id;
      document.getElementById('courseNameInput').value = c.name;
      document.getElementById('courseTeacherInput').value = c.teacher || '';
      document.getElementById('courseClassroomInput').value = c.classroom || '';
      document.getElementById('courseScheduleInput').value = c.schedule || '';
      document.getElementById('courseIconInput').value = c.icon || '📚';
      document.getElementById('courseColorInput').value = c.color || '#6366f1';
      document.getElementById('courseDescInput').value = c.description || '';
      document.getElementById('courseModalTitle').textContent = 'Editar Curso';
      openModal('courseModal');
    },
    submitCourseForm: (e) => {
      e.preventDefault();
      saveCourse({
        id: document.getElementById('courseIdInput').value,
        name: document.getElementById('courseNameInput').value.trim(),
        teacher: document.getElementById('courseTeacherInput').value.trim(),
        classroom: document.getElementById('courseClassroomInput').value.trim(),
        schedule: document.getElementById('courseScheduleInput').value.trim(),
        icon: document.getElementById('courseIconInput').value.trim() || '📚',
        color: document.getElementById('courseColorInput').value,
        description: document.getElementById('courseDescInput').value.trim()
      });
    },

    // Schedule
    deleteScheduleItem,
    openNewScheduleModal: () => {
      document.getElementById('scheduleForm').reset();
      openModal('scheduleModal');
    },
    submitScheduleForm: (e) => {
      e.preventDefault();
      const courseName = document.getElementById('scheduleCourseSelect').value;
      const courseObj = state.courses.find(c => c.name === courseName);
      saveScheduleItem({
        day: document.getElementById('scheduleDaySelect').value,
        course: courseName,
        startTime: document.getElementById('scheduleStartTime').value,
        endTime: document.getElementById('scheduleEndTime').value,
        classroom: document.getElementById('scheduleClassroom').value.trim(),
        teacher: document.getElementById('scheduleTeacher').value.trim(),
        color: courseObj ? courseObj.color : '#6366f1'
      });
    },

    // Notes
    deleteNote,
    toggleNoteImportant,
    openNewNoteModal: () => {
      document.getElementById('noteForm').reset();
      document.getElementById('noteIdInput').value = '';
      document.getElementById('noteModalTitle').textContent = 'Nueva Nota Rápida';
      openModal('noteModal');
    },
    editNoteModal: (id) => {
      const note = state.notes.find(n => n.id === id);
      if (!note) return;
      document.getElementById('noteIdInput').value = note.id;
      document.getElementById('noteTitleInput').value = note.title;
      document.getElementById('noteCourseSelect').value = note.course || '';
      document.getElementById('noteContentInput').value = note.content;
      document.getElementById('noteColorInput').value = note.color || '#fef08a';
      document.getElementById('noteModalTitle').textContent = 'Editar Nota';
      openModal('noteModal');
    },
    submitNoteForm: (e) => {
      e.preventDefault();
      saveNote({
        id: document.getElementById('noteIdInput').value,
        title: document.getElementById('noteTitleInput').value.trim(),
        course: document.getElementById('noteCourseSelect').value,
        content: document.getElementById('noteContentInput').value.trim(),
        color: document.getElementById('noteColorInput').value
      });
    },

    // Summaries
    deleteSummary,
    openNewSummaryModal: () => {
      document.getElementById('summaryForm').reset();
      document.getElementById('summaryIdInput').value = '';
      document.getElementById('summaryDateInput').value = getRelativeDate(0);
      document.getElementById('summaryModalTitle').textContent = 'Nuevo Resumen de Clase';
      openModal('summaryModal');
    },
    editSummaryModal: (id) => {
      const s = state.summaries.find(item => item.id === id);
      if (!s) return;
      document.getElementById('summaryIdInput').value = s.id;
      document.getElementById('summaryCourseSelect').value = s.course;
      document.getElementById('summaryTopicInput').value = s.topic;
      document.getElementById('summaryDateInput').value = s.date;
      document.getElementById('summaryTextInput').value = s.summary;
      document.getElementById('summaryConceptsInput').value = s.concepts || '';
      document.getElementById('summaryFormulasInput').value = s.formulas || '';
      document.getElementById('summaryTasksInput').value = s.tasks || '';
      document.getElementById('summaryModalTitle').textContent = 'Editar Resumen';
      openModal('summaryModal');
    },
    submitSummaryForm: (e) => {
      e.preventDefault();
      saveSummary({
        id: document.getElementById('summaryIdInput').value,
        course: document.getElementById('summaryCourseSelect').value,
        topic: document.getElementById('summaryTopicInput').value.trim(),
        date: document.getElementById('summaryDateInput').value,
        summary: document.getElementById('summaryTextInput').value.trim(),
        concepts: document.getElementById('summaryConceptsInput').value.trim(),
        formulas: document.getElementById('summaryFormulasInput').value.trim(),
        tasks: document.getElementById('summaryTasksInput').value.trim()
      });
    },

    // Grades
    deleteGrade,
    openNewGradeModal: () => {
      document.getElementById('gradeForm').reset();
      document.getElementById('gradeDateInput').value = getRelativeDate(0);
      openModal('gradeModal');
    },
    submitGradeForm: (e) => {
      e.preventDefault();
      saveGrade({
        course: document.getElementById('gradeCourseSelect').value,
        activity: document.getElementById('gradeActivityInput').value.trim(),
        score: document.getElementById('gradeScoreInput').value,
        date: document.getElementById('gradeDateInput').value
      });
    },

    // Progress & Habits
    changeProgressCounter,
    toggleHabit,
    toggleStudyTimer,
    resetStudyTimer,

    // Music
    toggleMusicPlay,
    playAmbientSound,
    setMusicVolume,
    selectYouTubeStream,

    // Calendar
    changeCalendarMonth,
    showDayActivities
  };

  // Launch on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
  } else {
    initializeApp();
  }

})();
