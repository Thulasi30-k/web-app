/* ============================================================
   CloudSite — Responsive Static Website Scripts
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. Mobile Navigation Toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 2. Navbar Shadow on Scroll + Back-to-Top ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 20;
    navbar.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 400);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 3. Footer Year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- 4. Contact Form Validation ---------- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  const fields = {
    name: { el: document.getElementById('name'), err: document.getElementById('nameError') },
    email: { el: document.getElementById('email'), err: document.getElementById('emailError') },
    message: { el: document.getElementById('message'), err: document.getElementById('messageError') },
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(key) {
    const { el, err } = fields[key];
    const value = el.value.trim();
    let message = '';

    if (!value) {
      message = 'This field is required.';
    } else if (key === 'email' && !emailRegex.test(value)) {
      message = 'Please enter a valid email address.';
    } else if (key === 'message' && value.length < 10) {
      message = 'Message must be at least 10 characters.';
    }

    err.textContent = message;
    el.classList.toggle('error', Boolean(message));
    return !message;
  }

  // Live validation on blur
  Object.keys(fields).forEach((key) => {
    fields[key].el.addEventListener('blur', () => validateField(key));
    fields[key].el.addEventListener('input', () => {
      if (fields[key].el.classList.contains('error')) validateField(key);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successMsg.textContent = '';

    const allValid = Object.keys(fields).map(validateField).every(Boolean);

    if (allValid) {
      // Simulate submission (static site — no backend)
      successMsg.textContent = '✅ Thank you! Your message has been received.';
      form.reset();
      setTimeout(() => { successMsg.textContent = ''; }, 5000);
    }
  });

  /* ---------- 5. Animated Statistics Counter ---------- */
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Trigger when About section enters viewport
  const aboutSection = document.getElementById('about');
  if ('IntersectionObserver' in window && aboutSection) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            statNumbers.forEach(animateCounter);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(aboutSection);
  } else {
    statNumbers.forEach(animateCounter); // fallback
  }
})();
