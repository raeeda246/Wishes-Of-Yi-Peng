'use strict';
// ───── Game state ─────
const mine = lantern();
const hands = [-1, 1].map(side => {
  const h = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshLambertMaterial({ color: 0xa8714f }));
  h.scale.set(0.8, 1.3, 1); h.position.set(side * 0.34, 1.12, -1.1);
  scene.add(h);
  return h;
});
const povFlame = sprite(0xffa844, 0.3, camera);
povFlame.position.set(0, -0.75, -1.4);
let s; // everything that resets between runs

function reset() {
  items.forEach(it => scene.remove(it.obj));
  items = []; segment = 0;
  far.forEach((c, i) => c.position.z = -i * DEPTH);
  if (s) s.labels.forEach(l => scene.remove(l));
  s = { phase: 'title', t: 0, since: 0, fill: 0, wobble: 0, fuel: 100, score: 0, wishes: [], labels: [], pos: V(0, 1.45, -1.3), vx: 0, vy: 0, glow: 0 };
  people.forEach(p => { p.delay = rand(0.2, 6); p.rise = rand(0.7, 1.7); });
  mine.visible = true;
  mine.position.copy(s.pos);
  mine.rotation.set(0, 0, 0);
  mine.scale.set(0.5, 0.45, 0.5);
  rain.visible = false;
  hands.forEach(h => h.visible = true);
  camera.position.set(0, 1.65, 0);
  camera.lookAt(0, 1.6, -3);
  $('end').hidden = $('hud').hidden = true;
}
function go(phase) { s.phase = phase; s.t = 0; }
let msgTimer;
function say(text, ms = 2600) {
  $('msg').textContent = text;
  $('msg').style.opacity = 1;
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => $('msg').style.opacity = 0, ms);
}
