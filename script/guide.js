// Each tour uses a page only once, leaving its hash free for the page's own controls.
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
        }
    ].map(route => ({
        ...route,
        minutes: route.stops.reduce((sum, stop) => sum + stop[4], 0),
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
    const routeIcons = [compass, icon('m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16'), icon('M12 3v12H3ZM15 6v9h6ZM3 18h18l-3 3H6Z')];
    const storageKey = 'bayson.tour.v1';
    const invite = document.querySelector('#tourInvite');
    const nav = document.querySelector('#navLinks');
    const id = new URL(location.href).searchParams.get('tour');
    let active = routes.find(r => r.id === id);
    const position = active?.stops.findIndex(s => s.url.pathname === location.pathname) ?? -1;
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
            <h2 id="tourTitle">游客导航</h2>
            <button type="button" aria-label="关闭游客导航" id="tourClose" autofocus>${close}</button>
        </div>
        <div class="tour-body">
            <div class="tour-options" role="group" aria-label="选择游览路线">
                ${routes.map((r, i) => `<button type="button" aria-pressed="false">${routeIcons[i]}${r.name}</button>`).join('')}
            </div>
            <p id="tourIntro" role="status"></p>
            <ol id="tourStops" aria-label="游览顺序"></ol>
        </div>
        <div class="tour-foot"></div>`;
    document.body.append(dialog);
    const options = [...dialog.querySelectorAll('.tour-options button')];
    const foot = dialog.querySelector('.tour-foot');
    const stops = dialog.querySelector('#tourStops');
    const intro = dialog.querySelector('#tourIntro');
    const title = dialog.querySelector('#tourTitle');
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
        intro.textContent = route.intro;
        stops.innerHTML = route.stops.map((s, i) => `
            <li><a href="${s.url.href}" ${index === i ? (here ? 'aria-current="step"' : 'class="tour-saved"') : ''}>
                <span class="tour-number">${i + 1}</span>
                <span class="tour-copy"><strong>${s.title}</strong>${index === i ? `<em>${here ? '当前站' : '上次停留'}</em>` : ''}
                    <span>${s.hint}</span></span>
                <span class="tour-time">${s.minutes} 分钟</span>${chevron}
            </a></li>`).join('');
        const start = `<a class="tour-action" href="${route.stops[resume ? index : 0].url.href}">${resume ? '继续第 ' + (index + 1) + ' 站' : '开始游览'} ${arrow}</a>`;
        foot.innerHTML = `<span>${summary(route)}</span>${here ? next(route, position) : start}`;
    }

    function openGuide() {
        preview(active || bookmark()?.route || routes[0]);
        try { dialog.classList.toggle('tour-still', localStorage.getItem('bayson.motion') === 'off'); } catch {}
        dialog.showModal();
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
        history.replaceState(history.state, '', url);
        active = null;
        document.querySelectorAll('.tour-strip').forEach(el => el.remove());
    }
    function finish() {
        if (bookmark()?.route === active) {
            try { localStorage.removeItem(storageKey); } catch {}
        }
        const name = active.name;
        leave();
        dialog.classList.add('tour-ended');
        title.textContent = '抵达终点';
        intro.textContent = '「' + name + '」到站了。谢谢你来岛上玩，下次见！';
        foot.innerHTML = '<button type="button">换条路线</button><a href="../index.html" class="tour-action">回到首页 ' + arrow + '</a>';
        foot.querySelector('button').onclick = () => { preview(routes[0]); options[0].focus(); };
        if (!dialog.open) dialog.showModal();
        closeButton.focus();
        dialog.scrollTop = 0;
    }
    foot.onclick = e => { if (e.target.closest('[data-finish]')) finish(); };

    if (active) {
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
        main.before(panel);
        const tail = panel.cloneNode(true);
        tail.classList.add('tour-tail');
        tail.setAttribute('aria-label', '继续游览');
        tail.querySelector('.tour-tip').textContent = active.name + ' · ' + stop.title;
        main.after(tail);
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
    remember();
    renderInvite();
    window.addEventListener('pageshow', event => {
        if (event.persisted) { remember(); renderInvite(); }
    });
    window.addEventListener('storage', e => { if (!e.key || e.key === storageKey) renderInvite(); });
    function openFromLink() {
        if (invite && location.hash === '#tour' && !dialog.open) openGuide();
    }
    window.addEventListener('hashchange', openFromLink);
    openFromLink();
})();
