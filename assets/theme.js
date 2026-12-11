(() => {
  'use strict';
  const root=document.documentElement, $=id=>document.getElementById(id), toggle=$('theme'),panel=$('theme-panel'),appearance=toggle.closest('.appearance');
  const modes=['light','dark','amoled'], accents=['pine','blue','indigo','violet','rose','crimson','amber','teal','slate'];
  const labels={light:'Light',dark:'Dark',amoled:'AMOLED'};
  function apply(mode,accent,persist=false){
    root.dataset.theme=modes.includes(mode)?mode:'light';root.dataset.accent=accents.includes(accent)?accent:'pine';
    toggle.setAttribute('aria-label','Appearance and data: '+labels[root.dataset.theme]);toggle.title=toggle.getAttribute('aria-label');
    panel.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===root.dataset.theme)));
    panel.querySelectorAll('[data-palette]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.palette===root.dataset.accent)));
    $('selected-accent').textContent=panel.querySelector('[data-palette="'+root.dataset.accent+'"]').getAttribute('aria-label');
    $('data-feedback').hidden=true;
    document.querySelector('meta[name="theme-color"]').content=getComputedStyle(root).getPropertyValue('--bg').trim();
    if(persist){try{localStorage.setItem('sem7-theme',root.dataset.theme);localStorage.setItem('sem7-accent',root.dataset.accent);}catch{feedback('Appearance changed for this tab; storage is unavailable.',true);}}
  }
  function feedback(msg,error=false){const el=$('data-feedback');el.textContent=msg;el.hidden=false;el.classList.toggle('error-text',error);}
  let pendingBackup=null, importGeneration=0;
  function cancelImport(restore=false){importGeneration++;pendingBackup=null;$('import-confirm').hidden=true;if(restore)$('import-data').focus();}
  function close(restore=false){cancelImport();panel.hidden=true;toggle.setAttribute('aria-expanded','false');if(restore)toggle.focus();}
  toggle.addEventListener('click',()=>{if(!panel.hidden){close(true);return;}panel.hidden=false;toggle.setAttribute('aria-expanded','true');panel.querySelector('[data-mode][aria-pressed="true"]').focus();});
  panel.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.mode,root.dataset.accent,true)));
  panel.querySelectorAll('[data-palette]').forEach(b=>b.addEventListener('click',()=>apply(root.dataset.theme,b.dataset.palette,true)));
  $('reset-appearance').addEventListener('click',()=>{apply('light','pine',true);feedback('Appearance reset. Study data unchanged.');});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopImmediatePropagation();if(pendingBackup)cancelImport(true);else close(true);}},true);
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!appearance.contains(e.target))close();});
  appearance.addEventListener('focusout',e=>{if(!panel.hidden&&e.relatedTarget&&!appearance.contains(e.relatedTarget))close();});
  $('export-data').addEventListener('click',()=>{try{const blob=new Blob([JSON.stringify(ExamStudy.backup(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='examvault-backup-'+ExamStudy.today()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);feedback('Backup exported.');}catch{feedback('Unable to export backup.',true);}});
  $('import-data').addEventListener('click',()=>$('backup-file').click());
  $('backup-file').addEventListener('change',async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;cancelImport();const generation=importGeneration;try{if(file.size>5*1024*1024)throw new Error('Backup is too large (maximum 5 MB).');const backup=ExamStudy.parseBackup(JSON.parse(await file.text()));if(generation!==importGeneration||panel.hidden)return;pendingBackup=backup;$('data-feedback').hidden=true;$('import-confirm').hidden=false;$('import-cancel').focus();}catch(err){feedback('Import failed: '+(err instanceof SyntaxError?'Invalid JSON.':err.message),true);}});
  $('import-cancel').addEventListener('click',()=>cancelImport(true));
  $('import-replace').addEventListener('click',()=>{if(!pendingBackup)return;const backup=pendingBackup;cancelImport(true);try{const saved=ExamStudy.restore(backup.study);apply(backup.theme,backup.accent,true);feedback(saved?'Backup restored.':'Backup loaded for this tab; storage is unavailable.',!saved);}catch(err){feedback('Import failed: '+err.message,true);}});
  window.addEventListener('storage',e=>{if(e.key==='sem7-theme')apply(e.newValue,root.dataset.accent);else if(e.key==='sem7-accent')apply(root.dataset.theme,e.newValue);else if(e.key===null)apply('light','pine');});
  apply(root.dataset.theme,root.dataset.accent);
  // Visible, non-destructive recovery notice on every route; no study schema changes.
  const recoveryNotice=document.createElement('section');recoveryNotice.className='recovery-notice';recoveryNotice.hidden=true;
  const recoveryMessage=document.createElement('p');recoveryMessage.setAttribute('role','status');
  const downloadRecovery=document.createElement('button');downloadRecovery.type='button';downloadRecovery.textContent='Download recovery copy';
  const dismissRecovery=document.createElement('button');dismissRecovery.type='button';dismissRecovery.textContent='Dismiss';
  recoveryNotice.append(recoveryMessage,downloadRecovery,dismissRecovery);document.querySelector('main').prepend(recoveryNotice);
  let dismissedRecovery=null;
  function renderRecovery(){const info=ExamStudy.recovery();let dismissed=dismissedRecovery;
    try{dismissed=sessionStorage.getItem('sem7-recovery-dismissed')||dismissed;}catch{}
    recoveryNotice.hidden=!info||(!info.corrupt&&info.key===dismissed);
    if(!info)return;
    recoveryMessage.textContent=info.corrupt?(info.key?'Damaged study data was found. The original is preserved separately. Import a valid backup to recover progress, or start a new study record.':'Damaged study data was found. The original will not be replaced because a recovery copy could not be saved. New changes are for this tab only.'):'A damaged study record was preserved separately. Download a copy for safekeeping; normal study saving can continue.';
    dismissRecovery.hidden=info.corrupt||!info.key;
  }
  downloadRecovery.addEventListener('click',()=>{const info=ExamStudy.recovery();if(!info)return;const blob=new Blob([info.raw],{type:'application/octet-stream'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='examvault-study-recovery-'+ExamStudy.today()+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  dismissRecovery.addEventListener('click',()=>{const info=ExamStudy.recovery();if(!info?.key||info.corrupt)return;dismissedRecovery=info.key;try{sessionStorage.setItem('sem7-recovery-dismissed',info.key);}catch{}renderRecovery();});
  window.addEventListener('sem7-study-change',renderRecovery);renderRecovery();
  let printState=null;
  window.addEventListener('beforeprint',()=>{if(printState)return;printState=Array.from(document.querySelectorAll('details'),el=>[el,el.open]);printState.forEach(([el])=>{if(!el.closest('[hidden]'))el.open=true;});});
  window.addEventListener('afterprint',()=>{if(!printState)return;printState.forEach(([el,open])=>{el.open=open;});printState=null;});
})();
