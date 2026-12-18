(() => {
  'use strict';
  const $=id=>document.getElementById(id),form=$('exam-form');let catalog=[];const dialog=$('exam-dialog');
  function status(message,error=false){const el=$('exam-status');el.textContent=message;el.hidden=!message;el.dataset.tone=error?'error':'normal';const inside=$('exam-dialog-status');inside.textContent=dialog.open?message:'';inside.hidden=!dialog.open||!message;inside.dataset.tone=el.dataset.tone;}
  function render(){ExamStudy.renderDashboard(catalog);}
  function show(open){
    if(open){status('');const dates=ExamStudy.get().examDates;for(const input of form.querySelectorAll('input'))input.value=dates[input.name]||'';form.hidden=false;dialog.showModal();$('edit-dates').setAttribute('aria-expanded','true');form.querySelector('input').focus();}
    else{if(dialog.open)dialog.close();form.hidden=true;$('edit-dates').setAttribute('aria-expanded','false');}
  }
  $('edit-dates').addEventListener('click',()=>show(!dialog.open));$('cancel-dates').addEventListener('click',()=>{show(false);status('');$('edit-dates').focus();});
  dialog.addEventListener('cancel',()=>{status('');});dialog.addEventListener('close',()=>{form.hidden=true;$('edit-dates').setAttribute('aria-expanded','false');$('edit-dates').focus();});
  form.addEventListener('submit',e=>{e.preventDefault();const dates=Object.fromEntries([...new FormData(form)].filter(([,v])=>v));try{const saved=ExamStudy.dates(dates);show(false);$('edit-dates').focus();status(saved?'':'Dates are saved for this tab only. Browser storage is unavailable.',!saved);}catch{status('Enter valid exam dates.',true);}});
  window.addEventListener('sem7-study-change',()=>{if(catalog.length)render();});
  const catalogNotice=document.createElement('div');catalogNotice.className='catalog-notice';catalogNotice.hidden=true;
  const catalogMessage=document.createElement('span');catalogMessage.setAttribute('role','status');
  const retry=document.createElement('button');retry.type='button';retry.textContent='Retry';catalogNotice.append(catalogMessage,retry);$('study-strip').before(catalogNotice);
  let loading=false;
  async function loadCatalog(){if(loading)return;loading=true;retry.disabled=true;if(!catalogNotice.hidden)catalogMessage.textContent='Loading study statistics…';
    try{const r=await fetch('./assets/catalog.json?v=4.1.0',{cache:'no-cache'});if(!r.ok)throw new Error('Catalog unavailable');catalog=ExamStudy.checkedCatalog(await r.json());render();catalogNotice.hidden=true;}
    catch{catalog=[];$('study-strip').hidden=true;document.querySelectorAll('.subject-progress').forEach(p=>p.hidden=true);catalogMessage.textContent='Study statistics could not load. Your saved data and question banks are still available.';catalogNotice.hidden=false;}
    finally{loading=false;retry.disabled=false;}
  }
  retry.addEventListener('click',loadCatalog);
  try{catalog=ExamStudy.initialCatalog();render();}catch{loadCatalog();}
  window.addEventListener('focus',()=>{if(catalog.length)render();});
})();
