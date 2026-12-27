'use strict';
// ───── Procedural textures and materials ─────
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'));
  return new THREE.CanvasTexture(c);
}
const glowTex = canvasTexture(64, 64, g => {
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, '#fff'); r.addColorStop(0.25, '#fffa'); r.addColorStop(1, '#fff0');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
});
const paperTex = canvasTexture(256, 256, g => {
  const r = g.createLinearGradient(0, 0, 0, 256);
  r.addColorStop(0, '#6e2408'); r.addColorStop(0.55, '#e8741f'); r.addColorStop(1, '#ffe2a0');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,30,0,${rand(0, 0.12)})`; g.fillRect(rand(0, 256), rand(0, 256), 2, rand(2, 9)); }
  g.fillStyle = '#5a200455';
  for (let x = 0; x < 256; x += 42) g.fillRect(x, 0, 2, 256);
});
const paperMat = new THREE.MeshBasicMaterial({ map: paperTex, color: 0xc4c4c4, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
const paperGeo = new THREE.CylinderGeometry(0.42, 0.3, 0.95, 18, 1, true);
function sprite(color, size, parent = scene) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  s.scale.setScalar(size);
  parent.add(s);
  return s;
}
function lantern() {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(paperGeo, paperMat));
  g.flame = sprite(0xffd080, 0.45, g);
  g.flame.position.y = -0.38;
  scene.add(g);
  return g;
}
