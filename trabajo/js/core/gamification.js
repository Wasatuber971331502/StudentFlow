/**
 * ============================================================================
 * STUDENTFLOW 2.0 — Gamification Engine (XP, Levels, Badges, Daily Missions)
 * ============================================================================
 */

(function () {
  'use strict';

  const STORAGE_KEY_XP = 'sf_gamification_v2';

  const BADGES = [
    { id: 'first_task', name: 'Primer Paso', icon: '🎯', desc: 'Completar tu primera tarea académica' },
    { id: 'pomodoro_master', name: 'Enfoque Láser', icon: '⏱️', desc: 'Completar una sesión Pomodoro' },
    { id: 'flashcard_pro', name: 'Memoria Prodigiosa', icon: '🧠', desc: 'Repasar 10 flashcards' },
    { id: 'exam_ready', name: 'Simulacro Superado', icon: '🧪', desc: 'Completar un simulacro de examen' },
    { id: 'streak_3', name: 'Constancia de Acero', icon: '🔥', desc: 'Mantener una racha de 3 días de estudio' },
    { id: 'hydration_hero', name: 'Mente Hidratada', icon: '💧', desc: 'Cumplir la meta de agua del día' }
  ];

  let gamificationState = {
    xp: 280,
    level: 2,
    streak: 3,
    lastDate: new Date().toISOString().split('T')[0],
    unlockedBadges: ['first_task'],
    missions: [
      { id: 'm1', text: 'Completar 2 tareas prioritarias de hoy', xp: 50, done: false },
      { id: 'm2', text: 'Realizar 1 sesión Pomodoro de 25 min', xp: 40, done: false },
      { id: 'm3', text: 'Repasar 5 flashcards en el Study Center', xp: 30, done: false }
    ]
  };

  function initGamification() {
    loadGamificationData();
    renderGamificationBar();
    renderDailyMissions();
    renderBadges();
  }

  function loadGamificationData() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_XP);
      if (stored) {
        gamificationState = Object.assign(gamificationState, JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Gamification load error", e);
    }
  }

  function saveGamificationData() {
    try {
      localStorage.setItem(STORAGE_KEY_XP, JSON.stringify(gamificationState));
    } catch (e) {
      console.error(e);
    }
  }

  function addXP(amount, reason = '') {
    const oldLevel = gamificationState.level;
    gamificationState.xp += amount;

    // Level formula: Level = Math.floor(Math.sqrt(XP / 100)) + 1
    const newLevel = Math.floor(Math.sqrt(gamificationState.xp / 100)) + 1;
    gamificationState.level = newLevel;

    saveGamificationData();
    renderGamificationBar();

    if (newLevel > oldLevel) {
      triggerLevelUp(newLevel);
    } else if (typeof StudentFlow !== 'undefined' && StudentFlow.showToast) {
      StudentFlow.showToast(`+${amount} XP ${reason ? '• ' + reason : ''}`, '⚡');
    }
  }

  function unlockBadge(badgeId) {
    if (!gamificationState.unlockedBadges.includes(badgeId)) {
      gamificationState.unlockedBadges.push(badgeId);
      addXP(100, '¡Nuevo Logro Desbloqueado!');
      const badge = BADGES.find(b => b.id === badgeId);
      if (typeof StudentFlow !== 'undefined' && StudentFlow.showToast) {
        StudentFlow.showToast(`🏆 Logro: ${badge ? badge.name : badgeId}!`, '🌟');
      }
      renderBadges();
    }
  }

  function triggerLevelUp(level) {
    if (typeof StudentFlow !== 'undefined' && StudentFlow.showToast) {
      StudentFlow.showToast(`🎉 ¡SUBISTE DE NIVEL! Ahora eres Nivel ${level}`, '🚀');
      const canvas = document.getElementById('celebrationCanvas');
      if (canvas && typeof StudentFlow.triggerCelebration === 'function') {
        StudentFlow.triggerCelebration();
      }
    }
  }

  function renderGamificationBar() {
    const xpVal = document.getElementById('xpValueDisplay');
    const lvlVal = document.getElementById('levelValueDisplay');
    const xpFill = document.getElementById('xpProgressFill');
    const streakVal = document.getElementById('streakValueDisplay');

    if (xpVal) xpVal.textContent = `${gamificationState.xp} XP`;
    if (lvlVal) lvlVal.textContent = `Nivel ${gamificationState.level}`;
    if (streakVal) streakVal.textContent = `${gamificationState.streak} Días`;

    if (xpFill) {
      const curLevelXpBase = Math.pow(gamificationState.level - 1, 2) * 100;
      const nextLevelXpBase = Math.pow(gamificationState.level, 2) * 100;
      const progressPercent = Math.min(100, Math.max(0, ((gamificationState.xp - curLevelXpBase) / (nextLevelXpBase - curLevelXpBase)) * 100));
      xpFill.style.width = `${progressPercent}%`;
    }
  }

  function renderDailyMissions() {
    const list = document.getElementById('dailyMissionsList');
    if (!list) return;
    list.innerHTML = '';

    gamificationState.missions.forEach(m => {
      const item = document.createElement('div');
      item.className = 'badge-pill-item';
      item.style.width = '100%';
      item.style.justifyContent = 'space-between';
      item.style.padding = '10px 14px';
      if (m.done) item.classList.add('unlocked');

      item.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
          <span>${m.done ? '✅' : '🎯'}</span>
          <span style="${m.done ? 'text-decoration: line-through; opacity: 0.7;' : ''}">${m.text}</span>
        </div>
        <span style="font-weight: 700; color: var(--dp-cyan);">+${m.xp} XP</span>
      `;

      item.addEventListener('click', () => {
        if (!m.done) {
          m.done = true;
          addXP(m.xp, 'Misión Diaria Cumplida');
          saveGamificationData();
          renderDailyMissions();
        }
      });

      list.appendChild(item);
    });
  }

  function renderBadges() {
    const container = document.getElementById('badgesGridContainer');
    if (!container) return;
    container.innerHTML = '';

    BADGES.forEach(b => {
      const isUnlocked = gamificationState.unlockedBadges.includes(b.id);
      const pill = document.createElement('div');
      pill.className = `badge-pill-item ${isUnlocked ? 'unlocked' : ''}`;
      pill.title = b.desc;
      pill.innerHTML = `<span>${b.icon}</span> <span>${b.name}</span>`;
      container.appendChild(pill);
    });
  }

  // Expose
  window.StudentFlowGamification = {
    addXP,
    unlockBadge,
    getState: () => gamificationState
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGamification);
  } else {
    initGamification();
  }
})();

