/**
 * ============================================================================
 * STUDENTFLOW 2.0 — StudentFlow AI & AI Study Center
 * Floating Assistant, Natural Language Task/Exam extraction, Smart Study Plans
 * Operates offline with local heuristics + secure API proxy adapter
 * ============================================================================
 */

(function () {
  'use strict';

  let chatHistory = [
    { sender: 'bot', text: '¡Hola! Soy StudentFlow AI. Puedo ayudarte a organizar tareas, preparar exámenes, crear flashcards y armar tu plan de estudio. ¿Qué necesitas hoy?' }
  ];

  function initAIAssistant() {
    setupFloatingChat();
    setupStudyCenterButtons();
  }

  function setupFloatingChat() {
    const trigger = document.getElementById('aiFloatingTrigger');
    const windowEl = document.getElementById('aiChatWindow');
    const closeBtn = document.getElementById('aiChatCloseBtn');
    const sendBtn = document.getElementById('aiChatSendBtn');
    const input = document.getElementById('aiChatInput');

    if (trigger && windowEl) {
      trigger.addEventListener('click', () => {
        windowEl.classList.toggle('show');
        if (windowEl.classList.contains('show')) {
          renderChatMessages();
          if (input) input.focus();
        }
      });
    }

    if (closeBtn && windowEl) {
      closeBtn.addEventListener('click', () => windowEl.classList.remove('show'));
    }

    const handleSend = () => {
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      sendUserMessage(text);
    };

    if (sendBtn) sendBtn.addEventListener('click', handleSend);
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSend();
      });
    }
  }

  function sendUserMessage(text) {
    chatHistory.push({ sender: 'user', text });
    renderChatMessages();

    // Process with intelligent NLP heuristics or external backend
    setTimeout(() => {
      processAIMessage(text);
    }, 400);
  }

  function renderChatMessages() {
    const body = document.getElementById('aiChatBody');
    if (!body) return;
    body.innerHTML = '';

    chatHistory.forEach((msg, idx) => {
      const div = document.createElement('div');
      div.className = `ai-msg ${msg.sender}`;

      if (typeof msg.text === 'string') {
        div.innerHTML = escapeHtml(msg.text).replace(/\n/g, '<br>');
      }

      // If message includes structured action proposal
      if (msg.actionProposal) {
        const prop = msg.actionProposal;
        const card = document.createElement('div');
        card.className = 'ai-action-card';
        card.innerHTML = `
          <div style="font-weight: 700; color: #fff; margin-bottom: 4px;">📋 Propuesta Detectada</div>
          <div><strong>Tipo:</strong> ${prop.type === 'task' ? 'Tarea' : 'Examen'}</div>
          <div><strong>Título:</strong> ${escapeHtml(prop.title)}</div>
          <div><strong>Curso:</strong> ${escapeHtml(prop.course)}</div>
          <div><strong>Fecha:</strong> ${prop.dueDate}</div>
          <button type="button" class="btn btn-primary" id="confirmActionBtn-${idx}" style="margin-top: 8px; width: 100%; font-size: 0.82rem; padding: 6px;">
            ✓ Confirmar y Guardar en Agenda
          </button>
        `;
        div.appendChild(card);

        setTimeout(() => {
          const btn = document.getElementById(`confirmActionBtn-${idx}`);
          if (btn) {
            btn.addEventListener('click', () => {
              executeProposedAction(prop);
              btn.textContent = '✓ Guardado exitosamente';
              btn.disabled = true;
              btn.style.background = '#10b981';
            });
          }
        }, 0);
      }

      body.appendChild(div);
    });

    body.scrollTop = body.scrollHeight;
  }

  function processAIMessage(query) {
    const lower = query.toLowerCase();

    // 1. Task or Exam Extraction Heuristic
    const isExam = lower.includes('examen') || lower.includes('parcial') || lower.includes('final') || lower.includes('evaluacion') || lower.includes('evaluación');
    const isTask = lower.includes('tarea') || lower.includes('practica') || lower.includes('práctica') || lower.includes('ejercicio') || lower.includes('ensayo') || lower.includes('informe');

    // Detect Course
    let detectedCourse = 'Matemática';
    if (lower.includes('comunicacion') || lower.includes('comunicación') || lower.includes('ensayo')) detectedCourse = 'Comunicación';
    if (lower.includes('ciencia') || lower.includes('fisica') || lower.includes('física') || lower.includes('quimica')) detectedCourse = 'Ciencia y Tecnología';
    if (lower.includes('sociales') || lower.includes('historia')) detectedCourse = 'Ciencias Sociales';
    if (lower.includes('ingles') || lower.includes('inglés') || lower.includes('english')) detectedCourse = 'Inglés';
    if (lower.includes('dpcc') || lower.includes('civica')) detectedCourse = 'DPCC';
    if (lower.includes('fisica') || lower.includes('deporte')) detectedCourse = 'Educación Física';

    // Detect Date offset
    let daysOffset = 1; // default tomorrow
    if (lower.includes('hoy')) daysOffset = 0;
    else if (lower.includes('mañana')) daysOffset = 1;
    else if (lower.includes('pasado mañana')) daysOffset = 2;
    else if (lower.includes('viernes')) daysOffset = 3;
    else if (lower.includes('lunes')) daysOffset = 4;
    else if (lower.includes('miercoles') || lower.includes('miércoles')) daysOffset = 2;

    const targetDate = getFutureDate(daysOffset);

    if (isExam || isTask) {
      const type = isExam ? 'exam' : 'task';
      const title = isExam ? `Examen de ${detectedCourse}` : `Tarea de ${detectedCourse}`;

      chatHistory.push({
        sender: 'bot',
        text: `He analizado tu mensaje y estructurado la siguiente actividad. ¿Deseas que la agregue a tu agenda?`,
        actionProposal: {
          type,
          title,
          course: detectedCourse,
          dueDate: targetDate,
          priority: isExam ? 'high' : 'medium'
        }
      });
      renderChatMessages();
      return;
    }

    // 2. Study Plan Request
    if (lower.includes('plan') || lower.includes('estudiar') || lower.includes('organizar')) {
      chatHistory.push({
        sender: 'bot',
        text: `📅 Plan de Estudio Recomendado para Hoy:\n\n1. Bloque 1 (25 min Pomodoro): Repasar conceptos de ${detectedCourse}.\n2. Descanso Activo (5 min): Una partida en Game Center.\n3. Bloque 2 (25 min): Resolver tareas pendientes de alta prioridad.\n4. Revisión de Flashcards antes de terminar la jornada.`
      });
      renderChatMessages();
      return;
    }

    // 3. General Academic Assistance
    chatHistory.push({
      sender: 'bot',
      text: `Entendido. He registrado tu consulta sobre "${query}". ¿Te gustaría que prepare un cuestionario de repaso, que cree tarjetas de estudio (flashcards) o que configure un simulacro de examen?`
    });
    renderChatMessages();
  }

  function executeProposedAction(prop) {
    if (prop.type === 'task') {
      if (typeof StudentFlow !== 'undefined' && StudentFlow.saveTask) {
        StudentFlow.saveTask({
          title: prop.title,
          course: prop.course,
          dueDate: prop.dueDate,
          dueTime: '18:00',
          priority: prop.priority || 'medium'
        });
      }
    } else {
      if (typeof StudentFlow !== 'undefined' && StudentFlow.saveExam) {
        StudentFlow.saveExam({
          course: prop.course,
          topic: prop.title,
          date: prop.dueDate,
          time: '09:00',
          description: 'Agendado mediante StudentFlow AI'
        });
      }
    }

    if (window.StudentFlowGamification) {
      window.StudentFlowGamification.addXP(40, 'Organización con IA');
    }
  }

  function setupStudyCenterButtons() {
    const genFlashcardsBtn = document.getElementById('aiGenFlashcardsBtn');
    if (genFlashcardsBtn) {
      genFlashcardsBtn.addEventListener('click', () => {
        if (window.StudentFlowFlashcards) {
          window.StudentFlowFlashcards.generateSampleFlashcards();
          if (StudentFlow.showToast) StudentFlow.showToast('¡Flashcards generadas por IA exitosamente!', '✨');
        }
      });
    }

    const genPlanBtn = document.getElementById('aiGenPlanBtn');
    if (genPlanBtn) {
      genPlanBtn.addEventListener('click', () => {
        const container = document.getElementById('aiStudyPlanContainer');
        if (container) {
          container.innerHTML = `
            <div style="background: rgba(6,182,212,0.1); border: 1px solid var(--dp-cyan); border-radius: 14px; padding: 18px; margin-top: 14px;">
              <h4 style="color: var(--dp-cyan); margin-bottom: 8px;">🎯 Plan de Estudio Inteligente</h4>
              <p style="font-size: 0.9rem; margin-bottom: 6px;">✓ <strong>08:30 - 09:30:</strong> Repaso intensivo de Cálculo Diferencial (Faltan 3 días para el examen).</p>
              <p style="font-size: 0.9rem; margin-bottom: 6px;">✓ <strong>09:35 - 09:40:</strong> Pausa activa (Sudoku / Respiración en Focus Room).</p>
              <p style="font-size: 0.9rem;">✓ <strong>10:00 - 11:00:</strong> Redacción del borrador para el ensayo de Comunicación.</p>
            </div>
          `;
          if (window.StudentFlowGamification) window.StudentFlowGamification.addXP(25, 'Planificación con IA');
        }
      });
    }
  }

  function getFutureDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Launch on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAIAssistant);
  } else {
    initAIAssistant();
  }
})();

