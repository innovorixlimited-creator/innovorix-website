/* ============================================================
   INNOVORIX LIMITED — MAIN JAVASCRIPT
   Version: 2.0 | Multi-page
============================================================ */

/* ---- Particle Canvas (Hero) ---- */
(function() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function Particle() { this.reset(); }
  Particle.prototype.reset = function() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.r = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random() * 0.6 + 0.1;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.color = Math.random() > 0.5 ? '0,212,255' : '79,195,247';
  };

  function initParticles() {
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 8000), 120);
    particles = [];
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,212,255,${(1 - dist / maxDist) * 0.12})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
      ctx.fill();
    });
    animFrame = requestAnimationFrame(animate);
  }

  resize();
  initParticles();
  animate();
  window.addEventListener('resize', () => {
    cancelAnimationFrame(animFrame);
    resize();
    initParticles();
    animate();
  });
})();

/* ---- Typed Text (Hero) ---- */
(function() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const texts = ['Resonating Technology.', 'Growing Your Business.', 'Driving Real Results.', 'Scaling SMEs Forward.'];
  let tIdx = 0, cIdx = 0, deleting = false;
  function type() {
    const current = texts[tIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++cIdx);
      if (cIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, --cIdx);
      if (cIdx === 0) {
        deleting = false;
        tIdx = (tIdx + 1) % texts.length;
      }
    }
    setTimeout(type, deleting ? 50 : 80);
  }
  setTimeout(type, 800);
})();

/* ---- Navbar Scroll + Active Links ---- */
(function() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  });
})();

/* ---- Hamburger Menu ---- */
(function() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') hamburger.click();
  });
})();

function closeMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger) hamburger.classList.remove('open');
  if (mobileNav) mobileNav.classList.remove('open');
}

/* ---- Scroll Animations (Intersection Observer) ---- */
(function() {
  const targets = document.querySelectorAll('.fade-in, .fade-left, .fade-right');
  if (!targets.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(t => observer.observe(t));
})();

/* ---- Animated Counters ---- */
(function() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || (target === 500 ? '+' : target === 100 ? '%' : '');
        let start = 0;
        const dur = 1800;
        const step = Math.ceil(target / (dur / 16));
        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            start = target;
            clearInterval(timer);
          }
          el.textContent = start + suffix;
        }, 16);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));
})();

/* ---- Testimonials Slider ---- */
(function() {
  const track = document.getElementById('testimonialTrack');
  if (!track) return;
  const dots = document.querySelectorAll('.slider-dots .dot');
  const cards = document.querySelectorAll('.testimonial-card');
  let current = 0;
  let autoTimer;

  function getVisible() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getSlideWidth() {
    const visible = getVisible();
    const gap = 28;
    const containerW = track.parentElement.offsetWidth;
    return (containerW - gap * (visible - 1)) / visible + gap;
  }

  function goTo(idx) {
    const visible = getVisible();
    const maxIdx = Math.max(0, cards.length - visible);
    idx = Math.max(0, Math.min(idx, maxIdx));
    current = idx;
    track.style.transform = `translateX(-${current * getSlideWidth()}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => { clearInterval(autoTimer); goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { clearInterval(autoTimer); goTo(current + 1); startAuto(); });

  dots.forEach(d => d.addEventListener('click', () => {
    clearInterval(autoTimer);
    goTo(parseInt(d.dataset.index));
    startAuto();
  }));

  function startAuto() {
    autoTimer = setInterval(() => {
      const visible = getVisible();
      const maxIdx = Math.max(0, cards.length - visible);
      goTo(current >= maxIdx ? 0 : current + 1);
    }, 4500);
  }

  startAuto();
  window.addEventListener('resize', () => goTo(0));
})();

/* ---- Back to Top ---- */
(function() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ---- Contact Form ---- */
(function() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    setTimeout(() => {
      form.reset();
      if (success) success.style.display = 'block';
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      btn.disabled = false;
      if (success) setTimeout(() => { success.style.display = 'none'; }, 6000);
    }, 1200);
  });
})();

/* ---- FAQ Accordion ---- */
(function() {
  const faqs = document.querySelectorAll('.faq-item');
  faqs.forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      faqs.forEach(f => f.classList.remove('open'));
      // Open clicked (if it was closed)
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ---- Highlight current nav item for service pages ---- */
(function() {
  const path = window.location.pathname;
  const allLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
  allLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && path.endsWith(href)) {
      link.classList.add('active');
    }
  });
})();
