"use strict";
(() => {
  let promptEvent = null;
  const buttons = [...document.querySelectorAll('.pwa-install')];
  const status = document.querySelector('.pwa-status');
  const help = document.querySelector('.pwa-help');
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const message = text => { if (status) status.textContent = text; };
  function refresh() { buttons.forEach(b => { b.hidden = installed(); }); if (installed()) message('Nexvora is running as an installed app.'); }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptEvent = e; refresh(); });
  window.addEventListener('appinstalled', () => { promptEvent = null; buttons.forEach(b => b.hidden = true); message('Nexvora has been installed.'); });
  buttons.forEach(b => b.addEventListener('click', async () => {
    if (installed()) return refresh();
    if (promptEvent) {
      const event = promptEvent; promptEvent = null;
      try { await event.prompt(); const choice = await event.userChoice; message(choice.outcome === 'accepted' ? 'Installation requested.' : 'Installation dismissed. You can install later.'); }
      catch (_) { if (help) help.open = true; message('Use your browser menu to install.'); }
    } else { if (help) help.open = true; message('Use the manual installation instructions below. If you opened this inside WhatsApp, open it in Chrome or Safari first.'); }
  }));
  refresh();
  if ('serviceWorker' in navigator && window.isSecureContext) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(e => console.warn('Nexvora offline support unavailable:', e)));
})();
