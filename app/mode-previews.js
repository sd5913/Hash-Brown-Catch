(() => {
  const art = window.CrunchArt;
  const grid = document.getElementById('app-modes');
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const potato = art.makePotato(0);
  const mascot = art.makePotato(0, false, true);
  const burnt = art.makePotato(0, true);
  const clips = [...grid.querySelectorAll('canvas')].map(canvas => ({
    mode: canvas.closest('button').dataset.appMode,
    ctx: canvas.getContext('2d')
  }));
  const teamColors = ['#c64839', '#328791'];
  const W = 160, H = 61;

  function sprite(ctx, image, x, y, height) {
    const width = height * image.width / image.height;
    ctx.drawImage(image, Math.round(x - width / 2), Math.round(y - height / 2), Math.round(width), height);
  }
  function box(ctx, color, x, y, w, h) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function catcher(ctx, x, y, color, size = 30) {
    box(ctx, '#58372c', x - size / 2, y - 2, size, 3);
    box(ctx, color, x - size / 2 + 2, y + 1, size - 4, 10);
    box(ctx, '#ffda88', x - size / 2 + 5, y + 3, size - 10, 2);
    box(ctx, '#58372c', x - size / 2 + 4, y + 11, size - 8, 2);
  }
  function spark(ctx, x, y, color = '#ffd56c') {
    box(ctx, color, x - 5, y - 1, 11, 3);
    box(ctx, color, x - 1, y - 5, 3, 11);
  }
  function paint({ctx, mode}, t) {
    ctx.clearRect(0,0,W,H);
    ctx.imageSmoothingEnabled = false;
    const cycle = t % 1;
    if (mode === 'career') {
      sprite(ctx, mascot, 36, 29 + Math.sin(t * 6) * 2, 45);
      box(ctx,'#ad744d',63,45,18,4);
      box(ctx,'#e4ad5b',81,34,17,4);
      box(ctx,'#ffda88',98,23,23,4);
      catcher(ctx,111,12,'#c86e31',24);
      spark(ctx,130,7);
      return;
    }
    if (mode === '1p') {
      const x = 75 + Math.sin(t * 2.5) * 25;
      catcher(ctx,x,43,teamColors[0]);
      sprite(ctx,potato,x,4 + cycle * 38,22);
      sprite(ctx,burnt,127,24,17);
      if (cycle > .76) spark(ctx,x+16,27);
      return;
    }
    if (mode === '2p-vs') {
      const step = 12 * Math.abs(Math.sin(t * 2.4));
      catcher(ctx,61 + step,40,teamColors[0]);
      catcher(ctx,99 - step,40,teamColors[1]);
      sprite(ctx,potato,80,7 + cycle * 27,19);
      if (step > 9) spark(ctx,80,43);
      return;
    }
    const left = Math.floor(t) % 2 === 0;
    catcher(ctx,48,40,teamColors[0]);
    catcher(ctx,112,40,teamColors[1]);
    sprite(ctx,potato,left ? 48 : 112,6 + cycle * 32,22);
    for (let i=0;i<5;i++) box(ctx,'#fff0b7',66 + i * 6,32,3,2);
    if (cycle > .64) spark(ctx,left ? 57 : 121,26);
  }
  let frame = 0;
  function draw(now) {
    frame = 0;
    if (grid.hidden) return;
    const time = quiet.matches ? .8 : now / 1000;
    for (const clip of clips) paint(clip,time);
    if (!quiet.matches) frame = requestAnimationFrame(draw);
  }
  const observer = new MutationObserver(() => {
    if (!grid.hidden && !frame) frame = requestAnimationFrame(draw);
  });
  observer.observe(grid,{attributes:true,attributeFilter:['hidden']});
  quiet.addEventListener('change', () => {
    if (!grid.hidden && !frame) frame = requestAnimationFrame(draw);
  });
})();
