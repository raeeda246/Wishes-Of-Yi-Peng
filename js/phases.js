'use strict';
// ───── Phases ─────
function updateHold(dt) {
  if (holding()) s.fill = Math.min(1, s.fill + dt / 3);
  const sw = swell();
  $('ring').style.transform = `scale(${0.4 + sw * 0.6})`;
  $('ring').style.boxShadow = `0 0 ${sw * 40}px #ffb04a`;
  mine.scale.set(0.5 + s.fill * 0.15, 0.45 + s.fill * 0.2, 0.5 + s.fill * 0.15);
}
function updateFloat(dt) {
  s.pos.y += dt * 1.1; s.pos.z -= dt * 0.5;
  mine.position.copy(s.pos);
  mine.position.x += Math.sin(s.t * 3) * s.wobble;
  mine.rotation.z = Math.sin(s.t * 4) * s.wobble;
  camera.lookAt(mine.position);
  if (s.t > s.floatTime) {
    s.from = { cam: camera.position.clone(), lantern: mine.position.clone() };
    go('transition');
  }
}
function updateTransition() {
  const k = clamp(s.t / 7, 0, 1), ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  s.pos.lerpVectors(s.from.lantern, V(pathX(-20), pathY(-20), -20), ease((k - 0.15) / 0.85));
  mine.position.copy(s.pos);
  mine.rotation.z *= 0.95;
  camera.position.lerpVectors(s.from.cam, s.pos, ease(k / 0.35));
  const down = V(s.pos.x, 0, s.pos.z - 4), ahead = s.pos.clone().add(V(0, 0, -10));
  const look = s.pos.clone().lerp(down, ease((k - 0.2) / 0.3)).lerp(ahead, ease((k - 0.75) / 0.25));
  camera.lookAt(look);
  mine.visible = k < 0.3;
  if (k === 1) {
    nextZ = s.pos.z - 30;
    $('hud').hidden = false;
    say('Hold to rise. Slide to steer. Let go to drift down.', 4000);
    go('flight');
  }
}
function collect(gold) {
  const unused = WISHES.filter(w => !s.wishes.some(c => c.text === w));
  const pool = unused.length ? unused : WISHES;
  const text = pool[Math.floor(rand(0, pool.length))];
  s.wishes.push({ text, gold });
  s.score += gold ? 30 : 10;
  s.glow = Math.min(1, s.glow + (gold ? 0.2 : 0.08));
  say(`“${text}”`);
  (gold ? [523, 659, 784, 1047] : [659, 880]).forEach((f, i) => tone(f, ac.currentTime + i * 0.09, 0.08, 0.02, 1.4));
}
function updateFlight(dt) {
  const climbRate = climb(), rise = climbRate > 0;
  let wind = 0, wet = false;
  while (s.pos.z - nextZ < 170) { spawnSegment(nextZ); nextZ -= 30; }
  items = items.filter(it => {
    const o = it.obj, dist = o.position.distanceTo(s.pos);
    let keep = o.position.z < s.pos.z + 18;
    if (['wish', 'gold', 'ember'].includes(it.type) && dist < 7) o.position.lerp(s.pos, dt * 2.5);
    if (it.type === 'wind') {
      o.position.x += Math.sin(s.t * 3) * dt * 2; // streaks sway to show the wind
      if (dist < 8) wind = o.userData.dir * 11;
    } else if (it.type === 'rain') wet = wet || Math.abs(o.position.z - s.pos.z) < 18;
    else if (it.type === 'block') {
      o.position.y += Math.sin(s.t + o.position.x) * dt * 0.3;
      if (dist < 1.1) { s.fuel -= CFG.hit; s.vx = (s.pos.x - o.position.x) * 9; say('A collision weakens your flame'); keep = false; }
    } else if (dist < (it.type === 'gold' ? 2 : 1.7)) {
      if (it.type === 'ember') { s.fuel = Math.min(100, s.fuel + CFG.ember); say('A rare ember restores your flame'); }
      else collect(it.type === 'gold');
      keep = false;
    }
    if (!keep) scene.remove(o);
    return keep;
  });
  s.vx += (steering() * 9 + wind - s.vx) * Math.min(1, dt * 3);
  s.vy += (climbRate - s.vy) * Math.min(1, dt * 2.5);
  s.pos.x = clamp(s.pos.x + s.vx * dt, -18, 18);
  s.pos.y = clamp(s.pos.y + s.vy * dt, 12, 42);
  s.pos.z -= CFG.speed * dt;
  s.wobble *= 1 - dt * 0.3;
  s.fuel -= dt * (CFG.burn + (rise ? CFG.riseBurn : 0) + (wet ? CFG.rainBurn : 0));
  rain.visible = wet;
  camera.position.copy(s.pos);
  camera.lookAt(s.pos.x + s.vx * 0.15, s.pos.y + s.vy * 0.25, s.pos.z - 10);
  camera.rotateZ(-s.vx * 0.012 + Math.sin(s.t * 4) * s.wobble * 0.3);
  $('score').textContent = `Score ${s.score}, wishes ${s.wishes.length}${wet ? ', rain' : ''}`;
  $('fuel').firstChild.style.width = Math.max(0, s.fuel) + '%';
  if (s.fuel <= 0) finish();
}
function textSprite(text, color) {
  const map = canvasTexture(512, 80, g => {
    g.font = "40px 'Cormorant Garamond', Georgia, serif";
    g.textAlign = 'center'; g.shadowColor = '#f80'; g.shadowBlur = 12; g.fillStyle = color;
    g.fillText(text, 256, 52, 490);
  });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false }));
  sp.scale.set(3.2, 0.5, 1);
  scene.add(sp);
  return sp;
}
function finish() {
  go('end');
  let best = s.score;
  try { best = Math.max(best, +localStorage.getItem('yipeng-best') || 0); localStorage.setItem('yipeng-best', best); } catch (e) { /* storage may be blocked */ }
  const own = $('mine').value.trim();
  s.labels = s.wishes.slice(-8).map(w => textSprite(w.text, w.gold ? '#ffd45a' : '#ffeed6'));
  if (own) s.labels.push(textSprite(own, '#fff'));
  mine.visible = true; mine.position.copy(s.pos); mine.scale.setScalar(0.9);
  rain.visible = false;
  $('final').textContent = `Score ${s.score}`;
  $('best').textContent = `Best ${best}. You carried ${s.wishes.length} wishes into the sky.`;
  $('hud').hidden = true;
  $('end').hidden = false;
}
function updateEnd(dt) {
  s.pos.y -= dt * 0.3; s.pos.z -= dt * 0.8;
  mine.position.copy(s.pos);
  const tall = camera.aspect < 1;
  camera.position.lerp(s.pos.clone().add(V(0, 0.2, tall ? 10 : 7)), dt);
  camera.lookAt(s.pos.x, s.pos.y - 0.9, s.pos.z);
  s.labels.forEach((l, i) => {
    const a = s.t * 0.25 + i * Math.PI * 2 / s.labels.length, r = tall ? 1.3 : 3;
    l.position.set(s.pos.x + Math.cos(a) * r, s.pos.y - 0.4 + i * 0.4, s.pos.z + Math.sin(a) * r);
    l.material.opacity = clamp(s.t - i * 0.4, 0, 1);
  });
}
