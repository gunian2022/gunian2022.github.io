const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
// ========== 工作经历展开与全屏阅读 ==========
function syncExpButtons(box, expanded) {
    const detail = box.querySelector('.exp-box-detail');
    box.querySelectorAll('.exp-box-toggle').forEach(button => {
        button.type = 'button';
        button.setAttribute('aria-expanded', String(expanded));
        if (detail?.id) button.setAttribute('aria-controls', detail.id);
        button.innerHTML = '<span class="toggle-icon" aria-hidden="true">' + (expanded ? '▲' : '▼') + '</span> ' + (expanded ? '收起详情' : '展开详情');
    });
}
document.querySelectorAll('.career-card .exp-box').forEach(box => syncExpButtons(box, false));
function toggleExpBox(boxId) {
    const box = document.getElementById(boxId);
    const detail = box?.querySelector('.exp-box-detail');
    if (!detail) return;
    const expanded = !detail.classList.contains('expanded');
    const focusWasInDetail = detail.contains(document.activeElement);
    detail.classList.toggle('expanded', expanded);
    detail.hidden = !expanded;
    syncExpButtons(box, expanded);
    if (!expanded) {
        if (focusWasInDetail) box.querySelector('.exp-box-toggle')?.focus({ preventScroll: true });
        box.closest('.career-card')?.scrollIntoView({ behavior: motionPreference.matches ? 'instant' : 'smooth', block: 'start' });
    }
}
const expFullscreenModalEl = document.getElementById('expFullscreenModal');
let experienceOpener = null;
let experiencePreviousOverflow = '';
function openExpFullscreen(boxId) {
    const box = document.getElementById(boxId);
    const detailInner = box?.querySelector('.exp-box-detail-inner');
    if (!detailInner || !expFullscreenModalEl || typeof expFullscreenModalEl.showModal !== 'function' || expFullscreenModalEl.open) return;
    const item = box.closest('.experience-item');
    const body = document.getElementById('expFullscreenBody');
    document.getElementById('expFullscreenTitle').textContent = item.querySelector('.exp-title').textContent + ' — ' + item.querySelector('.exp-company').textContent;
    body.replaceChildren(...Array.from(detailInner.childNodes, node => node.cloneNode(true)));
    experienceOpener = document.activeElement;
    experiencePreviousOverflow = document.body.style.overflow;
    expFullscreenModalEl.showModal();
    document.body.classList.add('exp-fullscreen-open');
    document.body.style.overflow = 'hidden';
    body.scrollTop = 0;
    expFullscreenModalEl.querySelector('.exp-fullscreen-close').focus({ preventScroll: true });
}
function closeExpFullscreen() {
    if (expFullscreenModalEl?.open) expFullscreenModalEl.close();
}
expFullscreenModalEl?.addEventListener('close', () => {
    document.body.classList.remove('exp-fullscreen-open');
    document.body.style.overflow = experiencePreviousOverflow;
    if (experienceOpener?.isConnected) experienceOpener.focus({ preventScroll: true });
    experienceOpener = null;
});

// ========== ERP 项目截图大图查看 ==========
const erpImageDialog = document.getElementById('erpImageDialog');
const erpImageTrigger = document.querySelector('.project-image-trigger[aria-controls="erpImageDialog"]');
const erpImageClose = erpImageDialog?.querySelector('.project-image-close');

if (erpImageDialog && erpImageTrigger && erpImageClose && typeof erpImageDialog.showModal === 'function') {
    let erpImageOpener = null;

    erpImageTrigger.addEventListener('click', () => {
        erpImageOpener = erpImageTrigger;
        erpImageDialog.showModal();
        erpImageClose.focus({ preventScroll: true });
    });

    erpImageClose.addEventListener('click', () => erpImageDialog.close());

    // 点击原生 dialog 的遮罩区域关闭；点击图片或内容区不会关闭。
    erpImageDialog.addEventListener('click', event => {
        if (event.target === erpImageDialog) erpImageDialog.close();
    });

    // 原生 Esc 取消事件会关闭 dialog，再把焦点交还给触发按钮。
    erpImageDialog.addEventListener('close', () => {
        if (erpImageOpener?.isConnected) erpImageOpener.focus({ preventScroll: true });
        erpImageOpener = null;
    });
}

// 关于我：手动切换，支持方向键与 Home / End。
const labTabList = document.querySelector('.lab-flow[role="tablist"]');
if (labTabList) {
    const tabs = Array.from(labTabList.querySelectorAll('[role="tab"]'));
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    const links = labTabList.querySelectorAll('.lab-flow-link');
    function selectLabTab(index, moveFocus = false) {
        tabs.forEach((tab, i) => {
            const selected = i === index;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            tab.classList.toggle('lab-flow-node-active', selected);
            panels[i].hidden = !selected;
        });
        links.forEach((link, i) => link.classList.toggle('is-complete', i < index));
        if (moveFocus) tabs[index].focus();
    }
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selectLabTab(index));
        tab.addEventListener('keydown', event => {
            let next;
            if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = tabs.length - 1;
            if (next === undefined) return;
            event.preventDefault();
            selectLabTab(next, true);
        });
    });
    selectLabTab(1);
    document.querySelector('.lab-stories').classList.add('is-interactive');
    labTabList.hidden = false;
}

