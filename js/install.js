/* Install Island Readers: a calm grown-up option on Home and menu screens only.
   Hidden during trail stops, games, stories, and while audio is playing.
   Dismissal is remembered. Hidden when the app is already installed. */
(function () {
  'use strict';
  const IR = window.IR;
  if (!IR) return;
  const DISMISS_KEY = 'ir_install_dismissed';
  let deferredInstall = null;
  let chip = null;

  function standalone() {
    try {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
    } catch (e) { /* ignore */ }
    return navigator.standalone === true;
  }
  function dismissed() {
    try { return localStorage.getItem(DISMISS_KEY) === '1'; } catch (e) { return false; }
  }
  function rememberDismiss() {
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) { /* storage blocked */ }
  }
  function isIOS() {
    const ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  }
  function isSafari() {
    const ua = navigator.userAgent || '';
    return /Safari/.test(ua) && !/Chrome|CriOS|Chromium|Edg|OPR|Firefox|FxiOS|Android/.test(ua);
  }
  function isChromium() {
    const ua = navigator.userAgent || '';
    return /Chrome|CriOS|Edg|EdgiOS/.test(ua) && !/OPR|Firefox|FxiOS/.test(ua);
  }
  function hash() {
    return location.hash || '#/home';
  }
  function isMenuHash(hsh) {
    return hsh === '' || hsh === '#' || hsh === '#/' || hsh === '#/home'
      || hsh.indexOf('#/about') === 0
      || hsh.indexOf('#/privacy') === 0
      || hsh.indexOf('#/teachers') === 0
      || hsh.indexOf('#/songs') === 0
      || hsh.indexOf('#/library') === 0
      || hsh.indexOf('#/find') === 0
      || hsh.indexOf('#/tracker') === 0;
  }
  function audioBusy() {
    const nodes = document.querySelectorAll('audio, video');
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!n.paused && !n.ended) return true;
    }
    try {
      if (window.speechSynthesis && speechSynthesis.speaking) return true;
    } catch (e) { /* ignore */ }
    return false;
  }
  function canOffer() {
    if (standalone()) return false;
    if (isIOS() && isSafari()) return true;
    if (isChromium()) return true;
    return false;
  }
  function shouldShowChip() {
    if (!canOffer()) return false;
    if (dismissed()) return false;
    if (!isMenuHash(hash())) return false;
    if (audioBusy()) return false;
    return true;
  }

  function shareIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'ir-install-share');
    svg.innerHTML = '<path fill="currentColor" d="M12 3.2 8.8 6.4l1.4 1.4L11 6.99V15h2V6.99l.8.81 1.4-1.4L12 3.2zM6 10H4v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9h-2v9H6v-9z"/>';
    return svg;
  }

  function hideChip() {
    if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
    chip = null;
  }

  function fitHomeCard() {
    const side = document.querySelector('.screen.home .homeside');
    const pics = side && side.querySelector('.zfpics');
    const card = side && side.querySelector('.ir-install-chip');
    if (!side || !pics || !card) return;
    try {
      if (!window.matchMedia('(min-width:1000px)').matches) return;
    } catch (e) { return; }
    const extra = side.scrollHeight - side.clientHeight;
    if (extra <= 2) return;
    const art = side.querySelector('.homeart') || pics;
    const next = Math.max(72, Math.round(art.getBoundingClientRect().height - extra - 6));
    const home = document.querySelector('.screen.home');
    if (home) home.style.setProperty('--ir-homeart-max', next + 'px');
  }

  function mountChip(node) {
    const home = document.querySelector('.screen.home');
    if (home) {
      const side = home.querySelector('.homeside');
      const panel = side && side.querySelector('.homepanel');
      if (!side || !panel) return false;
      panel.after(node);
      try { window.dispatchEvent(new Event('resize')); } catch (e) { /* ignore */ }
      requestAnimationFrame(() => { fitHomeCard(); requestAnimationFrame(fitHomeCard); });
      setTimeout(fitHomeCard, 80);
      setTimeout(fitHomeCard, 320);
      try {
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitHomeCard());
      } catch (e) { /* ignore */ }
      return true;
    }
    const screen = document.querySelector('#app > .screen');
    if (!screen) return false;
    screen.insertBefore(node, screen.firstChild);
    return true;
  }

  function paintChip() {
    if (!shouldShowChip()) { hideChip(); return; }
    if (chip && chip.isConnected) return;
    hideChip();
    chip = document.createElement('div');
    chip.className = 'ir-install-chip';
    chip.setAttribute('role', 'region');
    chip.setAttribute('aria-label', 'Install Island Readers');
    const text = document.createElement('p');
    text.className = 'ir-install-text';
    const actions = document.createElement('div');
    actions.className = 'ir-install-actions';
    if (isIOS() && isSafari()) {
      chip.classList.add('is-ios');
      text.append(shareIcon(), document.createTextNode(' Tap Share, then Add to Home Screen'));
    } else {
      text.textContent = 'Install Island Readers';
      const go = document.createElement('button');
      go.type = 'button';
      go.className = 'ir-install-go';
      go.textContent = 'Install';
      go.addEventListener('click', () => { promptInstall(); });
      actions.append(go);
    }
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'ir-install-x';
    close.setAttribute('aria-label', 'Dismiss install option');
    close.textContent = 'Not now';
    close.addEventListener('click', () => { rememberDismiss(); hideChip(); try { window.dispatchEvent(new Event('resize')); } catch (e) { /* ignore */ } });
    actions.append(close);
    chip.append(text, actions);
    if (!mountChip(chip)) hideChip();
  }

  async function promptInstall() {
    if (standalone()) return;
    if (deferredInstall) {
      deferredInstall.prompt();
      try { await deferredInstall.userChoice; } catch (e) { /* ignore */ }
      deferredInstall = null;
      paintChip();
      refreshSettings();
      return;
    }
    const msg = (isIOS() && isSafari())
      ? 'Tap Share, then Add to Home Screen.'
      : 'Use your browser menu: Install app.';
    const note = document.createElement('div');
    note.className = 'toast';
    note.setAttribute('role', 'status');
    note.textContent = msg;
    document.body.append(note);
    setTimeout(() => note.remove(), 3200);
  }

  function settingsButton() {
    const b = document.createElement('button');
    b.className = 'gulink ir-install-settings';
    b.type = 'button';
    if (standalone()) {
      b.textContent = 'Island Readers is installed on this device';
      b.disabled = true;
    } else {
      b.textContent = 'Install app';
      b.addEventListener('click', () => { promptInstall(); });
    }
    return b;
  }

  function refreshSettings() {
    document.querySelectorAll('.ir-install-settings').forEach((old) => {
      const next = settingsButton();
      old.replaceWith(next);
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e;
    paintChip();
    refreshSettings();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    hideChip();
    refreshSettings();
  });
  window.addEventListener('hashchange', () => { setTimeout(paintChip, 0); });
  window.addEventListener('resize', () => { requestAnimationFrame(fitHomeCard); });
  document.addEventListener('play', () => paintChip(), true);
  document.addEventListener('pause', () => paintChip(), true);
  document.addEventListener('ended', () => paintChip(), true);

  IR.install = {
    prompt: promptInstall,
    settingsButton: settingsButton,
    standalone: standalone,
    canOffer: canOffer,
    shouldShowChip: shouldShowChip,
    isMenuHash: isMenuHash,
    paint: paintChip
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintChip);
  else paintChip();
})();
