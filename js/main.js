/* Collega lo scorrimento della pagina alla scena. */
(function () {
  const $ = q => document.querySelector(q);
  const stage = $('.stage'), chapters = $('.chapters');
  const articles = [...chapters.children], rail = [...document.querySelectorAll('.rail a')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 860px)');

  // Copia chiara dei testi: compare dove il testo passa sotto il livello del suolo.
  const under = chapters.cloneNode(true);
  under.classList.add('under');
  under.setAttribute('aria-hidden', 'true');
  under.inert = true;
  under.querySelectorAll('[id]').forEach(e => { e.dataset.id = e.id; });
  // gli stili dei capitoli usano gli id: qui servono solo le misure
  articles.forEach((a, i) => {
    const c = under.children[i];
    c.removeAttribute('id');
    const fit = () => { c.firstElementChild.style.paddingTop = getComputedStyle(a.firstElementChild).paddingTop; };
    fit(); addEventListener('resize', fit);
  });
  chapters.after(under);

  // Sul grande schermo l'albero sta a destra del testo, sul telefono al centro.
  const scene = new KumuScene(stage.querySelector('canvas'), { anchor: w => narrow.matches ? .5 : .66 });

  const target = () => {
    const line = narrow.matches ? innerHeight * .74 : innerHeight * .5;
    const tops = articles.map(a => a.getBoundingClientRect().top);
    let i = 0;
    while (i < tops.length - 1 && tops[i + 1] <= line) i++;
    if (i === tops.length - 1) return i;
    const t = (line - tops[i]) / (tops[i + 1] - tops[i]);
    // ogni capitolo resta fermo un momento, poi lascia il posto al successivo
    return Math.max(0, i + Math.max(0, Math.min(1, (t - .4) / .6)));
  };

  let s = target(), last = 0, seen = true, looping = false;
  function clip(ground) {
    if (narrow.matches) { under.style.display = 'none'; chapters.style.clipPath = ''; return; }
    under.style.display = '';
    const y = Math.round(stage.getBoundingClientRect().top + ground - chapters.getBoundingClientRect().top);
    chapters.style.clipPath = `inset(0 0 calc(100% - ${y}px) 0)`;
    under.style.clipPath = `inset(${y}px 0 0 0)`;
  }
  function frame(now) {
    if (!seen) { looping = false; return; }
    const dt = Math.min(.05, (now - last) / 1000 || 0);
    last = now;
    const goal = target();
    s = reduce.matches ? goal : s + (goal - s) * Math.min(1, dt * 4.5);
    if (Math.abs(goal - s) < .0005) s = goal;
    const ground = scene.draw(s, dt, reduce.matches);
    clip(ground);
    const cur = Math.round(s), box = stage.getBoundingClientRect();
    rail.forEach((a, i) => {
      if (i === cur) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
      const r = a.getBoundingClientRect();
      a.classList.toggle('deep', r.top + r.height / 2 - box.top > ground);
    });
    requestAnimationFrame(frame);
  }
  const start = () => { if (!looping) { looping = true; last = performance.now(); requestAnimationFrame(frame); } };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) start(); }).observe(stage);
  new ResizeObserver(() => scene.resize()).observe(stage);

  // Le due persone in primo piano, nella parte dedicata a Kumuway.
  const duo = $('#duo'), c = duo.getContext('2d');
  let duoSeen = false, duoRun = false;
  function drawDuo(now) {
    const w = duo.clientWidth, h = duo.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (duo.width !== Math.round(w * d) || duo.height !== Math.round(h * d)) { duo.width = Math.round(w * d); duo.height = Math.round(h * d); }
    const t = reduce.matches ? 0 : now / 1000, k = Math.min(h / 96, w / 92);
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, w, h);
    c.translate(w / 2, h);
    c.fillStyle = '#ecd3c8';
    c.beginPath(); c.arc(0, -46 * k, 40 * k, 0, 7); c.fill();
    c.scale(k, k);
    const g = Math.sin(t * 1.9) * 1.6 + Math.sin(t * 3.1), b = Math.sin(t * 1.6) * .22;
    KumuFigures.drawPerson(c, KumuFigures.guide, { x: -21, dir: 1, walk: 0, moving: 0, front: [17, 5 + g], back: [8, 15], tilt: Math.sin(t * .9) * .03, tablet: true, breath: b });
    KumuFigures.drawPerson(c, KumuFigures.client, { x: 23, dir: -1, walk: 0, moving: 0, front: [8, 13], back: [9, 15], tilt: .04 + Math.max(0, Math.sin(t * 1.3)) * .06, breath: -b });
    if (duoSeen && !reduce.matches) requestAnimationFrame(drawDuo); else duoRun = false;
  }
  const startDuo = () => { if (!duoRun) { duoRun = true; requestAnimationFrame(drawDuo); } };
  new IntersectionObserver(e => { duoSeen = e[0].isIntersecting; if (duoSeen) startDuo(); }).observe(duo);
  new ResizeObserver(startDuo).observe(duo);
  reduce.addEventListener('change', () => { if (duoSeen) startDuo(); });

  // Esempi per settore: schede con clic, frecce, Home e Fine.
  const tabs = [...document.querySelectorAll('[role=tab]')];
  const pick = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      pick(tabs[(to + tabs.length) % tabs.length], true);
    });
  });
  pick(tabs[0]);
})();
