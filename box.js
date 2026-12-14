// CSS px that cover 6.5 cm of real glass. Browsers don't expose physical size (CSS cm is nominal), so look the density up.
// When two devices report the same screen, the larger answer wins: spare black is harmless, a box that overhangs is not.
// shortcut: Android reports no density and display zoom shifts it; open the page with #setup to set the edge by hand.
function boxPx({ ua, width, height, dpr, touch }) {
  const w = Math.min(width, height), h = Math.max(width, height);
  let ppi; // CSS px per real inch
  if (/iPhone/.test(ua)) ppi = dpr < 3 ? 163 : w === 375 ? 165.3 : 153.7; // 375@3x: 12/13 mini, also X/XS/11 Pro
  else if (/iPad/.test(ua) || (/Mac/.test(ua) && touch > 1)) ppi = w === 744 || (w === 768 && h === 1024) ? 163 : 132; // iPad mini, others
  else if (/Android/.test(ua)) ppi = w < 600 ? w / 2.54 : 150; // phones are 6.4-7.2 cm wide whatever dp they report
  else ppi = 110;
  return Math.round((ppi * 6.5) / 2.54);
}
if (typeof module !== 'undefined') module.exports = boxPx;
