/* ============ APEX SOFTWARE — App Logic ============ */

// === Loader ===
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('hide');
  }, 1200);
});

// === Navbar scroll effect ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 30);
});

// === Mobile menu toggle ===
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => navLinks?.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => navLinks?.classList.remove('open'))
);

// === Typed text effect ===
const typedEl = document.getElementById('typed');
const phrases = [
  'مواقع إلكترونية',
  'تطبيقات هواتف',
  'تطبيقات حواسيب',
  'أنظمة مبيعات',
  'أنظمة محاسبية',
  'حلول ذكية',
  'أسطورة تكنولوجية'
];
let pi = 0, ci = 0, deleting = false;
function typeLoop() {
  if (!typedEl) return;
  const word = phrases[pi];
  typedEl.textContent = word.substring(0, ci);
  if (!deleting && ci < word.length) {
    ci++;
    setTimeout(typeLoop, 90);
  } else if (deleting && ci > 0) {
    ci--;
    setTimeout(typeLoop, 50);
  } else {
    deleting = !deleting;
    if (!deleting) pi = (pi + 1) % phrases.length;
    setTimeout(typeLoop, deleting ? 1500 : 300);
  }
}
typeLoop();

// === Counter animation ===
const counters = document.querySelectorAll('.stat .num');
const animateCounter = (el) => {
  const target = +el.dataset.target;
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 60));
  const tick = () => {
    current += step;
    if (current >= target) { el.textContent = target; return; }
    el.textContent = current;
    requestAnimationFrame(tick);
  };
  tick();
};
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCounter(e.target); counterObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

// === Reveal on scroll ===
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// === Animated particle background ===
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w, h, particles = [];
const COLORS = ['#7c3aed', '#22d3ee', '#ec4899', '#f59e0b', '#10b981'];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Particle {
  constructor() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - 0.5) * 0.6;
    this.vy = (Math.random() - 0.5) * 0.6;
    this.r = Math.random() * 2.5 + 0.5;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.alpha = Math.random() * 0.6 + 0.2;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > w) this.vx *= -1;
    if (this.y < 0 || this.y > h) this.vy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }
}

const PARTICLE_COUNT = Math.min(110, Math.floor((w * h) / 18000));
for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

let mouse = { x: -9999, y: -9999 };
window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

function connectLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = particles[i].color;
        ctx.globalAlpha = (1 - dist / 130) * 0.15;
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    // mouse interaction
    const mdx = particles[i].x - mouse.x;
    const mdy = particles[i].y - mouse.y;
    const md = Math.hypot(mdx, mdy);
    if (md < 160) {
      ctx.beginPath();
      ctx.moveTo(particles[i].x, particles[i].y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.strokeStyle = '#22d3ee';
      ctx.globalAlpha = (1 - md / 160) * 0.4;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.globalAlpha = 1;
      // gentle repulsion
      const force = (160 - md) / 160 * 0.4;
      particles[i].x += (mdx / md) * force;
      particles[i].y += (mdy / md) * force;
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, w, h);
  particles.forEach(p => { p.update(); p.draw(); });
  connectLines();
  requestAnimationFrame(animate);
}
animate();

// === Tilt effect on code card ===
const tiltEl = document.querySelector('.code-card.tilt');
if (tiltEl) {
  tiltEl.addEventListener('mousemove', (e) => {
    const r = tiltEl.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltEl.style.animation = 'none';
    tiltEl.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.03)`;
  });
  tiltEl.addEventListener('mouseleave', () => {
    tiltEl.style.transform = '';
    tiltEl.style.animation = '';
  });
}

// === Smooth highlight active nav link ===
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  sections.forEach(sec => {
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + sec.id ? '#fff' : '';
        a.style.background = a.getAttribute('href') === '#' + sec.id ? 'rgba(255,255,255,.06)' : '';
      });
    }
  });
});

console.log('%c⚡ APEX SOFTWARE','background:linear-gradient(135deg,#7c3aed,#22d3ee,#ec4899);color:#fff;font-size:28px;font-weight:900;padding:12px 20px;border-radius:8px;font-family:Orbitron');
console.log('%cنحن نوظف! إذا كنت مطورًا محترفًا، تواصل معنا.','color:#22d3ee;font-size:14px;font-weight:bold');
