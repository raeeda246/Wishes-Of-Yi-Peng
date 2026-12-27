'use strict';
// ───── Main loop ─────
const update = { title() {}, hold: updateHold, float: updateFloat, transition: updateTransition, flight: updateFlight, end: updateEnd };
const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05), now = clock.elapsedTime;
  s.t += dt;
  if (!['title', 'hold'].includes(s.phase)) s.since += dt;
  update[s.phase](dt);
  updateCrowd(s.since);
  const flicker = 1 + Math.sin(now * 17) * 0.08 + Math.sin(now * 29) * 0.06;
  const fuel = clamp(s.fuel / 100, 0, 1);
  mine.flame.scale.setScalar((0.2 + 0.4 * (s.phase === 'hold' ? s.fill : fuel) + s.glow * 0.4) * flicker);
  povFlame.visible = s.phase === 'flight';
  povFlame.scale.setScalar((0.1 + fuel * 0.25 + s.glow * 0.15) * flicker);
  $('rim').style.opacity = s.phase === 'flight' ? clamp((0.25 + s.glow * 0.75) * (0.4 + fuel * 0.6) * flicker, 0, 1) : 0;
  $('ring').hidden = s.phase !== 'hold';
  far.forEach(c => { if (c.position.z - DEPTH > camera.position.z) c.position.z -= DEPTH * 2; });
  stars.position.copy(camera.position);
  sky.position.copy(camera.position);
  moon.position.set(camera.position.x + (camera.aspect < 1 ? 60 : 160), camera.position.y + 130, camera.position.z - 300);
  halo.position.copy(moon.position);
  updateFireworks(dt);
  rain.position.set(camera.position.x, camera.position.y - (now * 18 % 6), camera.position.z);
  composer ? composer.render() : renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
reset();
frame();
