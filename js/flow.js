/* Discrete entry animations: never hide links or essential content. */
document.addEventListener('DOMContentLoaded',()=> {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return;
  const targets=[...document.querySelectorAll('[data-fade], .tech-tools li, .section-header, .about-pillar')];
  const observer=new IntersectionObserver(entries=> {
    for (const entry of entries) {
      if(!entry.isIntersecting) continue;
      if(!reduced.matches) entry.target.classList.add('flow-entered');
      observer.unobserve(entry.target);
    }
  },{threshold:.12});
  targets.forEach((el,i)=>{
    el.dataset.fade='';
    el.style.setProperty('--flow-delay', (i%2)*45+'ms');
    observer.observe(el);
  });
});
