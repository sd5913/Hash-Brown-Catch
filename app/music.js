(() => {
  const buttons = [...document.querySelectorAll('[data-music-toggle]')];
  const storage = window.CrunchAppStorage || {
    getItem: key => localStorage.getItem(key),
    setItem: (key, value) => localStorage.setItem(key, value)
  };
  const music = new Audio();
  music.preload = 'none';
  music.src = 'assets/hash-brown-jamboree.mp3';
  music.loop = true;
  music.volume = 0.27;

  const key = 'crunch-bgm-enabled';
  let enabled = true;
  let started = false;
  try { enabled = storage.getItem(key) !== 'false'; } catch {}
  const labels = {
    en: ['Music', 'Background music'],
    zh: ['音乐', '背景音乐'],
    'zh-HK': ['音樂', '背景音樂'],
    it: ['Musica', 'Musica di sottofondo']
  };
  function refresh() {
    const [label, name] = labels[window.CrunchI18n?.language] || labels.en;
    for (const button of buttons) {
      button.querySelector('[data-music-label]').textContent = label;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-pressed', String(enabled));
      button.title = 'Hash Brown Jamboree';
    }
  }
  function play() {
    if (!enabled || document.hidden) return;
    started = true;
    music.play().catch(() => {});
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      enabled = music.paused && (!started || enabled) ? true : !enabled;
      if (enabled) play();
      else music.pause();
      try { storage.setItem(key, String(enabled)); } catch {}
      refresh();
    });
  }
  for (const id of ['app-play', 'app-start', 'start-button', 'replay-button']) {
    document.getElementById(id)?.addEventListener('click', play, {capture:true});
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) music.pause();
    else if (started && enabled) play();
  });
  window.addEventListener('crunch-language-change', refresh);
  refresh();
})();
