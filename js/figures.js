/* Le due persone: figure articolate, disegnate su canvas.
   Unità: 84 = altezza di una persona. L'origine è a terra, tra i piedi. */
(function () {
  const lerp = (a, b, t) => a + (b - a) * t;

  // Articolazione a due segmenti: restituisce il punto del gomito o del ginocchio.
  function joint(ax, ay, bx, by, l1, l2, side) {
    const dx = bx - ax, dy = by - ay;
    const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01) || 0.01;
    const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
    const base = Math.atan2(dy, dx) + a * side;
    return [ax + Math.cos(base) * l1, ay + Math.sin(base) * l1];
  }
  function reach(ax, ay, bx, by, max) {
    const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy);
    return d <= max ? [bx, by] : [ax + dx / d * max, ay + dy / d * max];
  }
  // Segmento rastremato con estremità tonde.
  function limb(c, x1, y1, x2, y2, r1, r2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    c.beginPath();
    c.arc(x1, y1, r1, a + Math.PI / 2, a - Math.PI / 2);
    c.arc(x2, y2, r2, a - Math.PI / 2, a + Math.PI / 2);
    c.closePath();
    c.fill();
  }

  function leg(c, hx, hy, f, col, shoe) {
    const [ax, ay] = reach(hx, hy, f.x, f.y - 3.4, 38.4);
    const [kx, ky] = joint(hx, hy, ax, ay, 19.6, 19, -1);
    c.fillStyle = col;
    limb(c, hx, hy, kx, ky, 5, 3.5);
    limb(c, kx, ky, ax, ay + 0.6, 3.5, 2.5);
    c.save();
    c.translate(ax, ay);
    c.rotate(f.r || 0);
    c.fillStyle = shoe;
    c.beginPath();
    c.moveTo(-2.6, 0.2);
    c.lineTo(2.1, 0.2);
    c.quadraticCurveTo(4, 1.5, 7.2, 2.1);
    c.quadraticCurveTo(8.4, 2.6, 8, 3.4);
    c.lineTo(-2.9, 3.4);
    c.closePath();
    c.fill();
    c.restore();
  }

  function arm(c, sx, sy, h, col, skin, cuff, point) {
    const [hx, hy] = reach(sx, sy, sx + h[0], sy + h[1], 26.5);
    const [ex, ey] = joint(sx, sy, hx, hy, 14, 13, 1);
    const a = Math.atan2(hy - ey, hx - ex);
    c.save();
    c.translate(hx, hy);
    c.rotate(a);
    c.fillStyle = skin;
    c.beginPath();
    c.ellipse(2.2, 0, 2.9, 1.75, 0, 0, 7);
    c.fill();
    c.lineCap = 'round';
    c.strokeStyle = skin;
    c.lineWidth = 1.15;
    c.beginPath();
    c.moveTo(3, -0.7); c.lineTo(lerp(4.6, 7, point), -0.9);
    c.moveTo(1.6, -0.8); c.lineTo(3.2, -2.7);
    c.stroke();
    c.fillStyle = cuff;
    c.fillRect(-1, -1.75, 1.7, 3.5);
    c.restore();
    c.fillStyle = col;
    limb(c, sx, sy, ex, ey, 3.7, 2.8);
    limb(c, ex, ey, hx - Math.cos(a) * 1, hy - Math.sin(a) * 1, 2.8, 2);
  }

  function head(c, p, tilt) {
    c.save();
    c.translate(1.2, -69);
    c.fillStyle = p.skinShade;
    c.beginPath();
    c.moveTo(-2.5, -4); c.lineTo(2.2, -4); c.lineTo(2.4, 2.6); c.lineTo(-3.2, 2.6);
    c.fill();
    c.translate(0.2, -3);
    c.rotate(tilt);
    if (p.bun) {
      c.fillStyle = p.hair;
      c.beginPath(); c.arc(-6.6, -5, 2.5, 0, 7); c.fill();
    }
    // profilo del volto
    c.fillStyle = p.skin;
    c.beginPath();
    c.moveTo(-3.6, -8);
    c.bezierCurveTo(-3, -12.4, 3.6, -12.4, 4.2, -8.6);
    c.lineTo(4.4, -7);
    c.lineTo(5.7, -4.9);
    c.lineTo(4.6, -4.4);
    c.lineTo(4.7, -2.6);
    c.quadraticCurveTo(4.5, -0.3, 2.4, -0.2);
    c.quadraticCurveTo(-1, -0.4, -2.6, -3);
    c.closePath();
    c.fill();
    if (p.beard) {
      c.fillStyle = p.hair;
      c.beginPath();
      c.moveTo(-1.7, -5.4);
      c.quadraticCurveTo(-0.2, -3, 2.6, -3.1);
      c.lineTo(4.7, -3.2);
      c.quadraticCurveTo(4.9, 0.5, 2.2, 0.3);
      c.quadraticCurveTo(-1.6, 0, -2.7, -3.6);
      c.closePath();
      c.fill();
    }
    c.fillStyle = p.hair;
    c.beginPath();
    if (p.bun) {
      c.moveTo(4.4, -8.6);
      c.bezierCurveTo(4.2, -13.2, -4.4, -13.8, -5.5, -8);
      c.quadraticCurveTo(-6, -4.4, -3.2, -2.6);
      c.quadraticCurveTo(-1.4, -4, -1, -6.2);
      c.quadraticCurveTo(2.4, -7.4, 3, -9.8);
      c.quadraticCurveTo(3.6, -9.4, 4.4, -8.6);
    } else {
      c.moveTo(4.6, -8.8);
      c.bezierCurveTo(5.2, -13.4, -4, -14, -5, -8.4);
      c.quadraticCurveTo(-5.2, -5, -3.4, -3.2);
      c.lineTo(-2.2, -4);
      c.lineTo(-1.5, -7);
      c.lineTo(-0.7, -6.4);
      c.lineTo(-0.4, -8.6);
      c.quadraticCurveTo(2.4, -9.2, 4.6, -8.8);
    }
    c.closePath();
    c.fill();
    c.fillStyle = p.skinShade;
    c.beginPath(); c.ellipse(-1.2, -5.4, 0.85, 1.35, -0.2, 0, 7); c.fill();
    if (p.glasses) {
      c.strokeStyle = p.hair; c.lineWidth = 0.55;
      c.beginPath(); c.moveTo(-1, -6.8); c.lineTo(2.6, -6.9); c.stroke();
      c.strokeRect(2.6, -7.7, 1.8, 1.9);
    }
    c.restore();
  }

  function torso(c, p) {
    const w = p.slim ? 0.92 : 1;
    c.save();
    c.scale(w, 1);
    c.fillStyle = p.jacket;
    c.beginPath();
    c.moveTo(-2.4, -68.4);
    c.quadraticCurveTo(-7.6, -67, -7.8, -61);
    c.quadraticCurveTo(-7, -52, p.slim ? -5.6 : -6.6, -49);
    c.quadraticCurveTo(-7.4, -42, -7.6, -35.5);
    c.quadraticCurveTo(0, -33.6, 7.2, -35.6);
    c.quadraticCurveTo(7, -43, p.slim ? 5.6 : 6.7, -49);
    c.quadraticCurveTo(8.2, -56, 7.4, -62);
    c.quadraticCurveTo(6.6, -66.6, 3.4, -68.2);
    c.closePath();
    c.fill();
    // piega in ombra sulla schiena
    c.fillStyle = p.jacketShade;
    c.beginPath();
    c.moveTo(-4.6, -67.6);
    c.quadraticCurveTo(-7.6, -66, -7.8, -61);
    c.quadraticCurveTo(-7, -52, p.slim ? -5.6 : -6.6, -49);
    c.quadraticCurveTo(-7.4, -42, -7.6, -35.5);
    c.lineTo(-3.4, -34.7);
    c.quadraticCurveTo(-4.4, -52, -4.6, -67.6);
    c.fill();
    // camicia e rever
    c.fillStyle = p.shirt;
    c.beginPath();
    c.moveTo(0.4, -69.2); c.lineTo(4.1, -68.2); c.quadraticCurveTo(7, -63, 7, -53.4);
    c.quadraticCurveTo(3, -60, 0.4, -69.2);
    c.fill();
    c.strokeStyle = p.jacketShade; c.lineWidth = 0.7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0.2, -68.8); c.quadraticCurveTo(2.6, -59, 6.9, -53);
    c.moveTo(6.6, -52.6); c.quadraticCurveTo(6, -44, 6.4, -36);
    c.stroke();
    c.restore();
  }

  function tablet(c, x, y) {
    c.save();
    c.translate(x, y); c.rotate(-0.95);
    c.fillStyle = '#10211f';
    c.beginPath(); c.roundRect(-6.6, -1, 13.2, 1.7, 0.6); c.fill();
    c.restore();
  }

  /* pose: {x, dir, walk, moving, front:[x,y], back:[x,y], tilt, point, tablet} */
  function drawPerson(c, look, pose) {
    const m = pose.moving, ph = pose.walk;
    const foot = (o, rest) => {
      const a = ph + o, swing = Math.max(0, -Math.sin(a));
      return {
        x: lerp(rest, Math.cos(a) * 10, m),
        y: -swing * 4.4 * m,
        r: lerp(0, swing * 0.35 - Math.max(0, Math.cos(a)) * 0.12, m)
      };
    };
    const bob = m * (Math.abs(Math.sin(ph)) * 1.6 - 2.6) + (pose.breath || 0);
    c.save();
    c.translate(pose.x, 0);
    c.fillStyle = 'rgba(16,33,31,.16)';
    c.beginPath(); c.ellipse(0, 0.6, 15, 1.5, 0, 0, 7); c.fill();
    c.scale(pose.dir, 1);
    leg(c, -1, -41.4 - bob, foot(Math.PI, -5), look.trouserShade, look.shoe);
    leg(c, 1, -41.4 - bob, foot(0, 3.6), look.trouser, look.shoe);
    c.translate(0, -bob);
    c.rotate(m * 0.03);
    const swing = Math.cos(ph) * 9 * m * (pose.swing || 0);
    arm(c, 1.5, -63, [pose.back[0] + swing, pose.back[1]], look.jacketShade, look.skinShade, look.shirt, 0);
    if (pose.tablet) tablet(c, 1.5 + pose.back[0] + 3, -63 + pose.back[1] - 3);
    head(c, look, pose.tilt || 0);
    torso(c, look);
    arm(c, -1.4, -63.2, [pose.front[0] - swing, pose.front[1]], look.sleeve, look.skin, look.shirt, pose.point || 0);
    c.restore();
  }

  const guide = {
    skin: '#e3ac8a', skinShade: '#c98d6c', hair: '#3a211a', bun: true, slim: true, glasses: true,
    jacket: '#d43a22', jacketShade: '#a92a17', sleeve: '#e04a30', shirt: '#ffffff',
    trouser: '#1c3634', trouserShade: '#122523', shoe: '#0c1716'
  };
  const client = {
    skin: '#c98d66', skinShade: '#ab7350', hair: '#1a1513', beard: true,
    jacket: '#5f7f86', jacketShade: '#47646b', sleeve: '#6d8e95', shirt: '#ffffff',
    trouser: '#2b3f45', trouserShade: '#1e2e33', shoe: '#10191b'
  };
  window.KumuFigures = { drawPerson, guide, client };
})();
