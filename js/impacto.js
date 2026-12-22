document.addEventListener('DOMContentLoaded',()=>{
  const details=[...document.querySelectorAll('.impact-detail')];
  function openHash(){
    const id=decodeURIComponent(location.hash.slice(1));
    const item=details.find(el=>el.id===id);
    if(item)item.open=true;
  }
  openHash();window.addEventListener('hashchange',openHash);
  // On opening a disclosure, keep the others compact.
  details.forEach(el=>el.addEventListener('toggle',()=>{
    if(el.open)details.forEach(other=>{if(other!==el)other.open=false;});
  }));
});
