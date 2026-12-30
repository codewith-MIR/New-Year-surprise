// Lightweight canvas fireworks; decorative only.
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [];
let width = 0, height = 0, dpr = 1;

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function burst(x, y) {
  const colors = ["#e7c98d", "#d9a7b0", "#f8e9ee", "#b99acb"];
  for (let i = 0; i < 34; i++) {
    const angle = Math.PI * 2 * i / 34;
    const speed = 0.7 + Math.random() * 2;
    particles.push({x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed, life: 55 + Math.random()*25, color: colors[Math.floor(Math.random()*colors.length)], size: 1 + Math.random()*1.5});
  }
}
function animate() {
  ctx.clearRect(0, 0, width, height);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.vy += .012; p.life--;
    ctx.globalAlpha = Math.min(1, p.life / 35);
    ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);
setTimeout(() => burst(width*.22, height*.28), 500);
setTimeout(() => burst(width*.78, height*.25), 1300);
setTimeout(() => burst(width*.68, height*.68), 2200);
setInterval(() => burst(width*(.15 + Math.random()*.7), height*(.18 + Math.random()*.55)), 2600);
animate();
