(() => {
  'use strict';
  const key='examvault-plan-2026-12-18-v1';
  const boxes=[...document.querySelectorAll('[data-plan-task]')];
  const days=[...document.querySelectorAll('.plan-day')];
  const allowed=new Set(boxes.map(b=>b.dataset.planTask));
  const bar=document.getElementById('plan-progress-bar'), text=document.getElementById('plan-progress-text');
  const extra=document.getElementById('plan-extra-text'), status=document.getElementById('plan-storage-status');
  const jump=document.getElementById('plan-today-link');
  let completed=new Set(), volatile=false;
  function read(){
    const raw=localStorage.getItem(key);
    if(raw===null)return new Set();
    const data=JSON.parse(raw);
    if(!data||data.version!==1||!Array.isArray(data.completed)||data.completed.some(id=>typeof id!=='string'||!allowed.has(id)))throw new Error('Invalid checklist');
    return new Set(data.completed);
  }
  function notice(message){status.textContent=message;status.hidden=!message;}
  function load(){try{completed=read();volatile=false;notice('');}catch{volatile=true;notice('Saved checklist could not be read. Existing data has not been changed; new selections are for this tab only.');}}
  function render(){
    let required=0,done=0,optional=0,optionalDone=0;
    for(const box of boxes){
      const checked=completed.has(box.dataset.planTask), row=box.closest('.plan-task');
      box.checked=checked;box.disabled=false;row.toggleAttribute('data-complete',checked);
      if(row.dataset.taskKind==='extra'){optional++;if(checked)optionalDone++;}else{required++;if(checked)done++;}
    }
    bar.max=required;bar.value=done;text.textContent=`${done} / ${required} required tasks`;
    extra.textContent=`${optionalDone} / ${optional} optional tasks · Optional work does not affect required progress.`;
    for(const day of days){const tasks=[...day.querySelectorAll('.plan-task:not([data-task-kind=extra]) input')];const count=tasks.filter(b=>b.checked).length;const label=day.querySelector('.plan-day-status');label.textContent=`${count}/${tasks.length}`;label.toggleAttribute('data-complete',count===tasks.length);}
    document.getElementById('plan-progress').style.visibility='visible';
  }
  for(const box of boxes)box.addEventListener('change',()=>{
    const checked=box.checked,id=box.dataset.planTask;
    if(!volatile){try{completed=read();}catch{volatile=true;notice('Saved checklist could not be read. Existing data has not been changed; new selections are for this tab only.');}}
    if(checked)completed.add(id);else completed.delete(id);
    if(!volatile){try{localStorage.setItem(key,JSON.stringify({version:1,completed:[...completed].sort()}));}catch{volatile=true;notice('Checklist changes cannot be saved in this browser. They will remain in this tab only.');}}
    render();
  });
  function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).filter(p=>['year','month','day'].includes(p.type)).reduce((o,p)=>(o[p.type]=p.value,o),{});}
  function currentDay(){const d=today(),date=`${d.year}-${d.month}-${d.day}`;let current=null;for(const day of days){const isToday=day.dataset.date===date;day.toggleAttribute('data-today',isToday);day.querySelector('.plan-today').hidden=!isToday;if(isToday)current=day;}
    jump.textContent=current?'Jump to today':date<days[0].dataset.date?'Jump to first day':'Jump to last day';
    jump.href='#'+(current|| (date<days[0].dataset.date?days[0]:days.at(-1))).id;return current;
  }
  function openHash(){const day=days.find(d=>'#'+d.id===location.hash);if(day){day.open=true;return true;}return false;}
  window.addEventListener('hashchange',openHash);
  jump.addEventListener('click',()=>{const target=days.find(d=>'#'+d.id===jump.hash);if(target)target.open=true;});
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null){if(!volatile){load();render();}}});
  window.addEventListener('pageshow',e=>{if(e.persisted&&!volatile){load();render();}currentDay();});
  load();render();const current=currentDay();if(!openHash()&&current)current.open=true;
})();
