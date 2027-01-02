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
    text.textContent = 'Install Island Readers';
    const go = document.createElement('button');
    go.type = 'button';
    go.className = 'ir-install-go';
    go.textContent = 'Install';
    go.addEventListener('click', () => { promptInstall(); });
    actions.append(go);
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

  let help = null;
  let closeHelp = null;

  function installHelp() {
    const ua = navigator.userAgent || '';
    if (standalone()) {
      return { title: 'Already installed', message: 'Island Readers is already installed on this device.' };
    }
    const knownApp = /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Line\/|TikTok|musical_ly|BytedanceWebview|Twitter|LinkedInApp|Snapchat|Pinterest|GSA\/|Slack|Discord|MicroMessenger|WhatsApp|Grok|; wv\)/i;
    const ios = isIOS();
    const iosBrowser = /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|Ddg\//i.test(ua);
    const iosWebView = ios && !iosBrowser && !(/Version\//.test(ua) && /Safari/.test(ua));
    if (knownApp.test(ua) || iosWebView) {
      return {
        title: 'Install Island Readers',
        message: 'Open islandreadersapp.com in Safari first.',
        steps: [
          'Open Safari yourself.',
          'Type islandreadersapp.com into the address bar and go to the site.',
          'Tap Settings, then Install app.'
        ]
      };
    }
    if (ios && /CriOS/.test(ua)) {
      return {
        title: 'Install Island Readers',
        iosIcons: true,
        steps: [
          'Tap the Share icon in the address bar.',
          'Scroll down and tap Add to Home Screen.',
          'Tap Add.'
        ]
      };
    }
    if (ios && !iosBrowser) {
      return {
        title: 'Install Island Readers',
        iosIcons: true,
        steps: [
          'Tap the Share button (the square with an arrow pointing up) in the bar at the bottom. If you don\'t see it, tap the bottom of the screen to show the bar. On newer iPhones, it may be inside the ••• button.',
          'Scroll down and tap Add to Home Screen.',
          'Tap Add.'
        ]
      };
    }
    if (/Android/i.test(ua)) {
      return {
        title: 'Install Island Readers',
        steps: [
          'In Chrome, tap the three-dot menu (⋮) at the top right.',
          'Tap Add to Home screen or Install app.',
          'Follow the steps on the screen.'
        ],
        note: 'Using another browser? Open this site in Chrome first.'
      };
    }
    if (ios) {
      return {
        title: 'Install Island Readers',
        message: 'Open islandreadersapp.com in Safari first.',
        steps: [
          'Open Safari and go to islandreadersapp.com.',
          'Tap Settings, then Install app.'
        ]
      };
    }
    return {
      title: 'Install Island Readers',
      steps: [
        'In Chrome or Edge, click the install icon at the right end of the address bar, or open the browser menu and choose Install Island Readers.'
      ],
      note: 'Using Safari on a Mac? Open the File menu and choose Add to Dock.'
    };
  }

  function element(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }

  function iosIcon(addToHome) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'ir-install-icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const paths = addToHome
      ? ['M7 3.5h10a3.5 3.5 0 0 1 3.5 3.5v10a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 17V7A3.5 3.5 0 0 1 7 3.5z', 'M12 8v8M8 12h8']
      : ['M8.5 9H7A3.5 3.5 0 0 0 3.5 12.5v5A3.5 3.5 0 0 0 7 21h10a3.5 3.5 0 0 0 3.5-3.5v-5A3.5 3.5 0 0 0 17 9h-1.5', 'M12 15V3M7.5 7.5 12 3l4.5 4.5'];
    paths.forEach((d) => {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', d);
      svg.append(path);
    });
    return svg;
  }

  function showInstallHelp() {
    if (help) return;
    const trigger = document.activeElement;
    const info = installHelp();
    const overlay = element('div', 'ir-install-overlay');
    const panel = element('div', 'ir-install-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'ir-install-title');
    const title = element('h2', 'ir-install-title', info.title);
    title.id = 'ir-install-title';
    panel.append(title);
    if (info.message) panel.append(element('p', 'ir-install-message', info.message));
    if (info.steps) {
      const list = element('ol', 'ir-install-steps');
      info.steps.forEach((step, index) => {
        const li = element('li');
        li.textContent = step;
        if (info.iosIcons && index < 2) {
          const label = index === 1 ? 'Add to Home Screen' : (step.includes('Share button') ? 'Share button' : 'Share icon');
          const end = step.indexOf(label) + label.length;
          const start = step.lastIndexOf(' ', end - 1) + 1;
          const group = element('span', 'ir-install-icon-label');
          group.append(document.createTextNode(step.slice(start, end)), iosIcon(index === 1));
          let rest = end;
          if (step.slice(rest) === '.') {
            group.append(document.createTextNode('.'));
            rest++;
          }
          li.textContent = '';
          li.append(document.createTextNode(step.slice(0, start)), group, document.createTextNode(step.slice(rest)));
        }
        list.append(li);
      });
      panel.append(list);
    }
    if (info.note) panel.append(element('p', 'ir-install-note', info.note));
    const close = element('button', 'ir-install-go ir-install-close', 'Close');
    close.type = 'button';
    panel.append(close);
    overlay.append(panel);
    help = overlay;

    closeHelp = function (restore) {
      overlay.remove();
      document.removeEventListener('keydown', onKey, true);
      help = null;
      closeHelp = null;
      if (restore && trigger && trigger.isConnected && trigger.focus) trigger.focus({ preventScroll: true });
    };
    function onKey(e) {
      if (e.key === 'Escape' || e.key === 'Tab') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.key === 'Escape') closeHelp(true);
        else close.focus({ preventScroll: true });
      }
    }
    document.addEventListener('keydown', onKey, true);
    close.addEventListener('click', () => closeHelp(true));
    overlay.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target === overlay) closeHelp(true);
    });
    document.body.append(overlay);
    close.focus({ preventScroll: true });
  }

  async function promptInstall() {
    if (standalone()) { showInstallHelp(); return; }
    if (deferredInstall) {
      deferredInstall.prompt();
      try { await deferredInstall.userChoice; } catch (e) { /* ignore */ }
      deferredInstall = null;
      paintChip();
      refreshSettings();
      return;
    }
    showInstallHelp();
  }

  function settingsButton() {
    const b = document.createElement('button');
    b.className = 'gulink ir-install-settings';
    b.type = 'button';
    b.textContent = standalone() ? 'Island Readers is installed on this device' : 'Install app';
    b.addEventListener('click', () => { promptInstall(); });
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
    if (closeHelp) closeHelp(false);
    deferredInstall = null;
    hideChip();
    refreshSettings();
  });
  window.addEventListener('hashchange', () => { if (closeHelp) closeHelp(false); setTimeout(paintChip, 0); });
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
