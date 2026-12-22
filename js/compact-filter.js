document.addEventListener('DOMContentLoaded',()=>{
 const filter=new URLSearchParams(location.search).get('area');
 if(['planeacion','estimacion','control'].includes(filter)) document.querySelector(`.services-filter__btn[data-filter="${filter}"]`)?.click();
});
