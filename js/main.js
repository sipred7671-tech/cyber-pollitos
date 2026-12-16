/**
 * CYBER POLLITOS - APPLICATION ORCHESTRATOR (main.js)
 * Coordinates preloader dismissal, module initialization, and dynamic footer year.
 */

document.addEventListener('DOMContentLoaded', () => {
  const cp = window.CyberPollitos || {};

  // Dismiss preloader smoothly once DOM is ready (and fail-safe timer)
  const preloader = document.getElementById('preloader');
  const hidePreloader = () => {
    if (preloader && !preloader.classList.contains('is-hidden')) {
      preloader.classList.add('is-hidden');
    }
  };

  window.addEventListener('load', () => window.setTimeout(hidePreloader, 260));
  window.setTimeout(hidePreloader, 1200);

  // Set current copyright year dynamically
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Initialize modular components
  cp.initNavbar?.();
  cp.initParticles?.();
  cp.initAnimations?.();
  cp.initCounters?.();
  cp.initScroll?.();
  cp.initContact?.();
});
