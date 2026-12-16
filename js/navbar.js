/**
 * CYBER POLLITOS - NAVBAR MODULE (navbar.js)
 * Handles smart sticky scroll behavior, mobile navigation drawer, and ARIA state.
 */

window.CyberPollitos = window.CyberPollitos || {};

window.CyberPollitos.initNavbar = () => {
  const navbar = document.querySelector('.navbar');
  const toggleBtn = document.querySelector('.navbar__toggle');
  const menu = document.querySelector('.navbar__menu');
  const navLinks = document.querySelectorAll('.navbar__link');

  if (!navbar) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  const updateNavbarState = () => {
    const currentY = window.scrollY;

    // Switch from transparent to glassmorphic after 24px
    if (currentY > 24) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }

    // Smart hide on downward scroll, reveal on upward scroll
    const isMenuOpen = menu && menu.classList.contains('is-open');
    if (!isMenuOpen && currentY > 180 && currentY > lastScrollY) {
      navbar.classList.add('is-hidden');
    } else {
      navbar.classList.remove('is-hidden');
    }

    lastScrollY = currentY <= 0 ? 0 : currentY;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbarState);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Initial check on load
  updateNavbarState();

  // Mobile Menu Drawer
  if (toggleBtn && menu) {
    const setMenuOpen = (open) => {
      toggleBtn.classList.toggle('is-open', open);
      menu.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggleBtn.addEventListener('click', () => {
      const nextState = !menu.classList.contains('is-open');
      setMenuOpen(nextState);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }
};
