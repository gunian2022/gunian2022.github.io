(() => {
 'use strict';
 const cards=[...document.querySelectorAll('.knowledge-card')];
 const sections=[...document.querySelectorAll('.knowledge-section')];
 const search=document.getElementById('knowledgeSearch');
 let category='all', savedOnly=false;
 const savedToggle=document.getElementById('savedToggle');
 const saved=new Set();
 try {
   const ids=JSON.parse(localStorage.getItem('bayson.savedNotes')||'[]');
   if(Array.isArray(ids)) cards.forEach(card=>{if(ids.includes(card.id)) saved.add(card.id);});
 } catch {}
 cards.forEach(card=>{
   const button=document.createElement('button');
   button.type='button';
   button.className='note-star';
   const title=card.querySelector('h3').textContent;
   button.setAttribute('aria-label','收藏'+title);
   button.title='收藏笔记';
   button.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
   card.querySelector('.knowledge-copy').before(button);
   function sync(){ button.setAttribute('aria-pressed', String(saved.has(card.id))); }
   button.addEventListener('click',()=>{
     if(saved.has(card.id)) saved.delete(card.id);
     else saved.add(card.id);
     try{localStorage.setItem('bayson.savedNotes',JSON.stringify([...saved]));}catch{}
     sync();
     apply();
   });
   sync();
 });
 savedToggle.addEventListener('click',()=>{
   savedOnly=!savedOnly;
   apply();
 });
 function plainText(node) {
  const clone=node.cloneNode(true);
  clone.querySelectorAll('br').forEach(br=>br.replaceWith('\n'));
  clone.querySelectorAll('li').forEach(li=>{li.prepend('• ');li.append('\n');});
  return clone.textContent.trim();
 }
 function cardText(card) {
  const text=plainText(card.querySelector('.knowledge-body'));
  return card.dataset.category==='prompts'?text:card.querySelector('h3').textContent+'\n'+text;
 }
 cards.forEach(card=>card.querySelector('.knowledge-copy').addEventListener('click',event=>BlogStudio.copy(cardText(card),event.currentTarget)));
 document.getElementById('copyAllRules').addEventListener('click',event=>{
  const text=cards.filter(card=>card.dataset.rule).map((card,i)=>(i+1)+'. '+cardText(card)).join('\n\n');
  BlogStudio.copy(text,event.currentTarget);
 });
 function apply() {
  savedToggle.setAttribute('aria-pressed',String(savedOnly));
  savedToggle.textContent=(savedOnly?'显示全部笔记':'我的收藏')+' · '+saved.size;
  const terms=search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  let count=0;
  cards.forEach(card=>{
   const matches=(!savedOnly||saved.has(card.id))&&(category==='all'||card.dataset.category===category)&&terms.every(term=>card.textContent.toLocaleLowerCase().includes(term));
   card.hidden=!matches;if(matches)count++;
  });
  sections.forEach(section=>section.hidden=![...section.querySelectorAll('.knowledge-card')].some(card=>!card.hidden));
  document.getElementById('knowledgeCount').textContent='找到 '+count+' 条笔记 / 共 '+cards.length+' 条';
  document.getElementById('knowledgeEmpty').hidden=count>0;
  document.getElementById('clearKnowledgeSearch').hidden=!search.value;
  document.querySelectorAll('.knowledge-filters button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.category===category)));
 }
 document.querySelectorAll('.knowledge-filters button').forEach(button=>button.addEventListener('click',()=>{category=button.dataset.category;apply();}));
 search.addEventListener('input',apply);
 document.getElementById('clearKnowledgeSearch').addEventListener('click',()=>{search.value='';apply();search.focus();});
 document.getElementById('resetKnowledgeFilters').addEventListener('click',()=>{category='all';savedOnly=false;search.value='';apply();});
 apply();
})();

// Direct links from the site search should also reveal a note hidden by a filter.
function revealNote() {
    const note = document.getElementById(location.hash.slice(1));
    if (!note?.matches('.knowledge-card')) return;
    if (note.hidden) document.getElementById('resetKnowledgeFilters').click();
    note.querySelector('details').open = true;
    note.scrollIntoView({block:'start'});
}
addEventListener('hashchange', revealNote);
document.querySelector('#searchHits').addEventListener('click', event => {
    if (location.hash && event.target.closest('a')?.hash === location.hash) revealNote();
});
revealNote();
