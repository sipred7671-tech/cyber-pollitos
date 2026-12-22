/**
 * CYBER POLLITOS - NAVBAR MODULE (navbar.js)
 * Handles smart sticky scroll behavior, mobile navigation drawer, and ARIA state.
 */

window.CyberPollitos = window.CyberPollitos || {};

window.CyberPollitos.initNavbar = () => {
  const navbar = document.querySelector('.navbar');
  const toggleBtn = document.querySelector('.navbar__toggle');
  const menu = document.querySelector('.navbar__menu');
  const navLinks = document.querySelectorAll('.navbar__menu a');

  if (!navbar) return;

  let ticking = false;

  const updateNavbarState = () => {
    const currentY = window.scrollY;

    // Switch from transparent to glassmorphic after 24px
    if (currentY > 24) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }

    navbar.classList.remove("is-hidden");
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

    matchMedia('(min-width: 921px)').addEventListener('change', e => { if(e.matches) setMenuOpen(false); });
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
