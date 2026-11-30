// Original Audio Manager: user-initiated ambient WAV loop + subtle Web Audio API UI/transition SFX
import { AUDIO_CONFIG } from '../data/config.js';
import { I18N } from '../data/i18n.js';

export function initAudioManager() {
  const sndBtn = document.getElementById('snd');
  const sfxBtn = document.getElementById('sfx-toggle');
  if (!sndBtn) return;

  const bg = new Audio(AUDIO_CONFIG.ambientSrc);
  bg.loop = true;
  bg.volume = AUDIO_CONFIG.ambientVolume;

  let wantAmbient = false; // Strictly NO autoplay before explicit user interaction
  let heldByMedia = false;
  let sfxEnabled = AUDIO_CONFIG.sfxEnabledByDefault;
  let userActivatedSfx = false;
  let actx = null;

  function ensureAudioCtx() {
    if (!actx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      actx = new Ctor();
    }
    if (actx && actx.state === 'suspended') {
      actx.resume().catch(() => {});
    }
    return actx;
  }

  function syncAmbient() {
    const active = wantAmbient && !heldByMedia;
    sndBtn.classList.toggle('on', active);
    sndBtn.setAttribute('aria-pressed', String(active));
    if (active) {
      const p = bg.play();
      p && p.catch(() => {});
    } else {
      bg.pause();
    }
  }

  sndBtn.addEventListener('click', () => {
    userActivatedSfx = true;
    wantAmbient = !wantAmbient;
    syncAmbient();
    window.__sfx && window.__sfx('click');
  });

  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      userActivatedSfx = true;
      sfxEnabled = !sfxEnabled;
      sfxBtn.setAttribute('aria-pressed', String(sfxEnabled));
      updateSfxLabel(document.documentElement.lang || 'en');
      if (sfxEnabled) window.__sfx('click');
    });
  }

  // Enable subtle SFX once the visitor performs an explicit click/keydown gesture (does NOT autoplay music)
  const unlockSfx = () => {
    userActivatedSfx = true;
    document.removeEventListener('pointerdown', unlockSfx, true);
    document.removeEventListener('keydown', unlockSfx, true);
  };
  document.addEventListener('pointerdown', unlockSfx, true);
  document.addEventListener('keydown', unlockSfx, true);

  // Subtle synthesized operational tones (no external SFX files needed)
  window.__sfx = function (type) {
    if (!sfxEnabled || !userActivatedSfx) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'chapter') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(290, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.14);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === 'transition') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.11);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.07);
      }
    } catch {
      // Ignore WebAudio blocks cleanly
    }
  };

  function anyMediaPlaying() {
    return [].some.call(document.querySelectorAll('video,audio'), (m) => m !== bg && !m.paused);
  }

  window.__pause = function (flag) {
    heldByMedia = Boolean(flag) || anyMediaPlaying();
    syncAmbient();
  };

  document.addEventListener(
    'play',
    (e) => {
      const t = e.target;
      if (t && (t.tagName === 'VIDEO' || t.tagName === 'AUDIO') && t !== bg) {
        heldByMedia = true;
        syncAmbient();
      }
    },
    true
  );

  document.addEventListener(
    'pause',
    (e) => {
      const t = e.target;
      if (t && (t.tagName === 'VIDEO' || t.tagName === 'AUDIO') && t !== bg) {
        window.__pause(false);
      }
    },
    true
  );

  exportSfxUpdater(sfxBtn, () => sfxEnabled);
  updateSfxLabel(document.documentElement.lang || 'en');
}

let _sfxUpdater = null;
function exportSfxUpdater(btn, getEnabled) {
  _sfxUpdater = (lang) => {
    if (!btn) return;
    const dict = (I18N[lang] || I18N.en).controls;
    btn.textContent = getEnabled() ? dict.sfxOn : dict.sfxOff;
  };
}

export function updateSfxLabel(lang) {
  if (_sfxUpdater) _sfxUpdater(lang);
}
