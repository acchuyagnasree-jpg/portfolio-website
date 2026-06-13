/* ============================================
   YAGNA SREE — AWS Portfolio JavaScript
   ============================================ */

'use strict';

/* ---- Loader ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }
    animateStats();
  }, 2200);
  document.body.style.overflow = 'hidden';
});

/* ---- Custom Cursor ---- */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Hover effect on interactive elements
const interactiveEls = document.querySelectorAll('a, button, .timeline-card, .project-card, .skill-category, .aws-badge-item, .next-item');
interactiveEls.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('cursor-hover');
    follower.classList.add('cursor-hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('cursor-hover');
    follower.classList.remove('cursor-hover');
  });
});

/* ---- Hero Canvas — Particle Network ---- */
const canvas = document.getElementById('heroCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.size = Math.random() * 2 + 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.6 ? '#FF9900' : '#00A8E1';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color + Math.floor(this.opacity * 255).toString(16).padStart(2, '0');
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 12000));
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (1 - dist / 120) * 0.12;
          ctx.strokeStyle = `rgba(255, 153, 0, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    animationId = requestAnimationFrame(animateCanvas);
  }

  resizeCanvas();
  initParticles();
  animateCanvas();

  const resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
    initParticles();
  });
  resizeObserver.observe(canvas);
}

/* ---- Typed Text Animation ---- */
const roles = [
  'AWS Cloud Learner',
  'B.Tech CSE Student',
  'Cloud Enthusiast',
  'Aspiring Cloud Engineer',
  'Problem Solver'
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedText');

function typeText() {
  if (!typedEl) return;
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typedEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeText, 1800);
      return;
    }
  } else {
    typedEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeText, isDeleting ? 60 : 90);
}
setTimeout(typeText, 1500);

/* ---- Navbar Scroll Behavior ---- */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  // Scrolled class
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top button
  const backTop = document.getElementById('backTop');
  if (backTop) {
    backTop.classList.toggle('show', window.scrollY > 400);
  }

  // Active nav link
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });

  // Animate elements in view
  animateOnScroll();
}

window.addEventListener('scroll', onScroll, { passive: true });

/* ---- Mobile Menu ---- */
const hamburger = document.getElementById('hamburger');
const navLinksMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksMenu.classList.toggle('open');
});
hamburger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    hamburger.click();
  }
});

navLinksMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksMenu.classList.remove('open');
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinksMenu.classList.remove('open');
  }
});

/* ---- Back to Top ---- */
const backTop = document.getElementById('backTop');
if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- Animate Stats Counter ---- */
function animateStats() {
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    let current = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, 40);
  });
}

/* ---- Intersection Observer for Animations ---- */
function animateOnScroll() {
  // Timeline items
  document.querySelectorAll('.timeline-item').forEach((item, idx) => {
    if (isInViewport(item, 100)) {
      setTimeout(() => {
        item.classList.add('visible');
        // Animate progress bars inside
        item.querySelectorAll('.progress-fill').forEach(bar => {
          const width = bar.getAttribute('data-width');
          bar.style.width = width + '%';
        });
      }, idx * 80);
    }
  });

  // Project cards
  document.querySelectorAll('.project-card').forEach((card, idx) => {
    if (isInViewport(card, 80)) {
      setTimeout(() => card.classList.add('visible'), idx * 100);
    }
  });

  // Skill fill bars
  document.querySelectorAll('.skill-fill').forEach(bar => {
    if (isInViewport(bar, 60)) {
      const width = bar.getAttribute('data-width');
      if (!bar.style.width || bar.style.width === '0px') {
        bar.style.width = width + '%';
      }
    }
  });

  // Generic reveal elements
  document.querySelectorAll('.reveal').forEach(el => {
    if (isInViewport(el, 80)) el.classList.add('visible');
  });
}

function isInViewport(el, offset = 0) {
  const rect = el.getBoundingClientRect();
  return rect.top <= (window.innerHeight - offset);
}

// Run once on load
setTimeout(animateOnScroll, 2400);

/* ---- Contact Form ---- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.btn-submit');
    const btnText = btn.querySelector('.btn-text');
    const btnSuccess = btn.querySelector('.btn-success');

    // Simple validation
    const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        valid = false;
        input.closest('.input-wrap').style.borderColor = '#f87171';
        setTimeout(() => {
          input.closest('.input-wrap').style.borderColor = '';
        }, 2000);
      }
    });

    // Email check
    const emailInput = contactForm.querySelector('#email');
    if (emailInput && emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
      valid = false;
      emailInput.closest('.input-wrap').style.borderColor = '#f87171';
      setTimeout(() => emailInput.closest('.input-wrap').style.borderColor = '', 2000);
    }

    if (!valid) return;

    btn.disabled = true;
    btnText.classList.add('hidden');
    btnSuccess.classList.remove('hidden');

    setTimeout(() => {
      btn.disabled = false;
      btnText.classList.remove('hidden');
      btnSuccess.classList.add('hidden');
      contactForm.reset();
    }, 3500);
  });
}

/* ---- Smooth Scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = target.offsetTop - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

/* ---- Add reveal class to section content blocks ---- */
document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = [
    '.about-grid',
    '.skills-grid',
    '.aws-badges-section',
    '.whats-next',
    '.contact-grid',
    '.section-header'
  ];
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => el.classList.add('reveal'));
  });
  animateOnScroll();
});

/* ---- AWS Badge hover ripple effect ---- */
document.querySelectorAll('.aws-badge-item').forEach(badge => {
  badge.addEventListener('mouseenter', function(e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      width:100px; height:100px;
      background:rgba(255,153,0,0.08);
      transform:translate(-50%,-50%) scale(0);
      animation:rippleEffect 0.5s ease-out forwards;
      pointer-events:none;
      left:50%; top:50%;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleEffect {
    to { transform: translate(-50%,-50%) scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(style);

/* ---- Scroll progress bar (top of page) ---- */
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position:fixed; top:0; left:0; height:2px; width:0%;
  background:linear-gradient(90deg, #FF9900, #00A8E1);
  z-index:10001; transition:width 0.1s linear;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = scrolled + '%';
}, { passive: true });

/* ---- Init ---- */
onScroll();