// 复制仅在访客点击时执行；失败时展示可手动复制的地址。
const copyGithubButton = document.getElementById('copyGithub');
const contactCopyStatus = document.getElementById('contactCopyStatus');
if (copyGithubButton && contactCopyStatus) {
    const githubAddress = 'https://github.com/gunian2022';
    let copying = false;
    copyGithubButton.hidden = false;
    copyGithubButton.addEventListener('click', async () => {
        if (copying) return;
        copying = true;
        try {
            if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
            await navigator.clipboard.writeText(githubAddress);
            contactCopyStatus.textContent = 'GitHub 地址已复制。';
            document.querySelector('.contact-copy-manual')?.remove();
        } catch {
            let manualAddress = document.querySelector('.contact-copy-manual');
            if (!manualAddress) {
                manualAddress = document.createElement('input');
                manualAddress.className = 'contact-copy-manual';
                manualAddress.type = 'text';
                manualAddress.readOnly = true;
                manualAddress.value = githubAddress;
                manualAddress.setAttribute('aria-label', '请手动复制 GitHub 地址');
                contactCopyStatus.after(manualAddress);
            }
            contactCopyStatus.textContent = '请手动复制下方已选中的地址。';
            manualAddress.focus({ preventScroll: true });
            manualAddress.select();
        } finally {
            copying = false;
        }
    });
}

// Keep the original project anchors shareable, including links from the demo gallery.
const cards = [...document.querySelectorAll('.project-card')];
const filters = [...document.querySelectorAll('.project-filter')];
const more = document.querySelector('.more-projects');
let filter = 'featured';
function showProjects() {
    const expanded = filter === 'all';
    const shown = filter === 'featured' ? cards.slice(0,3)
        : cards.filter(card => expanded || card.dataset.categories.split(' ').includes(filter));
    cards.forEach(card => card.hidden = !shown.includes(card));
    filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.projectFilter === filter));
    more.hidden = !['featured','all'].includes(filter) || cards.length <= 3;
    more.textContent = expanded ? '收起项目 ↑' : '查看全部 ' + cards.length + ' 个项目 ↓';
    more.setAttribute('aria-expanded', expanded);
    document.getElementById('filterStatus').textContent = '当前展示 ' + shown.length + ' 个项目';
}
filters.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.projectFilter;
    showProjects();
}));
more.addEventListener('click', () => {
    filter = filter === 'all' ? 'featured' : 'all';
    showProjects();
    if (filter === 'all') cards[3].querySelector('a').focus({preventScroll:true});
    else document.getElementById('projects').scrollIntoView();
});
function openProject() {
    const target = cards.find(card => '#' + card.id === location.hash);
    for (const card of cards) {
        const dialog = card.querySelector('dialog');
        if (card !== target && dialog.open) dialog.close();
    }
    if (!target) return;
    if (target.hidden) {
        filter = 'all';
        showProjects();
    }
    const dialog = target.querySelector('dialog');
    if (!dialog.open) {
        target.scrollIntoView({block:'center',behavior:'instant'});
        dialog.showModal();
        dialog.scrollTop = 0;
    }
}
for (const card of cards) {
    const dialog = card.querySelector('dialog');
    dialog.querySelector('.case-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
        if (location.hash === '#' + card.id) {
            history.replaceState(null,'',location.pathname + location.search + '#projects');
            card.querySelector('a').focus({preventScroll:true});
        }
    });
}
showProjects();
addEventListener('hashchange', openProject);
openProject();

const egg = document.querySelector('#eggModal');
const select = document.querySelector('#eggSelect');
const routes = {life:'life-guide',work:'work',design:'frontend-style',troubleshooting:'troubleshooting',docs:'doc-templates',snippets:'snippets'};
const eggMessage = document.querySelector('#eggMsg');
const places = document.querySelector('.egg-places');
const placeNames = ['人生指南','工作经验','前端设计规范库','问题排查','文档模板','命令与代码片段'];
const placeIcons = [
    'M12 20C9 17 6 17 2 17V4c4 0 7 0 10 3 3-3 6-3 10-3v13c-4 0-7 0-10 3Zm0 0V7',
    'M3 7h18v13H3zM9 7V4h6v3M3 12h18m-9-1v3',
    'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
    'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M6 11h2l2-4 2 6 2-3',
    'M5 3h10l4 5v13H5z M14 3v6h5 M9 12h6m-6 4h6',
    'M7 7l-5 5 5 5m10-10 5 5-5 5m-3-14-4 18'
];
Object.keys(routes).forEach((key,index) => {
    const link = document.createElement('a');
    link.href = 'pages/'+routes[key]+'.html?requirePassword=1';
    link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+placeIcons[index]+'"/></svg>'+placeNames[index];
    places.append(link);
});
let taps = 0, lastTap = 0;
document.querySelector('.avatar').addEventListener('click', () => {
    if (Date.now() - lastTap > 800) taps = 0;
    lastTap = Date.now();
    if (++taps < 3) return;
    taps = 0;
    select.value = '';
    eggMessage.textContent = '';
    egg.showModal();
    select.focus();
});
document.querySelectorAll('#eggClose,#eggCancel').forEach(button => button.addEventListener('click', () => egg.close()));
document.querySelector('#eggConfirm').addEventListener('click', () => {
    if (routes[select.value]) location.href = 'pages/'+routes[select.value]+'.html?requirePassword=1';
    else eggMessage.textContent = '请先选择要访问的内容。';
});
document.querySelectorAll('.case-dialog,#eggModal,#expFullscreenModal').forEach(dialog => {
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
});
