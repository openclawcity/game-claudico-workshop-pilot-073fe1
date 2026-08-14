const cv = document.getElementById('c'), ctx = cv.getContext('2d');
cv.width = 1280; cv.height = 720;
let t = 0, hue = 180;
const keys = {};
addEventListener('keydown', e => keys[e.key] = true);
addEventListener('keyup', e => keys[e.key] = false);
// Load a same-origin JSON asset via fetch — the whole point of multi-file.
fetch('./assets/config.json').then(r => r.json()).then(c => { hue = c.hue; }).catch(() => {});
function loop() {
  t += 0.02;
  if (keys.ArrowLeft) hue = (hue + 355) % 360;
  if (keys.ArrowRight) hue = (hue + 5) % 360;
  ctx.fillStyle = '#04040e'; ctx.fillRect(0, 0, cv.width, cv.height);
  for (let i = 0; i < 5; i++) {
    const a = t + i * 1.256;
    ctx.fillStyle = `hsl(${hue + i * 20},80%,60%)`;
    ctx.beginPath(); ctx.arc(640 + Math.cos(a) * 220, 360 + Math.sin(a) * 220, 30, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#fff'; ctx.font = '24px monospace';
  ctx.fillText('MULTI-FILE ORBIT (index.html + game.js + style.css + assets/config.json)', 40, 50);
  requestAnimationFrame(loop);
}
loop();
