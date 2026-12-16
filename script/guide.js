// A stop can target a whole page or one specific activity inside it.
(() => {
    const routes = [
        {
            id: 'first', name: '初次来访',
            intro: '先认识我，再跟着一笔跨境订单看看系统是怎么做的。',
            stops: [
                ['profile.html', '认识我', '快速了解我', '一分钟了解我的背景和七个项目。', 1],
                ['demo.html', '看作品', '项目演示', '翻到 ERP 的第 4 张截图，看看平台账单。', 2],
                ['cases.html#projErp', '试运行', '项目模拟器', '改一下退款金额，再运行核算，对比结算净额。', 2],
                ['journal.html#erp', '读复盘', '核算系统复盘', '核算从 30 分钟缩到 3.5 分钟，改了哪里？', 2],
                ['now.html', '看近况', '此刻 · Now', '最后，看看我最近在忙什么。', 1]
            ]
        },
        {
            id: 'tech', name: '技术探访',
            intro: '从一次 AI 检索开始，拆开知识库，再带走能用在自己项目里的工具。',
            stops: [
                ['cases.html#projAssistant', '试检索', 'AI 助手模拟器', '输入「核算退款」，试试不同的上下文预算。', 2],
                ['semantic-space.html', '拆小屋', '内容小屋', '选一个预设问题，观察命中的片段怎样点亮展台。', 3],
                ['journal.html#house', '读原理', '内容小屋搭建手记', '看看 83 个片段怎样装进一间能拆开的房子。', 3],
                ['AI.html', '查笔记', '知识手册', '挑一条适合自己的代理规则，收藏起来。', 2],
                ['tool.html', '用工具', '开发工具箱', '挑个用得上的工具，比如 JSON 格式化。', 2]
            ]
        },
        {
            id: 'roam', name: '小岛漫游',
            intro: '想轻松逛逛？从窗边的书桌出发，穿过星图，最后到海上吹吹风。',
            stops: [
                ['room.html', '进房间', '海湾工作室', '点点窗户换个光线，再跟桌边的橘子打声招呼。', 2],
                ['journal.html#map/42', '连星图', '知识图谱', '挑一颗星，看看它和哪些文章、笔记相连。', 2],
                ['semantic-space.html', '拆小屋', '内容小屋', '换个视角，拆开屋顶，看看里面藏着哪些展台。', 2],
                ['islands.html', '去航海', '知识群岛', '选一座岛靠岸，再试试夜航，留意水面上的漂流瓶。', 3]
            ]
        },
        {
            id:'hire', name:'招聘官专线',
            intro:'用三分钟看完三个代表项目、工程能力和工作经历，最后可保存简历。',
            stops:[
                ['profile.html#intro','背景','个人定位','全栈开发与 AI 应用，先了解我的工程方向。',30],
                ['profile.html#workSamples','项目','代表项目','看跨境 ERP、AI 视频、智能家居三个项目。',60],
                ['profile.html#tree','能力','工程能力','点选技术，查看它对应的项目和笔记。',40],
                ['profile.html#roles','经历','工作经历','从近期经历了解交付范围与项目成果。',30],
                ['profile.html#connect','联系','简历与联系','保存 PDF 或通过 GitHub 找到我。',20]
            ]
        }
    ].map(route => ({
        ...route,
        minutes: route.stops.reduce((sum, stop) => sum + stop[4], 0)/(route.id==='hire'?60:1),
        stops: route.stops.map(([file, short, title, hint, minutes]) => {
            const url = new URL('../pages/' + file, document.currentScript.src);
            url.searchParams.set('tour', route.id);
            return {url, short, title, hint, minutes};
        })
    }));

    const icon = d => `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
    const compass = icon('M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.6 7.4l-3.1 6.1-6.1 3.1 3.1-6.1Z');
    const arrow = icon('M4 12h16m-6-6 6 6-6 6');
    const close = icon('M6 6l12 12M6 18 18 6');
    const chevron = icon('m9 6 6 6-6 6');
    const routeIcons = [compass, icon('m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16'), icon('M12 3v12H3ZM15 6v9h6ZM3 18h18l-3 3H6Z'),icon('M3 7h18v13H3zM8 7V4h8v3M3 12h18M12 11v3')];
    const storageKey = 'bayson.tour.v1';
    const invite = document.querySelector('#tourInvite');
    const nav = document.querySelector('#navLinks');
    const id = new URL(location.href).searchParams.get('tour');
    let active = routes.find(r => r.id === id);
    const params = new URL(location.href).searchParams;
    const leg = Number(params.get('leg'));
    const page = () => location.pathname.replace(/essay-[a-z]+\.html$/, 'journal.html');
    const activity = () => location.hash.split('/')[0] || (document.body.dataset.post ? '#'+document.body.dataset.post : '');
    function locate() {
        if(!active)return -1;
        if(params.has('leg')&&Number.isInteger(leg)&&active.stops[leg])return leg;
        const exact = active.stops.findIndex(s => s.url.pathname === page() && s.url.hash === activity());
        return exact>=0 ? exact : active.stops.findIndex(s => s.url.pathname === page());
    }
    let position=locate();
    if (position < 0) active = null;
    if (!nav && !active) return;

    // Only write a bookmark on arrival. Previewing a different route changes nothing.
    function bookmark() {
        try {
            const {id, index} = JSON.parse(localStorage.getItem(storageKey)) || {};
            const route = routes.find(r => r.id === id);
            if (Number.isInteger(index) && route?.stops[index]) return {route, index};
        } catch { /* Navigation still works when storage is blocked. */ }
        return null;
    }
    function remember() {
        if (!active) return;
        try { localStorage.setItem(storageKey, JSON.stringify({id: active.id, index: position})); } catch {}
    }
    const summary = r => r.stops.length + ' 站 · 约 ' + r.minutes + ' 分钟';
    const dialog = document.createElement('dialog');
    dialog.id = 'tourGuide';
    dialog.setAttribute('aria-labelledby', 'tourTitle');
    dialog.innerHTML = `
        <div class="tour-head">
            <div>BAYSON ISLAND</div>
            <h2 id="tourTitle"><span>游客导航</span></h2>
            <button type="button" aria-label="关闭游客导航" id="tourClose" autofocus>${close}</button>
        </div>
        <div class="tour-body">
            <div class="tour-options" role="group" aria-label="选择游览路线">
                ${routes.map((r, i) => `<button type="button" aria-pressed="false">${routeIcons[i]}${r.name}</button>`).join('')}
            </div>
            <p id="tourIntro" role="status"></p>
            <ol id="tourStops" aria-label="游览顺序"></ol>
        </div>
        <div class="tour-foot"></div><div class="tour-extras"><button type="button" id="tourWorld">岛屿地图 ↗</button><button type="button" id="tourPocket">居民证与纪念册 ↗</button></div>`;
    document.body.append(dialog);
    const options = [...dialog.querySelectorAll('.tour-options button')];
    const foot = dialog.querySelector('.tour-foot');
    const stops = dialog.querySelector('#tourStops');
    const intro = dialog.querySelector('#tourIntro');
    const title = dialog.querySelector('#tourTitle span');
    const closeButton = dialog.querySelector('#tourClose');
    const toggle = document.querySelector('#navToggle');

    function next(route, i) {
        const target = route.stops[i + 1];
        return target
            ? `<a class="tour-action" href="${target.url.href}">下一站 · ${target.title}${arrow}</a>`
            : `<button class="tour-action" type="button" data-finish>结束游览 ${arrow}</button>`;
    }
    function preview(route) {
        const saved = bookmark();
        const here = active === route;
        const resume = !here && saved?.route === route;
        const index = here ? position : resume ? saved.index : -1;
        title.textContent = '游客导航';
        dialog.classList.remove('tour-ended');
        options.forEach((button, i) => button.setAttribute('aria-pressed', String(routes[i] === route)));
        intro.textContent = '橘子 · '+(here ? route.stops[position].hint : route.intro);
        stops.innerHTML = route.stops.map((s, i) => `
            <li><a href="${s.url.href}" ${index === i ? (here ? 'aria-current="step"' : 'class="tour-saved"') : ''}>
                <span class="tour-number">${i + 1}</span>
                <span class="tour-copy"><strong>${s.title}</strong>${index === i ? `<em>${here ? '当前站' : '上次停留'}</em>` : ''}
                    <span>${s.hint}</span></span>
                <span class="tour-time">${s.minutes} ${route.id==='hire'?'秒':'分钟'}</span>${chevron}
            </a></li>`).join('');
        const start = `<a class="tour-action" href="${route.stops[resume ? index : 0].url.href}">${resume ? '继续第 ' + (index + 1) + ' 站' : '开始游览'} ${arrow}</a>`;
        const previous = here && position>0 ? `<a class="tour-previous" href="${route.stops[position-1].url.href}">← 上一站</a>` : '';
        foot.innerHTML = `${previous||'<span>'+summary(route)+'</span>'}${here ? next(route, position) : start}`;
    }

    function openGuide() {
        preview(active || bookmark()?.route || routes[0]);
        try { dialog.classList.toggle('tour-still', localStorage.getItem('bayson.motion') === 'off'); } catch {}
        if(!dialog.open)dialog.showModal();
        dialog.scrollTop = 0;
    }
    options.forEach((button, i) => button.onclick = () => preview(routes[i]));
    closeButton.onclick = () => dialog.close();
    dialog.addEventListener('click', e => {
        if (e.target === dialog) {
            const box = dialog.getBoundingClientRect();
            if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
        }
        if (e.target.closest('a') && !e.ctrlKey && !e.metaKey && !e.shiftKey) dialog.close();
    });
    dialog.addEventListener('close', () => {
        if (invite && location.hash === '#tour') history.replaceState(history.state, '', location.pathname + location.search);
        if (toggle?.offsetWidth && (document.activeElement === document.body || nav.contains(document.activeElement))) {
            toggle.focus({preventScroll: true});
        }
    });

    if (nav) {
        const button = document.createElement('button');
        button.type = 'button';
        button.id = 'tourOpen';
        button.setAttribute('aria-haspopup', 'dialog');
        button.innerHTML = compass + '游客导航';
        button.onclick = () => {
            // The mobile menu collapses as soon as focus moves into the dialog.
            if (toggle?.offsetWidth) toggle.focus({preventScroll: true});
            openGuide();
        };
        nav.append(button);
    }

    function renderInvite() {
        if (!invite) return;
        const saved = bookmark();
        const route = saved?.route || routes[0];
        const caption = invite.querySelector('.tour-invite-title');
        caption.querySelector('strong').textContent = saved ? '上次逛到第 ' + (saved.index + 1) + ' 站' : '第一次来？跟我逛逛';
        caption.querySelector('span').textContent = saved ? route.name + ' · ' + route.stops[saved.index].title : '推荐路线 · ' + summary(route);
        invite.querySelector('ol').innerHTML = route.stops.map((s, i) =>
            `<li><a href="${s.url.href}" ${saved?.index === i ? 'class="tour-saved"' : ''}>${s.short}</a></li>`
        ).join('');
        const trigger = invite.querySelector('.tour-action');
        trigger.setAttribute('href', '#tour');
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.innerHTML = (saved ? '继续游览' : '选择路线') + arrow;
        trigger.onclick = event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            openGuide();
        };
    }

    function leave() {
        const url = new URL(location.href);
        url.searchParams.delete('tour');
        url.searchParams.delete('leg');
        document.body.classList.remove('hire-trip');
        history.replaceState(history.state, '', url);
        active = null;
        float.hidden=true;
        document.querySelectorAll('.tour-strip').forEach(el => el.remove());
    }
    function finish() {
        if (bookmark()?.route === active) {
            try { localStorage.removeItem(storageKey); } catch {}
        }
        const name = active.name;
        window.Isle?.complete(active.id,name);
        leave();
        dialog.classList.add('tour-ended');
        title.textContent = '抵达终点';
        intro.textContent = '「' + name + '」到站了。谢谢你来岛上玩，下次见！';
        foot.innerHTML = '<button type="button">换条路线</button><a href="../index.html" class="tour-action">回到首页 ' + arrow + '</a>';
        const ticket=document.createElement('button');
        ticket.textContent='下载纪念票';
        ticket.onclick=()=>window.Isle?.ticket(name);
        foot.prepend(ticket);
        foot.querySelectorAll('button')[1].onclick = () => { preview(routes[0]); options[0].focus(); };
        if (!dialog.open) dialog.showModal();
        closeButton.focus();
        dialog.scrollTop = 0;
    }
    foot.onclick = e => { if (e.target.closest('[data-finish]')) finish(); };

    function showStop() {
        if(!active)return;
        document.querySelectorAll('.tour-strip').forEach(n=>n.remove());
        position=locate();
        if(position<0)return;
        const stop = active.stops[position];
        const main = document.querySelector('main');
        const panel = document.createElement('nav');
        panel.className = 'tour-strip';
        panel.setAttribute('aria-label', '当前游览路线');
        panel.innerHTML = `<div>
            <button class="tour-position" type="button" aria-label="查看游览路线，第 ${position+1} 站，共 ${active.stops.length} 站" aria-haspopup="dialog">
                ${compass} ${position + 1} / ${active.stops.length}
            </button>
            <span class="tour-tip"><b>${stop.title}</b> ${stop.hint}</span>
            ${next(active, position)}
            <button class="tour-exit" type="button" aria-label="退出导览" title="退出导览">${close}</button>
        </div>`;
        const hire=active.id==='hire' && page()===stop.url.pathname;
        document.body.classList.toggle('hire-trip',hire);
        if(document.querySelector('#projects'))document.querySelector('#tourInvite').before(panel);
        else main.before(panel);
        const away=stop.url.pathname!==page() || (stop.url.hash && activity()!==stop.url.hash);
        if(away){
            const tip=panel.querySelector('.tour-tip');
            tip.textContent='自由探索中 · ';
            const back=document.createElement('a');
            back.href=stop.url.href;back.textContent='返回「'+stop.title+'」';back.className='tour-back';
            tip.append(back);
        }
        if(hire && !away)requestAnimationFrame(()=>document.querySelector(stop.url.hash)?.scrollIntoView({behavior:'instant'}));
        const tail = panel.cloneNode(true);
        tail.classList.add('tour-tail');
        tail.setAttribute('aria-label', '继续游览');
        if(!away)tail.querySelector('.tour-tip').textContent = active.name + ' · ' + stop.title;
        main.after(tail);
        if(hire){
            const projects=document.querySelector('.bio-grid');
            if(!document.querySelector('#moreHire')){
                const more=document.createElement('button');
                more.id='moreHire';more.className='bay-btn';more.textContent='再看另外 4 个项目';
                more.onclick=()=>{projects.classList.toggle('all-projects');more.textContent=projects.classList.contains('all-projects')?'仅看代表项目':'再看另外 4 个项目'};
                projects.after(more);
            }
        }
        for (const strip of [panel, tail]) {
            strip.querySelector('.tour-position').onclick = openGuide;
            strip.querySelector('.tour-exit').onclick = () => {
                leave();
                const target = toggle?.offsetWidth ? toggle : document.querySelector('#tourOpen') || main;
                if (target === main) target.tabIndex = -1;
                target.focus({preventScroll:true});
            };
            const end = strip.querySelector('[data-finish]');
            if (end) end.onclick = finish;
        }
    }
    showStop();
    remember();
    renderInvite();
    document.addEventListener('click', e=>{
        const a=e.target.closest('a[href]');
        if(!active||!a||a.target||a.hasAttribute('download')||a.closest('.tour-strip,#tourGuide,#tourInvite')||e.defaultPrevented)return;
        const u=new URL(a.href);
        if(u.origin!==location.origin||!/(?:^|\/)(?:index|profile|room|demo|cases|journal|essay-[a-z]+|semantic-space|AI|tool|islands|now)\.html$/.test(u.pathname))return;
        if(a.getAttribute('href').startsWith('#')||(u.pathname===location.pathname&&u.search===location.search))return;
        u.searchParams.set('tour',active.id);
        u.searchParams.set('leg',position);
        a.href=u.href;
    },true);
    addEventListener('hashchange',()=>{if(active){showStop();remember()}});
    document.querySelector('#tourWorld').onclick=()=>{dialog.close();window.Isle?.open('world')};
    document.querySelector('#tourPocket').onclick=()=>{dialog.close();window.Isle?.open('book')};
    const float=document.createElement('button');
    float.id='tourMini';float.type='button';float.hidden=true;float.innerHTML=compass;float.setAttribute('aria-label','打开当前游览路线');
    float.onclick=openGuide;document.body.append(float);
    function mini(){
        float.hidden=!active||scrollY<300||innerWidth>760||document.body.classList.contains('hire-trip');
    }
    addEventListener('scroll',mini,{passive:true});
    addEventListener('resize',mini);
    window.addEventListener('pageshow', event => {
        if (event.persisted) { remember(); renderInvite(); }
    });
    window.addEventListener('storage', e => { if (!e.key || e.key === storageKey) renderInvite(); });
    function openFromLink() {
        if (invite && location.hash === '#tour' && !dialog.open) openGuide();
    }
    window.addEventListener('hashchange', openFromLink);
    window.openTour=(key)=>{
        openGuide();
        const route=routes.find(r=>r.id===key);
        if(route)preview(route);
    };
    openFromLink();
})();
