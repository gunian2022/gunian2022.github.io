(() => {
    const $=id=>document.getElementById(id);
    const projects=[
        ['projErp','跨境 ERP','一笔订单如何结算','commerce','汇总订单 校验费用 核算净额 生成报表',erp],
        ['projVideo','AI 视频','多通道批量生成','video','创建批次 分配通道 生成视频 交付片段',video],
        ['projGuimi','智能家居','一句话联动客厅','screen','接收指令 识别意图 控制设备 返回状态',home],
        ['projBattery','材料分析','多指标方案比较','battery','输入权重 归一化 综合评分 方案比较',battery],
        ['projAssistant','AI 助手','从文档寻找依据','bot','拆分文本 关键词检索 预算筛选 上下文',assistant],
        ['projAutoListing','商品上架','一个商品，三个渠道','listing','录入商品 套用规则 校验字段 模拟发布',listing],
        ['projInsurance','业务协作','从预约到回执','insurance','客户预约 销售确认 运营复核 客户签收',insurance]
    ];
    let timers=[],current;
    const tabs=projects.map(([id,title,,img])=>{
        const a=document.createElement('a');a.href='#'+id;
        a.innerHTML=`<img src="../images/sky/${img}.svg" alt="">${title}`;
        $('labTabs').append(a);return a;
    });
    const val=id=>$(id).value;
    const status=s=>{$('labState').textContent=s;stamp(s)};
    function step(n,running=false){
        [...$('labFlow').children].forEach((e,i)=>{
            e.classList.toggle('on',i<=n);
            if(running&&i===n)e.setAttribute('aria-current','step');
            else e.removeAttribute('aria-current');
        });
    }
    const rules=[
        ['订单汇总|费用校验|结算引擎|报表','总额减退款，再按费率计算费用，金额保留两位小数。退款超过总额时停止。',{gross:3600,fee:8,refund:120},{gross:3600,fee:8,refund:4000}],
        ['片段请求|并行调度|生成通道|交付队列','按可用通道并行处理。首条超时时保留其余进度，等待单独重试。',{batch:5,slots:'2',retry:false},{batch:5,slots:'2',retry:true}],
        ['语音端|意图识别|设备联动|状态同步','三个终端共用客厅状态。离线场景保留上次设备状态，恢复后可重试。',{intent:'我要看电影',offline:false},{intent:'晚安',offline:true}],
        ['原始权重|归一化|评分引擎|方案排名','综合得分等于各指标分数与权重的乘积之和除以总权重。总权重不能为零。',{cost:30,cycle:60,weight:10},{cost:0,cycle:0,weight:0}],
        ['文档切片|双字索引|预算检查|上下文','以相邻中文双字组的命中数排序。片段必须能完整放入剩余预算。',{query:'核算退款',budget:40},{query:'核算退款',budget:10}],
        ['商品资料|定价适配|渠道校验|模拟发布','先加价再套用渠道折扣。三个渠道都要求主图，Shein 另需尺码。',{price:80,margin:15,photo:true,size:true},{price:80,margin:15,photo:true,size:false}],
        ['客户预约|销售确认|运营复核|客户回执','请手动切换角色。运营必须核对资料，最后由客户签收。',{docs:true},{docs:false}]
    ];
    const historyByProject=projects.map(()=>[]);
    let paused=false,started=false,lastState='',inputs='',speed=1;
    const pause=$('labPause');
    let lastRun=null;
    function stamp(text){
        if(!started||lastState===text)return;
        lastState=text;
        const li=document.createElement('li');
        li.textContent=new Date().toLocaleTimeString('zh-CN',{hour12:false})+'　'+text;
        $('labLog').prepend(li);
        if($('labLog').children.length>50)$('labLog').lastChild.remove();
    }
    function snapshot(){
        return [...$('bench').querySelectorAll('input,select')].map(el=>el.parentElement.firstChild.textContent.trim()+(el.type==='checkbox'?el.parentElement.textContent+(el.checked?' ✓':' ×'):' '+el.value)).join(' · ');
    }
    function compare(){
        const list=historyByProject[current];
        $('labResults').replaceChildren();
        for(const [i,r] of list.entries()){
            const card=document.createElement('div'),heading=document.createElement('b'),p=document.createElement('p'),em=document.createElement('small');
            heading.textContent=i?'本次结果':list.length===1?'首次结果 · 再运行一次可对比':'上次结果';
            p.textContent=r.text;em.textContent=r.inputs;
            card.append(heading,p,em);$('labResults').append(card);
        }
    }
    function record(text){
        if(!started)return;
        const list=historyByProject[current];
        list.push({text,inputs});
        if(list.length>2)list.shift();
        stamp(text);compare();started=false;
        pause.disabled=true;$('labReplay').disabled=false;
        window.Isle?.experiment(projects[current][0]);
    }
    function configure(){
        const [nodes,rule]=rules[current];
        $('labNodes').innerHTML=nodes.split('|').map(n=>'<span>'+n+'</span>').join('');
        $('labRule').textContent=rule;
        $('labLog').replaceChildren();lastState='';started=false;compare();
        $('labTransport').hidden=current===6;
        lastRun=null;$('labReplay').disabled=true;
        $('labBad').title=rule;
        $('labTip').textContent=current===6?'按身份逐步操作，异常预设请在运营复核时检查资料。':'选择预设后点击项目操作按钮。全部为本地模拟。';
    }
    function preset(bad){
        draw();
        for(const [id,v] of Object.entries(rules[current][bad?3:2])){
            const el=$(id);
            if(typeof v==='boolean')el.checked=v;else el.value=v;
            el.dispatchEvent(new Event('input',{bubbles:true}));
        }
        $('labTip').textContent=(bad?'异常预设 · ':'正常预设 · ')+rules[current][1];
    }
    $('labGood').onclick=()=>preset(false);$('labBad').onclick=()=>preset(true);
    $('labReplay').onclick=()=>{
        if(!lastRun)return;
        for(const [id,value] of lastRun){
            const el=$(id);
            if(el.type==='checkbox')el.checked=value;else el.value=value;
        }
        $('bench').querySelector('form').requestSubmit();
    };
    function schedule(task){
        task.start=performance.now();
        task.timer=setTimeout(()=>{
            timers=timers.filter(t=>t!==task);
            pause.disabled=!timers.length;
            task.fn();
        },task.left/speed);
        pause.disabled=false;
    }
    function hold(){
        if(paused)return;
        timers.forEach(t=>{clearTimeout(t.timer);t.left=Math.max(0,t.left-(performance.now()-t.start)*speed)});
    }
    pause.onclick=()=>{
        if(paused){paused=false;timers.forEach(schedule);stamp('继续执行')}
        else{hold();paused=true;stamp('已暂停')}
        pause.textContent=paused?'继续':'暂停';
        if($('redo'))$('redo').disabled=paused;
    };
    $('labSpeed').onchange=()=>{
        hold();speed=Number(val('labSpeed'));
        if(!paused)timers.forEach(schedule);
    };
    function stop(){
        timers.forEach(t=>clearTimeout(t.timer));timers=[];paused=false;pause.disabled=true;pause.textContent='暂停';
    }
    function later(fn,ms){const task={fn,left:ms};timers.push(task);schedule(task)}
    function draw(){
        stop();current=projects.findIndex(([id])=>id===location.hash.slice(1));if(current<0)current=0;
        configure();
        const [id,,name,,flow,init]=projects[current];
        tabs.forEach((a,i)=>i===current?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
        $('labTabs').scrollLeft=tabs[current].offsetLeft-tabs[0].offsetLeft-15;
        $('labKey').textContent='DEMO　/　0'+(current+1);
        $('labName').textContent=name;$('labOrigin').href='../index.html#'+id;
        $('labFlow').innerHTML=flow.split(' ').map((text,i)=>`<div><b>0${i+1}</b>${text}</div>`).join('');
        step(0);status('等待操作 · 数据仅用于演示');
        $('bench').innerHTML='<form><fieldset></fieldset></form><output id="result"></output>';
        init();
    }
    const input=(id,name,value,min=0,max=99999,type='number')=>`<label>${name}<input id="${id}" type="${type}" value="${value}" min="${min}" max="${max}" required></label>`;
    const select=(id,name,options)=>`<label>${name}<select id="${id}">${options.map(t=>`<option>${t}</option>`).join('')}</select></label>`;
    const check=(id,text)=>`<label><input id="${id}" type="checkbox" checked>${text}</label>`;
    const line=(a,b,c='')=>`<div class="lab-line"><span>${a}</span>${c}<span>${b}</span></div>`;
    const roll=items=>'<div class="lab-roll">'+items.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')+'</div>';
    const bar=n=>`<progress value="${n}" max="100" aria-label="进度 ${Math.round(n)}%"></progress>`;
    const note=t=>'<p class="lab-note">'+t+'</p>';
    const result=s=>$('result').innerHTML=s;
    const money=n=>'¥ '+n.toLocaleString('zh-CN',{maximumFractionDigits:2});
    function form(fields,label,fn){
        const f=$('bench').querySelector('form');
        f.firstElementChild.innerHTML=fields+'<button class="bay-btn strong" id="labStart">'+label+'</button>';
        f.onsubmit=e=>{
            e.preventDefault();
            if(f.firstElementChild.disabled)return;
            if(current!==6){
                lastRun=[...f.querySelectorAll('input,select')].map(el=>[el.id,el.type==='checkbox'?el.checked:el.value]);
                $('labReplay').disabled=true;
            }
            stop();started=true;inputs=snapshot();stamp('开始 · '+projects[current][1]);fn();
        };
    }
    function runSteps(stages){
        const button=$('labStart'),label=button.textContent,fields=button.closest('fieldset');
        fields.disabled=true;
        // 每次只排下一步，避免页面恢复时多个定时器一起触发。
        function advance(i){
            const {message,html,halt}=stages[i]();
            const running=!halt&&i<stages.length-1;
            const count=(i+1)+' / '+stages.length;
            step(i,running);
            status(running?count+' · '+message:message);
            result(html);
            button.textContent=running?count:label;
            if(running)later(()=>advance(i+1),850);
            else{
                fields.disabled=false;
                const summary=current===2?[...$('result').querySelectorAll('.lab-line')].map(n=>n.innerText.replace(/\s+/g,' ')).join(' · '):
                    current===3&&$('result').querySelector('.lab-line')?$('result').querySelector('.lab-line').lastElementChild.textContent:
                    current===5?[...$('result').querySelectorAll('b')].map(n=>n.textContent).join(' / '):'';
                record(message+(summary?' · '+summary:''));
            }
        }
        advance(0);
    }
    function erp(){
        const platforms=['Amazon','TikTok Shop','Shopee'];
        form(input('gross','订单总额（元）',3600,1)+input('fee','平台费率（%）',8,0,100)+input('refund','退款（元）',120),'运行核算',()=>{
            const total=+val('gross'),refund=+val('refund'),rate=+val('fee');
            if(refund>total){step(1);result(note('退款超过订单金额，请核对这笔订单。'));status('未出表 · 金额不一致');record('未出表 · 退款超额');return}
            const net=total-refund;
            const fees=Math.round(net*rate)/100;
            const cuts=[Math.round(net*.5),Math.floor(net*.3)];
            cuts.push(net-cuts[0]-cuts[1]);
            const rows=platforms.map((p,i)=>line(p,money(cuts[i]),'<small>退款后待结算</small>')).join('');
            $('bench').querySelector('fieldset').disabled=true;
            ['合并平台账单…','校验退款与费率…','计算平台费用…','报表已生成'].forEach((text,i)=>later(()=>{
                step(i);status(text);
                result(rows+(i===3?roll([['退款后金额',money(net)],['平台费用',money(fees)],['结算净额',money(net-fees)]])+note('费用按退款后总额计算。这里只演示核算思路，原项目的 30 分钟与 3.5 分钟来自案例记录。'):bar((i+1)*25)));
                if(i===3){$('bench').querySelector('fieldset').disabled=false;record('结算净额 '+money(net-fees)+' · 费用 '+money(fees))}
            },i*420));
        });
        result(roll([['原项目人工核算','30 min'],['自动核算','3.5 min'],['节省时间','88.3%']])+note('演示采用三平台汇总账单。调整退款与费率后运行，也可以试试输入大于订单总额的退款。')+line('手工核算','30 分钟',bar(100))+line('自动核算','3.5 分钟',bar(11.67)));
    }
    function video(){
        form(input('batch','片段数',5,1,10)+select('slots','并行通道',['2','1','3'])+check('retry','模拟首条超时'),'启动队列',()=>{
            const tasks=Array.from({length:+val('batch')},()=>({n:0,failed:false}));
            const size=+val('slots'),fail=$('retry').checked;
            function tick(){
                let running=0,done=0;
                tasks.forEach((t,i)=>{
                    if(t.n>=100||t.failed||running===size)return;
                    running++;t.n=Math.min(100,t.n+10+i%3*2);
                    if(i===0&&fail&&t.n===50)t.failed=true;
                });
                done=tasks.filter(t=>t.n===100).length;
                const retry=tasks[0].failed;
                step(done===tasks.length?3:done||tasks[0].n>15?2:1);
                status(`${done} / ${tasks.length} 条已完成 · ${size} 路并行模拟`);
                result(tasks.map((t,i)=>line('片段 '+(i+1),t.failed?'超时':t.n===100?'已交付':t.n?t.n+'%':'排队中',bar(t.n))).join('')+
                    (retry?'<button id="redo" class="bay-btn">重试超时片段</button>':''));
                if(retry)$('redo').onclick=()=>{tasks[0].failed=false;stop();tick()};
                if(done+(retry?1:0)<tasks.length)later(tick,230);
                else if(!retry)record(done+' 条已交付 · '+size+' 路并行');
                else {stamp('首条超时，等待重试');$('labReplay').disabled=false}
            }
            tick();
        });
        result(note('模拟调度器按空闲通道领取队列任务。超时片段可单独重试，已完成的任务保持原状态。')+line('演示通道 A','就绪')+line('演示通道 B','就绪'));
    }
    function home(){
        let light=true,curtain=true,tv=false;
        const scenes=[
            {name:'观影模式',actions:['关灯','合拢窗帘','打开电视'],apply(){light=curtain=false;tv=true}},
            {name:'阅读照明',actions:['开灯','',''],apply(){light=true}},
            {name:'打开窗帘',actions:['','拉开窗帘',''],apply(){curtain=true}},
            {name:'晚安模式',actions:['关灯','合拢窗帘','关闭电视'],apply(){light=curtain=tv=false}}
        ];
        function room(label,actions=[]){
            const devices=[['灯光',light?'开启':'关闭'],['窗帘',curtain?'打开':'合拢'],['电视',tv?'开启':'关闭']];
            return `<div class="lab-tv ${light?'':'off'}"><div><b>${label}</b><p>${val('client')} · 客厅设备</p></div><svg viewBox="0 0 160 100" aria-hidden="true"><path d="M8 75h145v10H8z" fill="#fbe2a4"/><rect x="22" y="12" width="100" height="62" rx="6" fill="#182034"/><path fill="${tv?'#65bfff':'#343c51'}" d="M29 19h86v48H29z"/><circle cx="140" cy="34" r="11" fill="${light?'#ffde7b':'#697192'}"/></svg></div>`+
                devices.map(([name,state],i)=>line(name,state,actions[i]?'<small>'+actions[i]+'</small>':'')).join('');
        }
        form(select('client','控制端',['Web','Android','iOS'])+select('intent','模拟语音指令',['我要看电影','打开阅读灯','拉开窗帘','晚安'])+'<label><input type="checkbox" id="offline">设备离线</label>','执行指令',()=>{
            const scene=scenes[$('intent').selectedIndex],command=val('intent');
            runSteps([
                ()=>({message:'收到来自 '+val('client')+' 的指令',html:room('「'+command+'」')}),
                ()=>({message:'已识别意图 · '+scene.name,html:room(scene.name,scene.actions.map(a=>a&&'即将'+a))}),
                ()=>{
                    if($('offline').checked)return {message:'设备离线 · 未改变客厅状态',html:room('设备离线'),halt:true};
                    scene.apply();
                    return {message:'已下发控制指令，等待设备回报',html:room('设备联动中',scene.actions.map(a=>a&&'指令已下发'))};
                },
                ()=>({message:'同一个房间 · 换端查看同步状态',html:room(command)})
            ]);
        });
        $('client').onchange=()=>result(room('已同步'));
        $('intent').onchange=()=>{step(0);status('等待执行指令');result(room('当前状态'))};
        result(room('欢迎回家'));
    }
    function battery(){
        const params=[['cost','成本'],['cycle','耐久'],['weight','轻量化']];
        const samples=[[91,66,70],[62,95,72],[67,71,94]].map((nums,i)=>({name:'方案 '+'ABC'[i],nums}));
        const caption=note('每组数字依次为成本、耐久与轻量化的虚构评分。仅演示加权排序，不代表材料性能或实际可行性。');
        const weights=()=>params.map(([id])=>+val(id));
        const total=w=>w.reduce((a,b)=>a+b,0);
        const summary=(w,sum)=>roll(params.map(([,label],i)=>[label+'权重',sum?Math.round(w[i]/sum*100)+'%':w[i]]));
        const rows=list=>list.map(t=>line(t.name,t.score==null?'待评分':t.score.toFixed(1)+' 分',
            '<small>'+t.nums.join(' / ')+'</small>'+(t.score==null?'':bar(t.score)))).join('');
        function preview(){
            const w=weights(),sum=total(w);
            step(0);
            status(sum?'调整权重后，点击开始比较':'无法比较 · 权重总和为零');
            result((sum?'':note('至少保留一项权重。'))+summary(w)+rows(samples)+caption);
        }
        function rank(){
            const w=weights(),sum=total(w);
            if(!sum){preview();record('无法比较 · 权重全为零');return}
            let normalized,scored;
            runSteps([
                ()=>({message:'已读取三项权重 · 合计 '+sum,html:summary(w)+rows(samples)+note('原始权重合计为 '+sum+'，下一步换算为占比。')}),
                ()=>{
                    normalized=summary(w,sum);
                    return {message:'按各项权重占比计算得分',html:normalized+rows(samples)+note('每项原始权重除以总和，再乘以对应的指标得分。')};
                },
                ()=>{
                    scored=samples.map(t=>({...t,score:t.nums.reduce((acc,n,j)=>acc+n*w[j],0)/sum}));
                    return {message:'三个方案已完成加权评分',html:normalized+rows(scored)+note('已算出综合得分，正在按分数从高到低排序。')};
                },
                ()=>{
                    scored.sort((a,b)=>b.score-a.score);
                    const best=scored.filter(t=>t.score===scored[0].score);
                    return {message:best.map(t=>t.name).join('、')+(best.length>1?' 并列第一':' 在当前权重下排名第一'),html:normalized+rows(scored)+caption};
                }
            ]);
        }
        form(params.map(([id,label],i)=>input(id,label,[30,60,10][i],0,100,'range')).join(''),'开始比较',rank);
        params.forEach(([id])=>$(id).oninput=preview);preview();
    }
    function assistant(){
        const docs=['核算报表按月生成，退款先从销售总额中扣除，再计算结算费用。','上架商品需要标题、价格和主图，渠道对同一商品分别校验。','视频队列支持批量生成和失败重试，已完成片段不会重新生成。','核算时按订单来源合并报表，异常退款由人工核对。'];
        const intro=note('按中文相邻双字匹配，分数高的片段优先装入。模拟语料保存在当前页面。');
        const rows=list=>'<div class="lab-fragments">'+list.map(d=>line('片段 '+d.id,d.text,'<small>'+(d.state||d.text.length+' 字')+'</small>')).join('')+'</div>';
        function ready(){
            step(0);status('等待检索 · '+docs.length+' 段本地语料');
            result(intro+note('试试「核算退款」「上架」或「视频」，调整字数预算可以改变选入的内容。'));
        }
        function retrieve(){
            const q=val('query').trim().slice(0,80),limit=+val('budget');
            let list,used=0;
            const selected=[];
            runSteps([
                ()=>{
                    list=docs.map((text,i)=>({text,id:i+1}));
                    return {message:'文档已拆成 '+list.length+' 个片段',html:note('已按段落拆分，保留原文顺序。')+rows(list)};
                },
                ()=>{
                    const words=q.replace(/[^\u4e00-\u9fa5]/g,'');
                    const tokens=new Set(Array.from(words,(_,i)=>words.slice(i,i+2)).filter(t=>t.length===2));
                    for(const d of list){
                        d.n=[...tokens].filter(t=>d.text.includes(t)).length;
                        d.state='命中 '+d.n+' 组';
                    }
                    list.sort((a,b)=>b.n-a.n);
                    return {message:'关键词匹配完成',html:note('检索 '+tokens.size+' 组双字词，按命中数量排序。')+rows(list)};
                },
                ()=>{
                    for(const d of list){
                        const ok=d.n&&d.text.length+used<=limit;
                        if(ok){used+=d.text.length;selected.push(d.text)}
                        d.state=d.n+' 处 · '+(ok?'选入':d.n?'超预算':'无匹配');
                    }
                    return {message:'按字数预算筛选片段',html:note('预算已用 '+used+' / '+limit+' 字')+bar(used/limit*100)+rows(list)};
                },
                ()=>{
                    const context=selected.length?selected.join(''):list[0].n?'匹配的片段超出预算，请增加字数。':'没有匹配的片段，试试「核算」「上架」或「视频」。';
                    return {message:'选入 '+selected.length+' 段 · 已用 '+used+' / '+limit+' 字',html:'<div class="lab-message"><b>上下文</b>　'+context+'</div>'+rows(list)+intro};
                }
            ]);
        }
        form('<label>检索问题<input id="query" value="核算退款" maxlength="80" required></label>'+input('budget','上下文预算（字）',40,10,150),'检索文档',retrieve);
        $('query').oninput=$('budget').oninput=ready;ready();
    }
    function listing(){
        const product=note('商品 SPU-DEMO-01 · 海风棉衫。为演示差异，三个适配器使用虚构校验规则及渠道折扣。');
        function ready(){
            step(0);status('等待操作 · 数据仅用于演示');
            result(note('为同一件棉衫调整标价，取消勾选尺码可观察不同渠道的校验结果。不会连接电商平台。'));
        }
        form(input('price','基础标价（元）',80,1,5000)+input('margin','渠道加价（%）',15,0,100)+check('photo','已上传主图')+check('size','已填尺码'),'模拟上架',()=>{
            const base=+val('price'),margin=+val('margin'),photo=$('photo').checked,size=$('size').checked;
            const channels=['TikTok Shop','Shein','Temu'].map((name,i)=>({name,discount:i*5}));
            const rows=()=>product+channels.map(c=>line(c.name,c.state,'<b>'+money(c.price)+'</b>')).join('');
            let success=0;
            runSteps([
                ()=>({message:'已读取商品资料',html:product+line('基础标价',money(base))+line('主图',photo?'已上传':'未上传')+line('尺码',size?'已填写':'未填写')}),
                ()=>{
                    for(const c of channels){
                        c.price=base*(1+margin/100)*(1-c.discount/100);
                        c.state=c.discount?'减免 '+c.discount+'%':'无折扣';
                    }
                    return {message:'已加价 '+margin+'% 并套用渠道折扣',html:rows()};
                },
                ()=>{
                    for(const c of channels){
                        c.error=!photo?'缺少主图':c.name==='Shein'&&!size?'尺码待补充':'';
                        c.state=c.error||'校验通过';
                        if(!c.error)success++;
                    }
                    return {message:success?success+' 个渠道等待发布':'0 / 3 个渠道通过校验 · 请补充主图',html:rows(),halt:!success};
                },
                ()=>{
                    for(const c of channels)if(!c.error)c.state='模拟发布成功';
                    return {message:success+' / 3 个渠道通过校验',html:rows()};
                }
            ]);
        });
        $('bench').querySelector('form').oninput=ready;ready();
    }
    function insurance(){
        let stage=0,records=[];
        const roles=['客户','销售','运营','客户'],steps=['预约咨询','确认预约','复核材料','签收回执'];
        function show(warn=''){
            step(Math.min(stage,3));
            status(warn|| (stage===4?'演示已结束':'下一步由'+roles[stage]+'操作'));
            $('labStart').textContent=steps[stage]||'已完成';$('labStart').disabled=stage===4;
            result(note('服务单 DEMO-007 · 选择正确的角色，模拟一份预约如何在不同工作端之间流转。')+
                steps.map((s,i)=>line(roles[i]+'端',records[i]|| (stage===i?'待处理':'等待上一步'),'<b>'+s+'</b>')).join(''));
        }
        form(select('role','切换操作身份',['客户','销售','运营'])+check('docs','资料完整'),'预约咨询',()=>{
            if(roles[stage]!==val('role'))return show('当前角色无法执行，请切换到'+roles[stage]+'端');
            if(stage===2&&!$('docs').checked)return show('资料不完整，请先补齐');
            records[stage++]='已完成';show();if(stage===4)record('服务单已签收 · 四步完成');
        });show();
    }
    $('labReset').onclick=draw;
    addEventListener('hashchange',draw);draw();
})();
