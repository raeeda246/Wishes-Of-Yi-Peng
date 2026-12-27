'use strict';
// ───── Crowd (instanced people and their lanterns) ─────
const N = 240, dummy = new THREE.Object3D();
const dark = new THREE.MeshLambertMaterial({ color: 0x5a4336 });
const bodies = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.3, 1.35, 8), dark, N);
const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 10, 8), dark, N);
const crowdLanterns = new THREE.InstancedMesh(paperGeo, paperMat, N);
crowdLanterns.frustumCulled = false;
scene.add(bodies, heads, crowdLanterns);
const place = (mesh, i, x, y, z) => { dummy.position.set(x, y, z); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); };
const people = Array.from({ length: N }, (_, i) => {
  const a = rand(0, Math.PI * 2), r = rand(10, 36), p = { x: Math.cos(a) * r, z: Math.sin(a) * r - 6 };
  place(bodies, i, p.x, 0.68, p.z);
  place(heads, i, p.x, 1.5, p.z);
  return p;
});
function updateCrowd(since) {
  people.forEach((p, i) => {
    const t = Math.max(0, since - p.delay);
    place(crowdLanterns, i, p.x + Math.sin(t * 0.4 + i) * Math.min(t * 0.2, 2), 1.85 + t * p.rise, p.z - t * 0.3);
  });
  crowdLanterns.instanceMatrix.needsUpdate = true;
}
