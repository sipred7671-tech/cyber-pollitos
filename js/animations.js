/**
 * CYBER POLLITOS - ANIMATIONS, PARALLAX, CURSOR & MODALS (animations.js)
 * Manages Scroll Reveal, Parallax depth, Custom Cyber Cursor, Filters & Modals.
 */

window.CyberPollitos = window.CyberPollitos || {};

window.CyberPollitos.initAnimations = () => {
  initScrollReveal();
  initParallax();
  initCategoryFilters('.services-filter', '.service-card[data-category]');
  initCategoryFilters('.tech-filters', '.tech-tools [data-category]');
  initDetailModal();
  initProjectPreview();
};

const initScrollReveal = () => {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
};

const initParallax = () => {
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!parallaxEls.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  window.addEventListener(
    'scroll',
    () => {
      const scrollY = window.scrollY;
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.12;
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          el.style.transform = `translate3d(0, ${Math.round(scrollY * speed * 0.25)}px, 0)`;
        }
      });
    },
    { passive: true }
  );
};

const initCustomCursor = () => {
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!hasFinePointer || prefersReduced) return;

  const ring = document.createElement('div');
  ring.className = 'cyber-cursor';
  ring.setAttribute('aria-hidden', 'true');

  const dot = document.createElement('div');
  dot.className = 'cyber-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');

  document.body.append(ring, dot);

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let initialized = false;

  const animateCursor = () => {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    ring.style.left = `${currentX}px`;
    ring.style.top = `${currentY}px`;
    window.requestAnimationFrame(animateCursor);
  };

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;

    if (!initialized) {
      currentX = targetX;
      currentY = targetY;
      ring.classList.add('is-active');
      dot.classList.add('is-active');
      initialized = true;
      animateCursor();
    }
  });

  document.addEventListener('mouseleave', () => {
    ring.classList.remove('is-active');
    dot.classList.remove('is-active');
    initialized = false;
  });

  const interactiveSelector = 'a, button, input, textarea, select, [role="button"]';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.add('is-hovering');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.remove('is-hovering');
    }
  });
};

const initCategoryFilters = (groupSelector, itemSelector) => {
  const group = document.querySelector(groupSelector);
  if (!group) return;

  const buttons = group.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll(itemSelector);
  const select = (selected, animate = false) => {
    const category = selected.dataset.filter;
    buttons.forEach((button) => {
      button.classList.toggle('is-active', button === selected);
      button.setAttribute('aria-pressed', String(button === selected));
    });

    let stagger=0;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    items.forEach((item) => {
      const visible = category === 'all' || item.dataset.category === category ||
        (category === 'featured' && item.dataset.featured === 'true');
      item.classList.toggle('is-filtered-out', !visible);
      if(item._cpFilterMotion){item._cpFilterMotion.cancel();item._cpFilterMotion=null;}
      if(animate && visible && !motion.matches && typeof item.animate==='function'){
        item._cpFilterMotion=item.animate([{opacity:.35,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:280,delay:Math.min(stagger++*24,100),easing:'cubic-bezier(.22,.7,.2,1)',fill:'backwards'});
      }
    });
  };

  buttons.forEach((button) => button.addEventListener('click', () => select(button, true)));
  const initial = group.querySelector('.is-active');
  if (initial) select(initial);
  group.hidden = false;
};

const initDetailModal = () => {
  const modal = document.getElementById('cp-detail-modal');
  if (!modal) return;

  const titleEl = modal.querySelector('#modal-title');
  const eyebrowEl = modal.querySelector('#modal-eyebrow');
  const descEl = modal.querySelector('#modal-desc');
  const listEl = modal.querySelector('#modal-deliverables');
  const closeBtn = modal.querySelector('.cp-modal__close');
  let lastTrigger = null;

  const openModal = ({ eyebrow, title, desc, deliverables }) => {
    eyebrowEl.textContent = eyebrow || 'Cyber Pollitos Consulting';
    titleEl.textContent = title || '';
    descEl.textContent = desc || '';
    listEl.innerHTML = '';

    (deliverables || []).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      listEl.appendChild(li);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-modal-title]');
    if (!trigger) return;
    e.preventDefault();
    lastTrigger = trigger;

    const deliverables = (trigger.dataset.modalItems || '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);

    openModal({
      eyebrow: trigger.dataset.modalEyebrow,
      title: trigger.dataset.modalTitle,
      desc: trigger.dataset.modalDesc,
      deliverables,
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
};

const initProjectPreview = () => {
  const preview = document.querySelector('.project-preview');
  if (!preview?.showModal) return;

  const image = preview.querySelector('img');
  const title = preview.querySelector('#preview-title');

  document.querySelectorAll('.portfolio-card__media a, .portfolio-feature__link').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const project = link.closest('.portfolio-card').querySelector('.portfolio-card__title');
      const caption = link.querySelector('img')?.alt || 'Inicio de sesión';
      title.textContent = project.textContent + ' · ' + caption;
      image.src = link.href;
      image.alt = caption;
      preview.showModal();
    });
  });
};
