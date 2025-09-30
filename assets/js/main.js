// Mobile menu and theme toggle
(function () {
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const body = document.body;
  const toggleBtn = qs('[data-menu-toggle]');
  const navLinks = qs('[data-nav-links]');
  const themeToggle = qs('[data-theme-toggle]');

  function openMobileMenu() {
    if (!navLinks) return;
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '64px';
    navLinks.style.right = '16px';
    navLinks.style.background = 'rgba(10,15,29,0.95)';
    navLinks.style.padding = '12px';
    navLinks.style.borderRadius = '12px';
    navLinks.style.border = '1px solid rgba(255,255,255,0.08)';
    navLinks.style.boxShadow = '0 12px 30px rgba(0,0,0,0.28)';
  }

  function closeMobileMenu() {
    if (!navLinks) return;
    const isDesktop = window.matchMedia('(min-width: 921px)').matches;
    navLinks.style.display = isDesktop ? 'flex' : 'none';
    if (!isDesktop) {
      navLinks.removeAttribute('style');
      navLinks.style.display = 'none';
    }
  }

  function toggleTheme() {
    const dark = body.dataset.theme !== 'light';
    const next = dark ? 'light' : 'dark';
    body.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (_) {}
  }

  function initTheme() {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) body.dataset.theme = saved;
    } catch (_) {}
  }

  function onResize() { closeMobileMenu(); }

  function onDOMContentLoaded() {
    initTheme();
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        const visible = navLinks && navLinks.style.display === 'flex';
        if (visible) closeMobileMenu(); else openMobileMenu();
      });
    }
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    window.addEventListener('resize', onResize);

    // Ensure hero background fallback if gold image missing
    const screen = qs('.device-screen');
    if (screen) {
      const img = new Image();
      img.onload = function () {};
      img.onerror = function () {
        screen.style.background = "#0b1220 url('assets/img/escudo-bsc.png') center/46% no-repeat";
      };
      img.src = 'assets/img/escudo-bsc-gold.png';
    }

    // Simple form validation
    const form = qs('form[data-validate]');
    if (form) {
      form.addEventListener('submit', function (e) {
        const required = qsa('[data-required]', form);
        let valid = true;
        required.forEach(function (el) {
          if (!el.value || String(el.value).trim().length === 0) {
            valid = false;
            el.style.outline = '2px solid #ef4444';
          } else {
            el.style.outline = '';
          }
        });
        if (!valid) {
          e.preventDefault();
          alert('Por favor completa los campos requeridos.');
        }
      });
    }

    // Entrance animations on scroll
    const animated = qsa('.fade-up');
    if (animated.length > 0 && 'IntersectionObserver' in window) {
      const ob = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.willChange = 'transform, opacity';
            entry.target.classList.add('in');
            ob.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      animated.forEach(function (el) { ob.observe(el); });
    }

    // Bienvenida button
    var welcomeBtn = qs('#btn-bienvenida');
    if (welcomeBtn) {
      welcomeBtn.addEventListener('click', function () {
        alert('¡Bienvenido a TechNova! Gracias por visitarnos.');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onDOMContentLoaded);
  } else {
    onDOMContentLoaded();
  }
})();


