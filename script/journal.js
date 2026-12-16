(() => {
 const $=id=>document.getElementById(id);
 const {local}=Bayson;
 const posts=[
  {id:'erp',title:'从 30 分钟到 3.5 分钟，一次 ERP 核算的重建',category:'业务系统',img:'erp',link:'cases.html#projErp',refs:[35,28,27,4],
   lead:'面对一套没有源码、没有文档的跨境系统，我先追踪一笔账如何变成一张报表。真正耗时的部分藏在按下核算按钮之前。',
   parts:[
    ['先追一笔订单','跨境电商有一个很容易忽略的细节。同一笔订单，在店铺后台、库存系统和财务报表里可能以不同形式出现。一个界面关心何时发货，另一个关心何时结算。把几张表拼起来，未必就能回答财务的问题。','这个项目需要从现有页面、字段与接口反推规则。做这类重建时，我会先把一笔订单从输入走到输出，在每次字段变化旁写清它来自哪里、谁会用到、哪一步有可能改写它。一个能反复核对的小样本，往往比整张字段清单更适合发现口径冲突。'],
    ['把人工判断留在流程里','手工操作里最容易漏掉的是例外情况。比如一笔订单发生退款，费用应按原价还是按退款后的金额计算？如果没有表达这条规则，两份看上去都正确的汇总表就会对不上。','打开模拟器，把总额设成 3600 元、退款设成 120 元、费率设成 8%。示例中，退款后金额为 3480 元，平台费用为 278.40 元，最后得到 3201.60 元。再把退款改成 4000 元，流程会停在校验阶段。这些数字和计费规则只用于说明，真实平台需要按各自账单核对。'],
    ['把核算拆成能解释的步骤','原项目把业务拆成九个可执行步骤，前端负责发起核算和查看结果，后端串联数据处理。读者看到的模拟器把这条链路压缩成四段，方便观察每一次输入变化如何影响结果。','代码示例用整数分保存金额，按整笔单据计算费用。若改成逐行计算再加总，四舍五入的时点可能改变最后几分钱。测试时可以专门准备一组金额很小的订单来观察差异。'],
    ['怎样看待节省的时间','原来的每次核算约需 30 分钟，重建后约 3.5 分钟。按单次耗时计算，减少了 26.5 分钟，约 88.3%。这个数字只对应核算环节。','如果接下来要给系统增加一个平台，我最想先确认的是新账单能否被这套输入、校验、输出的过程解释。只要每一笔差额有地方追踪，后续维护就有明确的起点。']],
   code:'function settle(grossFen, refundFen, percent) {\n  const base = grossFen - refundFen\n  if (base < 0) throw Error("请核对退款")\n  const fee = Math.round(base * percent / 100)\n  return { fee, net: base - fee }\n}'},
  {id:'video',title:'AI 视频生成，怎样让一批任务跑完',category:'任务调度',img:'video',link:'cases.html#projVideo',refs:[36,29,31,30],
   lead:'当多个生成服务共用一个工作台，进度条背后需要回答三个问题。谁在等待、谁在运行、哪一条值得重试？',
   parts:[
    ['从一条视频到一批片段','原项目用 Python 和 Node.js 对接多家 AI 生成服务。单条任务只需要关心一次请求和结果，批量生成还要考虑提交顺序、通道占用、失败恢复与交付顺序。','假设运营一次准备了五条素材。第一条的服务端响应很慢，第二条已经完成。此时列表可以保留最初的编号，同时让释放出来的通道继续处理第三条。这样用户能认出自己的素材，机器也不用空等。'],
    ['队列和通道各管什么','队列保存待办任务，通道代表当前允许并行的工作量。把并行数设为 1、2、3，观察模拟器里进度条开始移动的顺序。并行数决定同一时间能处理几条，具体耗时还受到生成服务、内容复杂度和可用配额影响。','下面的代码只演示领取任务。异步实现中需要把领取、标记运行和释放通道的时点放到一起考虑，避免两个执行者重复处理同一个片段。'],
    ['一条失败，保留其他结果','打开首条超时选项。第一条走到一半会停下，其余任务依次完成。此时点重试，只恢复这条任务的进度。这个设计能让人看清重试的边界。','对接真实服务时，超时也可能意味着请求已经接收，结果还没返回。可先用已有的远端任务标识查状态，再决定是否重新提交。'],
    ['让完成有明确含义','队列空了，仍然可能有任务在运行。要确认一批素材能否交付，需要分别统计成功、失败、运行中和排队中。总数对不上时，应先保留现场信息。','本页的进度是浏览器计时器驱动的演示，没有调用视频服务。在项目放映室可以继续看原有操作录像。']],
   code:'function claim(jobs, slots) {\n  const busy = jobs.filter(x => x.state === "running")\n  const free = Math.max(0, slots - busy.length)\n  return jobs.filter(x => x.state === "queued").slice(0, free)\n}'},
  {id:'listing',title:'同一件商品，怎样走向三个不同的渠道',category:'流程自动化',img:'listing',link:'cases.html#projAutoListing',refs:[40,26,28,31],
   lead:'把商品维护和渠道校验分开，一件棉衫就能讲清多平台上架时值得保留的差异。',
   parts:[
    ['先留下原始资料','商品上架项目涉及采集、SPU 管理、定价和多平台发布。商品标题、描述和图片常常会在多个界面里重复出现。把它们收回一份可维护的商品记录里，可以减少运营人员反复录入的次数。','原项目用 Python、FastAPI 与 Playwright 处理采集流程，管理台使用 Vue 3 等技术。对录入人员来说，更重要的是看清采集来的值和人工整理过的值。修改描述时，应该能分清哪部分改动会影响下一次发布。'],
    ['差异放在渠道一侧','模拟器里有一件虚构的棉衫。基础标价为 80 元，加价 15% 后得到 92 元。三条渠道适配器再分别应用示例折扣。调整一个价格，三条结果一起变化。','勾选主图，取消尺码，再点模拟上架。只有示例中要求尺码的渠道停下来等待补充。各项限制是为了演示而设，与平台现行要求无关。'],
    ['把失败提示送回编辑位置','如果错误只写“发布失败”，用户不知道是价格、图片还是分类出了问题。保留渠道标识、字段和原因三个信息，就可以把失败提示落回具体输入框。','编辑者可以先改一件商品，再决定重新执行哪些目标。已经成功的渠道应当可以单独辨认，减少重复提交。'],
    ['一次简单的回归检查','尝试三种输入组合。资料完整时检查三条价格，拿掉尺码时检查局部失败，拿掉主图时检查全部阻断。每个组合都能用同一份商品资料重现。','这样的实验能把多平台业务里的公共部分和可变部分分别看清。新增渠道时，先补一组输入和期望输出，就能更早发现公共字段里少了什么。']],
   code:'function check(item, channel) {\n  const missing = channel.required.filter(k => !item[k])\n  if (missing.length) return { missing }\n  return { price: Math.round(item.cents * channel.factor) }\n}'},
  {id:'house',title:'把 83 个片段装进一间可以拆开的房子',category:'Three.js · 检索',img:'house',link:'semantic-space.html',refs:[39,29,28,0,38],
   lead:'一间内容小屋既能解释资料来自哪里，也能让人看到检索结果为什么有些进了上下文，有些留在门外。',
   parts:[
    ['先决定房间里放什么','内容小屋的底稿是本站的 35 条笔记和 7 个项目。原文长度不一，直接按整篇检索时，研究一个小问题也可能带出很多无关段落。构建脚本先把 42 份资料分成 83 个片段，并为每段保留所属文章和入口。','这里有两种尺度。阅读时需要一篇完整的文章，检索时更关心一小段有用的内容。片段保留来源以后，这两个尺度就可以互相切换。'],
    ['建立能解释的位置','脚本用中文双字切分生成 TF-IDF 表示，再把语义信息投影到三维。场景同时按照七个主题组织展台，让读者从一个稳定的位置进入，再查看对应的片段。','投影会丢掉信息。两个片段在屏幕上靠得近，只能作为继续探索的线索。因此图谱把主题归属、文章引用和投影中的近邻区别开，点开节点还能回到原文。'],
    ['提一个问题，观察两次筛选','先在小屋中点一个预设问题，看向量检索的命中结果。再换成自己输入的关键词，观察本地 BM25 排序。两种模式的打分来源不同，不能把分数直接当成同一种百分比。','下一步缩小上下文预算，让一段已经命中的文字放不进去。检索决定先看哪些片段，装配决定它们能否一起放进窗口。下面用字符长度简化预算，真实小屋还展示了估算的 token 占用。'],
    ['让建筑也能说明过程','拆房子时，屋顶和外壁让开，内部展台露出来。选中一条检索结果，关联部件会亮起。这个操作把原本分散在分数、标题、预算里的信息连到同一个对象上。','内容小屋只展示检索与上下文组装。所有资料和预设命中都已经保存在站点中，打开页面无需模型密钥。']],
   code:'function fit(ranked, budget) {\n  return ranked.filter(chunk => {\n    if (chunk.length > budget) return false\n    budget -= chunk.length\n    return true\n  })\n}'},
  {id:'island',title:'在静态博客里搭一座会变天的岛',category:'前端设计',img:'island',link:'islands.html',refs:[27,28,33,37,41],
   lead:'从海湾第一缕晨光，到工作室亮起的小灯。把时间、空间和浏览习惯交给几个彼此独立的状态。',
   parts:[
    ['首页有两只钟','第一只钟读取浏览器时间，在清晨、白天、晚霞、星夜和深夜之间切换。第二只钟长得多，按月份调整季节。手动选择可以暂时改变观感，回到自动模式就继续跟随本地时钟。','昼夜和季节分开以后，不用为每一种组合准备一整套图。海湾保留同一幅基础插画，太阳、星空、树梢和飘落物各自占一层。'],
    ['让小物件跟得上插画','页面变窄时，少年、橘猫和笔记本仍然要出现在同一片草地。这里把插画看成固定比例的画板，先计算画板在屏幕上的大小和偏移，再把物件的相对位置换算成实际坐标。','手机首屏要给标题和操作留出空间，画板就移动到文字下面。检查时除了看人物的位置，还要真的点击头像和流星，确认交互区域跟着移动。'],
    ['小岛的名字留在网页里','海面、建筑和船由 Three.js 绘制，岛名依然是 HTML 按钮。把三维坐标投影到相机平面，再换算成屏幕像素，就能把按钮放在对应码头附近。','浏览器无法创建 WebGL 场景时，岛名仍能排成普通列表。键盘用户也可以直接在航线表里选择一座岛。交互保留两条路，场景就不容易成为访问内容的障碍。'],
    ['哪些东西应该留在本机','印章、上次阅读位置和寄给自己的信件都只在当前浏览器保存。换设备或者清理站点数据时，这些记录可能消失。时光邮局因此提供明文 JSON 导出和导入。','我希望来这里的人可以花三十秒看完个人简介，也可以多留一会儿，坐船去找一座隐藏的小岛。两条路线都从同一片海湾出发。']],
   code:'function project(point, camera, width, height) {\n  const p = point.clone().project(camera)\n  return { x: (1 + p.x) * width / 2,\n           y: (1 - p.y) * height / 2 }\n}'}
 ];
 const pic=p=>'../images/essays/'+p.img+'.jpg';
 const path=p=>'#'+p.id;
 const progress=p=>Number(local('read.'+p.id))||0;
 const size=()=>Math.min(24,Math.max(15,+local('typeSize')||17));
 const body=document.body;
 let current=null,paused=true,frame;
 function index(){
    $('articles').innerHTML=posts.map((p,i)=>`<a class="story-tile" href="${path(p)}"><img src="${pic(p)}" alt=""><div>
       <small>0${i+1}　/　${p.category}</small><h2>${p.title}</h2><p>${p.lead}</p><span class="story-info">${p.parts.length} 节 · 约 ${Math.ceil(p.parts.flat().join('').length/330)} 分钟　${progress(p)?'读到 '+progress(p)+'%':'开始阅读'} ↗</span></div></a>`).join('');
 }
 function track(){
    if(!current||paused)return;
    const top=$('essay').getBoundingClientRect().top-90;
    const range=Math.max(1,$('essay').offsetHeight-innerHeight+120);
    const n=Math.max(0,Math.min(100,Math.round(-top/range*100)));
    $('readMeter').style.width=n+'%';$('readPercent').textContent=n+'%';
    if(n>1)local('read.'+current.id,String(n));
    const active=[...$('essay').querySelectorAll('h2')].filter(h=>h.getBoundingClientRect().top<170).length-1;
    $('contents').querySelectorAll('a').forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 function article(p){
    current=p;document.title=p.title+' · bayson';
    $('essay').style.fontSize=size()+'px';
    const code=p.code.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/("[^"]*"|\b(?:function|const|throw|return|if|false|true)\b)/g,m=>m.startsWith('"')?'<i>'+m+'</i>':'<b>'+m+'</b>');
    $('essay').innerHTML=`<h1>${p.title}</h1><p class="abstract">${p.lead}</p>
       <figure><button aria-label="放大插图"><img src="${pic(p)}" alt="${p.category}页面" width="1200" height="695" style="height:auto;aspect-ratio:1200/695"></button><figcaption>图 01　·　${p.category}　/　点击放大</figcaption></figure>`+
       p.parts.map(([t,...paras],i)=>`<h2 id="chapter-${i}">${t}</h2>${paras.map(t=>'<p>'+t+'</p>').join('')}${i===2?'<pre><code>'+code+'</code></pre><div class="example">JavaScript · 用于解释思路的简化示例</div>':''}`).join('');
    $('contents').innerHTML=p.parts.map(([t],i)=>`<a href="#${p.id}/${i}">${t}</a>`).join('');
    const next=posts[(posts.indexOf(p)+1)%posts.length];
    $('related').innerHTML=`<a href="${p.link}">试用文中的项目 ↗</a><a href="#map/${42+posts.indexOf(p)}">关联笔记 ↗</a><a href="#${next.id}">下一篇 · ${next.title} →</a>`;
    $('essay').querySelector('button').onclick=()=>{
        const el=$('imageLens');el.querySelector('img').src=pic(p);el.querySelector('img').alt=p.title;el.showModal();
    };
    const saved=progress(p);
    $('cont').hidden=!saved;$('cont').textContent='继续阅读 '+saved+'%';
    $('cont').onclick=()=>{scrollBy(0,$('essay').getBoundingClientRect().top-90+($('essay').offsetHeight-innerHeight+120)*saved/100);$('cont').hidden=true};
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
    const [name,param]=location.hash.slice(1).split('/');
    const post=posts.find(p=>p.id===name);
    if(!post||post!==current){body.classList.remove('focus-reading');$('focus').textContent='专注阅读'}
    paused=true;current=null;
    document.querySelectorAll('.nav-links a[href^="journal.html"]').forEach(a=>{
        if(a.hash===(name==='map'?'#map':''))a.setAttribute('aria-current','page');
        else a.removeAttribute('aria-current');
    });
    $('reader').hidden=!post;$('network').hidden=name!=='map';$('articles').hidden=!!post||name==='map';
    $('readIndex').classList.toggle('strong',name!=='map');$('readMap').classList.toggle('strong',name==='map');
    document.title=(name==='map'?'知识图谱':'海湾手记')+' · Bayson Island';
    if(post)article(post);else if(name==='map')map(Number(param));else index();
    if(post&&/^[0-3]$/.test(param||''))$('chapter-'+param).scrollIntoView({behavior:'instant'});
    else scrollTo({top:0,behavior:'instant'});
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
