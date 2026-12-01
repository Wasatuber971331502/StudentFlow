/**
 * ============================================================================
 * STUDENTFLOW 2.0 — Exam Mode
 * Exam Preparation Hub, Interactive Mock Exams, Syllabus Checklist & Feedback
 * ============================================================================
 */

(function () {
  'use strict';

  const MOCK_QUESTIONS = {
    'Matemática': [
      {
        q: '1. ¿Cuál es el valor del límite: lim (x→0) [sin(x) / x]?',
        options: ['0', '1', 'Infinito', 'Indeterminado'],
        correct: 1,
        explanation: 'Es el límite trigonométrico notable fundamental: lim (x→0) sin(x)/x = 1.'
      },
      {
        q: '2. Si f(x) = 3x² - 5x + 2, ¿cuál es f\'(x)?',
        options: ['6x - 5', '3x - 5', '6x + 2', '6x² - 5'],
        correct: 0,
        explanation: 'Aplicando la regla de la potencia: d/dx(3x²) = 6x y d/dx(-5x) = -5.'
      },
      {
        q: '3. Una función es continua en x = a si y solo si:',
        options: [
          'f(a) existe',
          'lim (x→a) f(x) existe',
          'f(a) existe, el límite existe y son iguales',
          'Su derivada es positiva'
        ],
        correct: 2,
        explanation: 'Por definición de continuidad: f(a) debe existir, el límite bilateral debe existir y ambos valores deben coincidir.'
      }
    ],
    'Comunicación': [
      {
        q: '1. Según las normas APA 7, ¿qué elemento NO se incluye en la portada de un trabajo estudiantil?',
        options: ['Número de página', 'Título del trabajo', 'Nombre del estudiante', 'Número de DNI'],
        correct: 3,
        explanation: 'Las normas APA no solicitan números de documento de identidad en portadas académicas.'
      },
      {
        q: '2. ¿Cuál es la estructura clásica de un texto argumentativo?',
        options: [
          'Inicio, nudo y desenlace',
          'Tesis, cuerpo argumentativo y conclusión',
          'Resumen, metodología y anexos',
          'Verso, estrofa y rima'
        ],
        correct: 1,
        explanation: 'El ensayo argumentativo se construye sobre la formulación de una tesis, argumentos que la sustentan y conclusión.'
      }
    ],
    'Ciencia y Tecnología': [
      {
        q: '1. Según la Ley de Ohm, ¿cuál es la relación correcta entre Voltaje (V), Corriente (I) y Resistencia (R)?',
        options: ['V = I / R', 'V = I * R', 'I = V * R', 'R = V * I'],
        correct: 1,
        explanation: 'La Ley de Ohm establece que el voltaje es igual al producto de la corriente por la resistencia: V = I * R.'
      }
    ]
  };

  let currentCourse = 'Matemática';
  let mockAnswers = {};

  function initExamMode() {
    setupExamSelector();
    loadExamDetail(currentCourse);

    const startSimBtn = document.getElementById('startMockExamBtn');
    if (startSimBtn) {
      startSimBtn.addEventListener('click', () => {
        renderMockExam(currentCourse);
      });
    }
  }

  function setupExamSelector() {
    const select = document.getElementById('examModeCourseSelect');
    if (!select) return;

    select.addEventListener('change', (e) => {
      currentCourse = e.target.value;
      loadExamDetail(currentCourse);
    });
  }

  function loadExamDetail(course) {
    const titleEl = document.getElementById('examModeDetailTitle');
    const badgeEl = document.getElementById('examModeCountdownBadge');
    if (titleEl) titleEl.textContent = `Preparación para Examen: ${course}`;
    if (badgeEl) badgeEl.textContent = `⏳ Faltan 3 días para la evaluación`;

    const topicsContainer = document.getElementById('examTopicsChecklist');
    if (topicsContainer) {
      topicsContainer.innerHTML = `
        <label class="exam-option-label"><input type="checkbox" checked> <span>Límites y Continuidad (Dominado ✓)</span></label>
        <label class="exam-option-label"><input type="checkbox" checked> <span>Regla de la Cadena (Dominado ✓)</span></label>
        <label class="exam-option-label"><input type="checkbox"> <span>Optimización y Máximos/Mínimos (Por repasar)</span></label>
      `;
    }
  }

  function renderMockExam(course) {
    const container = document.getElementById('mockExamQuestionsContainer');
    if (!container) return;
    container.innerHTML = '';
    mockAnswers = {};

    const questions = MOCK_QUESTIONS[course] || MOCK_QUESTIONS['Matemática'];

    questions.forEach((qObj, qIdx) => {
      const box = document.createElement('div');
      box.className = 'exam-question-box';
      box.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 12px; color: #fff;">${qObj.q}</div>
        <div id="qOptions_${qIdx}"></div>
        <div id="qExplanation_${qIdx}" style="display: none; font-size: 0.85rem; margin-top: 10px; padding: 10px; border-radius: 8px; background: rgba(255,255,255,0.05);"></div>
      `;

      container.appendChild(box);

      const optContainer = box.querySelector(`#qOptions_${qIdx}`);
      qObj.options.forEach((opt, optIdx) => {
        const label = document.createElement('label');
        label.className = 'exam-option-label';
        label.innerHTML = `
          <input type="radio" name="mock_q_${qIdx}" value="${optIdx}">
          <span>${opt}</span>
        `;

        label.querySelector('input').addEventListener('change', () => {
          mockAnswers[qIdx] = optIdx;
        });

        optContainer.appendChild(label);
      });
    });

    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn btn-primary';
    submitBtn.style.marginTop = '16px';
    submitBtn.textContent = '📝 Calificar Simulacro';
    submitBtn.addEventListener('click', () => submitMockExam(questions));
    container.appendChild(submitBtn);

    container.scrollIntoView({ behavior: 'smooth' });
  }

  function submitMockExam(questions) {
    let score = 0;
    const total = questions.length;

    questions.forEach((qObj, qIdx) => {
      const selected = mockAnswers[qIdx];
      const optContainer = document.getElementById(`qOptions_${qIdx}`);
      const explEl = document.getElementById(`qExplanation_${qIdx}`);
      if (!optContainer) return;

      const labels = optContainer.querySelectorAll('.exam-option-label');
      labels.forEach((lbl, idx) => {
        if (idx === qObj.correct) lbl.classList.add('correct');
        else if (idx === selected) lbl.classList.add('incorrect');
      });

      if (explEl) {
        explEl.style.display = 'block';
        explEl.innerHTML = `<strong>Explicación:</strong> ${qObj.explanation}`;
      }

      if (selected === qObj.correct) score++;
    });

    const vigesimalGrade = Math.round((score / total) * 20);
    const resultBanner = document.getElementById('mockExamResultBanner');
    if (resultBanner) {
      resultBanner.style.display = 'block';
      resultBanner.innerHTML = `
        <div style="font-size: 1.3rem; font-weight: 800; color: ${vigesimalGrade >= 14 ? '#10b981' : '#f59e0b'};">
          Nota obtenida: ${vigesimalGrade} / 20 (${score} de ${total} correctas)
        </div>
        <p style="font-size: 0.88rem; color: var(--dp-text-secondary); margin-top: 4px;">
          ${vigesimalGrade >= 14 ? '¡Excelente preparación! Continúa repasando los temas clave.' : 'Te sugerimos repasar las flashcards antes del examen real.'}
        </p>
      `;
    }

    if (window.StudentFlowGamification) {
      window.StudentFlowGamification.addXP(50, 'Simulacro de Examen');
      window.StudentFlowGamification.unlockBadge('exam_ready');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initExamMode);
  } else {
    initExamMode();
  }
})();

