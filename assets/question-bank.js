(() => {
  'use strict';
  const $=id=>document.getElementById(id), list=$('questions'), subject=list.dataset.subject;
  const tabs=[...document.querySelectorAll('[data-tab]')], chips=[...document.querySelectorAll('[data-quick]')];
  const svg=path=>{const node=document.createElementNS('http://www.w3.org/2000/svg','svg');for(const [k,v] of Object.entries({viewBox:'0 0 24 24',width:'16',height:'16',fill:'none',stroke:'currentColor','stroke-width':'1.75','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))node.setAttribute(k,v);const p=document.createElementNS(node.namespaceURI,'use');p.setAttribute('href','#i-'+path);node.append(p);node.classList.add('icon');return node;};
  const normalize=t=>t.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
  const academicText=answer=>{const walker=document.createTreeWalker(answer,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.actions,.note-editor,.figure-tools')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const parts=[];let previous=null;while(walker.nextNode()){const n=walker.currentNode,unit=n.parentElement.matches('mark.study-key')?n.parentElement:n;if(previous&&previous.nextSibling===unit&&(previous.nodeName==='MARK'||unit.nodeName==='MARK'))parts[parts.length-1]+=n.nodeValue;else parts.push(n.nodeValue);previous=unit;}return parts.join(' ');};
  const records=[...list.querySelectorAll(':scope > article')].map(article=>{
    const summary=article.querySelector('summary'), indicator=document.createElement('span');indicator.className='state-indicator';indicator.append(svg('bookmark'));indicator.hidden=true;summary.insertBefore(indicator,summary.querySelector('.chevron'));
    const revise=document.createElement('span');revise.className='revise-dot';revise.hidden=true;revise.setAttribute('aria-label','Needs revision');summary.insertBefore(revise,indicator);
    const noteDot=document.createElement('span');noteDot.className='note-dot';noteDot.hidden=true;noteDot.setAttribute('aria-hidden','true');article.querySelector('.note-toggle').append(noteDot);
    return {article,summary,details:article.querySelector('details'),key:subject+':'+article.id,indicator,revise,noteDot,text:normalize(article.id+' '+article.querySelector('.summarytitle').textContent+' '+academicText(article.querySelector('.answer')))};
  });
  const questionIds=records.map(r=>r.article.id);let tab='All',quick='';
  const controls=document.querySelector('.controls'), filterToggle=$('filter-toggle'), extra=$('extra-filters');
  function setFilters(open){extra.hidden=!open;filterToggle.setAttribute('aria-expanded',String(open));controls.classList.toggle('filters-open',open);measureToolbar();}
  function measureToolbar(){const sticky=getComputedStyle(controls).position==='sticky';document.documentElement.style.setProperty('--filter-offset',`${sticky?Math.ceil(controls.getBoundingClientRect().height)+12:12}px`);}
  filterToggle.hidden=false;setFilters(false);filterToggle.addEventListener('click',()=>setFilters(extra.hidden));
  $('clear-filters').addEventListener('click',()=>{ $('module').value='All'; $('priority').value='All'; setQuick(''); update(); });
  if(typeof ResizeObserver==='function')new ResizeObserver(measureToolbar).observe(controls);
  window.addEventListener('resize',measureToolbar);
  function visible(){return records.filter(r=>!r.article.hidden);}
  function updateExpand(){const rs=visible();$('expand').disabled=!rs.length;const collapse=rs.length&&rs.every(r=>r.details.open);$('expand').querySelector('.button-label').textContent=collapse?'Collapse all':'Expand all';$('expand').querySelector('svg use').setAttribute('href',collapse?'#i-collapse-all':'#i-expand-all');}
  function setTab(v){tab=v;tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===v)));}
  function setQuick(v){quick=v;chips.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.quick===v)));}
  function update(){const data=ExamStudy.get(),terms=normalize($('search').value).split(' ').filter(Boolean),mod=$('module').value,priority=$('priority').value;
    for(const r of records){const {article,key}=r,state=data.states[key]||'unread',bookmarked=!!data.bookmarks[key];article.dataset.studyState=state;r.indicator.hidden=!bookmarked;r.revise.hidden=state!=='revise';r.noteDot.hidden=!data.notes[key];
      r.summary.setAttribute('aria-label',article.querySelector('.qid').textContent+' '+article.querySelector('.summarytitle').textContent+' · '+state+(bookmarked?' · Bookmarked':''));
      article.querySelectorAll('[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===state)));article.querySelector('.bookmark').setAttribute('aria-pressed',String(bookmarked));
      article.hidden=!((tab==='All'||(article.dataset.academicKind||article.dataset.kind)===tab)&&(mod==='All'||article.dataset.module===mod)&&(priority==='All'||article.dataset.priority===priority)&&(!quick||(quick==='bookmark'?bookmarked:quick===state))&&terms.every(t=>r.text.includes(t)));
    }
    const n=visible().length;$('count').textContent=`${n} of ${records.length} questions`;$('empty').hidden=n!==0;const activeFilters=Number(mod!=='All')+Number(priority!=='All')+Number(!!quick);$('filter-count').hidden=!activeFilters;$('filter-count').textContent=activeFilters; 
    ExamStudy.renderSubjectProgress(subject,questionIds);updateExpand();
  }
  function storageWarning(){const el=$('storage-notice');if(!el.hidden)return;el.textContent='Browser storage is unavailable. Changes will be lost when you close this tab.';el.dataset.tone='error';el.hidden=false;}
  function handleStorage(ok,el){if(!ok){storageWarning();el.textContent='Saved for this tab only.';return false;}return true;}
  for(const r of records){const {article,details,key}=r,editor=article.querySelector('.note-editor'),textarea=editor.querySelector('textarea'),feedback=editor.querySelector('.note-feedback'),noteToggle=article.querySelector('.note-toggle');
    details.addEventListener('toggle',updateExpand);
    article.querySelectorAll('[data-state]').forEach(b=>b.addEventListener('click',()=>{const ok=ExamStudy.setState(key,b.dataset.state);if(!ok)storageWarning();if(article.hidden)$('count').focus();}));
    article.querySelector('.bookmark').addEventListener('click',()=>{if(!ExamStudy.bookmark(key))storageWarning();if(article.hidden)$('count').focus();});
    noteToggle.addEventListener('click',()=>{editor.hidden=!editor.hidden;noteToggle.setAttribute('aria-expanded',String(!editor.hidden));if(!editor.hidden){textarea.value=ExamStudy.get().notes[key]||'';feedback.textContent='';textarea.focus();}});
    editor.querySelector('.note-save').addEventListener('click',()=>{if(handleStorage(ExamStudy.note(key,textarea.value),feedback))feedback.textContent='Saved';});
    editor.querySelector('.note-clear').addEventListener('click',()=>{textarea.value='';if(handleStorage(ExamStudy.note(key,''),feedback))feedback.textContent='Cleared';});
    const copy=article.querySelector('.copy');let timer;copy.addEventListener('click',async()=>{const url=new URL(location.href);url.search='';url.hash=article.id;try{await navigator.clipboard.writeText(url.href);copy.querySelector('.button-label').textContent='Copied';}catch{history.replaceState(null,'',url.href);copy.querySelector('.button-label').textContent='Link in address bar';}clearTimeout(timer);timer=setTimeout(()=>copy.querySelector('.button-label').textContent='Copy link',1800);});
  }
  tabs.forEach(b=>b.addEventListener('click',()=>{setTab(b.dataset.tab);update();}));chips.forEach(b=>b.addEventListener('click',()=>{setQuick(quick===b.dataset.quick?'':b.dataset.quick);update();}));
  ['search','module','priority'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',update));$('expand').addEventListener('click',()=>{const rs=visible(),open=rs.some(r=>!r.details.open);rs.forEach(r=>r.details.open=open);updateExpand();});
  $('count').tabIndex=-1;
  function jump(){const target=records.find(r=>'#'+r.article.id===location.hash);if(!target)return;setTab('All');setQuick('');$('search').value='';$('module').value='All';$('priority').value='All';target.details.open=true;update();requestAnimationFrame(()=>target.article.scrollIntoView({block:'start'}));}
  window.addEventListener('hashchange',jump);window.addEventListener('sem7-study-change',update);
  const dialog=$('diagram-dialog'),viewport=$('diagram-scroll');let trigger=null;
  function zoom(value){viewport.dataset.zoomLevel=value;dialog.querySelectorAll('[data-zoom]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.zoom===value)));}
  for(const figure of list.querySelectorAll('figure')){const original=figure.querySelector('svg');if(!original)continue;const bar=document.createElement('div');bar.className='figure-tools';const btn=document.createElement('button');btn.type='button';btn.className='diagram-expand';btn.append(svg('expand-diagram'),document.createTextNode('Expand'));btn.setAttribute('aria-label','Expand technical diagram');bar.append(btn);figure.append(bar);if(figure.querySelector('figcaption'))figure.classList.add('has-caption');btn.addEventListener('click',()=>{trigger=btn;const clone=original.cloneNode(true); const remap=new Map(); clone.querySelectorAll('[id]').forEach(el=>{const id=el.id;remap.set(id,'viewer-'+id);el.id='viewer-'+id;}); [clone,...clone.querySelectorAll('*')].forEach(el=>{for(const attr of [...el.attributes]){let value=attr.value;for(const [oldId,newId] of remap){value=value.replaceAll('url(#'+oldId+')','url(#'+newId+')');if(value==='#'+oldId)value='#'+newId;if(['aria-labelledby','aria-describedby'].includes(attr.name))value=value.split(/\s+/).map(id=>id===oldId?newId:id).join(' ');}if(value!==attr.value)el.setAttribute(attr.name,value);}});viewport.replaceChildren(clone);$('diagram-caption').textContent=figure.querySelector('figcaption')?.textContent||original.getAttribute('aria-label')||original.querySelector('title')?.textContent||'';zoom('1');viewport.scrollTop=0;viewport.scrollLeft=0;dialog.showModal();$('diagram-close').focus();});}
  dialog.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>zoom(b.dataset.zoom)));$('diagram-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{viewport.replaceChildren();trigger?.focus();trigger=null;});
  document.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||dialog.open||!$('theme-panel').hidden)return;const focused=document.activeElement;if(e.key==='Escape'&&focused===$('search')){e.preventDefault();$('search').value='';update();$('search').blur();return;}if(focused.matches('input,textarea,select,[contenteditable]')||e.isComposing)return;
    if(e.key==='/'){e.preventDefault();$('search').focus();}else if(['j','k'].includes(e.key.toLowerCase())){const rs=visible();if(!rs.length)return;e.preventDefault();const i=rs.findIndex(r=>r.article.contains(focused));const next=i<0?(e.key.toLowerCase()==='j'?0:rs.length-1):Math.max(0,Math.min(rs.length-1,i+(e.key.toLowerCase()==='j'?1:-1)));rs[next].summary.focus({preventScroll:true});rs[next].article.scrollIntoView({block:'start'});}});
  update();
  list.querySelectorAll("[data-state], .bookmark").forEach(b=>b.disabled=false);
  if(!ExamStudy.storageOK()&&!ExamStudy.recovery()?.corrupt)storageWarning();
  jump();
})();
