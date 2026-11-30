(() => {
  const buttons = [...document.querySelectorAll('[data-music-toggle]')];
  const storage = window.CrunchAppStorage || localStorage;
  const music = document.createElement('audio');
  music.id = 'jamboree-audio';
  music.hidden = true;
  music.preload = 'auto';
  music.src = 'assets/hash-brown-jamboree.mp3';
  music.loop = true;
  music.volume = 0.45;
  document.body.append(music);

  const key = 'crunch-bgm-enabled';
  let enabled = true;
  try { enabled = storage.getItem(key) !== 'false'; } catch {}
  const labels = {
    en: ['Music', 'Background music', 'Tap to play background music'],
    zh: ['音乐', '背景音乐', '轻触即可播放背景音乐'],
    'zh-HK': ['音樂', '背景音樂', '輕觸即可播放背景音樂'],
    it: ['Musica', 'Musica di sottofondo', 'Tocca per avviare la musica']
  };
  function refresh() {
    const [label, name, prompt] = labels[window.CrunchI18n?.language] || labels.en;
    for (const button of buttons) {
      button.querySelector('[data-music-label]').textContent = label;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-pressed', String(enabled && !music.paused));
      button.dataset.musicState = !enabled ? 'off' : music.paused ? 'ready' : 'playing';
      button.title = enabled && music.paused ? prompt : 'Hash Brown Jamboree';
    }
  }
  function play() {
    if (!enabled || document.hidden || !music.paused) return;
    music.play().then(refresh, refresh);
  }
  function unlock(event) {
    if (!event.target.closest?.('[data-music-toggle]')) play();
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      enabled = music.paused;
      try { storage.setItem(key, String(enabled)); } catch {}
      if (enabled) play();
      else music.pause();
      refresh();
    });
  }
  document.addEventListener('click', unlock, true);
  document.addEventListener('keydown', unlock, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) music.pause();
    else play();
  });
  music.addEventListener('playing', refresh);
  music.addEventListener('pause', refresh);
  window.addEventListener('crunch-language-change', refresh);
  refresh();
  play();
})();
