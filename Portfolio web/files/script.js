/* ============================================
   KYLIAN CAMALET — PORTFOLIO
   Script principal
   ============================================ */

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animFollower);
}
animFollower();

document.querySelectorAll('a, button, .service-card, .project-card, .tag').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2)';
    follower.style.opacity = '0.2';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.opacity = '0.5';
  });
});


// ===== TYPED EFFECT =====
const words = ['en Développement Web', 'Passionné par le Design', 'Créateur d\'interfaces', 'Disponible en stage'];
let wi = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');

function type() {
  if (!typedEl) return;
  const word = words[wi];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(type, 2000); return; }
  } else {
    typedEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
  }
  setTimeout(type, deleting ? 50 : 100);
}
setTimeout(type, 800);


// ===== PARALLAX BG ON SCROLL =====
const bgEl = document.getElementById('bgParallax');
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  const op = Math.min((s / 300) * 0.18, 0.18);
  bgEl.style.opacity = op;
  bgEl.style.backgroundPositionY = (s * 0.25) + 'px';
}, { passive: true });


// ===== SKILL BARS ANIMATION =====
let skillsAnimated = false;
const skillsSection = document.getElementById('skills');
if (skillsSection) {
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !skillsAnimated) {
      skillsAnimated = true;
      document.querySelectorAll('.skill-fill').forEach(f => {
        f.style.width = f.dataset.w + '%';
      });
    }
  }, { threshold: 0.25 }).observe(skillsSection);
}


// ===== REVEAL ON SCROLL =====
const revealEls = document.querySelectorAll('.reveal-up');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Keep animation-delay from inline style
    }
  });
}, { threshold: 0.08 });
revealEls.forEach(el => revealObs.observe(el));


// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  // Scrolled class for shadow
  if (window.scrollY > 20) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  // Active link
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
}, { passive: true });


// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu
      document.getElementById('mobileMenu').classList.remove('open');
    }
  });
});


// ===== MOBILE BURGER MENU =====
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});


// ===== RING LABELS HOVER PULSE =====
document.querySelectorAll('.ring-label').forEach(label => {
  setInterval(() => {
    label.style.opacity = '0.5';
    setTimeout(() => label.style.opacity = '1', 600);
  }, Math.random() * 3000 + 2000);
});
