'use strict';
// ───── Audio: soft synthesised pads that swell once per bar ─────
let ac = null, musicStart = 0, nextBar = 0;
function tone(freq, at, peak, attack, length) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + attack);
  g.gain.linearRampToValueAtTime(0, at + length);
  o.connect(g).connect(ac.destination);
  o.start(at); o.stop(at + length);
}
function startMusic() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    setInterval(() => {
      while (nextBar < ac.currentTime + 1) {
        [220, 261.6, 329.6, 440].forEach(f => tone(f, nextBar, 0.035, CFG.bar * 0.75, CFG.bar * 1.1));
        [659, 587, 784].forEach((f, i) => tone(f, nextBar + 6 + i * 0.4, 0.04, 0.05, 2));
        nextBar += CFG.bar;
      }
    }, 250);
  }
  ac.resume();
}
const musicTime = () => ac && ac.state === 'running' ? ac.currentTime - musicStart : performance.now() / 1000;
// 0..1, peaking three quarters of the way through each bar
const swell = () => Math.exp(-(((((musicTime() / CFG.bar) % 1) - 0.75) / 0.11) ** 2));
