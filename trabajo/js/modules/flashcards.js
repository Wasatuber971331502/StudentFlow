/**
 * ============================================================================
 * STUDENTFLOW 2.0 — Smart Flashcards System with Spaced Repetition
 * 3D Flip Cards, Mastery Tracking, Course Filters and AI Deck Generator
 * ============================================================================
 */

(function () {
  'use strict';

  const STORAGE_KEY_FLASHCARDS = 'sf_flashcards_v2';

  const DEFAULT_FLASHCARDS = [
    {
      id: 'fc1',
      course: 'Matemática',
      topic: 'Cálculo',
      question: '¿Cuál es la derivada de f(x) = ln(x)?',
      answer: 'f\'(x) = 1 / x (para x > 0)',
      difficulty: 'normal',
      reviewCount: 2,
      lastReviewed: null
    },
    {
      id: 'fc2',
      course: 'Comunicación',
      topic: 'Normas APA 7',
      question: '¿Cómo se cita textualmente una fuente de más de 40 palabras?',
      answer: 'En bloque independiente, sin comillas, con sangría izquierda de 1.27 cm y punto antes del paréntesis con el autor y página.',
      difficulty: 'hard',
      reviewCount: 1,
      lastReviewed: null
    },
    {
      id: 'fc3',
      course: 'Ciencia y Tecnología',
      topic: 'Física / Electricidad',
      question: '¿Qué enuncia la Primera Ley de Kirchhoff (Ley de Nodos)?',
      answer: 'La suma algebraica de las intensidades de corriente que entran a un nodo es igual a la suma de las corrientes que salen (Conservación de la carga: Σ I_in = Σ I_out).',
      difficulty: 'normal',
      reviewCount: 3,
      lastReviewed: null
    },
    {
      id: 'fc4',
      course: 'Inglés',
      topic: 'Grammar',
      question: 'When do we use the Third Conditional?',
      answer: 'To express unreal situations in the past and their hypothetical past consequences: If + Past Perfect, would + have + Past Participle.',
      difficulty: 'normal',
      reviewCount: 4,
      lastReviewed: null
    }
  ];

  let flashcards = [];
  let currentIndex = 0;
  let isFlipped = false;

  function initFlashcards() {
    loadFlashcards();
    renderFlashcardViewer();
    setupFlashcardEvents();
  }

  function loadFlashcards() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_FLASHCARDS);
      if (stored) {
        flashcards = JSON.parse(stored);
      } else {
        flashcards = [...DEFAULT_FLASHCARDS];
        saveFlashcards();
      }
    } catch (e) {
      flashcards = [...DEFAULT_FLASHCARDS];
    }
  }

  function saveFlashcards() {
    try {
      localStorage.setItem(STORAGE_KEY_FLASHCARDS, JSON.stringify(flashcards));
    } catch (e) {
      console.error(e);
    }
  }

  function renderFlashcardViewer() {
    const cardEl = document.getElementById('flashcardInner');
    const questionEl = document.getElementById('flashcardQuestion');
    const answerEl = document.getElementById('flashcardAnswer');
    const courseEl = document.getElementById('flashcardCourseTag');
    const counterEl = document.getElementById('flashcardCounterDisplay');

    if (!cardEl || flashcards.length === 0) return;

    const current = flashcards[currentIndex];
    isFlipped = false;
    cardEl.classList.remove('flipped');

    if (questionEl) questionEl.textContent = current.question;
    if (answerEl) answerEl.textContent = current.answer;
    if (courseEl) courseEl.textContent = `${current.course} • ${current.topic}`;
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${flashcards.length}`;
  }

  function setupFlashcardEvents() {
    const cardEl = document.getElementById('flashcardInner');
    if (cardEl) {
      cardEl.addEventListener('click', () => {
        isFlipped = !isFlipped;
        cardEl.classList.toggle('flipped', isFlipped);
      });
    }

    const nextBtn = document.getElementById('fcNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % flashcards.length;
        renderFlashcardViewer();
      });
    }

    const prevBtn = document.getElementById('fcPrevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
        renderFlashcardViewer();
      });
    }

    const easyBtn = document.getElementById('fcEasyBtn');
    if (easyBtn) {
      easyBtn.addEventListener('click', () => {
        recordCardFeedback('easy');
      });
    }

    const hardBtn = document.getElementById('fcHardBtn');
    if (hardBtn) {
      hardBtn.addEventListener('click', () => {
        recordCardFeedback('hard');
      });
    }

    // Modal creation
    const newBtn = document.getElementById('openNewFlashcardModalBtn');
    if (newBtn) {
      newBtn.addEventListener('click', () => {
        if (typeof StudentFlow !== 'undefined' && StudentFlow.openModal) {
          StudentFlow.openModal('flashcardModal');
        }
      });
    }

    const form = document.getElementById('flashcardForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const course = document.getElementById('fcCourseInput').value.trim();
        const topic = document.getElementById('fcTopicInput').value.trim();
        const question = document.getElementById('fcQuestionInput').value.trim();
        const answer = document.getElementById('fcAnswerInput').value.trim();

        if (question && answer) {
          flashcards.push({
            id: 'fc_' + Date.now(),
            course: course || 'General',
            topic: topic || 'Conceptos',
            question,
            answer,
            difficulty: 'normal',
            reviewCount: 0,
            lastReviewed: new Date().toISOString()
          });
          saveFlashcards();
          currentIndex = flashcards.length - 1;
          renderFlashcardViewer();
          if (StudentFlow.closeModal) StudentFlow.closeModal('flashcardModal');
          if (StudentFlow.showToast) StudentFlow.showToast('¡Flashcard creada con éxito!', '✨');
          if (window.StudentFlowGamification) window.StudentFlowGamification.addXP(20, 'Nueva Flashcard');
        }
      });
    }
  }

  function recordCardFeedback(difficulty) {
    if (flashcards.length === 0) return;
    const card = flashcards[currentIndex];
    card.difficulty = difficulty;
    card.reviewCount = (card.reviewCount || 0) + 1;
    card.lastReviewed = new Date().toISOString();
    saveFlashcards();

    if (window.StudentFlowGamification) {
      window.StudentFlowGamification.addXP(15, 'Repaso de Flashcard');
    }

    // Advance to next card
    currentIndex = (currentIndex + 1) % flashcards.length;
    renderFlashcardViewer();
  }

  function generateSampleFlashcards() {
    const samples = [
      {
        id: 'fc_ai_' + Date.now() + '_1',
        course: 'Matemática',
        topic: 'Álgebra Lineal',
        question: '¿Qué condición debe cumplir una matriz cuadrada para ser invertible?',
        answer: 'Su determinante debe ser diferente de cero (det(A) ≠ 0).',
        difficulty: 'normal',
        reviewCount: 0
      },
      {
        id: 'fc_ai_' + Date.now() + '_2',
        course: 'Ciencias Sociales',
        topic: 'Guerra Fría',
        question: '¿En qué año cayó el Muro de Berlín y qué simbolizó?',
        answer: 'El 9 de noviembre de 1989. Simbolizó el colapso del bloque soviético y el fin de la división europea.',
        difficulty: 'normal',
        reviewCount: 0
      }
    ];

    flashcards.push(...samples);
    saveFlashcards();
    renderFlashcardViewer();
  }

  window.StudentFlowFlashcards = {
    generateSampleFlashcards,
    getCards: () => flashcards
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFlashcards);
  } else {
    initFlashcards();
  }
})();

