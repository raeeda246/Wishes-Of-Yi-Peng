'use strict';
// ───── Renderer, camera, bloom ─────
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x02030a, 0.008);
const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 600);
scene.add(camera, new THREE.HemisphereLight(0xff9a4a, 0x05060c, 0.8));
let composer = null;
const isPhone = matchMedia('(pointer: coarse)').matches;
if (THREE.UnrealBloomPass && !isPhone) {
  composer = new THREE.EffectComposer(renderer);
  composer.addPass(new THREE.RenderPass(scene, camera));
  composer.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.5, 0.6));
}
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 1 ? 85 : 70; // wider view on upright screens
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  if (composer) composer.setSize(innerWidth, innerHeight);
}
addEventListener('resize', resize);
resize();
