/**
 * CYBER POLLITOS - SMOOTH SCROLL & INTERACTIVE PROCESS TIMELINE (scroll.js)
 * Smooth internal anchor navigation, scroll-to-top button, and 9-phase workflow switcher.
 */

window.CyberPollitos = window.CyberPollitos || {};

const PROCESS_PHASES = [
  {
    "code": "FASE 01 / 09",
    "title": "Análisis y diagnóstico",
    "desc": "Comprendemos la necesidad, la situación actual y los objetivos del proyecto. Evaluamos su viabilidad antes de comprometer recursos.",
    "deliverables": [
      "Diagnóstico inicial",
      "Acta de constitución",
      "Análisis de interesados y viabilidad"
    ]
  },
  {
    "code": "FASE 02 / 09",
    "title": "Planeación y estimación",
    "desc": "Definimos alcance, actividades, calendario, presupuesto y responsables. Identificamos los riesgos y acordamos cómo gestionarlos.",
    "deliverables": [
      "Alcance y EDT",
      "Cronograma y estimación",
      "Plan de recursos y riesgos"
    ]
  },
  {
    "code": "FASE 03 / 09",
    "title": "Diseño y arquitectura",
    "desc": "Traducimos las necesidades en una propuesta técnica y visual. Definimos cómo funcionará el software y cómo se comprobará su calidad.",
    "deliverables": [
      "Arquitectura y prototipos",
      "Modelo de datos",
      "Criterios de aceptación"
    ]
  },
  {
    "code": "FASE 04 / 09",
    "title": "Gestión y coordinación",
    "desc": "Organizamos el equipo, distribuimos responsabilidades y mantenemos la comunicación para que el trabajo avance de forma coordinada.",
    "deliverables": [
      "Matriz de responsabilidades",
      "Tablero de actividades",
      "Acuerdos de comunicación"
    ]
  },
  {
    "code": "FASE 05 / 09",
    "title": "Desarrollo y supervisión",
    "desc": "Acompañamos la construcción del software y revisamos los incrementos para comprobar su evolución frente a los requisitos definidos.",
    "deliverables": [
      "Entregas parciales",
      "Revisión técnica",
      "Registro de avances"
    ]
  },
  {
    "code": "FASE 06 / 09",
    "title": "Seguimiento y control",
    "desc": "Comparamos el avance con el plan, revisamos costos, tiempos y riesgos, y analizamos las solicitudes de cambio.",
    "deliverables": [
      "Tablero de seguimiento",
      "Informe de desviaciones",
      "Registro de cambios"
    ]
  },
  {
    "code": "FASE 07 / 09",
    "title": "Implementación y pruebas",
    "desc": "Preparamos la puesta en operación, coordinamos pruebas y validamos que el sistema esté listo para su uso.",
    "deliverables": [
      "Plan de implementación",
      "Evidencias de pruebas",
      "Plan de respaldo y contingencia"
    ]
  },
  {
    "code": "FASE 08 / 09",
    "title": "Entrega y aceptación",
    "desc": "Comprobamos los entregables con los criterios acordados, documentamos el sistema y coordinamos su entrega al usuario.",
    "deliverables": [
      "Acta de entrega",
      "Documentación y manuales",
      "Aceptación del cliente"
    ]
  },
  {
    "code": "FASE 09 / 09",
    "title": "Auditoría y cierre",
    "desc": "Revisamos los resultados, el cumplimiento de alcance, costo y calidad. Registramos las lecciones aprendidas y formalizamos el cierre.",
    "deliverables": [
      "Informe de cierre",
      "Lecciones aprendidas",
      "Acta de cierre"
    ]
  }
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

  // Native anchors preserve history and keyboard behavior.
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
  const buttons=[...document.querySelectorAll('.process-step')],box=document.querySelector('#process-detail'),root=document.querySelector('#proceso');
  if(!buttons.length||!box||!root)return;
  const timeline=root.querySelector('.process-timeline'),counter=root.querySelector('#timeline-position'),play=root.querySelector('#phase-play'),previous=root.querySelector('#phase-prev'),next=root.querySelector('#phase-next'),meter=root.querySelector('#phase-meter'),state=root.querySelector('#phase-state');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const interval=5000;
  let current=0,playing=false,timer=null,inView=false,explicit=false;
  const cancel=()=>{clearTimeout(timer);timer=null;if(meter){meter.classList.remove('running');meter.style.width='0%';}};
  const update=()=> {
    if(play){play.setAttribute('aria-label',playing?'Pausar ciclo de trabajo':'Reproducir ciclo de trabajo');play.firstElementChild.textContent=playing?'Ⅱ':'▶';play.lastElementChild.textContent=playing?' Pausar':' Reproducir';}
    box.setAttribute('aria-live',playing?'off':'polite');
    if(state)state.textContent=playing?(inView?'Reproduciendo · cada fase dura 5 segundos':'En pausa fuera de vista; continuará al regresar'):'Explora una fase o pulsa Reproducir.';
  };
  const schedule=()=>{
    cancel();update();
    if(!playing||!inView||document.hidden)return;
    if(meter&&!motion.matches){void meter.offsetWidth;meter.classList.add('running');}
    timer=setTimeout(()=>{render((current+1)%buttons.length);schedule();},interval);
  };
  const render=(n)=>{
    current=(n+buttons.length)%buttons.length;const phase=PROCESS_PHASES[current];
    buttons.forEach((b,i)=>{b.classList.toggle('is-active',i===current);b.classList.toggle('is-past',i<current);b.setAttribute('aria-selected',i===current?'true':'false');b.tabIndex=i===current?0:-1;});
    timeline?.style.setProperty('--phase-progress',current/(buttons.length-1));
    if(counter)counter.textContent=String(current+1).padStart(2,'0')+' / 09';
    box.setAttribute('aria-labelledby',buttons[current].id);
    box.querySelector('.process-detail__phase').textContent=phase.code;
    box.querySelector('.process-detail__title').textContent=phase.title;
    box.querySelector('.process-detail__desc').textContent=phase.desc;
    const list=box.querySelector('.process-detail__list');list.replaceChildren();
    phase.deliverables.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.append(li);});
    box.classList.remove('is-switching');void box.offsetWidth;box.classList.add('is-switching');
    if(timeline && timeline.scrollWidth>timeline.clientWidth){const button=buttons[current];timeline.scrollTo({left:button.offsetLeft-timeline.clientWidth/2+button.offsetWidth/2,behavior:motion.matches?'instant':'smooth'});}
  };
  const manual=n=>{explicit=true;playing=false;cancel();render(n);update();};
  buttons.forEach((btn,i)=>{
    btn.addEventListener('click',()=>manual(i));
    btn.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();manual(e.key==='Home'?0:e.key==='End'?buttons.length-1:i+(e.key==='ArrowRight'?1:-1));buttons[current].focus();
    });
  });
  previous?.addEventListener('click',()=>manual(current-1));next?.addEventListener('click',()=>manual(current+1));
  play?.addEventListener('click',()=>{
    explicit=true;
    if(playing){playing=false;cancel();update();return;}
    playing=true;
    // The visible content changes IMMEDIATELY on Play, and the timer never
    // pauses just because the cursor or keyboard focus is on a control.
    inView=true;render(current+1);schedule();
  });
  if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting;
    if(inView&&!explicit&&!motion.matches)playing=true;
    schedule();
  },{threshold:.12}).observe(root);}
  else{inView=true;playing=!motion.matches;schedule();}
  motion.addEventListener?.('change',()=>{if(motion.matches){playing=false;cancel();update();}else if(!explicit&&inView){playing=true;schedule();}});
  document.addEventListener('visibilitychange',schedule);
  render(0);update();
};
