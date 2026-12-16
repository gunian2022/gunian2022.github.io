(() => {
    const groups=[
      ['前端与跨端',[
        ['React',0,'把多个平台的账单放到同一个工作台，核算前后展示一致的订单口径。',28,'erp'],
        ['Vue 3',5,'在管理台维护商品、定价和素材，让不同平台共用一份基础资料。',29,'listing'],
        ['Flutter / Dart',6,'同一份业务表单需要适配手机和浏览器，还要能从本地恢复草稿。',28,'island']]],
      ['服务与数据',[
        ['Node.js',0,'还原历史系统的规则，在前端与报表之间建立可重复执行的核算步骤。',29,'erp'],
        ['Python',1,'批任务接入不同生成服务时，统一调度、进度与异常处理。',31,'video'],
        ['Go',3,'多维条件要能一起比较，先明确输入再做校验和评分。',34,'island'],
        ['Spring Boot',6,'多端操作同一笔业务时，需要区分角色、数据归属与状态变更。',29,'island']]],
      ['AI 与自动化',[
        ['智能体',2,'将用户意图转换为设备操作，再把真实设备状态反馈给界面。',30,'video'],
        ['文档解析',4,'让回答与文档片段对应，连续追问时仍能追溯资料来源。',30,'house'],
        ['Playwright',5,'浏览器采集需要处理会话失效与失败重试，整理后的商品再交给发布器。',27,'listing']]]
    ];
    const projects=[...document.querySelectorAll('.bio-grid h3 a')];
    const pics=['commerce','video','screen','battery','bot','listing','insurance'];
    const notes={27:'页面信息采集',28:'设计原则',29:'架构模式',30:'智能体平台',31:'开发技巧',34:'分析方法'};
    const root=document.getElementById('branches');
    for(const [label,skills] of groups){
        const head=document.createElement('h3');head.textContent=label;
        const row=document.createElement('div');row.className='bay-actions';root.append(head,row);
        for(const [name,id,desc,n,post] of skills){
            const btn=document.createElement('button');btn.className='bay-tab';btn.textContent=name;
            btn.onclick=()=>{
                root.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
                document.getElementById('evidence').innerHTML=`<img src="../images/sky/${pics[id]}.svg" alt=""><h3>${name}</h3><p>${desc}</p>
                    <a href="${projects[id].href}">${projects[id].textContent}</a><a href="AI.html#note-${n}">笔记 · ${notes[n]} ↗</a><a href="journal.html#${post}">相关阅读 ↗</a>`;
            };
            row.append(btn);
        }
    }
    root.querySelector('button').click();
    document.getElementById('resume').onclick=()=>window.print();
})();
