/**
 * CYBER POLLITOS - ANIMATED KPI COUNTERS (counters.js)
 * Smoothly animates corporate statistics (+120, +40, 98%, 15, 24/7) on viewport entry.
 */

window.CyberPollitos = window.CyberPollitos || {};

window.CyberPollitos.initCounters = () => {
  const counterEls = document.querySelectorAll('[data-counter-target]');
  if (!counterEls.length) return;

  const animateCounter = (el) => {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = parseFloat(el.dataset.counterTarget);
    const prefix = el.dataset.counterPrefix || '';
    const suffix = el.dataset.counterSuffix || '';
    const duration = 1600;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);

      el.innerHTML = `${prefix ? `<span>${prefix}</span>` : ''}${current}${suffix ? `<span>${suffix}</span>` : ''}`;

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.innerHTML = `${prefix ? `<span>${prefix}</span>` : ''}${target}${suffix ? `<span>${suffix}</span>` : ''}`;
      }
    };

    window.requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counterEls.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  counterEls.forEach((el) => observer.observe(el));
};
