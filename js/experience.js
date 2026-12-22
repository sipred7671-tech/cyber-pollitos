document.addEventListener('DOMContentLoaded',()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reduced.matches && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries) if(entry.isIntersecting){
    entry.target.classList.add('exp-revealed');observer.unobserve(entry.target);
   }
  },{threshold:.1});
  document.querySelectorAll('[data-reveal]').forEach((el,i)=>{
   el.style.setProperty('--reveal-delay',(i%2)*100+'ms');observer.observe(el);
  });
 }
 const bindCount=(filter,items,output,label)=>{
   const list=document.querySelector(filter), text=document.querySelector(output);
   if(!list||!text)return;
   const update=()=>{const count=document.querySelectorAll(items+':not(.is-filtered-out)').length;text.textContent=count+' '+label;};
   list.addEventListener('click',()=>requestAnimationFrame(update));update();
 };
 bindCount('.services-filter','.service-card','#service-count','servicios disponibles');
 bindCount('.tech-filters','.tech-tools li','#tech-count','herramientas');
});
