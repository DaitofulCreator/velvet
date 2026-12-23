(() => {
  if (!window.isSecureContext || location.protocol === 'file:' ||
      location.hostname === 'appassets.androidplatform.net') return;
  const install = document.querySelector('#install');
  const help = document.querySelector('#installHelp');
  const standalone = matchMedia('(display-mode: standalone)');
  let promptEvent;
  const refresh = () => {
    install.hidden = !document.body.classList.contains('home') ||
      standalone.matches || navigator.standalone === true;
  };
  new MutationObserver(refresh).observe(document.body, {attributes:true, attributeFilter:['class']});
  standalone.addEventListener?.('change', refresh);
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    refresh();
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    install.hidden = true;
    help.close();
  });
  document.querySelector('#closeHelp').onclick = () => help.close();
  install.onclick = async () => {
    if (promptEvent) {
      const event = promptEvent;
      promptEvent = null;
      try { await event.prompt(); return; } catch {}
    }
    const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    document.querySelector('#instructions').textContent = apple
      ? 'Open Velvet in Safari. Tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.'
      : /Android/.test(navigator.userAgent)
      ? 'Open Velvet in Chrome. Tap ⋮, then Add to Home screen. Choose Install if shown.'
      : 'Open Velvet in Chrome or Edge and look for Install in the address bar or browser menu. On Mac, you can also use Safari → File → Add to Dock.';
    help.showModal();
  };
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).catch(() => {
      document.querySelector('footer').textContent='Offline mode is unavailable in this browser.';
    });
  }
  refresh();
})();
