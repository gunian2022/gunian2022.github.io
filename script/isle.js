// Site-wide visitor map, keepsakes and local controls. No account or remote tracking.
(() => {
    const root=new URL('../',document.currentScript.src);
    const url=path=>new URL(path,root).href;
    const $=s=>document.querySelector(s);
    const page=location.pathname.split('/').pop()||'index.html';
    const posts=window.IslandPosts||[];
    const names={'index.html':'海湾首页','profile.html':'快速了解我','cases.html':'项目模拟器','demo.html':'项目演示',
        'AI.html':'知识手册','journal.html':'海湾手记','islands.html':'知识群岛','semantic-space.html':'内容小屋',
        'tool.html':'工具箱','room.html':'3D 工作室','now.html':'此刻'};
    for(const p of posts)names['essay-'+p.id+'.html']=p.title;
    const get=k=>{try{return localStorage.getItem('bayson.'+k)}catch{return null}};
    const save=(k,v)=>{try{localStorage.setItem('bayson.'+k,v);return true}catch{return false}};
    const list=k=>{try{const arr=JSON.parse(get(k));if(Array.isArray(arr))return arr}catch{}return []};
    function visit(k,v,count=20){
        const arr=[v,...list(k).filter(x=>x!==v)].slice(0,count);
        save(k,JSON.stringify(arr));return arr;
    }
    const localDate=()=>new Date().toLocaleDateString('sv-SE');
    const hour=new Date().getHours();
    const weather=hour<5||hour>=21?'流星雨':hour<=7?'晨雾':hour>=17&&hour<=19?'晚霞':'晴空';
    const code=get('islander')||crypto.getRandomValues(new Uint32Array(1))[0].toString(16).toUpperCase().padStart(8,'0');
    const persistent=save('islander',code);
    const seen=visit('visits',page);
    const earn=key=>window.Bayson?.earn(key);
    if(seen.length>=4)earn('hiker');
    const diary=action=>visit('diary',localDate()+' · '+action,12);
    const complete=(id,name)=>{visit('trips',name);diary('陪你走完「'+name+'」');earn('sail')};
    const experiment=id=>{if(visit('experiments',id).length>=3)earn('engineer')};
    const panels={world:'岛屿地图',book:'旅行纪念册',storage:'数据与离线'};
    const panel=document.createElement('dialog');
    panel.id='islePanel';panel.setAttribute('aria-label','Bayson Island 旅行中心');
    panel.innerHTML=`<header>${Object.entries(panels).map(([id,t])=>`<button type="button" data-tab="${id}">${t}</button>`).join('')}
        <button type="button" id="isleExit" aria-label="关闭旅行中心">×</button></header><div id="isleBody"></div>`;
    document.body.append(panel);
    const body=$('#isleBody');
    panel.addEventListener('click',e=>{
        const a=e.target.closest('a[href]');
        if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented)return;
        panel.close();
        if(a.hash==='#wish'&&$('#meteor')){
            e.preventDefault();$('#meteor').click();
        }else if(page==='islands.html'&&['#log','#mail'].includes(a.hash)){
            e.preventDefault();$(a.hash==='#mail'?'#post':'#logbook')?.click();
        }
    });
    if(get('motion')==='off')panel.classList.add('isle-still');
    const tabs=[...panel.querySelectorAll('[data-tab]')];
    function open(key){
        if(!Object.hasOwn(panels,key))return;
        tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.tab===key)));
        ({world,book,storage})[key]();
        if(!panel.open)panel.showModal();
        panel.scrollTop=0;
    }
    for(const t of tabs)t.onclick=()=>open(t.dataset.tab);
    $('#isleExit').onclick=()=>panel.close();
    panel.onclose=()=>{
        if(Object.hasOwn(panels,location.hash.slice(1)))history.replaceState(history.state,'',location.pathname+location.search);
    };
    function followHash(){open(location.hash.slice(1))}
    addEventListener('hashchange',followHash);
    const ports=[
        ['登岛码头','游客导航','index.html#tour','#f28446','<path fill="#fffff5" d="M59 6 30 51H59ZM64 19V51H87Z"/><path d="M61 6V58" stroke="#534467" stroke-width="3"/><path d="M62 5H81L62 14ZM26 54H94L83 65H38Z"/>'],
        ['海湾工作室','认识 Bayson','pages/profile.html','#f18157','<path d="M39 65V33L61 14 84 33V65Z" fill="#fff5d9"/><path d="M29 37 61 9 94 37H83L61 20 40 37Z"/><path fill="#44729c" d="M45 45H55V55H45ZM65 44H78V65H65Z"/>'],
        ['工程港口','七个模拟器','pages/cases.html','#ec864c','<path fill="#566c99" d="M38 65V12H44V65ZM72 16H74V40H72Z"/><path d="M26 13H91V20H26ZM29 49H54V64H29ZM56 48H84V64H56Z"/><path d="M60 32H86V46H60Z" fill="#ffce66"/>'],
        ['放映剧院','项目演示','pages/demo.html','#d65b61','<rect x="27" y="21" width="66" height="43" rx="6"/><rect x="33" y="27" width="54" height="29" fill="#303b68"/><path d="M55 33V50L69 41Z" fill="#fff"/><path d="M32 20H88" stroke="#fff0b3" stroke-width="5" stroke-dasharray="5"/>'],
        ['知识图书馆','专栏 · 手册','pages/journal.html','#9271d6','<path fill="#fffbe0" d="M26 23Q46 17 60 29Q76 16 94 23V61Q74 58 60 68Q40 57 26 61Z"/><path d="M23 25H28V57Q43 54 58 62V28H62V62Q79 54 92 57V25H97V64Q75 61 60 70Q45 61 23 64Z"/>'],
        ['智能实验室','内容小屋','pages/semantic-space.html','#3c84ce','<path d="M29 58A31 31 0 0 1 91 58Z"/><path d="M28 53H92V66H28Z" fill="#fff3d0"/><path d="M59 33 85 12" stroke="#354468" stroke-width="11"/><circle cx="84" cy="12" r="6" fill="#ffd871"/>'],
        ['工匠商店','开发工具','pages/tool.html','#ef7359','<path fill="#fff7ce" d="M32 32H88V66H32Z"/><path d="M25 41 34 21H85L95 41Z"/><path stroke="#ffeabd" stroke-width="8" d="M48 21L43 41M71 21L76 41"/><path fill="#46719c" d="M42 48H59V59H42ZM67 48H80V66H67Z"/>'],
        ['设计博物馆','凭密码入场','pages/frontend-style.html?requirePassword=1','#9377c1','<path d="M23 28 60 10 97 28ZM26 60H94V66H26Z"/><path stroke="#fff4d7" stroke-width="9" d="M36 29V60M52 29V60M68 29V60M84 29V60"/>'],
        ['成长灯塔','成长时间轴','index.html#journey','#e46049','<path d="M44 66 52 21H68L76 66Z" fill="#fff7e7"/><path d="M49 34H71L73 45H47ZM45 56H75L76 66H44ZM44 16 60 3 76 16Z"/><path fill="#ffcc60" stroke="#44547a" stroke-width="3" d="M51 16H69V26H51Z"/>'],
        ['星空邮局','给未来的信','pages/islands.html#mail','#4586c8','<rect x="30" y="24" width="60" height="40" rx="5"/><path fill="#ffeaca" d="M31 25 60 49 89 25Z"/><path fill="#ffae46" d="M60 2 64 10 73 11 66 17 68 26 60 21 52 26 54 17 47 11 56 10Z"/>']
    ];
    function landmark(color,art){
        return `<svg viewBox="0 0 120 88" aria-hidden="true"><ellipse cx="60" cy="69" rx="58" ry="16" fill="#fff" opacity=".65"/>
        <ellipse cx="60" cy="66" rx="52" ry="15" fill="#f6c987"/><ellipse cx="60" cy="62" rx="50" ry="14" fill="#ffefbd"/>
        <ellipse cx="60" cy="60" rx="45" ry="12" fill="#8ccf81"/><path fill="#278975" d="M12 61 21 36 30 61ZM88 63 100 31 110 63Z"/>
        <path fill="#58ae70" d="M17 62 29 43 36 62ZM85 63 94 40 102 63Z"/><g fill="${color}">${art}</g></svg>`;
    }
    function world(){
        body.innerHTML=`<div class="isle-ocean" data-sky="${weather}">
          <div class="ocean-caption"><b>BAYSON　/　ISLANDS</b><span>海湾 · ${weather}　✧</span></div>
          <div class="isle-ports"><svg class="isle-route" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M92 61Q212 124 300 70T500 62T700 60T900 60Q1040 130 880 200T700 213T500 215T300 211T90 217Z" stroke="#fff" stroke-width="3" stroke-dasharray="7 8" fill="none"/></svg>
          ${ports.map(([name,hint,path,color,art],i)=>`<a href="${url(path)}" data-port="${i}">${landmark(color,art)}<b>${name}</b><small>${hint}</small></a>`).join('')}</div></div>
          <div class="isle-row"><a href="${url('pages/islands.html')}">驾驶小船去知识群岛 ↗</a><a href="${url('pages/room.html')}">探访 3D 工作室</a>
          <a href="${url('pages/AI.html')}">翻知识手册</a><a href="${url('index.html#wish')}">许个愿</a></div>
          ${seen.length>=4?'<button id="aurora">✧ 隐藏站 · 极光岬已开放</button>':'<p>再到访 '+(4-seen.length)+' 个不同页面，寻找橘子藏起来的第十一站。</p>'}`;
        $('[data-port="0"]').onclick=e=>{if(window.openTour){e.preventDefault();panel.close();window.openTour()}};
        if($('#aurora'))$('#aurora').onclick=()=>{
            earn('weather');diary('和你在极光岬等到了流星');
            body.innerHTML='<div class="isle-aurora"><small>11　/　NORTHERN LIGHTS</small><h2>极光岬</h2><p>橘子在这里留了两个脚印。<br>海风吹过，下一个脚印是你的。</p><button id="isleWall">带走这片夜空 · 壁纸</button></div>';
            $('#isleWall').onclick=()=>ticket('极光岬',true);
        };
    }
    function download(blob,name){
        if(!blob)return;
        const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);
        a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }
    function ticket(name,wall=false){
        const c=document.createElement('canvas'),ctx=c.getContext('2d');
        const w=c.width=1440,h=c.height=wall?2880:760;
        const sky=ctx.createLinearGradient(0,0,w*.3,h);
        sky.addColorStop(0,'#102751');sky.addColorStop(.56,wall?'#126782':'#287acc');sky.addColorStop(.88,wall?'#83eac6':'#ffbe91');
        ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
        for(let i=0;i<130;i++){
            ctx.fillStyle='#fff9';ctx.beginPath();ctx.arc((i*337)%w,(i*i*61)%(h*.66),i%3+1,0,Math.PI*2);ctx.fill();
        }
        ctx.fillStyle='#ffebba';ctx.beginPath();ctx.arc(w*.8,h*.32,95,0,Math.PI*2);ctx.fill();
        for(let i=0;i<4;i++){
            ctx.beginPath();ctx.moveTo(0,h);
            for(let x=0;x<=w;x+=4)ctx.lineTo(x,h*(.7+i*.06)+Math.sin(x/210+i*5)*40+Math.cos(x/270)*36);
            ctx.lineTo(w,h);ctx.fillStyle=['#36619b','#244d82','#16396c','#102751'][i];ctx.fill();
        }
        ctx.fillStyle='#fff';
        const line=(text,size,y)=>{ctx.font='bold '+size+'px system-ui,sans-serif';ctx.fillText(text,92,y,1160)};
        line('BAYSON　/　ISLAND　　✦　　'+localDate(),30,h*.18);
        line(name,wall?72:90,h*.44);
        line((get('nickname')||'小岛旅人')+'　·　NO. '+code,36,h*.57);
        line('深圳湾　 /　下次见',30,h*.94);
        c.toBlob(blob=>download(blob,wall?'bayson-aurora.png':'bayson-ticket.png'));
    }

    function book(){
        const trips=list('trips');
        body.innerHTML=`<section class="isle-id"><small>RESIDENT　/　BAYSON ISLAND</small><h2>海湾居民证</h2>
          <form><input aria-label="居民昵称" placeholder="小岛旅人" maxlength="16" required><button>保存昵称</button></form>
          <span></span></section><div class="isle-row"><button id="printTicket">保存纪念票</button>
          <button id="printWall">下载手机壁纸</button><a href="${url('pages/islands.html#log')}">航海明信片 ↗</a></div>
          <p>到访 ${seen.length} 页　·　印章 ${list('awards').length} 枚　·　航海藏品 ${list('souvenirs').length} 件　·　文章收藏 ${list('garden.stars').length} 篇</p>
          <h3>完成的路线</h3><div class="isle-row" id="tripHistory"></div>
          <h3>最近足迹</h3><div class="isle-row" id="visited"></div>
          <h3>橘子日记</h3><div id="catLog"></div>
          <p>${persistent?'仅保存在本机浏览器，可在「数据与离线」中备份。':'当前浏览器无法保存，离开页面后会丢失记录。'}</p>`;
        const input=$('.isle-id input');
        input.value=get('nickname')||'';
        const status=$('.isle-id span');
        status.textContent='NO. '+code;
        $('.isle-id form').onsubmit=e=>{
            e.preventDefault();if(!input.value.trim())return;
            const ok=save('nickname',input.value.trim());
            if(ok)earn('resident');
            status.textContent='NO. '+code+(ok?'　已保存':'　无法保存');
        };
        $('#printTicket').onclick=()=>ticket(trips[0]||'海湾漫游');
        $('#printWall').onclick=()=>ticket('Bayson Island',true);
        for(const item of trips){
            const b=document.createElement('button');b.textContent=item+' · 下载';b.onclick=()=>ticket(item);$('#tripHistory').append(b);
        }
        if(!trips.length)$('#tripHistory').textContent='走完一条路线，就能在这里重印纪念票。';
        for(const key of seen.filter(k=>Object.hasOwn(names,k))){
            const a=document.createElement('a');a.textContent=names[key];a.href=url(key==='index.html'?key:'pages/'+key);
            $('#visited').append(a);
        }
        const logs=list('diary');
        if(!logs.length)$('#catLog').textContent='去摸摸橘子，给今天留一笔。';
        for(const entry of logs){
            const p=document.createElement('p');p.textContent=entry;$('#catLog').append(p);
        }
    }
    // Only public visitor data can be backed up. Do not read access gates or unrelated keys.
    const keys='nickname islander theme period holiday season motion roam wish mailBest typeSize quality invited pet tour.v1 now visits trips experiments diary garden.stars garden.recent tools.stars tools.recent savedNotes awards ports route souvenirs letters design'.split(' ');
    for(const id of ['erp','video','listing','house','island'])keys.push('read.'+id,'anchor.'+id);
    const allowed=new Set([...keys.map(k=>'bayson.'+k),'ss-guide-seen','blog:last-tool']);
    function snapshot(){
        const data={};
        for(const k of allowed){
            const v=localStorage.getItem(k);
            if(v!==null)data[k]=v;
        }
        return data;
    }
    const strings=v=>Array.isArray(v)&&v.every(x=>typeof x==='string');
    function valid(k,v){
        if(!allowed.has(k)||typeof v!=='string')return false;
        const field=k.replace(/^bayson\./,'');
        if(field==='wish')return v.length<=240;
        if(field==='nickname')return v.length<=16;
        if(field==='islander')return /^[0-9A-F]{8}$/.test(v);
        if(field==='now'&&!v)return true;
        if(/^(theme|period|holiday|season|motion|roam|quality|invited|ss-guide-seen|blog:last-tool)$/.test(field))return /^[\w-]{1,70}$/.test(v);
        const obj=JSON.parse(v);
        if(field==='pet')return obj&&Object.values(obj).every(Number.isFinite);
        if(field==='tour.v1')return typeof obj?.id==='string'&&Number.isInteger(obj.index);
        if(field==='now')return typeof obj?.date==='string'&&strings(obj.items)&&obj.items.length===4&&strings(obj.goals)&&Array.isArray(obj.updates)&&obj.updates.every(strings);
        if(field==='design')return Array.isArray(obj)&&obj.every(it=>typeof it?.name==='string'&&it.data&&typeof it.data==='object');
        if(field==='letters')return Array.isArray(obj)&&obj.every(it=>typeof it?.text==='string'&&it.text.length<=4000&&[it.date,it.due].every(d=>/^\d{4}-\d\d-\d\d$/.test(d)));
        if(/^(ports|route|souvenirs|anchor\.)/.test(field))return Array.isArray(obj)&&obj.every(Number.isFinite);
        if(/^(typeSize|mailBest|read\.)/.test(field))return Number.isFinite(obj);
        return strings(obj)&&obj.length<500&&obj.every(s=>s.length<160);
    }
    function restore(data){
        const previous=snapshot();
        try{
            for(const k of Object.keys(previous))if(!Object.hasOwn(data,k))localStorage.removeItem(k);
            for(const [k,v] of Object.entries(data))localStorage.setItem(k,v);
        }catch(e){
            for(const k of allowed)if(!Object.hasOwn(previous,k))localStorage.removeItem(k);
            for(const [k,v] of Object.entries(previous))localStorage.setItem(k,v);
            throw e;
        }
        location.replace(location.pathname);
    }
    let promptInstall;
    addEventListener('beforeinstallprompt',event=>{
        event.preventDefault();promptInstall=event;
        if($('#installIsland'))$('#installIsland').hidden=false;
    });
    function storage(){
        body.innerHTML=`<h2>离线书架</h2><p id="offlineInfo" role="status">正在检查本机缓存…</p>
        <p>可从浏览器菜单安装或添加到主屏幕。离线可读首页、知识手册和五篇手记，3D 场景和项目演示需联网。</p>
        <button id="installIsland" hidden>安装到此设备</button>
        <h3>快捷键</h3><p>按 / 或 Ctrl / ⌘ + K 搜索全站，用 ↑ ↓ 选择结果，回车打开，Esc 关闭面板。</p>
        <h3>3D 画质</h3><div class="isle-row"><select id="isleQuality" aria-label="场景画质"><option value="auto">自动选择</option><option value="lite">省电 · 降低分辨率与帧率</option><option value="high">精细 · 标准渲染</option></select><small>下次加载场景时生效</small></div>
        <h3>本机备份</h3><p>包含浏览记录、收藏、偏好、橘子、航海进度、愿望、信件、设计方案和此刻草稿。JSON 为明文，请妥善保管。恢复会替换这些记录。</p>
        <div class="isle-row"><button id="isleExport">导出 JSON</button><button id="isleImport">恢复备份</button>
        <input id="isleFile" type="file" accept=".json,application/json" hidden><button id="isleClear">清除本机记录</button></div><p id="isleStatus" role="status"></p>`;
        const info=$('#offlineInfo'),status=$('#isleStatus'),install=$('#installIsland');
        info.textContent='当前环境不支持离线缓存，请使用 HTTPS 或 localhost。';
        if('serviceWorker' in navigator){
            info.textContent='首次访问需联网，正在准备离线内容…';
            ready.then(()=>info.textContent='✓ 离线内容已备好').catch(()=>info.textContent='缓存未完成，请联网后刷新重试。');
        }
        install.hidden=!promptInstall;
        install.onclick=async()=>{await promptInstall?.prompt();install.hidden=true;promptInstall=null};
        const quality=$('#isleQuality');
        quality.value=get('quality')||'auto';
        quality.onchange=()=>{status.textContent=save('quality',quality.value)?'画质偏好已保存':'当前无法保存'};
        $('#isleExport').onclick=()=>{
            try{download(new Blob([JSON.stringify({format:'bayson-v1',data:snapshot()},null,2)],{type:'application/json'}),'bayson-'+localDate()+'.json')}
            catch{status.textContent='无法读取本机记录。'}
        };
        const file=$('#isleFile');
        $('#isleImport').onclick=()=>file.click();
        file.onchange=async()=>{
            const f=file.files[0];file.value='';
            if(!f)return;
            try{
                if(f.size>12*1024*1024)throw Error();
                const {format,data}=JSON.parse(await f.text());
                if(format!=='bayson-v1'||!data||!Object.keys(data).length||!Object.entries(data).every(([k,v])=>valid(k,v)))throw Error();
                if(confirm('用这份备份替换本机记录并刷新页面？'))restore(data);
            }catch{status.textContent='恢复失败，请检查备份格式、版本及本机存储空间。'}
        };
        $('#isleClear').onclick=()=>{
            if(confirm('删除本机旅行、阅读、偏好、信件和草稿等记录？此操作无法撤销。')){
                try{restore({})}catch{status.textContent='无法访问本机存储。'}
            }
        };
    }
    const ready='serviceWorker' in navigator?navigator.serviceWorker.register(url('sw.js'),{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready):null;
    ready?.catch(()=>{});

    function connect(){
        // Keep article links outside the copyable note text.
        const ids=['projErp','projVideo','projGuimi','projBattery','projAssistant','projAutoListing','projInsurance'];
        function link(target,p){
            if(!target)return;
            const a=document.createElement('a');a.className='garden-back';a.href=url('pages/essay-'+p.id+'.html');
            a.textContent='关联手记 · '+p.title+' ↗';target.append(a);
        }
        for(const p of posts)for(const i of p.refs){
            if(i<35)link($('#note-'+(i+1)+' details'),p);
        }
        const box=$('.lab-review>div:last-child');
        if(box){
            const show=()=>{
                box.querySelectorAll('.garden-back').forEach(a=>a.remove());
                const index=Math.max(ids.indexOf(location.hash.slice(1)),0);
                for(const p of posts)if(p.refs.includes(index+35))link(box,p);
            };
            show();addEventListener('hashchange',show);
        }
        const bar=document.createElement('div');
        bar.className='isle-row isle-tools';
        bar.innerHTML=Object.entries(panels).map(([k,t])=>`<button data-open="${k}">${t} ↗</button>`).join('');
        const target=$('.island-sign,.ss-foot');
        target?.before(bar);
        bar.onclick=e=>open(e.target.dataset.open);
        if(window.openIslandSearch){
            const b=document.createElement('button');b.textContent='搜索本站　Ctrl K';b.onclick=window.openIslandSearch;
            bar.prepend(b);
        }
        for(const selector of ['#journal','#catDialog']){
            const modal=$(selector);
            if(!modal)continue;
            const b=document.createElement('button');b.type='button';b.textContent=selector==='#journal'?'我的纪念册':'橘子日记';
            b.onclick=()=>{modal.close();open('book')};
            modal.querySelector('.journal-actions').append(b);
        }
        const invite=$('#tourInvite'),cat=$('.pocket-cat svg');
        if(cat&&$('#tourTitle')){
            const avatar=cat.cloneNode(true);avatar.classList.add('isle-cat');
            $('#tourTitle').prepend(avatar);
        }
        if(invite&&!get('invited')&&!get('tour.v1')){
            const b=document.createElement('button');b.id='firstTicket';b.type='button';
            b.setAttribute('aria-label','收起橘子的初次邀请');b.textContent='×';
            if(cat){const avatar=cat.cloneNode(true);avatar.classList.add('isle-cat');invite.prepend(avatar)}
            const label=invite.querySelector('strong'),was=label.textContent;
            label.textContent='橘子递来一张登岛票';
            const subtitle=invite.querySelector('.tour-invite-title span');
            subtitle.textContent=subtitle.textContent.replace('推荐路线 · ','');
            b.onclick=()=>{label.textContent=was;invite.querySelector('.isle-cat')?.remove();b.remove();save('invited','1')};
            invite.append(b);
            invite.addEventListener('click',e=>{if(e.target.closest('a'))save('invited','1')});
        }
    }
    window.Isle={open,diary,ticket,complete,experiment};
    connect();
    followHash();
})();
