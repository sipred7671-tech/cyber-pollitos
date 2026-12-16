/**
 * CYBER POLLITOS - PARTICLE NETWORK ENGINE (particles.js)
 * Renders an interactive, lightweight HTML5 Canvas neural/cyber mesh in the Hero.
 */

window.CyberPollitos = window.CyberPollitos || {};

window.CyberPollitos.initParticles = () => {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let particles = [];
  let animationFrameId = null;
  const mouse = { x: null, y: null, radius: 130 };

  const resizeCanvas = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = parent.clientWidth * dpr;
    canvas.height = parent.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles(parent.clientWidth, parent.clientHeight);
  };

  const createParticles = (width, height) => {
    const count = Math.min(Math.floor((width * height) / 28000), 42);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      size: Math.random() * 1.6 + 1.0,
    }));
  };

  const drawFrame = () => {
    const width = canvas.parentElement.clientWidth;
    const height = canvas.parentElement.clientHeight;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      // Subtle mouse attraction/connection
      if (mouse.x !== null && mouse.y !== null) {
        const dxMouse = mouse.x - p.x;
        const dyMouse = mouse.y - p.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < mouse.radius) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(77, 100, 137, ${(1 - distMouse / mouse.radius) * 0.24})`;
          ctx.lineWidth = 0.9;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Draw node
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120, 128, 157, 0.42)';
      ctx.fill();

      // Connect nearby nodes
      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(170, 162, 177, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 0.75;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(drawFrame);
    }
  };

  const heroSection = canvas.closest('.hero');
  if (heroSection && !prefersReducedMotion) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    heroSection.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });
  }

  window.addEventListener('resize', resizeCanvas, { passive: true });
  resizeCanvas();

  if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
  drawFrame();
};
