'use strict';
// ───── Fireworks: a small pool of particle bursts, reused forever ─────
const SPARKS = 130, COLORS = [0xffc45c, 0xff6f91, 0x6fe3c1, 0xb79cff, 0xfff0d0];
const bursts = Array.from({ length: 5 }, () => {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex, size: 3.2, fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.frustumCulled = false; pts.visible = false;
  scene.add(pts);
  return { pts, vel: [], age: 0 };
});
let nextBurst = 1;
function explode(b) {
  const spread = camera.aspect < 1 ? 45 : 100;
  b.pts.position.set(camera.position.x + rand(-spread, spread), camera.position.y + rand(15, 65), camera.position.z - rand(140, 210));
  b.pts.material.color.setHex(COLORS[Math.floor(rand(0, COLORS.length))]);
  const speed = rand(14, 24);
  b.vel = Array.from({ length: SPARKS }, () => V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(speed * rand(0.75, 1)));
  b.pts.geometry.attributes.position.array.fill(0);
  b.age = 0; b.pts.visible = true;
}
function updateFireworks(dt) {
  nextBurst -= dt;
  const free = bursts.find(b => !b.pts.visible);
  if (nextBurst <= 0 && free) { explode(free); nextBurst = rand(0.5, 1.8); }
  bursts.filter(b => b.pts.visible).forEach(b => {
    b.age += dt;
    const p = b.pts.geometry.attributes.position;
    b.vel.forEach((v, i) => {
      v.multiplyScalar(1 - dt * 1.4); v.y -= dt * 4;
      p.setXYZ(i, p.getX(i) + v.x * dt, p.getY(i) + v.y * dt, p.getZ(i) + v.z * dt);
    });
    p.needsUpdate = true;
    b.pts.material.opacity = Math.max(0, 1 - b.age / 2.6);
    b.pts.visible = b.age < 2.6;
  });
}
