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
    audioSettings: ['Sound settings', '声音设置', '聲音設定', 'Impostazioni audio'],
    sound: ['Game sound effects', '游戏音效', '遊戲音效', 'Effetti sonori'],
    fullscreen: ['Fullscreen', '全屏', '全螢幕', 'Schermo intero'],
    install: ['Install game', '安装游戏', '安裝遊戲', 'Installa il gioco'],
    help: ['How to play', '玩法说明', '玩法說明', 'Come giocare'],
    career: ["Career", "升职闯关", "升職闖關", "Carriera"],
    solo: ["Solo Classic", "单人经典", "單人經典", "Singolo classico"],
    versus: ["Versus", "双人对战", "雙人對戰", "Sfida a due"],
    coop: ["Co-op", "双人合作", "雙人合作", "Cooperativa"],
    careerDesc: ["Upgrade gear and climb six kitchens.", "升级装备，挑战六间厨房。", "升級裝備，挑戰六間廚房。", "Potenzia gli attrezzi e scala sei cucine."],
    soloDesc: ["Catch golden hash browns and beat your best.", "接住金黄薯饼，刷新最高分。", "接住金黃薯餅，刷新最高分。", "Prendi le frittelle dorate e batti il tuo record."],
    versusDesc: ["Bump baskets and outscore your rival.", "碰撞抢位，比拼谁的分数更高。", "碰撞搶位，比拼誰的分數更高。", "Scontra i cestini e supera il tuo rivale."],
    coopDesc: ["Alternate catches for a relay bonus.", "轮流接薯饼，拿接力加分。", "輪流接薯餅，拿接力加分。", "Alternate le prese per un bonus staffetta."],
    modes: ["Modes", "玩法", "玩法", "Modalità"],
    guide: ["How to play", "新手指引", "新手指引", "Come giocare"],
    ready: ["Got it", "知道了", "知道了", "Ho capito"],
    careerRules: ["Reach the score target to unlock the next kitchen. Spend earned coins on tools, an auto-catcher, magnets or chef skills.", "达到目标分数即可解锁下一间厨房。用金币升级接盘、自动助手、磁铁或厨师技能。", "達到目標分數即可解鎖下一間廚房。用金幣升級接盤、自動助手、磁鐵或廚師技能。", "Raggiungi il punteggio richiesto per sbloccare la cucina successiva. Spendi le monete in attrezzi, assistente, magneti o abilità."],
    soloRules: ["Catch golden hash browns for points and coins. Avoid burnt bites and bombs.", "接住金黄薯饼赚取积分和金币，避开焦薯饼和炸弹。", "接住金黃薯餅賺取分數和金幣，避開焦薯餅和炸彈。", "Prendi le frittelle dorate per ottenere punti e monete. Evita quelle bruciate e le bombe."],
    versusRules: ["Compete on one screen. Baskets can bump each other. The higher score wins.", "两人同屏比拼。接盘可以相撞，分数更高的一方获胜。", "兩人同屏比拼。接盤可以相撞，分數更高的一方獲勝。", "Sfida sullo stesso schermo. I cestini possono scontrarsi. Vince chi fa più punti."],
    coopRules: ["Share the same screen and score. Take turns catching golden hash browns for a +5 relay bonus.", "两人同屏并共享分数，交替接住金黄薯饼可获得 5 分接力奖励。", "兩人同屏並共享分數，交替接住金黃薯餅可獲得 5 分接力獎勵。", "Condividete schermo e punteggio. Alternate le prese dorate per un bonus di 5 punti."],
    oneControls: ["Drag your catcher, use the mouse, or press A/D or ←/→.", "触屏拖动接盘，或用鼠标、A/D 或方向键移动。", "觸屏拖動接盤，或用滑鼠、A/D 或方向鍵移動。", "Trascina il cestino, usa il mouse oppure premi A/D o ←/→."],
    twoControls: ["Keyboard: P1 uses A/D, P2 uses ←/→. On touchscreens, each player starts their drag on their own half.", "键盘：玩家 1 用 A/D，玩家 2 用左右键。触屏：两人从各自半边开始拖动。", "鍵盤：玩家 1 用 A/D，玩家 2 用左右鍵。觸屏：兩人從各自半邊開始拖動。", "Tastiera: P1 usa A/D, P2 usa ←/→. Su touch, iniziate a trascinare ciascuno dalla propria metà."],
    installNote: [
      'iPhone/iPad in Safari: Share → Add to Home Screen. Android in Chrome: ⋮ → Install app or Add to Home screen. Desktop: use the browser’s install menu.',
      'iPhone/iPad 用 Safari 打开，点「分享 → 添加到主屏幕」。Android 用 Chrome 打开，点「⋮ → 安装应用」或「添加到主屏幕」。电脑可使用浏览器菜单里的安装选项。',
      'iPhone/iPad 用 Safari 開啟，再點「分享 → 加入主畫面」。Android 用 Chrome 開啟，再點「⋮ → 安裝應用程式」或「加到主畫面」。電腦可使用瀏覽器選單中的安裝選項。',
      'Safari su iPhone/iPad: Condividi → Aggiungi alla schermata Home. Chrome su Android: ⋮ → Installa app. Su computer usa il menu di installazione del browser.'
    ]
  };
  const modes = {
    career: {label:'career', scene:'scene-street.png'},
    '1p': {label:'solo', scene:'diner.png'},
    '2p-vs': {label:'versus', scene:'midnight-diner.png'},
    '2p-coop': {label:'coop', scene:'strawberry-diner.png'}
  };
  let selectedMode = 'career';
  const seenGuides = new Set();
  function languageIndex() {
    return Math.max(0, ['en', 'zh', 'zh-HK', 'it'].indexOf(CrunchI18n.language));
  }
  function translate() {
    const language = languageIndex();
    for (const element of document.querySelectorAll('[data-app], [data-app-aria]')) {
      if (element.dataset.appAria) {
        element.setAttribute('aria-label', strings[element.dataset.appAria][language]);
      } else {
        const key = element.dataset.app;
        if (key === 'title') element.innerHTML = strings.title[language];
        else element.textContent = strings[key][language];
      }
    }
    const label = modes[selectedMode].label;
    $('app-guide-rules').textContent = strings[label + 'Rules'][language];
    $('app-guide-controls').textContent = strings[selectedMode.startsWith('2p') ? 'twoControls' : 'oneControls'][language];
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
    $('app-mode-bar').hidden = !['select','setup'].includes(name);
    $('app-modes').hidden = name !== 'select';
    $('app-start').hidden = name !== 'setup';
    $('app-mode-heading').dataset.app = name === 'setup' ? modes[selectedMode].label : 'choose';
    $('app-home-button').querySelector('[data-app]').dataset.app = name === 'setup' ? 'modes' : 'home';
    if (name === 'home' || name === 'select') previewScene('diner.png');
    translate();
    if (name === 'home') refreshMascot();
  }
  function previewScene(scene) {
    root.style.setProperty('--app-scene', 'url("assets/' + scene + '")');
  }
  function openMode(id) {
    selectedMode = id;
    document.querySelector('.mode-tab[data-play-mode="' + id + '"]').click();
    previewScene(modes[id].scene);
    screen('setup');
    $('app-start').disabled = !$('canvas-host').querySelector('canvas');
    $('app-mode-heading').focus();
    let seen = seenGuides.has(id);
    try { seen ||= CrunchAppStorage.getItem('guide-' + id) === 'seen'; } catch {}
    if (!seen) $('app-guide').showModal();
  }
  $('app-guide').addEventListener('close', () => {
    seenGuides.add(selectedMode);
    try { CrunchAppStorage.setItem('guide-' + selectedMode, 'seen'); } catch {}
    $('app-start').focus({preventScroll:true});
  });
  for (const card of document.querySelectorAll('[data-app-mode]')) {
    const id = card.dataset.appMode;
    const preview = () => previewScene(modes[id].scene);
    card.addEventListener('pointerenter', preview);
    card.addEventListener('focus', preview);
    card.addEventListener('click', () => openMode(id));
  }
  $('app-mode-heading').tabIndex = -1;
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
    $('app-mode-heading').focus();
  });
  $('app-home-button').addEventListener('click', () => {
    if (root.dataset.arcadeApp === 'setup') {
      screen('select');
      document.querySelector('[data-app-mode="' + selectedMode + '"]').focus();
    } else {
      screen('home');
      $('app-play').focus();
    }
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
