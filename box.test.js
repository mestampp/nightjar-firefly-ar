// node box.test.js: real mm covered by the frame on known devices (physical CSS px per inch from the panel specs)
const assert = require('assert'), boxPx = require('./box.js');
const I = 'iPhone', A = 'Android', M = 'Macintosh';
for (const [name, ua, width, height, dpr, ppi, maxMm] of [
  ['iPhone SE 2/3', I, 375, 667, 2, 163, 66], ['iPhone 11/XR', I, 414, 896, 2, 163, 66],
  ['iPhone 13 mini', I, 375, 812, 3, 165.3, 66], ['iPhone 11 Pro', I, 375, 812, 3, 152.7, 71],
  ['iPhone 14', I, 390, 844, 3, 153.3, 66], ['iPhone 17', I, 402, 874, 3, 153.3, 66], ['iPhone 17 Pro Max', I, 440, 956, 3, 153.3, 66],
  ['iPad 11', M, 820, 1180, 2, 132, 66], ['iPad mini 6', M, 744, 1133, 2, 163, 66], ['iPad Pro landscape', M, 1366, 1024, 2, 132, 66],
  ['Galaxy S24', A, 360, 780, 3, 138.7, 73], ['Pixel 8', A, 412, 915, 2.625, 162, 73], ['Galaxy A 6.6in', A, 412, 915, 2.625, 151, 73],
]) {
  const mm = (boxPx({ ua, width, height, dpr, touch: 5 }) / ppi) * 25.4;
  console.log(name.padEnd(20), mm.toFixed(1) + ' mm');
  assert(mm >= 64.95 && mm < maxMm, `${name}: ${mm}`);
}
