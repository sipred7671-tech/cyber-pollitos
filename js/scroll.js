/**
 * CYBER POLLITOS - SMOOTH SCROLL & INTERACTIVE PROCESS TIMELINE (scroll.js)
 * Smooth internal anchor navigation, scroll-to-top button, and 9-phase workflow switcher.
 */

window.CyberPollitos = window.CyberPollitos || {};

const PROCESS_PHASES = [
  {
    code: 'FASE 01 / 09',
    title: 'Análisis Estratégico y Viabilidad',
    desc: 'Evaluamos el contexto de negocio, stakeholders, arquitectura actual, restricciones presupuestales y objetivos operativos para cimentar una línea base sólida.',
    deliverables: [
      'Acta de Constitución del Proyecto (Project Charter)',
      'Matriz de Stakeholders y Análisis de Factibilidad',
      'Diagnóstico Inicial de Capacidades Tecnológicas',
    ],
  },
  {
    code: 'FASE 02 / 09',
    title: 'Planeación Integral y Estimación',
    desc: 'Estructuramos la EDT/WBS, estimamos Puntos de Función, definimos ruta crítica, presupuestos, matriz RACI y el plan maestro de gestión de riesgos.',
    deliverables: [
      'Estructura de Desglose del Trabajo (WBS) y Cronograma Maestro',
      'Estimación Paramétrica por Puntos de Función y Costos',
      'Plan de Gestión de Riesgos, Calidad y Comunicaciones',
    ],
  },
  {
    code: 'FASE 03 / 09',
    title: 'Diseño de Arquitectura y Gobierno',
    desc: 'Definimos estándares de arquitectura de software, lineamientos UX/UI, modelo de datos, pipelines CI/CD y criterios de aceptación verificables.',
    deliverables: [
      'Documento de Arquitectura de Solución y Seguridad',
      'Backlog Priorizado y Definición de Done (DoD)',
      'Prototipos Validados y Especificación Técnica',
    ],
  },
  {
    code: 'FASE 04 / 09',
    title: 'Gestión Operativa y Coordinación',
    desc: 'Orquestamos células multidisciplinarias bajo marcos ágiles e híbridos (Scrum, SAFe, PMI), balanceando cargas de trabajo y eliminando bloqueos.',
    deliverables: [
      'Tableros de Gobierno y Ceremonias Ágiles Estandarizadas',
      'Asignación Óptima de Talento Técnico y Licenciamiento',
      'Control de Dependencias Inter-equipos',
    ],
  },
  {
    code: 'FASE 05 / 09',
    title: 'Supervisión del Desarrollo Técnico',
    desc: 'Acompañamos la construcción iterativa asegurando cumplimiento de deuda técnica controlada, revisiones de código y cobertura de pruebas automatizadas.',
    deliverables: [
      'Reportes de Velocidad de Sprint y Burndown Charts',
      'Auditorías de Calidad de Código y Estándares DevSecOps',
      'Incrementos Funcionales Demostrables por Iteración',
    ],
  },
  {
    code: 'FASE 06 / 09',
    title: 'Seguimiento, Monitoreo y Control',
    desc: 'Medimos el desempeño mediante Valor Ganado (EVM), KPIs de cumplimiento y control formal de cambios para anticipar desviaciones de alcance o costo.',
    deliverables: [
      'Tableros Ejecutivos con KPIs (SPI, CPI, SLA)',
      'Registro y Dictamen de Solicitudes de Cambio',
      'Informes Semanales de Avance y Mitigación de Riesgos',
    ],
  },
  {
    code: 'FASE 07 / 09',
    title: 'Implementación y Despliegue Seguro',
    desc: 'Coordinamos ventanas de liberación, pruebas de aceptación de usuario (UAT), planes de rollback y capacitación operativa para una transición sin fricción.',
    deliverables: [
      'Runbook de Despliegue y Plan de Contingencia (Rollback)',
      'Actas de Pruebas UAT y Certificación de Seguridad',
      'Manuales de Operación y Transferencia de Conocimiento',
    ],
  },
  {
    code: 'FASE 08 / 09',
    title: 'Entrega Formal y Puesta en Producción',
    desc: 'Validamos el cumplimiento del 100% de los entregables comprometidos frente al patrocinador ejecutivo y estabilizamos el entorno productivo (Hypercare).',
    deliverables: [
      'Acta de Entrega-Recepción de Solución Tecnológica',
      'Monitoreo Intensivo Post-Lanzamiento (Hypercare)',
      'Validación de Métricas de Negocio y Desempeño',
    ],
  },
  {
    code: 'FASE 09 / 09',
    title: 'Auditoría y Cierre del Proyecto',
    desc: 'Ejecutamos auditoría integral post-implementación, documentamos lecciones aprendidas, liberamos recursos y formalizamos el cierre administrativo y contractual.',
    deliverables: [
      'Informe Final de Auditoría de Alcance, Costo y Calidad',
      'Repositorio de Lecciones Aprendidas y Mejora Continua',
      'Acta Oficial de Cierre de Proyecto y Soporte 24/7',
    ],
  },
];

window.CyberPollitos.initScroll = () => {
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const navbar = document.querySelector('.navbar');
  const navHeight = 76;

  // Top scroll progress bar
  let progressBar = null;
  if (navbar) {
    progressBar = document.createElement('div');
    progressBar.className = 'navbar__progress';
    progressBar.setAttribute('aria-hidden', 'true');
    navbar.appendChild(progressBar);
  }

  const updateScrollEffects = () => {
    const scrollY = window.scrollY;
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('is-visible', scrollY > 420);
    }
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
  };

  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  updateScrollEffects();

  // Smooth anchor scrolling with sticky navbar compensation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const top = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // Scroll-to-top floating button click
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Interactive 9-step Process Timeline
  initProcessTimeline();
};

const initProcessTimeline = () => {
  const steps = document.querySelectorAll('.process-step');
  const detailBox = document.getElementById('process-detail');
  if (!steps.length || !detailBox) return;

  const phaseEl = detailBox.querySelector('.process-detail__phase');
  const titleEl = detailBox.querySelector('.process-detail__title');
  const descEl = detailBox.querySelector('.process-detail__desc');
  const listEl = detailBox.querySelector('.process-detail__list');

  const selectPhase = (index) => {
    const phase = PROCESS_PHASES[index];
    if (!phase) return;

    steps.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    phaseEl.textContent = phase.code;
    titleEl.textContent = phase.title;
    descEl.textContent = phase.desc;
    listEl.innerHTML = '';

    phase.deliverables.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      listEl.appendChild(li);
    });

    detailBox.classList.remove('is-switching');
    void detailBox.offsetWidth;
    detailBox.classList.add('is-switching');
  };

  steps.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectPhase(idx));
  });

  selectPhase(0);
};
