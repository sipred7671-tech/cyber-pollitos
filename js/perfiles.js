/* Native dialog: profile or tool information, accessible to mouse and keyboard. */
document.addEventListener('DOMContentLoaded',()=>{
 const data=document.querySelectorAll('[data-detail-title]');
 if(!data.length)return;
 const dialog=document.createElement('dialog');dialog.className='elite-dialog';dialog.id='elite-detail';dialog.setAttribute('aria-labelledby','elite-detail-title');
 dialog.innerHTML='<div class="elite-dialog-inner"><button type="button" class="elite-dialog-close" aria-label="Cerrar descripción">×</button><span class="elite-detail-badge" aria-hidden="true"></span><span class="exp-eyebrow elite-detail-type"></span><h2 id="elite-detail-title"></h2><p class="elite-detail-sub"></p><p class="elite-detail-desc"></p><div class="elite-detail-skills"></div><button type="button" class="elite-dialog-back">Volver</button></div>';
 document.body.append(dialog);
 const close=()=>dialog.close();
 dialog.querySelector('.elite-dialog-close').addEventListener('click',close);
 dialog.querySelector('.elite-dialog-back').addEventListener('click',close);
 dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
 let last;
 function show(item){
  const d=item.dataset;
  dialog.querySelector('.elite-detail-badge').textContent=d.detailInitials;
  dialog.querySelector('.elite-detail-type').textContent=d.detailType;
  dialog.querySelector('#elite-detail-title').textContent=d.detailTitle;
  dialog.querySelector('.elite-detail-sub').textContent=d.detailSub;
  dialog.querySelector('.elite-detail-desc').textContent=d.detailDesc;
  dialog.querySelector('.elite-detail-skills').textContent=d.detailSkills;
  last=item.querySelector('button');dialog.showModal();dialog.querySelector('.elite-dialog-close').focus();
 }
 dialog.addEventListener('close',()=>last?.focus());
 data.forEach(item=>{const btn=item.querySelector('button');btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-controls','elite-detail');btn.addEventListener('click',()=>show(item));item.addEventListener('click',e=>{if(!e.target.closest('button'))show(item);});});
});
