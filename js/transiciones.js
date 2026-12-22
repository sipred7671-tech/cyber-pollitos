/* Local preview fallback; HTTP(S) uses native cross-document View Transitions
   when supported. Ordinary links still work without this script. */
(() => {
  const root=document.documentElement;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const base=new URL('../',document.currentScript.src);
  const native=location.protocol!=='file:' && 'onpageswap' in window && 'onpagereveal' in window;
  if(native)return;
  root.classList.add('cp-local-motion','cp-page-entering');
  const reset=()=>{root.classList.remove('cp-page-leaving','cp-page-entering');};
  const entryTimer=setTimeout(()=>root.classList.remove('cp-page-entering'),350);
  let timer=0,destination=null;
  window.addEventListener('pageshow',event=>{if(event.persisted){clearTimeout(timer);timer=0;destination=null;reset();}});
  document.addEventListener('click',event=>{
    if(motion.matches||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const anchor=event.target instanceof Element?event.target.closest('a[href]'):null;
    if(!anchor||anchor.hasAttribute('download')||anchor.relList.contains('external')||(anchor.target&&anchor.target!=='_self'))return;
    const dest=new URL(anchor.href,location.href);
    if(dest.protocol!==base.protocol||dest.host!==base.host||!dest.pathname.startsWith(base.pathname))return;
    const route=dest.pathname.slice(base.pathname.length);
    if(!/^(?:index\.html|pages\/(?:servicios|proyectos|nosotros|tecnologias|contacto)\.html)?$/.test(route))return;
    // Same-document hashes, anchor navigation and modified clicks remain native.
    if(dest.pathname===location.pathname&&dest.search===location.search)return;
    event.preventDefault();destination=dest.href;
    if(timer)return;
    clearTimeout(entryTimer);
    root.classList.remove('cp-page-entering');root.classList.add('cp-page-leaving');
    timer=setTimeout(()=>{const target=destination;timer=0;destination=null;location.assign(target);},145);
  });
})();
