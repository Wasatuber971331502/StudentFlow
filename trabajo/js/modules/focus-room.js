/**
 * ============================================================================
 * STUDENTFLOW 2.0 — Focus Room
 * Immersive concentration environment with Web Audio API multi-track synthesis,
 * 6 ambient presets, independent volume controls, and Fullscreen mode
 * ============================================================================
 */

(function () {
  'use strict';

  let focusAudioCtx = null;
  let rainGain = null;
  let waveGain = null;
  let cafeGain = null;
  let isPlaying = false;

  const PRESETS = {
    'biblioteca': { rain: 0.1, wave: 0.4, cafe: 0.1, name: 'Biblioteca Silenciosa' },
    'lluvia': { rain: 0.7, wave: 0.2, cafe: 0.0, name: 'Lluvia en Ventana' },
    'bosque': { rain: 0.2, wave: 0.5, cafe: 0.0, name: 'Bosque Profundo' },
    'cafeteria': { rain: 0.0, wave: 0.2, cafe: 0.6, name: 'Cafetería Acogedora' },
    'noche': { rain: 0.2, wave: 0.6, cafe: 0.0, name: 'Noche Estrellada' },
    'minimalista': { rain: 0.0, wave: 0.3, cafe: 0.0, name: 'Zen Minimalista' }
  };

  function initFocusRoom() {
    setupPresets();
    setupSliders();
    setupControls();
  }

  function setupAudioContext() {
    if (focusAudioCtx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      focusAudioCtx = new AudioContext();

      // Track 1: Rain (Pink Noise filtered)
      const bufferSize = focusAudioCtx.sampleRate * 2;
      const noiseBuffer = focusAudioCtx.createBuffer(1, bufferSize, focusAudioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        output[i] = (b0 + b1 + b2) * 0.11;
      }
      const noiseNode = focusAudioCtx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      const rainFilter = focusAudioCtx.createBiquadFilter();
      rainFilter.type = 'lowpass';
      rainFilter.frequency.value = 1000;

      rainGain = focusAudioCtx.createGain();
      rainGain.gain.value = 0.2;
      noiseNode.connect(rainFilter);
      rainFilter.connect(rainGain);
      rainGain.connect(focusAudioCtx.destination);
      noiseNode.start();

      // Track 2: Alpha Binaural Waves (200Hz + 210Hz = 10Hz Alpha beat)
      const osc1 = focusAudioCtx.createOscillator();
      const osc2 = focusAudioCtx.createOscillator();
      osc1.frequency.value = 200;
      osc2.frequency.value = 210;

      waveGain = focusAudioCtx.createGain();
      waveGain.gain.value = 0.2;
      osc1.connect(waveGain);
      osc2.connect(waveGain);
      waveGain.connect(focusAudioCtx.destination);
      osc1.start();
      osc2.start();

      // Track 3: Cafe Ambient Rumble
      const cafeOsc = focusAudioCtx.createOscillator();
      cafeOsc.type = 'triangle';
      cafeOsc.frequency.value = 85;
      cafeGain = focusAudioCtx.createGain();
      cafeGain.gain.value = 0.0;
      cafeOsc.connect(cafeGain);
      cafeGain.connect(focusAudioCtx.destination);
      cafeOsc.start();

      isPlaying = true;
    } catch (e) {
      console.warn("AudioContext not allowed yet without user interaction", e);
    }
  }

  function setupPresets() {
    const cards = document.querySelectorAll('.focus-preset-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        const presetKey = card.getAttribute('data-preset');
        const p = PRESETS[presetKey];
        if (!p) return;

        setupAudioContext();

        if (rainGain) rainGain.gain.value = p.rain;
        if (waveGain) waveGain.gain.value = p.wave;
        if (cafeGain) cafeGain.gain.value = p.cafe;

        const sRain = document.getElementById('sliderRain');
        const sWave = document.getElementById('sliderWave');
        const sCafe = document.getElementById('sliderCafe');
        if (sRain) sRain.value = p.rain * 100;
        if (sWave) sWave.value = p.wave * 100;
        if (sCafe) sCafe.value = p.cafe * 100;

        const title = document.getElementById('focusActivePresetTitle');
        if (title) title.textContent = p.name;
      });
    });
  }

  function setupSliders() {
    const sRain = document.getElementById('sliderRain');
    const sWave = document.getElementById('sliderWave');
    const sCafe = document.getElementById('sliderCafe');

    if (sRain) sRain.addEventListener('input', (e) => {
      setupAudioContext();
      if (rainGain) rainGain.gain.value = e.target.value / 100;
    });

    if (sWave) sWave.addEventListener('input', (e) => {
      setupAudioContext();
      if (waveGain) waveGain.gain.value = e.target.value / 100;
    });

    if (sCafe) sCafe.addEventListener('input', (e) => {
      setupAudioContext();
      if (cafeGain) cafeGain.gain.value = e.target.value / 100;
    });
  }

  function setupControls() {
    const toggleBtn = document.getElementById('focusAudioToggleBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        setupAudioContext();
        if (focusAudioCtx) {
          if (focusAudioCtx.state === 'suspended') {
            focusAudioCtx.resume();
            toggleBtn.textContent = '🔊 Pausar Sonido';
          } else if (focusAudioCtx.state === 'running') {
            focusAudioCtx.suspend();
            toggleBtn.textContent = '🔈 Iniciar Sonido';
          }
        }
      });
    }

    const fsBtn = document.getElementById('focusFullscreenBtn');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => {
        const el = document.getElementById('focusRoomSection');
        if (!el) return;
        if (!document.fullscreenElement) {
          el.requestFullscreen().catch(err => console.warn(err));
          fsBtn.textContent = 'Salir de Pantalla Completa';
        } else {
          document.exitFullscreen().catch(err => console.warn(err));
          fsBtn.textContent = '⛶ Pantalla Completa';
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFocusRoom);
  } else {
    initFocusRoom();
  }
})();

