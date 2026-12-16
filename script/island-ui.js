/* Public pages share the local travel journal and keyboard shortcuts. */
(() => {
    const $ = selector => document.querySelector(selector);
    const root = new URL('../', document.currentScript.src);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const home = !!$('#projects');
    const local = (key, value) => {
        try {
            if (value === undefined) return localStorage.getItem('bayson.' + key);
            localStorage.setItem('bayson.' + key, value);
        } catch { /* The visit can continue without storage. */ }
    };
    const awards = {
        cat:'橘猫朋友', flight:'纸飞机驾驶员', terminal:'命令行访客', wish:'星愿收藏家',
        pixel:'像素漫游者', cases:'项目观察员', map:'群岛领航员', secret:'神秘海域', owl:'深夜来客',engineer:'技术探索者',sail:'航海家',resident:'小岛居民',hiker:'巡岛旅人',weather:'追光者'
    };
    let saved = [];
    try { saved = JSON.parse(local('awards')); } catch {}
    const stamps = new Set(Array.isArray(saved) ? saved.filter(k => Object.hasOwn(awards,k)) : []);
    const toast = document.createElement('div');
    toast.className = 'bi-toast';
    toast.setAttribute('role','status');
    document.body.append(toast);
    let timeout;
    function tell(text) {
        clearTimeout(timeout);
        toast.textContent = text;
        toast.classList.add('show');
        timeout = setTimeout(()=>toast.classList.remove('show'),2700);
    }
    function earn(key) {
        if (!Object.hasOwn(awards,key) || stamps.has(key)) return;
        stamps.add(key);
        local('awards',JSON.stringify([...stamps]));
        tell('获得印章  ·  '+awards[key]);
    }
    window.Bayson = { earn, tell, local, makeDialog };
    function makeDialog(id, title, html) {
        const el=document.createElement('dialog');
        el.id=id;
        el.className='bi-dialog';
        el.setAttribute('aria-label',title);
        el.innerHTML='<header><strong>'+title+'</strong><button type="button" aria-label="关闭">×</button></header>'+html;
        el.querySelector('header button').onclick=()=>el.close();
        el.addEventListener('click',e=>{if(e.target===el)el.close();});
        document.body.append(el);
        return el;
    }
    const journal=makeDialog('journal','旅行护照', '<div class="journal-inner"><p></p><ol></ol><small>记录保存在此浏览器。试试连点首页的橘猫或纸飞机。</small><div class="journal-actions"><button type="button">像素模式</button><button type="button">开发者终端</button></div></div>');
    function passport(){
        journal.querySelector('p').textContent='BAYSON ISLAND　 /　 '+stamps.size+' 枚印章，共 '+Object.keys(awards).length+' 枚';
        journal.querySelector('ol').innerHTML=Object.entries(awards).map(([key,label],i)=>
            '<li class="'+(stamps.has(key)?'earned':'')+'"><b>'+(stamps.has(key)?'✦':'0'+(i+1))+'</b>'+label+'</li>').join('');
        if(!journal.open)journal.showModal();
    }
    function pixels(){
        const on=document.documentElement.classList.toggle('bitworld');
        journal.querySelector('.journal-actions button').textContent=on?'退出像素模式':'像素模式';
        if(on) earn('pixel');
        if(journal.open)passport();
        return on;
    }
    journal.querySelector('.journal-actions button').onclick=pixels;
    const wish=makeDialog('starWish','给未来留一个愿望','<form class="journal-inner"><label for="myWish">只有这台设备上的浏览器会记住它。</label><textarea id="myWish" rows="4" maxlength="240" placeholder="下次再来，希望我已经……"></textarea><div class="journal-actions"><button>收好愿望</button><button type="button">清除</button></div></form>');
    const wishText=wish.querySelector('textarea');
    function star(){
        wishText.value=local('wish')||'';
        wish.showModal();wishText.focus();
    }
    wish.querySelector('form').onsubmit=event=>{
        event.preventDefault();
        const text=wishText.value.trim();
        if(!text){wishText.focus();return;}
        local('wish',text);
        if(local('wish')!==text){wish.querySelector('label').textContent='浏览器禁止保存，请先复制愿望。';return;}
        wish.close();earn('wish');
    };
    wish.querySelector('form button[type=button]').onclick=()=>{local('wish','');wishText.value='';wish.close();};
    $('#meteor')?.addEventListener('click',star);
    if(home && location.hash==='#wish'){
        document.getElementById('period').value='night';
        setTimeout(()=>{
            const select=document.getElementById('period');
            const previous=local('period')||'auto';
            select.value='night';select.dispatchEvent(new Event('change'));
            local('period',previous);
            star();
            history.replaceState(null,'',location.pathname+location.search);
        },0);
    }
    const terminal=makeDialog('baysonTerminal','bayson  /  Terminal',
        '<div class="term-wrap"><div class="term-log" role="log"></div><form><label for="termCommand">bayson ~ $</label><input id="termCommand" autofocus autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="输入命令，help 查看帮助"><button>↵</button></form></div>');
    const field=$('#termCommand'), log=$('.term-log');
    const commands={
        tour:['游客导航','index.html#tour'],world:['岛屿地图','index.html#world'],book:['旅行纪念册','index.html#book'],timeline:['成长时间轴','index.html#journey'],garden:['数字花园','pages/journal.html'],data:['本机数据','index.html#storage'],help:['列出命令'],whoami:['个人名片'],about:['关于我','index.html#about'],projects:['项目作品','index.html#projects'],
        skills:['技术栈','index.html#skills'],blog:['知识手册','pages/AI.html'],tools:['开发工具','pages/tool.html'],
        contact:['联系我','index.html#contact'],journey:['成长地图','index.html#journey'],now:['此刻','pages/now.html'],
        islands:['知识群岛','pages/islands.html'],house:['内容小屋','pages/semantic-space.html'],
        room:['3D 工作室','pages/room.html'],read:['技术专栏','pages/journal.html'],map:['知识图谱','pages/journal.html#map'],cases:['项目模拟','pages/cases.html'],profile:['快速了解我','pages/profile.html'],passport:['旅行护照'],pixel:['切换像素模式'],clear:['清空屏幕'],exit:['关闭终端']
    };
    let cursor=0,draft='';
    const commandHistory=[];
    function print(text,cls='') {
        const line=document.createElement('div');
        line.textContent=text;line.className=cls;
        log.append(line);log.scrollTop=log.scrollHeight;
    }
    function openTerminal(){
        if(!terminal.open)terminal.showModal();
        if(!log.children.length) {
            print('BAYSON ISLAND    /    LOCAL TERMINAL','term-bright');
            print('输入 help 查看命令 · Tab 补全 · ↑ ↓ 历史 · Esc 退出');
            print(Object.keys(commands).join('   '),'term-note');
        }
        field.focus();earn('terminal');
    }
    journal.querySelector('.journal-actions button:last-child').onclick=()=>{journal.close();openTerminal();};
    terminal.querySelector('form').onsubmit=e=>{
        e.preventDefault();
        const key=field.value.trim().toLowerCase();
        field.value='';field.focus();
        if(!key)return;
        commandHistory.push(key);cursor=commandHistory.length;draft='';
        print('$ '+key,'term-bright');
        if(!Object.hasOwn(commands,key))return print('未找到命令，输入 help 查看可用命令。','term-error');
        const route=commands[key][1];
        if(route){
            terminal.close();
            const dest=new URL(route,root);
            if(home && route.startsWith('index.html#'))location.hash=dest.hash;
            else location.href=dest.href;
        }
        if(key==='clear')log.replaceChildren();
        if(key==='exit')terminal.close();
        if(key==='help')print(Object.entries(commands).map(([k,[v]])=>k.padEnd(13)+v).join('\n'));
        if(key==='whoami')print('bayson  ·  陈柏贤\n深圳 / 全栈开发与 AI 应用','term-note');
        if(key==='pixel')print(pixels()?'像素模式已开启':'像素模式已关闭');
        if(key==='passport'){terminal.close();passport();}
    };
    field.onkeydown=e=>{
        if(e.isComposing)return;
        if(e.key==='Tab'&&!e.shiftKey&&field.value){
            const list=Object.keys(commands).filter(c=>c.startsWith(field.value.toLowerCase()));
            if(list.length===1&&list[0]!==field.value){e.preventDefault();field.value=list[0];}
            else if(list.length>1){e.preventDefault();print(list.join('   '),'term-note');}
        }
        if(e.key==='ArrowUp'||e.key==='ArrowDown'){
            e.preventDefault();
            if(cursor===commandHistory.length)draft=field.value;
            cursor=Math.min(commandHistory.length,Math.max(0,cursor+(e.key==='ArrowUp'?-1:1)));
            field.value=commandHistory[cursor]??draft;
        }
    };
    let letters='',sequence=[];
    const classic='ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a';
    document.addEventListener('keydown',e=>{
        if(e.key==='Escape' && !document.querySelector('dialog[open]') && document.documentElement.classList.contains('bitworld'))pixels();
        if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.repeat||e.target.closest('input,textarea,select,[contenteditable],dialog')||document.querySelector('dialog[open]'))return;
        const key=e.key.length===1?e.key.toLowerCase():e.key;
        letters=(letters+key).slice(-6);
        sequence=[...sequence.slice(-9),key];
        if(letters==='bayson'){e.preventDefault();letters='';openTerminal();}
        if(sequence.join(' ')===classic){sequence=[];pixels();}
    });
    const logo=$('.nav-logo');
    let clicks=0,last=0;
    function fly(lap) {
        if(reduced.matches||!logo||(!lap && local('motion')==='off'))return;
        const jet=document.createElement('img');
        jet.src=new URL('images/sky/plane.svg',root);
        jet.alt='';jet.className='bi-flight';document.body.append(jet);
        const rect=logo.getBoundingClientRect();
        const end='translate('+rect.x+'px,'+rect.y+'px)';
        const path=lap?[end,'translate(64vw,6vh) rotate(50deg)','translate(90vw,50vh) rotate(144deg)','translate(55vw,78vh) rotate(225deg)','translate(8vw,54vh) rotate(288deg)',end+' rotate(360deg)']:['translate(-45px,32vh) scale(.5)',end];
        jet.animate(path.map(transform=>({transform})),{duration:lap?2250:520,easing:'ease-in-out'}).finished.then(()=>jet.remove());
    }
    logo?.addEventListener('click',e=>{
        if(!home||e.metaKey||e.ctrlKey)return;
        clicks=Date.now()-last<850?clicks+1:1;last=Date.now();
        if(clicks===3){e.preventDefault();clicks=0;fly(true);earn('flight');}
    });
    try{if(sessionStorage.getItem('bayson.flight')){sessionStorage.removeItem('bayson.flight');fly(false);}}catch{}
    document.addEventListener('click',e=>{
        const link=e.target.closest('a[href]');
        if(link && link.origin===location.origin && link.pathname!==location.pathname && !link.target && !e.ctrlKey && !e.metaKey){
            try{sessionStorage.setItem('bayson.flight','yes');}catch{}
        }
    });
    const foot=document.querySelector('main footer,body>footer,.studio-footer,footer');
    const strip=document.createElement('div');
    strip.className='island-sign';
    strip.innerHTML='<svg viewBox="0 0 166 56" aria-label="bayson 签名" role="img"><path d="M4 35Q39-8 29 10T11 42Q25 20 30 28T15 43Q52 22 47 29C33 24 30 55 48 32Q39 54 62 28C48 56 71 33 72 29Q57 67 49 52C43 45 85 39 88 25Q73 27 85 37T76 39Q112 22 102 30C95 20 83 50 101 38Q105 34 103 28Q105 38 118 26L113 39Q132 17 129 30T158 28M34 49Q97 40 155 46"/></svg><button type="button">旅行护照</button><button type="button">&gt;_ 终端</button>';
    if(foot)foot.before(strip);else document.body.append(strip);
    strip.querySelector('button').onclick=passport;
    strip.querySelector('button:last-child').onclick=openTerminal;
    const page=location.pathname.split('/').pop();
    const reading=page==='AI.html',resting=page==='demo.html';
    const prop=reading
        ? '<path fill="#0c9178" d="M12 37l18 5 18-5v14l-18 6-18-6z"/><path fill="#fff6d8" d="M14 35l16 4 16-4v3l-16 5-16-5z"/><path stroke="#fff3cb" d="M30 43v12"/>'
        : resting
        ? '<path fill="#ffe9be" d="M9 50Q9 40 22 40l8 4 13-4q9 0 9 10v5H9z"/><path stroke="#6b87bf" stroke-width="4" d="M15 53h30"/>'
        : '<path fill="#465e88" d="M10 36h39l-3 17H13z"/><path stroke="#b9e0ff" stroke-width="2.5" d="M10 54h39"/><path fill="#fff" d="M25 43l10-2-5 7-1-3z"/>';
    const mascot=document.createElement('button');
    mascot.type='button';mascot.className='island-pal';
    mascot.setAttribute('aria-label', (reading?'在读书':resting?'在休息':'在写代码')+'的 bayson，摸摸旁边的猫');
    mascot.innerHTML=`<svg viewBox="0 0 91 63" aria-hidden="true">
        <ellipse fill="#739ace" opacity=".22" cx="45" cy="56" rx="44" ry="4"/>
        <path fill="#356fda" d="M7 51q2-19 22-19t24 19z"/>
        <g transform="translate(0 ${resting?7:0})">
        <ellipse cx="29" cy="25" rx="17" ry="14" fill="#ffdab6"/>
        <path fill="#172d4e" d="M12 31L7 19l5 1-4-6 6 1q-1-7 11-8l-3-5 10 4 4-4-1 4q15 1 15 16l-4-2-1 11-5-14q-6 6-13 6l5-7-13 7 1-5z"/>
        <path fill="none" stroke="#172d4e" stroke-width="2" stroke-linecap="round" d="${resting?'M19 27q3 3 6 0m9 0q3 3 6 0':'M22 26v2m15-2v2'}"/>
        <path fill="none" stroke="#e98f71" stroke-width="1.5" d="M17 30h4m17 0h4M27 31q2 3 5 0"/>
        <path stroke="#427fed" stroke-width="5" stroke-linecap="round" d="M12 24v5m35-5v5"/></g>${prop}
        <g class="pal-cat"><path fill="none" stroke="#ec933f" stroke-width="5" stroke-linecap="round" d="M69 52q17 6 17-7"/>
        <path fill="#ffab4f" d="M56 55l3-15-3-13 8 5h6l8-5-3 14 3 14z"/>
        <path stroke="#96522a" d="M64 32l1 3m2-3v4m3-4-1 3"/>
        <path fill="#fff1cd" d="M61 55q6-19 12 0z"/><path stroke="#192746" stroke-width="2" d="M62 38v2m10-2v2m-6 1h2"/></g></svg>`;
    mascot.onclick=()=>{
        if(!reduced.matches)mascot.querySelector('.pal-cat').animate(
            [{transform:'translateY(0)'},{transform:'translateY(-8px)'},{transform:'translateY(0)'}],{duration:390});
        if(stamps.has('cat'))tell('喵，欢迎回来！');else earn('cat');
    };
    strip.prepend(mascot);
    const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){strip.classList.add('signed');io.disconnect();}});
    io.observe(strip);
    document.querySelectorAll('.case-dialog').forEach(dialog=>dialog.addEventListener('toggle',()=>{if(dialog.open)earn('cases');}));
})();
