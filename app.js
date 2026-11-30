(() => {
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const installed = () => navigator.standalone ||
    ['fullscreen', 'standalone', 'window-controls-overlay'].some(mode =>
      matchMedia('(display-mode: ' + mode + ')').matches);
  if (!root.dataset.arcadeApp) return;

  const manifest = document.createElement('link');
  manifest.rel = 'manifest';
  manifest.href = 'manifest.webmanifest';
  document.head.append(manifest);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Offline setup:', error));
  }
  const strings = {
    title: ['HASH BROWN <span>CATCH!</span>', '薯饼<span>接接乐</span>', '薯餅<span>接接樂</span>', 'HASH BROWN <span>CATCH!</span>'],
    play: ['PLAY', '开始玩', '開始玩', 'GIOCA'],
    menu: ['Game menu', '游戏菜单', '遊戲選單', 'Menu di gioco'],
    shop: ['Shop', '商城', '商店', 'Negozio'],
    avatar: ['Avatar', '我的形象', '我的造型', 'Avatar'],
    board: ['Leaderboard', '排行榜', '排行榜', 'Classifica'],
    settings: ['Settings', '设置', '設定', 'Impostazioni'],
    home: ['Lobby', '大厅', '大廳', 'Menu'],
    choose: ['Choose a mode', '选择游戏模式', '選擇遊戲模式', 'Scegli una modalità'],
    start: ['Start game', '开始游戏', '開始遊戲', 'Inizia'],
    close: ['Close', '关闭', '關閉', 'Chiudi'],
    sound: ['Sound', '声音', '音效', 'Audio'],
    fullscreen: ['Fullscreen', '全屏', '全螢幕', 'Schermo intero'],
    install: ['Install game', '安装游戏', '安裝遊戲', 'Installa il gioco'],
    help: ['How to play', '玩法说明', '玩法說明', 'Come giocare'],
    installNote: [
      'iPhone/iPad in Safari: Share → Add to Home Screen. Android in Chrome: ⋮ → Install app or Add to Home screen. Desktop: use the browser’s install menu.',
      'iPhone/iPad 用 Safari 打开，点「分享 → 添加到主屏幕」。Android 用 Chrome 打开，点「⋮ → 安装应用」或「添加到主屏幕」。电脑可使用浏览器菜单里的安装选项。',
      'iPhone/iPad 用 Safari 開啟，再點「分享 → 加入主畫面」。Android 用 Chrome 開啟，再點「⋮ → 安裝應用程式」或「加到主畫面」。電腦可使用瀏覽器選單中的安裝選項。',
      'Safari su iPhone/iPad: Condividi → Aggiungi alla schermata Home. Chrome su Android: ⋮ → Installa app. Su computer usa il menu di installazione del browser.'
    ]
  };
  function translate() {
    const language = Math.max(0, ['en', 'zh', 'zh-HK', 'it'].indexOf(CrunchI18n.language));
    for (const element of document.querySelectorAll('[data-app], [data-app-aria]')) {
      if (element.dataset.appAria) {
        element.setAttribute('aria-label', strings[element.dataset.appAria][language]);
      } else {
        const key = element.dataset.app;
        if (key === 'title') element.innerHTML = strings.title[language];
        else element.textContent = strings[key][language];
      }
    }
  }
  for (const element of document.querySelectorAll('[data-app], [data-app-aria]')) {
    element.dataset.userText = 'true';
  }
  window.addEventListener('crunch-language-change', translate);
  translate();

  function refreshMascot() {
    const avatar = CrunchArcade.loadAvatars().p1;
    CrunchArt.draw($('app-mascot'), 'avatar', avatar.hex);
  }
  function screen(name) {
    root.dataset.arcadeApp = name;
    $('app-home').hidden = name !== 'home';
    $('app-mode-bar').hidden = name !== 'select';
    $('app-start').hidden = name !== 'select';
    if (name === 'home') refreshMascot();
  }
  window.addEventListener('crunch-profile-change', refreshMascot);
  $('avatar-dialog').addEventListener('close', refreshMascot);
  screen('home');

  let wantsFullscreen = true;
  try { wantsFullscreen = CrunchAppStorage.getItem('crunch-app-fullscreen') !== 'false'; } catch {}
  function enterFullscreen() {
    if (navigator.standalone || matchMedia('(display-mode: fullscreen)').matches || document.fullscreenElement) return;
    root.requestFullscreen?.()?.catch(() => {});
  }
  $('app-play').addEventListener('click', () => {
    screen('select');
    $('app-start').disabled = !$('canvas-host').querySelector('canvas');
    document.querySelector('.mode-tab.selected')?.focus();
  });
  $('app-home-button').addEventListener('click', () => {
    screen('home');
    $('app-play').focus();
  });
  $('app-start').addEventListener('click', () => {
    if (wantsFullscreen) enterFullscreen();
    $('start-button').click();
  });
  const ready = new MutationObserver(() => {
    if (!$('canvas-host').querySelector('canvas')) return;
    $('app-start').disabled = false;
    ready.disconnect();
  });
  ready.observe($('canvas-host'), {childList: true});

  window.addEventListener('crunch-app-state', ({detail}) => {
    if (detail === 'menu') {
      screen('home');
      $('app-play').focus();
    } else {
      screen('game');
    }
  });

  for (const button of document.querySelectorAll('[data-open]')) {
    button.addEventListener('click', () => $(button.dataset.open).click());
  }
  $('app-settings').addEventListener('click', () => {
    $('app-sound').setAttribute('aria-pressed', String($('sound-button').getAttribute('aria-pressed') !== 'true'));
    $('app-fullscreen').setAttribute('aria-pressed', String(wantsFullscreen));
    $('app-install').hidden = Boolean(installed());
    $('app-settings-dialog').showModal();
  });
  $('app-close-settings').addEventListener('click', () => $('app-settings-dialog').close());
  $('app-sound').addEventListener('click', () => {
    $('sound-button').click();
    $('app-sound').setAttribute('aria-pressed', String($('sound-button').getAttribute('aria-pressed') !== 'true'));
  });
  $('app-fullscreen').addEventListener('click', () => {
    wantsFullscreen = !wantsFullscreen;
    try { CrunchAppStorage.setItem('crunch-app-fullscreen', String(wantsFullscreen)); } catch {}
    $('app-fullscreen').setAttribute('aria-pressed', String(wantsFullscreen));
    if (!wantsFullscreen && document.fullscreenElement) document.exitFullscreen().catch(() => {});
  });
  $('app-help').addEventListener('click', () => {
    $('app-settings-dialog').close();
    $('how-button').click();
  });

  let installPrompt;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = undefined;
    $('app-install').hidden = true;
  });
  $('app-install').addEventListener('click', async () => {
    if (installPrompt) {
      const prompt = installPrompt;
      installPrompt = undefined;
      await prompt.prompt();
    } else {
      $('app-install-note').hidden = false;
    }
  });
})();
