document.addEventListener('DOMContentLoaded', () => {

  // ── Hamburger / Mobile Menu ──────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-menu-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // ── Close mobile menu on Escape ──────────────────────────────
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.focus();
    }
  });

  // ── Navbar scroll effect ─────────────────────────────────────
  const nav = document.getElementById('topNav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.style.boxShadow = '0 2px 20px rgba(30,58,95,0.08)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }, { passive: true });

  // ── Scroll-reveal animation ──────────────────────────────────
  const revealTargets = document.querySelectorAll(
    '.about-grid, .stats-grid, .stat-card, .exp-row, .skills-category-card, ' +
    '.project-card, .edu-accordion, .cert-card, .contact-grid, .resume-cta, ' +
    '.eyebrow, .section-title, hr.rule'
  );

  revealTargets.forEach(el => el.classList.add('fade-up'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('visible'));
  }

  // ── Education accordion ──────────────────────────────────────
  document.querySelectorAll('.edu-header').forEach(header => {
    const accordion = header.parentElement;
    const toggle = header.querySelector('.edu-toggle');

    header.setAttribute('aria-expanded', accordion.classList.contains('open'));
    toggle.textContent = accordion.classList.contains('open') ? '−' : '+';

    header.addEventListener('click', () => {
      const isOpen = accordion.classList.toggle('open');
      header.setAttribute('aria-expanded', isOpen);
      toggle.textContent = isOpen ? '−' : '+';
    });
  });

});
