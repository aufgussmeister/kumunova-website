/* La scena: azienda, terreno, albero e due persone, disegnati su canvas.
   Unità del mondo: y = 0 è il livello del suolo, y negativa è verso l'alto.
   Lo stato dipende da "s", il capitolo della storia:
   0 ingresso · 1 radici · 2 tronco · 3 chioma · 4 libertà */
(function () {
  const COLORS = {
    brand: ['#8f2010', '#b52d18', '#d43a22', '#e85a3f', '#f4836a'],
    sky: '#ffffff', disc: '#f6e9e3', soil: '#0f2b29',
    bark: ['#0f2423', '#17322f', '#22433f', '#31574f', '#4a7169'],
    root: ['#5f8a82', '#86aaa2', '#b3cbc4', '#dfe9e5'],
    thread: '#ff8f75', ink: '#10211f'
  };
  const FONT = '"Instrument Sans", system-ui, sans-serif';

  // Gli aspetti dell'azienda toccati dalle radici (icona su griglia 24x24).
  const NODES = [
    { name: 'Persone', x: -205, y: 82, icon: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 20c0-3.6 2.6-6 6-6s6 2.4 6 6M16 4.6a3.3 3.3 0 0 1 0 6M17.5 14.4c2.1.7 3.5 2.7 3.5 5.6' },
    { name: 'Processi', x: -158, y: 180, icon: 'M4 5h6v5H4zM14 14h6v5h-6zM10 7.500h4.500a2.500 2.5 0 0 1 2.5 2.500v4M14 16.500H9.500A2.500 2.5 0 0 1 7 14v-4' },
    { name: 'Documenti', x: -72, y: 256, icon: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6' },
    { name: 'Esperienza', x: 18, y: 306, icon: 'M9.500 18h5M10.500 21h3M12 3a6 6 0 0 0-3.6 10.800c.7.6 1.1 1.3 1.1 2.200h5c0-.9.4-1.6 1.1-2.200A6 6 0 0 0 12 3z' },
    { name: 'Dati', x: 50, y: 196, icon: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' },
    { name: 'Clienti', x: 132, y: 262, icon: 'M4 20V9l8-6 8 6v11h-5.500v-6h-5v6z' },
    { name: 'Fornitori', x: 178, y: 166, icon: 'M2 6h12v11H2zM14 10h4l4 4v3h-8zM6 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 19.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4' },
    { name: 'Strumenti', x: 218, y: 80, icon: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.200a2.200 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.400M9 19.200a2.200 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4' }
  ];
  // Le masse della chioma: al centro Kumudesk, attorno le altre piattaforme.
  const OTHER = {
    teal: ['#125059', '#1a6872', '#24808b', '#4aa0a9', '#83c2c8'],
    ochre: ['#9a6a0c', '#bd8413', '#dba021', '#eab94c', '#f3d388'],
    slate: ['#2f3f63', '#40547f', '#536a99', '#768bb5', '#a5b4d1'],
    moss: ['#37573b', '#476e4b', '#5b885f', '#7da680', '#aac8ab'],
    green: ['#0f6b3f', '#148a50', '#23a565', '#57c08b', '#9bdcb9'],
    sky: ['#14598a', '#1c74b0', '#2f90d0', '#66b1e2', '#a8d4f0'],
    plum: ['#5a2c55', '#743b6e', '#8f5088', '#ae78a8', '#d0abcc'],
    rose: ['#8a4a3a', '#a65f4c', '#bf7863', '#d49a88', '#e8c3b7']
  };
  const PADS = [
    { x: -96, y: -408, rx: 92, ry: 45, w: 1.2 },
    { x: 98, y: -402, rx: 94, ry: 46, w: 1.2 },
    { x: -62, y: -532, rx: 86, ry: 42, w: 1 },
    { x: 58, y: -546, rx: 84, ry: 42, w: 1 },
    { x: 0, y: -466, rx: 142, ry: 64, w: 2.2, main: true },
    { x: -234, y: -350, rx: 50, ry: 28, w: .55, c: OTHER.teal, name: 'Gestionale' },
    { x: -262, y: -434, rx: 50, ry: 28, w: .5, c: OTHER.green, name: 'WhatsApp' },
    { x: -224, y: -516, rx: 46, ry: 27, w: .45, c: OTHER.ochre, name: 'Posta' },
    { x: -168, y: -594, rx: 50, ry: 28, w: .45, c: OTHER.plum, name: 'Centralino' },
    { x: 172, y: -600, rx: 50, ry: 28, w: .45, c: OTHER.rose, name: 'Calendario' },
    { x: 228, y: -520, rx: 50, ry: 28, w: .45, c: OTHER.slate, name: 'Contabilità' },
    { x: 266, y: -436, rx: 50, ry: 28, w: .5, c: OTHER.sky, name: 'Telegram' },
    { x: 238, y: -352, rx: 48, ry: 28, w: .55, c: OTHER.moss, name: 'Archivio' }
  ];
  const TRUNK = 226;

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const range = (v, a, b) => ease(clamp((v - a) / (b - a)));
  function rng(seed) {
    return () => {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const bez = (a, b, c, d, t) => {
    const u = 1 - t;
    return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
  };
  const dbez = (a, b, c, d, t) => {
    const u = 1 - t;
    return 3 * u * u * (b - a) + 6 * u * t * (c - b) + 3 * t * t * (d - c);
  };

  /* ---------- costruzione dell'albero ---------- */
  // Ogni filamento parte da un aspetto dell'azienda, sale nel tronco
  // e arriva a uno strumento: è la conoscenza che diventa lavoro.
  function build(count, leafScale) {
    const r = rng(41), fil = [];
    const order = NODES.map((n, i) => ({ i, a: Math.atan2(n.x, n.y) })).sort((a, b) => a.a - b.a).map(o => o.i);
    for (let k = 0; k < count; k++) {
      const u = (k + .5) / count * 2 - 1;
      const slot = Math.min(order.length - 1, Math.floor(k / count * order.length));
      fil.push({ u, node: order[slot], off: r() * 2 - 1, tone: r(), speed: .82 + r() * .18, fray: r() < .62, side: r() < .5 ? -1 : 1, len: 18 + r() * 62, at: .22 + r() * .55, sort: u + (r() - .5) * .8 });
    }
    const total = PADS.reduce((s, p) => s + p.w, 0);
    const padOrder = PADS.map((p, i) => i).sort((a, b) => PADS[a].x - PADS[b].x);
    const sorted = fil.slice().sort((a, b) => a.sort - b.sort);
    let n = 0;
    padOrder.forEach((pi, idx) => {
      const p = PADS[pi];
      const q = idx === padOrder.length - 1 ? sorted.length - n : Math.round(p.w / total * sorted.length);
      sorted.slice(n, n + q).forEach(f => { f.pad = pi; });
      n += q;
    });
    sorted.forEach((f, i) => { f.ut = (i + .5) / sorted.length * 2 - 1; });
    const padU = PADS.map((p, i) => {
      const own = sorted.filter(f => f.pad === i);
      return own.reduce((s, f) => s + f.ut, 0) / own.length;
    });
    const nodeU = NODES.map((p, i) => {
      const own = fil.filter(f => f.node === i);
      return own.reduce((s, f) => s + f.u, 0) / own.length;
    });

    for (const f of fil) {
      // radice, dal colletto verso l'aspetto
      const nd = NODES[f.node], sx = Math.sign(nd.x) || 1, bx = f.u * 50, mb = nodeU[f.node] * 50;
      const shallow = nd.y < 120;
      const X = [mb, mb + (nd.x - mb) * (shallow ? .3 : .12), lerp(mb, nd.x, shallow ? .68 : .62), nd.x];
      const Y = [0, shallow ? 34 : nd.y * .34, nd.y * (shallow ? .62 : .6), nd.y];
      f.root = [];
      const RN = 30;
      const stop = f.fray ? Math.min(1, f.at + .16 + f.len / 260) : 1;
      for (let i = 0; i <= RN; i++) {
        const t = i / RN * stop;
        const dx = dbez(X[0], X[1], X[2], X[3], t), dy = dbez(Y[0], Y[1], Y[2], Y[3], t), l = Math.hypot(dx, dy) || 1;
        const w = f.off * lerp(8, 1.6, Math.pow(t, .7)) * clamp(t * 5);
        const wob = Math.sin(t * 9 + f.node * 2) * 5 * t * (1 - t) * 2 + Math.sin(t * 21 + f.tone * 30) * 1.2 * t;
        const drift = f.fray ? f.side * f.len * Math.pow(clamp((t - f.at) / (1 - f.at)), 1.35) * 1.3 : 0;
        const o = w + wob + drift, k = Math.pow(1 - clamp(t * 5), 2);
        f.root.push([
          bez(X[0], X[1], X[2], X[3], t) + (-dy / l) * o + (bx - mb) * k,
          Math.max(i ? 2 : 0, bez(Y[0], Y[1], Y[2], Y[3], t) + (dx / l) * o + (f.fray ? Math.abs(drift) * .12 : 0))
        ]);
      }
      // tronco
      f.trunk = [];
      const TN = 18;
      for (let i = 0; i <= TN; i++) {
        const t = i / TN, y = -t * TRUNK;
        const half = 21 + 29 * Math.exp(y / 20) + 9 * Math.pow(t, 5);
        const u = lerp(f.u, f.ut, ease(t));
        f.trunk.push([u * half + Math.sin(t * 3.1) * 5 + Math.sin(t * 7 + f.tone * 9) * .7, y]);
      }
      // ramo
      const p = PADS[f.pad], pu = padU[f.pad], [tx, ty] = f.trunk[TN];
      const mx = pu * 30, a = r() * 6.283, d = Math.sqrt(r()) * .86;
      const ex = p.x + Math.cos(a) * d * p.rx, ey = p.y + Math.sin(a) * d * p.ry;
      const ay = p.y + p.ry * .5;
      const BX = [mx, mx + (p.x - mx) * .1, lerp(mx, p.x, .72), p.x];
      const BY = [-TRUNK, -TRUNK - 62, lerp(-TRUNK, ay, .74) + (Math.abs(p.x) > 150 ? 6 : 0), ay];
      f.branch = [];
      const BN = 24;
      for (let i = 0; i <= BN; i++) {
        const t = i / BN;
        const dx = dbez(BX[0], BX[1], BX[2], BX[3], t), dy = dbez(BY[0], BY[1], BY[2], BY[3], t), l = Math.hypot(dx, dy) || 1;
        const o = f.off * lerp(6.5, 2, t) * clamp(t * 4) + Math.sin(t * 8 + f.pad) * 3.5 * t * (1 - t) * 3;
        const k = Math.pow(1 - clamp(t * 4), 2), sp = Math.pow(clamp((t - .35) / .65), 1.9);
        f.branch.push([
          bez(BX[0], BX[1], BX[2], BX[3], t) + (-dy / l) * o + (tx - mx) * k + (ex - p.x) * sp,
          bez(BY[0], BY[1], BY[2], BY[3], t) + (dx / l) * o + (ey - ay) * sp
        ]);
      }
      f.thread = fil.indexOf(f) % 37 === 18;
      f.end = [ex, ey];
    }

    // foglie: più chiare in alto a sinistra, da dove arriva la luce
    const leaves = [];
    PADS.forEach((p, pi) => {
      const n = Math.round(p.rx * p.ry * .062 * leafScale);
      for (let i = 0; i < n; i++) {
        const a = r() * 6.283, d = Math.pow(r(), .42) * 1.08;
        const x = Math.cos(a) * d, y = Math.sin(a) * d;
        const light = clamp(.5 - y * .42 - x * .16 + (r() - .5) * .5, 0, .999);
        leaves.push({ x: p.x + x * p.rx, y: p.y + y * p.ry, pad: pi, tone: Math.floor(light * 5), a: r() * 6.283, s: 4.6 + r() * 4.2, th: clamp(.1 + d * .5 + r() * .35), ph: r() * 6.283 });
      }
    });
    leaves.sort((a, b) => PADS[a.pad].main ? (PADS[b.pad].main ? 0 : 1) : (PADS[b.pad].main ? -1 : a.pad - b.pad));
    return { fil, leaves };
  }

  /* ---------- scena ---------- */
  function KumuScene(canvas, opts) {
    const ctx = canvas.getContext('2d');
    const cache = document.createElement('canvas'), cx = cache.getContext('2d');
    const small = matchMedia('(max-width: 860px)').matches;
    const tree = build(small ? 170 : 240, small ? .8 : 1);
    const icons = NODES.map(n => new Path2D(n.icon));
    const pulses = Array.from({ length: small ? 34 : 60 }, (_, i) => ({ f: (i * 37) % tree.fil.length, t: (i * .618) % 1, v: .1 + (i % 7) * .012 }));
    const birds = Array.from({ length: 13 }, (_, i) => ({ d: (i * .618) % 1, h: (i * .37) % 1, s: 5 + (i * 1.7) % 5, p: i * 1.3 }));
    let W = 0, H = 0, dpr = 1, key = '';

    function resize() {
      const b = canvas.getBoundingClientRect();
      W = b.width; H = b.height;
      dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.75);
      for (const c of [canvas, cache]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
      key = '';
    }

    // Inquadrature: [centro x, alto, basso, larghezza minima visibile]
    const wide = [[-52, -262, 64, 330], [8, -128, 346, 480], [0, -330, 84, 420], [2, -644, 52, 610], [4, -650, 356, 620]];
    const tall = [[-45, -240, 60, 320], [6, -112, 338, 530], [0, -310, 90, 330], [2, -640, 40, 640], [4, -640, 380, 640]];
    function camera(s) {
      const set = W / H < 1.15 ? tall : wide;
      const i = Math.min(3, Math.floor(s)), t = ease(clamp(s - i));
      const v = set[i].map((a, k) => lerp(a, set[i + 1][k], t));
      const side = opts.anchor(W);
      const k = Math.min(H / (v[2] - v[1]), W * (small || W / H < 1.15 ? 1 : .52) / v[3]);
      // quando la larghezza comanda, la linea del suolo resta nella stessa proporzione
      return { k, x: W * side - v[0] * k, y: H * -v[1] / (v[2] - v[1]) };
    }

    function strands(c, list, part, grow, from, to, tone, scale) {
      // raggruppa i segmenti per colore e spessore: pochi tratti, tanti filamenti
      const bins = new Map();
      for (const f of list) {
        const pts = f[part], n = pts.length - 1;
        // tronco e rami sono una crescita sola: appena un filo arriva in cima, si apre in ramo
        const top = .24 + .08 * f.tone;
        const g = clamp(part === 'root' ? grow / f.speed : part === 'trunk' ? grow / top : (grow - top) / .6) * n;
        if (g <= 0) continue;
        const col = tone(f);
        const STEP = 6;
        for (let i = 0; i < g; i += STEP) {
          const tip = g < n ? .2 + .8 * Math.min(1, (g - i) / (n * .3)) : 1; // punte sottili mentre cresce
          const w = Math.round(lerp(from, to, Math.pow(i / n, .7)) * scale * tip * (f.thread ? .5 : 1) * 5) / 5;
          const id = col + '|' + w;
          let path = bins.get(id);
          if (!path) bins.set(id, path = new Path2D());
          path.moveTo(pts[i][0], pts[i][1]);
          const end = Math.min(i + STEP, g);
          for (let j = i + 1; j <= end; j++) path.lineTo(pts[j][0], pts[j][1]);
          const q = Math.floor(end);
          if (end > q && q < n) path.lineTo(lerp(pts[q][0], pts[q + 1][0], end - q), lerp(pts[q][1], pts[q + 1][1], end - q));
        }
      }
      c.lineCap = part === 'root' ? 'round' : 'butt'; c.lineJoin = 'round';
      // i fili chiari per ultimi, così restano visibili
      const isThread = id => id.startsWith(COLORS.thread) || id.startsWith(COLORS.brand[2]) ? 1 : 0;
      for (const [id, path] of [...bins].sort((a, b) => isThread(a[0]) - isThread(b[0]))) {
        const [col, w] = id.split('|');
        c.strokeStyle = col; c.lineWidth = Math.max(.25, +w); c.stroke(path);
      }
    }

    function building(c, a) {
      if (a <= 0) return;
      const L = -152, R = 136, T = -196, F = -98;
      c.save();
      c.globalAlpha = a;
      c.fillStyle = '#eef3f2';
      c.fillRect(L, T, R - L, -T);
      c.fillStyle = '#e2eae8';
      c.beginPath(); c.moveTo(R, T); c.lineTo(R + 46, T + 14); c.lineTo(R + 46, 0); c.lineTo(R, 0); c.fill();
      // vetrate
      const cols = 7, cw = (R - L - 20) / cols;
      for (let fl = 0; fl < 2; fl++) for (let i = 0; i < cols; i++) {
        const x = L + 10 + i * cw, y = (fl ? F : T) + 16, h = fl ? 82 : 66;
        if (fl && (i === 2 || i === 3)) continue;
        c.fillStyle = (i * 3 + fl) % 5 === 1 ? '#f8dcd2' : ((i + fl) % 3 ? '#d3dfdd' : '#c4d4d1');
        c.fillRect(x + 2, y, cw - 4, h);
        c.fillStyle = 'rgba(255,255,255,.4)';
        c.beginPath(); c.moveTo(x + 2, y + h * .7); c.lineTo(x + cw - 2, y + h * .2); c.lineTo(x + cw - 2, y + h * .45); c.lineTo(x + 2, y + h * .95); c.fill();
      }
      // ingresso
      const dx = L + 10 + 2 * cw;
      c.fillStyle = '#b52d18'; c.fillRect(dx - 5, F + 6, cw * 2 + 10, 6);
      c.fillStyle = '#fdf4f0'; c.fillRect(dx + 2, F + 12, cw * 2 - 4, -F - 12);
      c.strokeStyle = '#47646b'; c.lineWidth = 1.2;
      c.strokeRect(dx + 2, F + 12, cw - 2, -F - 12);
      c.strokeRect(dx + cw, F + 12, cw - 2, -F - 12);
      c.beginPath(); c.moveTo(dx + cw - 4, -48); c.lineTo(dx + cw - 4, -34); c.moveTo(dx + cw + 4, -48); c.lineTo(dx + cw + 4, -34); c.stroke();
      // cornici
      c.fillStyle = '#47646b';
      c.fillRect(L - 5, T - 5, R - L + 10, 5);
      c.fillStyle = '#9db4b1';
      c.fillRect(L, F - 1, R - L, 2.5);
      c.restore();
    }

    function labels(c, s) {
      const gR = range(s, .3, 1.05);
      c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      const px = cam.k;
      const fs = clamp(11.5 * px, 12, 17) / px;
      NODES.forEach((n, i) => {
        const a = clamp((gR - .62 - (i % 4) * .05) / .2);
        if (!a) return;
        const beat = still ? 0 : (time * .45 + i * .29) % 1;
        c.save();
        c.translate(n.x, n.y);
        c.globalAlpha = a;
        c.strokeStyle = COLORS.thread;
        c.lineWidth = 1.1;
        if (beat) { c.globalAlpha = a * (1 - beat) * .7; c.beginPath(); c.arc(0, 0, 14 + beat * 17, 0, 7); c.stroke(); c.globalAlpha = a; }
        const z = lerp(.6, 1, ease(a)) * 1.08;
        c.scale(z, z);
        c.fillStyle = '#f7fbfa';
        c.beginPath(); c.arc(0, 0, 14, 0, 7); c.fill();
        c.save(); c.scale(.72, .72); c.translate(-12, -12);
        c.strokeStyle = COLORS.brand[2]; c.lineWidth = 1.7; c.lineCap = c.lineJoin = 'round'; c.stroke(icons[i]);
        c.restore();
        c.scale(1 / z, 1 / z);
        c.font = `600 ${fs}px ${FONT}`;
        c.lineWidth = 4; c.strokeStyle = COLORS.soil; c.lineJoin = 'round';
        c.strokeText(n.name, 0, 17 + fs); c.fillStyle = '#fff'; c.fillText(n.name, 0, 17 + fs);
        c.restore();
      });
    }

    function leafLayer(c, s, gC) {
      const bins = new Map();
      // ombra piena sotto le foglie, per dare massa alla chioma
      const orderPads = PADS.slice().sort((a, b) => (a.main ? 1 : 0) - (b.main ? 1 : 0));
      const draw = main => {
        for (const p of orderPads) {
          if (!!p.main !== main) continue;
          const g = clamp((gC - .3) / .6);
          if (!g) continue;
          c.fillStyle = (p.c || COLORS.brand)[1];
          c.beginPath();
          for (let i = 0; i <= 40; i++) {
            const a = i / 40 * 6.2832, q = (.9 + .07 * Math.sin(a * 7 + p.x)) * ease(g);
            c.lineTo(p.x + Math.cos(a) * p.rx * q, p.y + Math.sin(a) * p.ry * q);
          }
          c.fill();
        }
        bins.clear();
        for (const l of tree.leaves) {
          if (!!PADS[l.pad].main !== main) continue;
          const g = clamp((gC - .2 - l.th * .55) / .2);
          if (!g) continue;
          const sw = still ? 0 : Math.sin(time * 1.1 + l.ph + l.x * .012);
          const a = l.a + sw * .16, z = l.s * ease(g);
          const x = l.x + sw * 1.2, y = l.y + sw * .5;
          const ca = Math.cos(a) * z, sa = Math.sin(a) * z;
          const col = (PADS[l.pad].c || COLORS.brand)[l.tone];
          let path = bins.get(col);
          if (!path) bins.set(col, path = new Path2D());
          path.moveTo(x - ca, y - sa);
          path.quadraticCurveTo(x - sa * .75, y + ca * .75, x + ca, y + sa);
          path.quadraticCurveTo(x + sa * .75, y - ca * .75, x - ca, y - sa);
        }
        // dal tono più scuro al più chiaro
        for (const set of [COLORS.brand, ...Object.values(OTHER)]) for (const col of set) {
          const path = bins.get(col);
          if (path) { c.fillStyle = col; c.fill(path); }
        }
      };
      draw(false); draw(true);
      const a = clamp((gC - .82) / .15);
      if (!a) return;
      c.save();
      c.globalAlpha = a; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#fff'; c.lineJoin = 'round';
      for (const p of PADS) {
        if (!p.main && !p.name) continue;
        const fs = p.main ? 40 : clamp(13.5 * cam.k, 12.5, 19) / cam.k;
        c.font = `${p.main ? 700 : 600} ${fs}px ${FONT}`;
        c.strokeStyle = (p.c || COLORS.brand)[1];
        c.lineWidth = p.main ? 13 : 7;
        const t = p.main ? 'Kumudesk' : p.name;
        c.strokeText(t, p.x, p.y); c.fillText(t, p.x, p.y);
      }
      c.restore();
    }

    function at(pts, t) {
      const g = clamp(t, 0, .9999) * (pts.length - 1), i = Math.floor(g);
      return [lerp(pts[i][0], pts[i + 1][0], g - i), lerp(pts[i][1], pts[i + 1][1], g - i)];
    }
    // Impulsi luminosi: dalle radici al tronco, dal tronco alle foglie.
    function pulse(c, dt, gR, gT, gC) {
      if (still || gR < .5) return;
      c.lineCap = 'round';
      const reachT = gT > .95 ? (gC > .5 ? 3 : 2) : 1;
      for (const p of pulses) {
        p.t += dt * p.v * (3 / reachT);
        if (p.t >= 1) { p.t = 0; p.f = (p.f + 53) % tree.fil.length; }
        const f = tree.fil[p.f];
        // una scia breve che si assottiglia
        const where = v => v < 1 ? at(f.root, (1 - v) * gR) : v < 2 ? at(f.trunk, v - 1) : at(f.branch, v - 2);
        const v0 = p.t * reachT;
        c.strokeStyle = v0 < 1 ? '#ffd9cd' : COLORS.thread;
        let prev = where(v0);
        for (let k = 1; k < 7 && v0 - k * .016 > 0; k++) {
          const next = where(v0 - k * .016);
          c.globalAlpha = (1 - k / 7) * Math.min(1, p.t * 12) * (v0 > 2.7 ? clamp((3 - v0) / .3) : 1);
          c.lineWidth = 2.6 * (1 - k / 8);
          c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(next[0], next[1]); c.stroke();
          prev = next;
        }
      }
      c.globalAlpha = 1;
    }

    function flock(c, s) {
      const a = range(s, 3.35, 3.9);
      if (!a) return;
      c.strokeStyle = COLORS.brand[2]; c.lineCap = c.lineJoin = 'round';
      for (const b of birds) {
        const t = still ? b.d : (time * .035 + b.d) % 1;
        const x = lerp(60, 520, t), y = lerp(-500, -640 - b.h * 70, Math.pow(t, .7)) + b.h * 150;
        const f = still ? .5 : Math.sin(time * 5 + b.p) * .5 + .3;
        c.globalAlpha = a * Math.min(1, t * 6) * Math.min(1, (1 - t) * 5);
        c.lineWidth = b.s * .26;
        c.beginPath();
        c.moveTo(x - b.s, y - b.s * f);
        c.quadraticCurveTo(x - b.s * .4, y - b.s * f * .9, x, y);
        c.quadraticCurveTo(x + b.s * .4, y - b.s * f * .9, x + b.s, y - b.s * f);
        c.stroke();
      }
      c.globalAlpha = 1;
    }

    /* Le due persone: entrano insieme e restano per tutto il percorso. */
    const mix = (keys, s, get) => {
      let i = 0;
      while (i < keys.length - 2 && s > keys[i + 1].s) i++;
      const t = range(s, keys[i].s, keys[i + 1].s), a = get(keys[i]), b = get(keys[i + 1]);
      return Array.isArray(a) ? a.map((v, k) => lerp(v, b[k], t)) : lerp(a, b, t);
    };
    const GUIDE = [
      { s: 0, front: [17, 7], back: [8, 15], tilt: 0, point: 0 },
      { s: .35, front: [18, 4], back: [8, 15], tilt: 0, point: 0 },
      { s: .85, front: [20, 19], back: [8, 15], tilt: .26, point: 1 },
      { s: 1.3, front: [20, 19], back: [8, 15], tilt: .26, point: 1 },
      { s: 2, front: [25, -5], back: [8, 15], tilt: -.05, point: 1 },
      { s: 2.5, front: [23, -10], back: [8, 15], tilt: -.12, point: 1 },
      { s: 3, front: [17, -21], back: [8, 15], tilt: -.3, point: 1 },
      { s: 3.5, front: [14, 14], back: [8, 15], tilt: -.16, point: 0 },
      { s: 4, front: [4, 25.5], back: [8, 15], tilt: -.14, point: 0 }
    ];
    const CLIENT = [
      { s: 0, front: [3, 25.5], back: [3, 25.5], tilt: 0, point: 0 },
      { s: .85, front: [11, 14], back: [9, 16], tilt: .28, point: 0 },
      { s: 1.3, front: [11, 14], back: [9, 16], tilt: .28, point: 0 },
      { s: 2, front: [25, 2], back: [3, 25], tilt: 0, point: 0 },
      { s: 3, front: [4, 25], back: [3, 25], tilt: -.3, point: 0 },
      { s: 3.5, front: [16, -4], back: [3, 25], tilt: -.2, point: .5 },
      { s: 4, front: [19, -18], back: [3, 25], tilt: -.22, point: 1 }
    ];
    let walkX = null, moving = 0, turn = 1;
    function people(c, s, dt) {
      const goal = lerp(-176, -104, range(s, 0, .5)) + (s > 1.2 ? lerp(0, 14, range(s, 1.2, 1.9)) : 0);
      if (walkX === null) walkX = still ? goal : -330;
      const d = goal - walkX, step = clamp(d, -95 * dt, 95 * dt);
      if (still) walkX = goal; else walkX += step;
      moving = lerp(moving, !still && Math.abs(d) > 1.5 ? 1 : 0, still ? 1 : clamp(dt * 9));
      const dir = d < -2 && !still ? -1 : 1, ph = walkX / 40 * 6.2832;
      const br = still ? 0 : Math.sin(time * 1.7) * .22;
      const talk = still ? 0 : (Math.sin(time * 2.3) * 1.5 + Math.sin(time * 3.7)) * (s < .6 || (s > 1.3 && s < 3.3) ? 1 : .35);
      const g = k => mix(GUIDE, s, o => o[k]), q = k => mix(CLIENT, s, o => o[k]);
      const facing = moving < .4 && s < .62 ? -1 : 1;
      turn = still ? facing : lerp(turn, facing, clamp(dt * 7));
      const gap = 40;
      const cf = q('front');
      KumuFigures.drawPerson(c, KumuFigures.guide, { x: walkX, dir, walk: ph, moving, front: [g('front')[0], g('front')[1] + talk], back: g('back'), tilt: g('tilt'), point: g('point'), tablet: true, breath: br });
      KumuFigures.drawPerson(c, KumuFigures.client, { x: walkX + gap, dir: dir * turn, walk: ph + 2.1, moving, swing: 1, front: cf, back: q('back'), tilt: q('tilt'), point: q('point'), breath: -br });
    }

    let time = 0, cam = { k: 1, x: 0, y: 0 }, still = false;
    this.resize = resize;
    this.draw = function (s, dt, reduced) {
      still = reduced; time += dt; cam = camera(s);
      const gR = lerp(.16, 1, range(s, .3, 1.05)), gT = range(s, 1.2, 1.75), gB = clamp((s - 1.2) / 1.65), gC = range(s, 2.15, 3.05);
      const world = c => c.setTransform(cam.k * dpr, 0, 0, cam.k * dpr, cam.x * dpr, cam.y * dpr);
      const L = -cam.x / cam.k, R = (W - cam.x) / cam.k, T = -cam.y / cam.k, B = (H - cam.y) / cam.k;

      const id = [cam.k, cam.x, cam.y, gR, gT, gB].map(v => v.toFixed(3)).join();
      if (id !== key) {
        key = id;
        cx.setTransform(1, 0, 0, 1, 0, 0);
        cx.clearRect(0, 0, cache.width, cache.height);
        world(cx);
        cx.fillStyle = COLORS.sky; cx.fillRect(L, T, R - L, B - T);
        // disco di luce che sorge dietro la chioma
        const rise = range(s, 1.5, 3);
        cx.fillStyle = COLORS.disc;
        cx.beginPath(); cx.arc(20, lerp(230, -400, rise), 236, 0, 7); cx.fill();
        building(cx, lerp(1, .34, range(s, 1.3, 2.6)));
        cx.fillStyle = COLORS.soil; cx.fillRect(L, 0, R - L, B + 2);
        // strati del terreno
        ['#133331', '#0c2523', '#091e1c'].forEach((col, i) => {
          cx.fillStyle = col; cx.beginPath(); cx.moveTo(L, B + 2);
          for (let k = 0; k <= 40; k++) { const x = lerp(L, R, k / 40); cx.lineTo(x, 58 + i * 104 + Math.sin(x * .008 + i * 2) * 14 + Math.sin(x * .021 + i) * 5); }
          cx.lineTo(R, B + 2); cx.fill();
        });
        const thick = lerp(.55, 1, gT);
        strands(cx, tree.fil, 'root', gR, 2.7, .55, f => f.thread ? COLORS.thread : COLORS.root[Math.floor(f.tone * 4)], thick);
        if (gB > 0) {
          cx.save();
          cx.beginPath(); cx.rect(L, T, R - L, -T); cx.clip();
          const sq = lerp(.35, 1, gT);
          cx.scale(sq, 1);
          const bark = f => f.thread ? COLORS.brand[2] : COLORS.bark[clamp(Math.floor((.62 - f.u * .42 + (f.tone - .5) * .7) * 5), 0, 4)];
          strands(cx, tree.fil, 'trunk', gB, 3.6, 2.4, bark, 1);
          strands(cx, tree.fil, 'branch', gB, 2.4, .5, bark, 1);
          cx.restore();
        }
        cx.fillStyle = '#5f8a82'; cx.fillRect(L, -.6, R - L, 1.2);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(cache, 0, 0);
      world(ctx);
      flock(ctx, s);
      pulse(ctx, dt, gR, gT, gC);
      leafLayer(ctx, s, gC);
      labels(ctx, s);
      people(ctx, s, dt);
      return cam.y; // altezza del suolo in pixel, per il testo che cambia colore
    };
    resize();
  }
  window.KumuScene = KumuScene;
})();
