'use strict';
// ───── Sky: stars and thousands of distant lanterns (two leapfrogging clouds) ─────
function cloud(count, size, color, spread, fog) {
  const p = [];
  for (let i = 0; i < count; i++) p.push(...spread());
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex, size, color, fog, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(pts);
  return pts;
}
const stars = cloud(700, 1.6, 0x8899bb, () => { const v = V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(450); v.y = Math.abs(v.y); return v.toArray(); }, false);
const DEPTH = 300;
const far = [0, 1].map(i => {
  const c = cloud(1800, 1.8, 0xff8c32, () => [(Math.random() < 0.5 ? -1 : 1) * rand(22, 170), rand(6, 100), rand(-DEPTH, 0)], true);
  c.position.z = -i * DEPTH;
  return c;
});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshLambertMaterial({ color: 0x141009 }));
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// ───── Scenery: dusk-tinted sky, moon, temple spires ─────
const skyTex = canvasTexture(2, 256, g => {
  const r = g.createLinearGradient(0, 0, 0, 256);
  [[0, '#000005'], [0.3, '#070a1f'], [0.45, '#1b1538'], [0.5, '#3a1c2c'], [0.56, '#05040a'], [1, '#000']].forEach(c => r.addColorStop(...c));
  g.fillStyle = r; g.fillRect(0, 0, 2, 256);
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 24, 24),
  new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false }));
sky.renderOrder = -1;
scene.add(sky);
const moon = sprite(0xfff1d6, 26), halo = sprite(0x2c3560, 110);
moon.material.fog = halo.material.fog = false;
const spireGeo = new THREE.LatheGeometry([[5, 0], [4.6, 3], [3, 4], [3.2, 7], [1.6, 9], [1.8, 11], [0.5, 15], [0, 23]].map(p => new THREE.Vector2(...p)), 8);
const spireMat = new THREE.MeshLambertMaterial({ color: 0x6b4a22, emissive: 0x1c0e03 });
[[-48, -95, 1.2], [-34, -120, 0.8], [40, -105, 1], [58, -130, 1.4], [-75, -170, 1.6]].forEach(([x, z, k]) => {
  const spire = new THREE.Mesh(spireGeo, spireMat);
  spire.position.set(x, 0, z); spire.scale.setScalar(k);
  const lamp = sprite(0xffa640, 5);
  lamp.position.set(x, 23 * k, z);
  scene.add(spire);
});
