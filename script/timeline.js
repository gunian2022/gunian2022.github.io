// A separate index into the original résumé and the seven project simulations.
(() => {
    const section=document.querySelector('#journey');
    if(!section)return;
    const projects=[
        ['跨境 ERP','projErp'],['AI 视频','projVideo'],['智能家居','projGuimi'],['材料分析','projBattery'],
        ['AI 助手','projAssistant'],['商品上架','projAutoListing'],['业务协作','projInsurance']
    ];
    const events=[
        ['2026.12','个人实践','把检索过程放进 3D 小屋','Three.js · 检索与上下文','pages/semantic-space.html',[4]],
        ['2026.09 – 11','工作交付','预约、复核与签收','微信生态 · 电子签署','#experience',[6]],
        ['2026.05 – 08','工作交付','跨境订单核算与多渠道上架','ERP · 自动化','#experience',[0,5]],
        ['2026','校园','完成大学阶段的学习','教育背景','#education',[]],
        ['2025.06 – 2026.05','工作交付','从多模态交互到智能应用','AI 工作流 · 智能设备','#experience',[1,2,3,4]],
        ['2025.01 – 02','实习','电商后台与接口联调','Node.js · TypeScript · Express','#experience',[]],
        ['2024.06 – 11','实习','企业后端分层与协作','Java · Spring Boot · MyBatis','#experience',[]],
        ['2024.01 – 02','实习','脚本与数据处理','Python · FastAPI','#experience',[]],
        ['2023.06 – 11','实习','后端服务开发','Go · Gin · MySQL','#experience',[]],
        ['在校','竞赛','赛事与获奖记录','查看奖项荣誉','#awards',[]],
        ['在校','校园','校园活动与团队协作','查看校园经历','#school',[]]
    ];
    const block=document.createElement('div');block.className='journey-index';
    block.innerHTML=`<div class="isle-row"><h3>成长时间轴</h3><select aria-label="按年份"></select><select aria-label="按主题"></select><select aria-label="按项目"></select><button>重置</button></div>
        <p role="status"></p><ol></ol>`;
    section.append(block);
    const [year,topic,project]=block.querySelectorAll('select');
    function fill(el,label,options){
        el.add(new Option(label,''));
        options.forEach(v=>el.add(new Option(v,v)));
        el.onchange=draw;
    }
    fill(year,'全部年份',['2026','2025','2024','2023','在校']);
    fill(topic,'全部主题',new Set(events.map(e=>e[1])));
    fill(project,'全部项目',projects.map(p=>p[0]));
    function draw(){
        const rows=events.filter(([date,kind,,,target,links])=>date.includes(year.value)&&(!topic.value||kind===topic.value)&&
            (!project.value||links.some(i=>projects[i][0]===project.value)));
        block.querySelector('p').textContent=rows.length?rows.length+' 个节点 · 点击项目可直接试运行':'没有匹配的节点，试试重置筛选。';
        block.querySelector('ol').innerHTML=rows.map(([date,kind,title,stack,target,links])=>`<li>
            <span>${date}<small>${kind}</small></span><div><a href="${target}">${title} ↗</a><small>${stack}</small></div>
            <div class="isle-row">${links.map(i=>`<a href="pages/cases.html#${projects[i][1]}">${projects[i][0]} →</a>`).join('')}</div></li>`).join('');
    }
    block.querySelector('button').onclick=()=>{year.value=topic.value=project.value='';draw()};
    draw();
})();
