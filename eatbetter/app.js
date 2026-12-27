const menu=document.querySelector('.menu');
const navigation=document.querySelector('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');navigation.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));navigation.classList.toggle('open',open);});
navigation.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu();});
window.matchMedia('(min-width:901px)').addEventListener('change',closeMenu);
document.querySelector('#year').textContent=new Date().getFullYear();
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target);}})},{threshold:.12});document.querySelectorAll('.card,.benefit,.job-card,.life-mosaic figure,.operation-band,.about-line,.final-cta').forEach(el=>observer.observe(el));}
let returnFocus=null;
function openDialog(dialog,trigger){
  const active=document.querySelector('dialog[open]');
  const original=returnFocus;
  if(active)active.close();
  returnFocus=trigger.closest('dialog')?original:trigger;
  for(const status of dialog.querySelectorAll('.copy-status'))status.textContent='';
  dialog.querySelectorAll('[data-copy]').forEach(button=>{button.disabled=false;});
  closeMenu();dialog.showModal();document.body.classList.add('modal-open');
}
document.addEventListener('click',async event=>{
  const trigger=event.target.closest('[data-contact],[data-job]');
  if(trigger){const target=trigger.dataset.contact?trigger.dataset.contact+'-dialog':trigger.dataset.job+'-jd';openDialog(document.getElementById(target),trigger);return;}
  const close=event.target.closest('[data-close]');if(close){close.closest('dialog').close();return;}
  const copy=event.target.closest('[data-copy]');if(!copy)return;
  const dialog=copy.closest('dialog'),status=dialog.querySelector('.copy-status'),input=dialog.querySelector('input');
  copy.disabled=true;
  try{await navigator.clipboard.writeText(copy.dataset.copy);status.textContent='Copied. You’re ready to connect.';}
  catch{input.focus();input.select();let copied=false;try{copied=document.execCommand('copy');}catch{}status.textContent=copied?'Copied. You’re ready to connect.':'Select and copy the text above.';}
  finally{copy.disabled=false;}
});
for(const dialog of document.querySelectorAll('dialog')){
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
  dialog.addEventListener('close',()=>{if(document.querySelector('dialog[open]'))return;document.body.classList.remove('modal-open');returnFocus?.focus({preventScroll:true});});
}
