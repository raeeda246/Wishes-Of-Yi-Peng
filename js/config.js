'use strict';
// ───── Tuning: change these to adjust game feel ─────
const CFG = { speed: 9, burn: 0.8, riseBurn: 1.5, rainBurn: 1.4, hit: 7, ember: 14, bar: 8 };
const WISHES = ['I hope my mother gets well','May my brother come home safe','Let the rains be kind to our fields',
  'I want to forgive, and be forgiven','May my daughter never feel alone','I hope I pass my exam',
  'Peace for those we miss','May Grandpa remember my name','Give me courage to begin again',
  'I hope she says yes','May every child sleep fed tonight','Let this year be gentler'];

const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
