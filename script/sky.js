// Public navigation and on-demand, same-origin search. No index to rebuild.
(() => {
    const nav = document.querySelector('#siteNav');
    const home = !!document.querySelector('#projects');
    const links = [...document.querySelectorAll('.nav-links a')];
    const groups = [...document.querySelectorAll('#siteNav details')];
    const toggle = document.querySelector('#navToggle');
    const theme = document.querySelector('#themeSwitch');
    const search = document.querySelector('#siteSearch');
    const input = search.querySelector('input');
    const hits = document.querySelector('#searchHits');
    const status = document.querySelector('#searchStatus');
    const trigger = document.querySelector('#openSearch');
    const base = new URL(home ? './' : '../', location.href);

    function setTheme(dark) {
        document.documentElement.classList.toggle('night', dark);
        theme.setAttribute('aria-label', dark ? '切换至浅色模式' : '切换至深色模式');
    }
    if (theme) try { setTheme(localStorage.getItem('bayson.theme') === 'dark'); } catch {}
    theme?.addEventListener('click', () => {
        const dark = !document.documentElement.classList.contains('night');
        setTheme(dark);
        try { localStorage.setItem('bayson.theme', dark ? 'dark' : 'light'); } catch {}
    });

    function closeMenus() {
        if(!nav)return;
        nav.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', '展开菜单');
        groups.forEach(group => group.open = false);
    }
    groups.forEach(group => group.addEventListener('toggle', () => {
        if (group.open) groups.forEach(other => { if (other !== group) other.open = false; });
    }));
    toggle?.addEventListener('click', () => {
        if (nav.classList.contains('menu-open')) return closeMenus();
        nav.classList.add('menu-open');
        links[0].focus({preventScroll:true});
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', '收起菜单');
    });
    document.addEventListener('click', event => {
        if (!nav||!nav.contains(event.target) || event.target.closest('a')) closeMenus();
        else if (!event.target.closest('details')) groups.forEach(group => group.open = false);
    });
    nav?.addEventListener('focusout', event => {
        if (event.relatedTarget && !nav.contains(event.relatedTarget)) closeMenus();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            const active = groups.find(group => group.open);
            if (active) {
                active.open = false;
                active.querySelector('summary').focus();
            } else if (nav?.classList.contains('menu-open')) {
                closeMenus();
                toggle.focus();
            }
        }
    });
    if (home) {
        const items = links.filter(a => a.hash && a.pathname === location.pathname).map(a => [a, document.querySelector(a.hash)]).filter(([,section]) => section);
        const progress = document.querySelector('#scrollProgress');
        let last;
        function track() {
            const max = document.documentElement.scrollHeight - innerHeight;
            progress.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
            nav.classList.toggle('scrolled', scrollY > 12);
            const current = items.filter(([,section]) => section.getBoundingClientRect().top <= 130).at(-1)?.[0];
            const active = scrollY >= max - 3 ? items.at(-1)[0] : current;
            if (active !== last) {
                last?.removeAttribute('aria-current');
                active?.setAttribute('aria-current', 'location');
                last = active;
            }
        }
        addEventListener('scroll', track, {passive:true});
        new ResizeObserver(track).observe(document.body);
        track();
    } else {
        links.find(link => link.pathname === location.pathname && (!link.hash || link.hash === location.hash))?.setAttribute('aria-current','page');
    }

    const entries = [];
    const files = ['index.html','pages/AI.html','pages/tool.html'];
    function index(doc, file) {
        const add = (label, kind, hash, text) => {
            const url = new URL(file, base);
            if (doc === document) url.pathname = location.pathname;
            url.hash = hash;
            entries.push({label, kind, url, text: [label,kind,text].join(' ').toLowerCase()});
        };
        doc.querySelectorAll('.project-card').forEach(el => add(el.querySelector('h3').textContent.trim(), '项目', el.id, el.textContent));
        doc.querySelectorAll('.practice-card').forEach(el => add(el.querySelector('h3').textContent, '实践笔记', el.getAttribute('href'), el.textContent));
        doc.querySelectorAll('section.section').forEach(el => add(el.id === 'contact' ? '联系我' : el.querySelector('h2').textContent.trim(),'栏目', el.id, el.id));
        doc.querySelectorAll('.knowledge-card').forEach(el => add(el.querySelector('h3').textContent,'知识手册',el.id,el.textContent));
        doc.querySelectorAll('.tool-card').forEach(el => add(el.querySelector('h2').textContent,'小工具',el.id,el.querySelector('.tool-panel-heading').textContent));
    }
    const local = home ? files[0] : files.find(file => location.pathname.endsWith('/'+file));
    index(document, local || 'pages/demo.html');
    links.filter(a => !a.hash || a.hash === "#map" || a.hash === "#tree").forEach(a => entries.push({label:a.textContent, kind:'探索', url:a.href, text:a.textContent.toLowerCase()}));
    const stories=window.IslandPosts||[];
    stories.forEach(p=>entries.push({label:p.title,kind:'技术专栏',url:new URL('pages/essay-'+p.id+'.html',base),text:['技术专栏',p.title,p.category,p.lead,...p.parts.flat()].join(' ').toLowerCase()}));
    const quick=[
        ['游客导航','index.html#tour','初次来访 技术探访 小岛漫游 招聘官专线 导览 继续游览 路线'],
        ['岛屿地图','index.html#world','地图 世界 航线 码头'],
        ['旅行纪念册','index.html#book','成就 橘猫日记 居民证 壁纸'],
        ['本机数据','index.html#storage','数据备份 恢复 安装 离线'],
        ['成长时间轴','index.html#journey','技术成长 经历 年份'],
        ['技术文章归档','pages/journal.html','RSS 收藏 阅读历史 订阅'],
        ['简历与联系','pages/profile.html#connect','PDF 简历 下载 招聘官'],
        ['内容小屋 · 语义检索','pages/semantic-space.html','智能实验室 Three.js 片段'],
        ['知识群岛 · 航海','pages/islands.html','漂流瓶 航海志'],
        ['时光邮局','pages/islands.html#mail','未来 信件'],
        ['3D 工作室 · 接信游戏','pages/room.html#game','橘猫 工作室'],
        ['此刻更新','pages/now.html','最近 近况 动态']
    ];
    for(const [label,path,words] of quick)entries.push({label,kind:'直达',url:new URL(path,base),text:(label+' '+words).toLowerCase()});
    const experiments=['跨境 ERP','AI 视频','智能家居','材料分析','AI 助手','商品上架','业务协作'];
    ['Erp','Video','Guimi','Battery','Assistant','AutoListing','Insurance'].forEach((name,i)=>{
        const label=experiments[i]+' · 模拟器';
        entries.push({label,kind:'实验室',url:new URL('pages/cases.html#proj'+name,base),text:(label+' 项目实验室 '+['核算退款','队列','语音控制','权重','核算退款 检索','渠道','保险 角色'][i]).toLowerCase()});
    });
    let loading = false;
    const missing = new Set(files.filter(file => file !== local));
    async function loadIndex() {
        if (loading || !missing.size || location.protocol === 'file:') return;
        loading = true;
        await Promise.all([...missing].map(async file => {
            try {
                const response = await fetch(new URL(file,base));
                if (!response.ok) return;
                const template = document.createElement('template');
                template.innerHTML = await response.text();
                index(template.content, file);
                missing.delete(file);
            } catch { /* keep current page searchable offline */ }
        }));
        loading = false;
        render();
    }
    function render() {
        const query = input.value.trim().toLowerCase().replace(/^[>＞]/,'').trim();
        const terms = query.split(/\s+/);
        const list = query ? entries.filter(item => terms.every(term => item.text.includes(term)))
            .sort((a,b) => Number(b.label.toLowerCase().includes(query))-Number(a.label.toLowerCase().includes(query))) :
            entries.filter(item => item.kind === '直达' || item.kind === '探索' || item.kind === '项目');
        status.textContent = (query ? (list.length ? '找到 '+list.length+' 项' : '没有找到匹配内容，试试其他关键词') : '快速访问') +
            (loading ? ' · 正在读取其他页面' : missing.size ? ' · 部分页面未加载' : '');
        hits.replaceChildren(...list.map(item => {
            const link = document.createElement('a');
            const kind = document.createElement('small');
            kind.textContent = item.kind;
            link.href = item.url;
            link.append(kind, item.label);
            link.addEventListener('click', e => {
                search.close();
                if(item.kind==='直达'&&!e.ctrlKey&&!e.metaKey){
                    if(link.hash==='#tour'&&window.openTour){e.preventDefault();window.openTour()}
                    if(['#book','#storage','#world'].includes(link.hash)&&window.Isle){e.preventDefault();Isle.open(link.hash.slice(1))}
                }
            });
            return link;
        }));
    }
    function open() {
        closeMenus();
        search.showModal();
        input.value = '';
        input.focus();
        loadIndex();
        render();
    }
    if(!nav)window.openIslandSearch=open;
    trigger?.addEventListener('click', open);
    search.querySelector('button').addEventListener('click', () => search.close());
    search.addEventListener('click', e => { if (e.target === search) search.close(); });
    input.addEventListener('input',render);
    search.addEventListener('keydown', e => {
        if (e.key === 'Enter' && e.target === input) hits.firstChild?.click();
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (e.target === input) (e.key === 'ArrowDown' ? hits.firstChild : hits.lastChild)?.focus();
            else (e.key === 'ArrowDown' ? e.target.nextElementSibling || input : e.target.previousElementSibling || input).focus();
        }
    });
    document.addEventListener('keydown', e => {
        const slash=e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,select,[contenteditable]');
        if (!e.isComposing && (slash||((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) && !document.querySelector('dialog[open]')) {
            e.preventDefault();
            open();
        }
    });
})();
