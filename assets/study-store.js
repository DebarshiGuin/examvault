(() => {
  'use strict';
  const KEY = 'sem7-study-v1', modes = ['light','dark','amoled'], accents = ['pine','blue','indigo','violet','rose','crimson','amber','teal','slate'];
  const subjects = ['asp','sat','emb','ent','pom','dsp','nano'];
  const blank = () => ({version:1, states:{}, bookmarks:{}, notes:{}, examDates:{}, studyDays:[]});
  const object = v => v !== null && typeof v === 'object' && !Array.isArray(v) && Object.getPrototypeOf(v) === Object.prototype;
  const validKey = k => /^(asp|sat|emb|ent|pom|dsp|nano):[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(k);
  const validDate = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d+'T00:00:00Z')) && new Date(d+'T00:00:00Z').toISOString().slice(0,10) === d;
  function validate(v) {
    if (!object(v) || v.version !== 1 || !['states','bookmarks','notes','examDates'].every(k=>object(v[k])) || !Array.isArray(v.studyDays)) throw new Error('Unsupported or invalid study data.');
    const out = blank();
    for (const [k,val] of Object.entries(v.states)) { if (!validKey(k) || !['unread','revise','mastered'].includes(val)) throw new Error('Invalid question state.'); if(val !== 'unread') out.states[k]=val; }
    for (const [k,val] of Object.entries(v.bookmarks)) { if(!validKey(k)||typeof val!=='boolean') throw new Error('Invalid bookmark.'); if(val) out.bookmarks[k]=true; }
    for (const [k,val] of Object.entries(v.notes)) { if(!validKey(k)||typeof val!=='string'||val.length>1000) throw new Error('Invalid personal note.'); if(val) out.notes[k]=val; }
    for (const [k,val] of Object.entries(v.examDates)) { if(!subjects.includes(k)||!validDate(val)) throw new Error('Invalid exam date.'); out.examDates[k]=val; }
    if(v.studyDays.some(d=>!validDate(d))) throw new Error('Invalid study date.');
    out.studyDays=[...new Set(v.studyDays)].sort(); return out;
  }
  const RECOVERY_PREFIX='sem7-study-recovery-v1:';
  const get = key => {try{return localStorage.getItem(key);}catch{return null;}};
  let data=blank(), raw=get(KEY), storageOK=true, recovery=null, corrupt=false;
  // Recovery records are separate from the version-1 study and backup schemas.
  // Never replace an invalid primary record unless its exact bytes have been saved.
  function existingRecovery(){
    try {const keys=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(RECOVERY_PREFIX))keys.push(k);}
      const key=keys.sort().at(-1);if(key){const value=localStorage.getItem(key);if(value!==null)return {key,raw:value};}}catch{} return null;
  }
  function preserve(value){
    corrupt=true;
    if(recovery?.raw===value&&recovery.key&&get(recovery.key)===value)return true;
    recovery={key:null,raw:value};
    try {let key=RECOVERY_PREFIX+new Date().toISOString(),n=0;const base=key;
      while(localStorage.getItem(key)!==null){if(localStorage.getItem(key)===value){recovery.key=key;return true;}key=base+':'+(++n);}
      localStorage.setItem(key,value);if(localStorage.getItem(key)!==value)throw new Error('Recovery write failed');recovery.key=key;return true;
    }catch{return false;}
  }
  recovery=existingRecovery();
  try { if(raw!==null) data=validate(JSON.parse(raw)); } catch { storageOK=false; preserve(raw); }
  function notify(){window.dispatchEvent(new Event('sem7-study-change'));}
  function save(next){
    data=next;
    try {const latest=localStorage.getItem(KEY);
      if(latest!==null){try{validate(JSON.parse(latest));}catch{if(!preserve(latest))throw new Error('Recovery could not be saved');}}
      localStorage.setItem(KEY,JSON.stringify(data));storageOK=true;corrupt=false;
    }catch{storageOK=false;}
    notify();return storageOK;
  }
  if(raw===null) {try{const old=JSON.parse(get('asp-studied')||'[]');if(Array.isArray(old)){for(const id of old) if(typeof id==='string'&&validKey('asp:'+id)) data.states['asp:'+id]='mastered';}}catch{} save(data);}
  function today(d=new Date()){return `${String(d.getFullYear()).padStart(4,'0')}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
  function change(fn){ // Merge latest valid cross-tab data before committing an individual change.
    const latest=get(KEY);if(latest!==null){try{const current=validate(JSON.parse(latest));if(storageOK)data=current;}catch{preserve(latest);}}
    const next=structuredClone(data);fn(next);return save(next);
  }
  function coverage(id,ids){return {groups:ids.filter(q=>['revise','mastered'].includes(data.states[id+':'+q])).length,total:ids.length};}
  function renderSubjectProgress(id,ids){
    const p=document.getElementById('progress'), label=document.getElementById('progressText');
    if(!p||!label)return;
    const c=coverage(id,ids);p.max=c.total||1;p.value=c.groups;
    const text=`${c.groups} / ${c.total} studied`;
    if(label.textContent!==text)label.textContent=text;
    p.hidden=false;
  }
  function checkedCatalog(v){const rows=[...document.querySelectorAll('.subject-row[data-subject]')];
    if(v?.version!==1||!Array.isArray(v.subjects)||v.subjects.length!==rows.length)throw new Error('Invalid catalog');
    const seen=new Set();for(const s of v.subjects){const row=rows.find(r=>r.dataset.subject===s?.id);if(!row||seen.has(s.id)||s.status!==row.dataset.status||typeof s.title!=='string'||typeof s.short!=='string'||!Number.isInteger(s.questions)||s.questions<0||!Array.isArray(s.questionIds)||s.questions!==s.questionIds.length||new Set(s.questionIds).size!==s.questions||s.questionIds.some(q=>typeof q!=='string'||!(/^[A-Za-z][A-Za-z0-9_-]{0,39}$/).test(q)))throw new Error('Invalid catalog');seen.add(s.id);}return v.subjects;
  }
  function initialCatalog(){return checkedCatalog(JSON.parse(document.getElementById('initial-catalog')?.textContent||'null'));}
  function streak(){const set=new Set(data.studyDays);let d=new Date();if(!set.has(today(d)))d.setDate(d.getDate()-1);let n=0;while(set.has(today(d))){n++;d.setDate(d.getDate()-1);}return n;}
  function renderDashboard(catalog){
    const $=id=>document.getElementById(id);let groups=0,count=0;
    for(const subject of catalog){if(subject.status!=='ready')continue;const c=coverage(subject.id,subject.questionIds);groups+=c.groups;count+=subject.questions;
      const p=document.querySelector(`[data-subject="${subject.id}"] .subject-progress`);if(p){p.max=c.total||1;p.value=c.groups;p.title=`${c.groups} of ${subject.questions} groups studied`;p.hidden=!c.groups;}}
    const n=streak();$('dashboard-progress').textContent=`${groups} of ${count} groups studied`;$('progress-stat').hidden=!groups;$('streak').textContent=`${n} day streak`;$('streak-stat').hidden=!n;
    const days=date=>Math.round((Date.parse(date+'T00:00:00Z')-Date.parse(today()+'T00:00:00Z'))/86400000);
    const entries=catalog.filter(s=>data.examDates[s.id]).map(s=>({s,date:data.examDates[s.id],remaining:days(data.examDates[s.id])})).sort((a,b)=>(a.remaining<0)-(b.remaining<0)||a.remaining-b.remaining);
    $('countdowns').replaceChildren();for(const {s,date,remaining} of entries){const chip=document.createElement('span');chip.className='countdown';chip.textContent=`${s.short} · ${remaining<0?'Done':remaining===0?'Today':remaining+'d'}`;chip.title=s.title+' · '+date;$('countdowns').append(chip);}
    $('countdowns').hidden=!entries.length;$('study-strip').hidden=!(groups||n||entries.length);$('edit-dates').querySelector('.button-label').textContent=Object.keys(data.examDates).length?'Edit exam dates':'Set exam dates';
  }
  function renderDashboardFromMarkup(){try{renderDashboard(initialCatalog());}catch{/* Dashboard controller will use the network fallback and retry notice. */}}
  const api={
    get:()=>structuredClone(data), today, storageOK:()=>storageOK, recovery:()=>recovery?{...recovery,corrupt}:null,
    setState:(k,v)=>{if(!validKey(k)||!['unread','revise','mastered'].includes(v))return false;return change(d=>{const old=d.states[k]||'unread';if(v==='unread')delete d.states[k];else d.states[k]=v;if(v!=='unread'&&old!==v&&!d.studyDays.includes(today())){d.studyDays.push(today());d.studyDays.sort();}});},
    bookmark:k=>validKey(k)&&change(d=>{if(d.bookmarks[k])delete d.bookmarks[k];else d.bookmarks[k]=true;}),
    note:(k,v)=>validKey(k)&&typeof v==='string'&&v.length<=1000&&change(d=>{if(v.trim())d.notes[k]=v;else delete d.notes[k];}),
    dates:dates=>change(d=>{d.examDates=validate({...d,examDates:dates}).examDates;}),
    streak,
    backup:()=>({format:'examvault-backup',version:1,theme:document.documentElement.dataset.theme,accent:document.documentElement.dataset.accent,study:structuredClone(data)}),
    parseBackup:v=>{if(!object(v)||v.format!=='examvault-backup'||v.version!==1||!modes.includes(v.theme)||!accents.includes(v.accent))throw new Error('Not a supported Exam Vault backup.');return {theme:v.theme,accent:v.accent,study:validate(v.study)};},
    restore:v=>save(validate(v)),
    coverage, renderSubjectProgress, checkedCatalog, initialCatalog, renderDashboard, renderDashboardFromMarkup
  };
  window.ExamStudy=Object.freeze(api);
  window.addEventListener('pageshow',e=>{if(!e.persisted||!storageOK)return;try{const latest=localStorage.getItem(KEY),next=latest===null?blank():validate(JSON.parse(latest));if(JSON.stringify(next)!==JSON.stringify(data)){data=next;corrupt=false;notify();}}catch{/* Keep the current record; normal recovery handles damaged storage. */}});
  window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){try{data=e.key===null||e.newValue===null?blank():validate(JSON.parse(e.newValue));storageOK=true;corrupt=false;notify();}catch{storageOK=false;preserve(e.newValue);notify();}}else if(e.key?.startsWith(RECOVERY_PREFIX)){if(!corrupt)recovery=existingRecovery();notify();}});
})();
