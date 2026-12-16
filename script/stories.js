(() => {
    const projects={
        projErp:{
            pain:'多个平台的库存、账单口径分散，财务每次核算都要手工核对。',
            flow:[['还原规则','对照原系统页面、字段与接口，先确定平台间的数据口径。'],['编排核算','重建前端工作台和核算后端，把业务拆成 9 个可执行步骤。'],['生成报表','同一套规则反复运行，减少手工对账和出表时间。']],
            result:['30 分钟 / 次','3.5 分钟 / 次'],
            lesson:'重建存量系统时，先用一笔真实业务把输入、口径和最终结果对齐，再拆模块。',
            link:['pages/demo.html#erp','浏览 7 张界面']
        },
        projVideo:{
            pain:'逐条制作视频耗时长，多家生成服务又各有调用方式。',
            flow:[['批量任务','把待制作的视频组织为批次，统一调度。'],['生成服务','通过 Python、Node.js 接入多家 AI 服务商的 API。'],['生成视频','自动调度生成任务，单条制作周期缩短至分钟级。']],
            result:['数天制作一条','分钟级生成'],
            lesson:'批处理系统的效率取决于整条任务链。比较方案时，也要把人工切换工具的时间算进去。',
            link:['pages/demo.html#videos','观看实操录像']
        },
        projGuimi:{
            pain:'对话、设备状态和控制指令需要在不同终端保持一致。',
            flow:[['语音界面','React 展示对话、设备状态和场景控制面板。'],['理解意图','Python 对接 Agent Foundry，识别用户意图并调用对应技能。'],['终端反馈','把结果渲染到 Web、Android、iOS。根据反馈继续优化延迟与上下文。']],
            result:['语音与设备操作','三端交付 · 3 轮迭代'],
            lesson:'用户说完一句话后，状态面板要能解释设备发生了什么。语音响应和可见反馈应放在一起验证。'
        },
        projBattery:{
            pain:'专家依靠多维参数判断可行性，决策过程需要能复用、能比较。',
            flow:[['输入参数','与领域专家梳理决策条件，明确参数含义。'],['分析评分','Golang 执行多维校验与评分，借助 Agent Foundry 编排分析过程。'],['比较方案','React 面板展示多组方案，支持调参和风险评估。']],
            result:['依赖专家经验','可调参的分析链路'],
            lesson:'把方案比较、风险判断和结论分开呈现，读者才能知道哪些输入影响了结果。'
        },
        projAssistant:{
            pain:'文档阅读、连续追问和任务执行之间容易丢失上下文。',
            flow:[['文档解析','上传 PDF 或 Word，提取内容并生成摘要。'],['多轮对话','React 与 Python 管理会话状态和上下文，在追问时保持连贯。'],['任务执行','通过 Agent Foundry 技能编排拆解任务，返回执行结果。']],
            result:['单独处理文档','摘要、追问与任务联动'],
            lesson:'对话助手需要同时验证连续追问和意图切换，两者对历史信息的要求不同。'
        },
        projAutoListing:{
            pain:'不同平台要求各异，运营人员需要重复填写商品信息。',
            flow:[['采集','FastAPI 与 Playwright 管理采集会话，处理失败重试。'],['整理商品','在 Vue 管理台维护 SPU、定价、图片与商品描述。'],['分发','统一发布接口，通过平台适配器发布到 TikTok Shop、Shein 和 Temu。']],
            result:['人工逐条录入','多平台统一发布'],
            lesson:'商品信息只维护一份。平台差异集中交给发布器处理，后续接入新平台时可以沿用原有流程。',
            link:['pages/demo.html#listing','浏览上架流程']
        },
        projInsurance:{
            pain:'运营、销售、客户在不同入口协作，保单业务需要跨端衔接。',
            flow:[['业务入口','运营后台、销售工作台和移动端分别承接不同角色。'],['跨端适配','参与 Flutter 三端开发，处理布局和交互差异，并衔接小程序与公众号。'],['业务协作','连接既有客户、预约、保单和核保流程，让业务资料在角色间流转。']],
            result:['多端入口差异','复用组件与业务逻辑'],
            lesson:'跨端项目里，把业务状态和端侧交互分开验证，能更清楚地定位差异来自哪一层。'
        }
    };
    Object.entries(projects).forEach(([id,item])=>{
        const body=document.querySelector('#'+id+' .case-body');
        const study=document.createElement('div');
        study.className='study';
        const tech=body.querySelector('.project-tech')?.cloneNode(true);
        study.innerHTML='<div class="study-result"><span>'+item.result[0]+'</span><b>→</b><strong>'+item.result[1]+'</strong></div>'+
          (id==='projErp'?'<div class="time-chart"><h4>单次财务核算 <strong>节省约 88.3%</strong></h4><div><i></i>30 分钟</div><div><i></i>3.5 分钟</div></div>':'')+
          '<h4>业务难点</h4><p>'+item.pain+'</p><h4>技术选型</h4><div class="tech-slot"></div>'+
          '<h4>架构与流程 <small>点选节点查看实现</small></h4><div class="flow-nodes">'+item.flow.map(([label],i)=>'<button type="button" aria-pressed="false"><small>0'+(i+1)+'</small>'+label+'</button>').join('')+'</div>'+
          '<p class="flow-copy" aria-live="polite"></p><div class="flow-actions"><button type="button">播放流程示意 ▷</button>'+(item.link?'<a href="'+item.link[0]+'">'+item.link[1]+' ↗</a>':'')+'</div>'+
          '<h4>工程复盘</h4><p>'+item.lesson+'</p><h4 class="study-details">实现与交付记录</h4>';
        if(tech){study.querySelector('.tech-slot').append(tech);body.querySelector('.project-tech').hidden=true;}
        else study.querySelector('.tech-slot').textContent=item.flow[1][1];
        body.querySelector('.project-desc').after(study);
        const demo=document.createElement('a');
        demo.href='pages/cases.html#'+id;
        demo.textContent='交互模拟 ↗';
        const share=document.createElement('button');
        share.type='button';share.textContent='复制案例链接';
        share.onclick=async()=>{
            const url=new URL(location.href);url.search='';url.hash=id;
            try{await navigator.clipboard.writeText(url.href);share.textContent='已复制';}
            catch{prompt('复制项目地址',url.href);}
        };
        study.querySelector('.flow-actions').append(demo,share);
        const nodes=[...study.querySelectorAll('.flow-nodes button')];
        const play=study.querySelector('.flow-actions button');
        let timer=0;
        function choose(i){
            nodes.forEach((n,j)=>n.setAttribute('aria-pressed',String(i===j)));
            study.querySelector('.flow-copy').textContent=item.flow[i][1];
        }
        function stop(){clearInterval(timer);timer=0;play.textContent='播放流程示意 ▷';}
        nodes.forEach((button,i)=>button.onclick=()=>{stop();choose(i);});
        play.onclick=()=>{
            if(timer)return stop();
            let i=0;choose(i);
            play.textContent='暂停演示';
            timer=setInterval(()=>{if(++i===nodes.length)return stop();choose(i);},2600);
        };
        body.closest('dialog').addEventListener('close',stop);
        choose(0);
    });
    const stops=[
      ['软件工程','校园起点','在广州商学院学习软件工程，从 Java、Go 到人工智能和分布式应用开发。','教育背景','#education'],
      ['校园实践','组织与表达','组织讲座、经验分享与知识竞赛，参与科技创新和市场调查比赛。','校园荣誉','#awards'],
      ['AI 应用','2025.06 — 2026.05','把智能体接到真实产品里，分别尝试硬件交互、材料分析和企业助手。','闺蜜机应用','#projGuimi'],
      ['全栈开发','2026.05 — 2026.08','从旧系统还原规则，独立完成跨境 ERP 重建，打通上架和核算流程。','ERP 案例','#projErp'],
      ['企业服务','2026.09 — 2026.11','参与保险等企业服务项目，处理跨端适配、微信生态与第三方平台接入。','工作经历','#experience'],
      ['此刻','SHENZHEN · NOW','项目、笔记和三维实验汇入这座小岛。下一站，正在书写。','打开近况','pages/now.html']
    ];
    const track=document.querySelector('.metro-track');
    const story=document.querySelector('.metro-story');
    const stations=stops.map(([name],i)=>{
        const button=document.createElement('button');
        button.type='button';
        button.innerHTML='<small>0'+(i+1)+'</small><i></i>'+name;
        button.onclick=()=>activate(i);
        button.onkeydown=e=>{
            if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
            e.preventDefault();
            const next=(i+(e.key==='ArrowRight'?1:-1)+stops.length)%stops.length;
            stations[next].focus();activate(next);
        };
        track.append(button);return button;
    });
    function activate(i){
        const [name,date,desc,label,href]=stops[i];
        stations.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
        story.innerHTML='<div><small>'+date+'</small><h3>'+name+'</h3></div><p>'+desc+'</p><a class="btn btn-ghost" href="'+href+'">'+label+' ↗</a>';
    }
    activate(5);
    if(new URLSearchParams(location.search).get('collection')==='ai'){
        document.querySelector('[data-project-filter="ai"]').click();
    }
})();
