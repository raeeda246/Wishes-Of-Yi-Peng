'use strict';
// ───── Input: keyboard, mouse, touch ─────
const fingers = new Set();
const keys = {}, pointer = { down: false, x: 0, type: 'mouse' };
const holding = () => pointer.down || keys.Space || keys.ArrowUp || keys.KeyW;
// Hold to rise, slide sideways to steer, slide down to dive, let go to drift down
function steering() {
  const k = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0);
  if (k) return k;
  if (pointer.down) return clamp((pointer.x - pointer.x0) / 60, -1, 1);
  if (pointer.type !== 'mouse' || !pointer.x) return 0;
  const n = (pointer.x / innerWidth - 0.5) * 3;
  return Math.abs(n) < 0.12 ? 0 : clamp(n, -1, 1);
}
function climb() {
  if (keys.ArrowDown || keys.KeyS) return -6;
  const slide = pointer.down ? (pointer.y - pointer.y0) / 80 : 0;
  if (slide > 0.3) return -6 * Math.min(slide, 1);
  return holding() ? 5 : -2.2;
}
function letGo() {
  if (s.phase !== 'hold' || s.fill < 0.4 || holding()) return;
  const good = swell() > 0.3;
  s.wobble = good ? 0.04 : 0.45;
  s.floatTime = good ? 4.5 : 3;
  if (good) s.score += 20;
  say(good ? 'Released on the swell. +20' : 'Too soon or too late. Your lantern wobbles.');
  hands.forEach(h => h.visible = false);
  go('float');
}
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  keys[e.code] = true;
  if (e.code === 'Space') e.preventDefault();
});
addEventListener('keyup', e => { keys[e.code] = false; if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) letGo(); });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; fingers.clear(); pointer.down = false; });
const canvas = renderer.domElement;
canvas.addEventListener('pointerdown', e => { fingers.add(e.pointerId); Object.assign(pointer, { down: true, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, type: e.pointerType }); canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.type = e.pointerType; });
function lift(e) { fingers.delete(e.pointerId); pointer.down = fingers.size > 0; }
canvas.addEventListener('pointerup', e => { lift(e); letGo(); });
canvas.addEventListener('pointercancel', lift);
addEventListener('contextmenu', e => e.preventDefault()); // long press is part of play
$('start').onclick = e => {
  e.target.blur();
  startMusic();
  musicStart = ac.currentTime; nextBar = ac.currentTime;
  $('title').hidden = true;
  go('hold');
  say('Hold to fill your lantern with warm air', 4000);
};
$('again').onclick = e => { e.target.blur(); reset(); go('hold'); say('Hold, then let go on the swell'); };
