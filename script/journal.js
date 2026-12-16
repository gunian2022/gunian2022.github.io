(() => {
 const $=id=>document.getElementById(id);
 const {local}=Bayson;
 const posts=window.IslandPosts;
 const pic=p=>'../images/essays/'+p.img+'.jpg';
 const path=p=>'essay-'+p.id+'.html';
 const readList=k=>{try{const v=JSON.parse(local(k));return Array.isArray(v)?v:[]}catch{return []}};
 const starred=new Set(readList('garden.stars'));
 let recent=readList('garden.recent'),filter='all';
 const year=$('gardenYear');
 [...new Set(posts.map(p=>p.date.slice(0,4)))].sort().reverse().forEach(y=>year.add(new Option(y+' 年',y)));
 year.onchange=()=>index();
 document.querySelectorAll('#garden [data-filter]').forEach(b=>b.onclick=()=>{
    filter=b.dataset.filter;
    document.querySelectorAll('#garden [data-filter]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
    index();
 });
 const linkArticle=p=>new URL(path(p),location.href).href;
 async function copyText(text,b){
    try{await navigator.clipboard.writeText(text);const name=b.textContent;b.textContent='已复制';setTimeout(()=>b.textContent=name,1300)}
    catch{prompt('请手动复制',text)}
 }
 const progress=p=>Number(local('read.'+p.id))||0;
 const size=()=>Math.min(24,Math.max(15,+local('typeSize')||17));
 const body=document.body;
 let current=null,paused=true,frame;
 function index(){
    const list=posts.filter(p=>(!year.value||p.date.startsWith(year.value))&&(filter==='all'||(filter==='stars'?starred.has(p.id):recent.includes(p.id))));
    if(filter==='history')list.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));
    $('gardenCount').textContent=list.length?list.length+' 篇工程手记 · 点击可接着上次的位置阅读':'这里暂时没有文章，去全部手记逛逛。';
    $('articles').innerHTML=list.map((p,i)=>`<a class="story-tile" href="${path(p)}"><img src="${pic(p)}" alt=""><div>
       <small>${p.date}　/　${p.category}${starred.has(p.id)?" · 已收藏":""}</small><h2>${p.title}</h2><p>${p.lead}</p><span class="story-info">${p.parts.length} 节 · 约 ${Math.ceil(p.parts.flat().join('').length/330)} 分钟　${progress(p)?'读到 '+progress(p)+'%':'开始阅读'} ↗</span></div></a>`).join('');
 }
 function track(){
    if(!current||paused)return;
    const top=$('essay').getBoundingClientRect().top-90;
    const range=Math.max(1,$('essay').offsetHeight-innerHeight+120);
    const n=Math.max(0,Math.min(100,Math.round(-top/range*100)));
    $('readMeter').style.width=n+'%';$('readPercent').textContent=n+'%';
    if(n>1){
        local('read.'+current.id,String(n));
        const ids=[...$('essay').querySelectorAll('h2[id]')];
        const anchor=ids.filter(el=>el.getBoundingClientRect().top<=110).pop();
        if(anchor)local('anchor.'+current.id,JSON.stringify([ids.indexOf(anchor),90-anchor.getBoundingClientRect().top]));
        else local('anchor.'+current.id,'[]');
    }
    const active=[...$('essay').querySelectorAll('h2')].filter(h=>h.getBoundingClientRect().top<170).length-1;
    $('contents').querySelectorAll('a').forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 function article(p){
    current=p;recent=[p.id,...recent.filter(id=>id!==p.id)].slice(0,40);
    local('garden.recent',JSON.stringify(recent));
    const star=$('starStory');
    function sync(){star.textContent=starred.has(p.id)?'已收藏':'收藏';star.setAttribute('aria-pressed',String(starred.has(p.id)))}
    sync();star.onclick=()=>{if(starred.has(p.id))starred.delete(p.id);else starred.add(p.id);local('garden.stars',JSON.stringify([...starred]));sync()};
    $('shareStory').onclick=()=>copyText(linkArticle(p),$('shareStory'));
    document.title=p.title+' · bayson';
    $('essay').style.fontSize=size()+'px';
    const code=p.code.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/("[^"]*"|\b(?:function|const|throw|return|if|false|true)\b)/g,m=>m.startsWith('"')?'<i>'+m+'</i>':'<b>'+m+'</b>');
    $('essay').innerHTML=`<h1>${p.title}</h1><div class="garden-meta">发布 ${p.date}　·　更新 ${p.updated}　·　${p.category}</div><p class="abstract">${p.lead}</p>
       <figure><button aria-label="放大插图"><img src="${pic(p)}" alt="${p.category}页面" width="1200" height="695" style="height:auto;aspect-ratio:1200/695"></button><figcaption>图 01　·　${p.category}　/　点击放大</figcaption></figure>`+
       p.parts.map(([t,...paras],i)=>`<h2 id="chapter-${i}">${t}</h2>${paras.map(t=>'<p>'+t+'</p>').join('')}${i===2?'<pre><code>'+code+'</code></pre><div class="example">JavaScript · 用于解释思路的简化示例</div>':''}`).join('');
    const codeBox=$('essay').querySelector('pre');
    if(codeBox){
        const button=document.createElement('button');button.className='bay-btn';button.textContent='复制代码';
        button.onclick=()=>copyText(p.code,button);
        codeBox.before(button);
        codeBox.firstChild.innerHTML=code.split('\n').map((line,i)=>'<span class="code-line" data-line="'+(i+1)+'">'+line+'</span>').join('');
    }
    $('contents').innerHTML=p.parts.map(([t],i)=>`<a href="#${p.id}/${i}">${t}</a>`).join('');
    const other=posts.filter(item=>item!==p).sort((a,b)=>b.refs.filter(n=>p.refs.includes(n)).length-a.refs.filter(n=>p.refs.includes(n)).length);
    const next=posts[(posts.indexOf(p)+1)%posts.length];
    $('related').innerHTML=`<a href="${p.link}">试用文中的项目 ↗</a><a href="#map/${42+posts.indexOf(p)}">关联笔记 ↗</a><a href="${path(next)}">下一篇 · ${next.title} →</a>`;
    const extra=document.createElement('div');extra.className='garden-links';
    extra.innerHTML='<h2>沿着这篇手记继续读</h2>'+other.filter(item=>item!==next).slice(0,2).map(item=>'<a href="'+path(item)+'">'+item.title+' ↗</a>').join('')+
        p.refs.map(i=>window.SS_DATA.docs[i]).filter(Boolean).map(d=>'<a href="'+d.url+'">'+d.label+' · '+d.title+' ↗</a>').join('')+
        '<details><summary>更新记录</summary><p>'+p.date+' · 发表工程手记<br>'+p.updated+' · 补充关联资料和独立分享链接</p></details>';
    $('essay').append(extra);
    $('essay').querySelector('button').onclick=()=>{
        const el=$('imageLens');el.querySelector('img').src=pic(p);el.querySelector('img').alt=p.title;el.showModal();
    };
    $('cont').hidden=!progress(p);$('cont').textContent='从头阅读';
    $('cont').onclick=()=>{
        paused=true;local('read.'+p.id,'0');local('anchor.'+p.id,'[]');
        scrollTo({top:0,behavior:'instant'});$('cont').hidden=true;
        requestAnimationFrame(()=>{paused=false;track()});
    };
 }
 function scale(n){const num=Math.min(24,Math.max(15,size()+n));local('typeSize',String(num));$('essay').style.fontSize=num+'px';track()}
 $('bigger').onclick=()=>scale(1);$('smaller').onclick=()=>scale(-1);
 $('focus').onclick=()=>{
    const target=[...$('essay').querySelectorAll('p,h2,figure,pre')].find(e=>e.getBoundingClientRect().bottom>=90);
    const oldTop=target?.getBoundingClientRect().top;
    const active=body.classList.toggle('focus-reading');
    if(target)scrollBy({top:target.getBoundingClientRect().top-oldTop,behavior:'instant'});
    $('focus').textContent=active?'退出专注':'专注阅读';track();
 };
 $('imageLens').querySelector('button').onclick=()=>$('imageLens').close();
 addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(track)},{passive:true});
 function go(){
    const [name,param]=(location.hash.slice(1)||body.dataset.post||'read').split('/');
    const post=posts.find(p=>p.id===name);
    if(!post||post!==current){body.classList.remove('focus-reading');$('focus').textContent='专注阅读'}
    paused=true;current=null;
    document.querySelectorAll('.nav-links a[href^="journal.html"]').forEach(a=>{
        if(a.hash===(name==='map'?'#map':''))a.setAttribute('aria-current','page');
        else a.removeAttribute('aria-current');
    });
    $('garden').hidden=!!post||name==='map';
    $('reader').hidden=!post;$('network').hidden=name!=='map';$('articles').hidden=!!post||name==='map';
    $('readIndex').classList.toggle('strong',name!=='map');$('readMap').classList.toggle('strong',name==='map');
    document.title=(name==='map'?'知识图谱':'海湾手记')+' · Bayson Island';
    if(post)article(post);else if(name==='map')map(Number(param));else index();
    if(post&&/^[0-3]$/.test(param||''))$('chapter-'+param).scrollIntoView({behavior:'instant'});
    else if(post&&progress(post)>1){
        const [i,offset]=readList('anchor.'+post.id);
        const target=Number.isInteger(i)?$('chapter-'+i):null;
        const y=target&&Number.isFinite(offset)?target.getBoundingClientRect().top+offset:$('essay').getBoundingClientRect().top+($('essay').offsetHeight-innerHeight+120)*progress(post)/100;
        scrollBy({top:y-90,behavior:'instant'});
    }else scrollTo({top:0,behavior:'instant'});
    requestAnimationFrame(()=>{paused=false;track()});
 }
 // Build links from the same source IDs used by the content house.
 const {docs,chunks,categories}=window.SS_DATA;
 const topics=categories.map(c=>c.key).concat('post');
 const nodes=docs.map(d=>({...d,group:topics.indexOf(d.category),copy:chunks.filter(c=>c.d===d.id).map(c=>c.x).join(' ')}));
 posts.forEach((p,i)=>nodes.push({id:docs.length+i,title:p.title,url:path(p),label:'专栏',group:7,copy:p.parts.flat().join(' ')}));
 const labels=categories.map(c=>c.label).concat('专栏');
 const colors=['#65e5c4','#9abfff','#f3a8ed','#fcbf74','#e1df75','#a79dff','#81dbff','#ff9876'];
 const centers=[[150,133],[450,158],[732,116],[157,336],[748,301],[182,513],[450,445],[711,506]];
 const links=[];
 function connect(a,b,type){
    if(a===b||!nodes[a]||!nodes[b]||links.some(e=>e.a===a&&e.b===b||e.a===b&&e.b===a))return;
    links.push({a,b,type});
 }
 const hubStart=nodes.length;
 labels.forEach((title,group)=>{
    const [x,y]=centers[group],id=nodes.length;
    const items=nodes.filter(n=>n.group===group);
    nodes.push({id,x,y,title,group,hub:true,label:'主题',copy:items.length+' 篇相关内容'});
    items.forEach((n,i)=>{
        const angle=2*Math.PI*i/items.length-.8;
        n.x=x+Math.cos(angle)*(items.length>12?145:112);
        n.y=y+Math.sin(angle)*(items.length>12?108:72);
        connect(id,n.id,'同主题');
    });
 });
 posts.forEach((p,i)=>p.refs.forEach(ref=>connect(docs.length+i,ref,'文章引用')));
 // Measure centroids in the precomputed three-dimensional projection.
 const centroids=docs.map(d=>{
    const fragments=chunks.filter(c=>c.d===d.id);
    return [0,1,2].map(k=>fragments.reduce((total,c)=>total+c.p[k],0)/fragments.length);
 });
 centroids.forEach((p,id)=>{
    const nearest=centroids.map((q,j)=>[j,j===id?Infinity:Math.hypot(...q.map((v,k)=>v-p[k]))]).sort((a,b)=>a[1]-b[1])[0];
    if(Number.isFinite(nearest[1]))connect(id,nearest[0],'投影近邻');
 });
 const neighbors=id=>links.filter(e=>e.a===id||e.b===id).map(e=>({id:e.a===id?e.b:e.a,type:e.type}));
 const svg=$('graph');
 let transform={s:1,x:0,y:0},drag,active=42,route=[],matches=[];
 for(const n of nodes)for(const key of ['from','to'])$(key).add(new Option((key==='from'?'从 · ':'到 · ')+n.title,n.id));
 $('to').value='38';
 function elem(parent,tag,attrs){
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
    parent.append(el);return el;
 }
 const plot=elem(svg,'g',{});
 for(const e of links)e.line=elem(plot,'line',{});
 for(const n of nodes){
    const group=elem(plot,'g',{'data-node':n.id,role:'button','aria-label':n.title,tabindex:0});
    elem(group,'title',{}).textContent=n.title;
    elem(group,'circle',{r:n.hub?30:16,fill:colors[n.group],opacity:.13});
    elem(group,'circle',{r:n.hub?16:n.group>=6?10:7,fill:colors[n.group]});
    n.labelEl=elem(group,'text',{y:n.hub?36:-21});n.labelEl.textContent=n.title.length>9?n.title.slice(0,8)+'…':n.title;
    n.g=group;
    group.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();choose(n.id)}};
 }
 function drawMap(){
    plot.setAttribute('transform',`translate(${transform.x} ${transform.y}) scale(${transform.s})`);
    const near=neighbors(active).map(x=>x.id);
    for(const n of nodes){
        const lit=matches.length?matches.includes(n.id):route.length?route.includes(n.id):n.id===active||near.includes(n.id);
        n.g.setAttribute('transform',`translate(${n.x} ${n.y})`);
        n.g.setAttribute('class',(n.hub?'label ':'')+(n.id===active||lit&&(matches.length||route.length)?'hot':!lit&&(matches.length||route.length)?'dim':''));
        n.labelEl.style.display=n.hub||n.id===active||lit&&(route.length||matches.length||transform.s>1.42)?'':'none';
    }
    for(const e of links){
        const a=nodes[e.a],b=nodes[e.b];
        for(const [key,v] of Object.entries({x1:a.x,y1:a.y,x2:b.x,y2:b.y}))e.line.setAttribute(key,v);
        const i=route.indexOf(e.a),j=route.indexOf(e.b);
        e.line.classList.toggle('hot',route.length?i>=0&&j>=0&&Math.abs(i-j)===1:e.a===active||e.b===active);
    }
    nodes[active].g.parentNode.append(nodes[active].g);
 }
 function item(parent,id,label=''){
    const b=document.createElement('button');b.textContent=label+nodes[id].title;b.onclick=()=>choose(id);
    parent.append(b);
 }
 function choose(id,keep=false){
    if(!nodes[id])return;
    active=id;$('from').value=id;
    if(!keep){route=[];matches=[];$('traceResult').replaceChildren();$('lookup').value=''}
    const n=nodes[id],card=$('nodeCard');card.replaceChildren();
    const mini=document.createElement('div');mini.className='bay-kicker';mini.textContent=n.label+'　 /　'+(hubStart)+' 篇内容';
    const h=document.createElement('h2');h.textContent=n.title;
    const p=document.createElement('p');p.textContent=n.copy.slice(0,106)+(n.copy.length>106?'…':'');
    card.append(mini,h,p);
    if(n.url){
        const a=document.createElement('a');a.href=n.url;a.textContent='打开原文 ↗';card.append(a);
    }
    neighbors(id).forEach(q=>item(card,q.id,q.type+' · '));card.scrollTop=0;drawMap();
 }
 $('lookup').oninput=()=>{
    const q=$('lookup').value.trim().toLowerCase();if(!q)return choose(active);
    route=[];$('traceResult').replaceChildren();
    matches=nodes.filter(n=>(n.title+' '+n.copy).toLowerCase().includes(q)).map(n=>n.id);
    const card=$('nodeCard');card.textContent='找到 '+matches.length+' 个结果';
    matches.forEach(i=>item(card,i));drawMap();
 };
 $('trace').onclick=()=>{
    const from=+$('from').value,to=+$('to').value;
    const seen=new Set([from]),queue=[[from]];route=[];
    while(queue.length){
        const path=queue.shift(),tail=path.at(-1);
        if(tail===to){route=path;break}
        for(const q of neighbors(tail))if(!seen.has(q.id)){queue.push(path.concat(q.id));seen.add(q.id)}
    }
    const result=$('traceResult');result.textContent=route.length?'最短连接　':'没有找到连接';
    route.forEach((id,i)=>{if(i)result.append(' → ');item(result,id)});
    matches=[];$('lookup').value='';choose(from,true);
 };
 function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())}
 function zoom(amount,p={x:450,y:315}){
    const t=transform,scale=Math.max(.6,Math.min(t.s*amount,4));
    t.x=p.x-(p.x-t.x)*scale/t.s;t.y=p.y-(p.y-t.y)*scale/t.s;t.s=scale;drawMap();
 }
 svg.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.12:1/1.12,point(e))},{passive:false});
 const origins=nodes.map(({x,y})=>({x,y}));
 $('zoom').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    if(i<2)return zoom(i?.8:1.25);
    transform={x:0,y:0,s:1};nodes.forEach((n,i)=>Object.assign(n,origins[i]));drawMap();
 });
 svg.onpointerdown=e=>{
    const g=e.target.closest('[data-node]');
    drag={p:point(e),node:g?nodes[g.dataset.node]:null};svg.setPointerCapture(e.pointerId);
 };
 svg.onpointermove=e=>{
    if(!drag)return;
    const p=point(e),dx=p.x-drag.p.x,dy=p.y-drag.p.y;
    if(!drag.moved&&Math.hypot(dx,dy)<4)return;
    drag.moved=true;drag.p=p;
    if(drag.node){drag.node.x+=dx/transform.s;drag.node.y+=dy/transform.s}
    else{transform.x+=dx;transform.y+=dy}
    drawMap();
 };
 svg.onpointerup=()=>{if(drag?.node&&!drag.moved)choose(drag.node.id);drag=null};
 svg.onpointercancel=()=>drag=null;
 function map(id){choose(nodes[id]?id:42)}
 addEventListener('hashchange',go);go();
})();
