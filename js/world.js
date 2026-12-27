'use strict';
// ───── Flight world: wishes, winds, lantern clusters, rain, embers ─────
let items = [], nextZ = 0, segment = 0;
const pathX = z => Math.sin(z * 0.035) * 7;
const pathY = z => 25 + Math.sin(z * 0.05) * 5;
function add(type, obj, x, y, z) {
  obj.position.set(x, y, z);
  scene.add(obj);
  items.push({ type, obj });
}
function windStreaks(dir) {
  const p = [];
  for (let i = 0; i < 40; i++) { const x = rand(-6, 6), y = rand(-4, 4), z = rand(-6, 6); p.push(x, y, z, x + 1.4, y, z); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  const w = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x9fb8e0, transparent: true, opacity: 0.35 }));
  w.userData.dir = dir;
  return w;
}
function spawnSegment(z) {
  const n = segment++;
  add('wish', sprite(0xfff0d8, 2.6), pathX(z), pathY(z), z);
  if (n % 3 === 2) { // risk and reward: golden wish inside wind and a cluster
    const x = pathX(z - 15) + (pathX(z - 15) > 0 ? -8 : 8), y = pathY(z) + rand(-3, 6);
    add('gold', sprite(0xffc21c, 3.8), x, y, z - 15);
    add('wind', windStreaks(Math.random() < 0.5 ? -1 : 1), x, y, z - 13);
    for (let i = 0; i < 6; i++) add('block', lantern(), x + Math.cos(i) * rand(2.4, 4), y + Math.sin(i) * rand(2.4, 4), z - 15 + rand(-4, 4));
  }
  if (n % 4 === 1) add('block', lantern(), pathX(z) + rand(3, 6), pathY(z) + rand(-3, 3), z - 8);
  if (n % 5 === 3) add('ember', sprite(0xff3b0a, 1.1), pathX(z) - 4, pathY(z) + 2, z - 20);
  if (n % 6 === 4) add('rain', new THREE.Object3D(), 0, 0, z - 15);
}
const rain = (() => {
  const p = [];
  for (let i = 0; i < 500; i++) { const x = rand(-15, 15), y = rand(-12, 12), z = rand(-30, 2); p.push(x, y, z, x, y - 0.7, z); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  const r = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x8ca6cc, transparent: true, opacity: 0.45 }));
  scene.add(r);
  return r;
})();
