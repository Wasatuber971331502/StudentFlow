/**
 * ============================================================================
 * STUDENTFLOW 2.0 — Landing Page Controller
 * Handles entrance animations, skip-landing preference, and seamless view switching
 * ============================================================================
 */

(function () {
  'use strict';

  const STORAGE_KEY_SKIP_LANDING = 'studentflow_skip_landing';

  function initLandingController() {
    const landingEl = document.getElementById('landingView');
    const appEl = document.querySelector('.app-container');
    const rememberCheckbox = document.getElementById('rememberLandingPref');

    if (!landingEl || !appEl) return;

    // Check if user previously opted to skip the landing page or already entered in this session
    const shouldSkip = localStorage.getItem(STORAGE_KEY_SKIP_LANDING) === 'true' || sessionStorage.getItem('studentflow_session_entered') === 'true';

    if (shouldSkip) {
      landingEl.classList.add('hidden');
      appEl.style.display = 'flex';
    } else {
      landingEl.classList.remove('hidden');
      appEl.style.display = 'none';
    }

    // Bind landing buttons
    const enterButtons = document.querySelectorAll('.js-enter-app');
    enterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        enterApplication(rememberCheckbox ? rememberCheckbox.checked : false);
      });
    });

    // Sync remember checkbox if present
    if (rememberCheckbox) {
      rememberCheckbox.checked = shouldSkip;
      rememberCheckbox.addEventListener('change', () => {
        localStorage.setItem(STORAGE_KEY_SKIP_LANDING, rememberCheckbox.checked ? 'true' : 'false');
      });
    }

    // Add return-to-landing button in app topbar if not already added
    setupReturnToLandingTrigger();
  }

  function enterApplication(savePreference = false) {
    const landingEl = document.getElementById('landingView');
    const appEl = document.querySelector('.app-container');

    sessionStorage.setItem('studentflow_session_entered', 'true');

    if (savePreference) {
      localStorage.setItem(STORAGE_KEY_SKIP_LANDING, 'true');
    }

    if (landingEl && appEl) {
      landingEl.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      landingEl.style.opacity = '0';
      landingEl.style.transform = 'scale(0.98)';

      setTimeout(() => {
        landingEl.classList.add('hidden');
        landingEl.style.opacity = '';
        landingEl.style.transform = '';
        appEl.style.display = 'flex';
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Trigger resize event to ensure canvas and scroll positions update correctly
        window.dispatchEvent(new Event('resize'));
      }, 350);
    }
  }

  function returnToLanding() {
    const landingEl = document.getElementById('landingView');
    const appEl = document.querySelector('.app-container');

    sessionStorage.removeItem('studentflow_session_entered');

    if (landingEl && appEl) {
      appEl.style.display = 'none';
      landingEl.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setupReturnToLandingTrigger() {
    const headerActions = document.querySelector('.header-actions');
    if (headerActions && !document.getElementById('returnToLandingBtn')) {
      const btn = document.createElement('button');
      btn.id = 'returnToLandingBtn';
      btn.className = 'icon-btn';
      btn.title = 'Ver Portada Principal';
      btn.setAttribute('aria-label', 'Ver Portada Principal');
      btn.innerHTML = '🌐';
      btn.style.marginRight = '4px';
      btn.addEventListener('click', returnToLanding);
      headerActions.insertBefore(btn, headerActions.firstChild);
    }
  }

  // Expose to window.StudentFlow
  window.StudentFlowLanding = {
    init: initLandingController,
    enterApp: enterApplication,
    showLanding: returnToLanding
  };

  // Launch when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLandingController);
  } else {
    initLandingController();
  }
})();

