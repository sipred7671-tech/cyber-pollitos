/* Decorative background: continuous autoplay without a player UI.
   Honor a visitor's reduced-motion preference by showing the poster. */
document.addEventListener('DOMContentLoaded',()=>{
  window.CyberPollitos?.initNavbar?.();
  const year=document.getElementById('current-year');if(year)year.textContent=new Date().getFullYear();
  const video=document.getElementById('cinema-video');
  if(!video)return;
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{
    if(preference.matches){video.autoplay=false;video.pause();video.classList.add('motion-off');}
    else {video.classList.remove('motion-off');video.autoplay=true;video.play().catch(()=>{});}
  };
  sync();preference.addEventListener?.('change',sync);
});
