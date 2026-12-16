(() => {
    const {makeDialog,local,tell}=Bayson;
    const {destinations,visits,unlocked,position,night}=BayVoyage;
    const $=id=>document.getElementById(id);
    function list(key){
        try{const data=JSON.parse(local(key));return Array.isArray(data)?data:[]}catch{return []}
    }
    function today(){
        const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
    }
    const trail=list('route').filter(i=>Number.isInteger(i)&&i>=0&&i<7);
    const items=['红瓦模型','观星镜','纸书签','铜齿轮','电影票','灯塔章','星砂','瓶中信','金罗盘'];
    const found=new Set(list('souvenirs'));
    const log=makeDialog('log','航海志',`<div class="journal-inner">
        <strong id="logTotal"></strong><progress max="7" value="1" aria-label="探索进度"></progress>
        <canvas width="840" height="342" id="chart" aria-label="到访航线"></canvas>
        <p id="logRoute"></p><div id="souvenirs"></div><p id="logHint"></p>
        <div class="journal-actions"><button id="sendLater">时光邮局</button><button id="cardMaker">制作航海明信片</button></div>
        <div id="cardHolder" hidden><canvas width="1400" height="880" id="postcard"></canvas>
        <button id="downloadCard">下载 PNG 明信片</button></div></div>`);
    const bottle=makeDialog('inBottle','来自海上的信',`<div class="journal-inner"><p id="bottleText"></p><div class="journal-actions"><button id="keepBottle">收藏瓶中信</button></div></div>`);
    function land(){
        const id=position();
        if(trail.at(-1)!==id)trail.push(id);
        if(trail.length>80)trail.shift();
        for(const i of visits)found.add(i);
        local('route',JSON.stringify(trail));local('souvenirs',JSON.stringify([...found]));
        $('post').hidden=id!==6;$('bottle').hidden=found.has(7);$('treasure').hidden=visits.size<3||found.has(8);
    }
    addEventListener('moored',land);land();
    $('bottle').onclick=()=>{
        $('bottleText').textContent=['从灯塔望向海面，如果把六座岛连起来，会多出一束星光。','偶尔停下来听海。你可以把今天想说的话寄给未来的自己。','书架后有只橘猫。和它多玩几次，它会带你找出藏起来的游戏。'][Math.floor(Math.random()*3)];
        bottle.showModal();
    };
    $('keepBottle').onclick=()=>{found.add(7);local('souvenirs',JSON.stringify([...found]));$('bottle').hidden=true;bottle.close();tell('已收藏 · 瓶中信')};
    $('treasure').onclick=()=>{found.add(8);local('souvenirs',JSON.stringify([...found]));$('treasure').hidden=true;tell('宝箱里有一枚金罗盘，已收进航海志。')};
    function trace(ctx,w,h){
        const points=destinations.map(([,,,x,z])=>[w*(.5+x/21),h*(.54+z/15)]);
        ctx.beginPath();ctx.setLineDash([7,6]);ctx.lineWidth=3;ctx.strokeStyle='#fff9c1';
        trail.forEach(i=>ctx.lineTo(...points[i]));ctx.stroke();ctx.setLineDash([]);
        points.forEach(([x,y],i)=>{
            if(i===6&&!unlocked())return;
            ctx.fillStyle=visits.has(i)?'#ffce60':'#78baca';ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.fill();
            ctx.textAlign='center';ctx.fillStyle='white';ctx.font='600 21px sans-serif';ctx.fillText(destinations[i][0],x,y+34);
        });
        ctx.textAlign='left';
    }
    function journal(){
        const ctx=$('chart').getContext('2d');
        const g=ctx.createLinearGradient(0,0,840,342);g.addColorStop(0,'#0b7f99');g.addColorStop(1,'#173569');
        ctx.fillStyle=g;ctx.fillRect(0,0,840,342);trace(ctx,840,342);
        $('logTotal').textContent='已探索 '+visits.size+' / '+(unlocked()?7:6)+' 座岛屿　·　'+found.size+' 件纪念品';
        log.querySelector('progress').max=unlocked()?7:6;log.querySelector('progress').value=visits.size;
        $('logRoute').textContent='最近航程　'+trail.slice(-9).map(i=>destinations[i][0]).join(' → ');
        $('souvenirs').innerHTML=items.map((v,i)=>found.has(i)?'<div class="owned">✦ '+v+'</div>':'<div>◇ 未收集</div>').join('');
        $('sendLater').hidden=!visits.has(6);
        $('cardMaker').disabled=!unlocked();
        $('cardHolder').hidden=true;
        $('logHint').textContent=unlocked()?'已解锁航海明信片。前往星愿湾即可寄出给未来的信。':'集齐六座岛的纪念品后，可制作明信片。到访三座岛时留意海上的宝箱。';
        log.showModal();
    }
    $('logbook').onclick=journal;
    $('cardMaker').onclick=async()=>{
        const c=$('postcard'),ctx=c.getContext('2d'),photo=new Image();
        photo.src='../images/sky/bay.webp';
        ctx.fillStyle='#faf4e3';ctx.fillRect(0,0,1400,880);
        try{await photo.decode();ctx.drawImage(photo,28,28,1344,538)}catch{ctx.fillStyle='#6aceef';ctx.fillRect(28,28,1344,538)}
        ctx.fillStyle=night()?'#14225496':'#0e4f8722';ctx.fillRect(28,28,1344,538);
        ctx.fillStyle=night()?'white':'#113052';ctx.font='bold 72px Georgia';ctx.fillText('Bayson Island',80,164);
        ctx.font='bold 26px monospace';ctx.fillText(today()+'   /   SHENZHEN BAY',84,228);
        ctx.fillStyle='#163b61';ctx.font='bold 38px sans-serif';ctx.fillText('从知识群岛寄来的一天',68,659);
        ctx.font='25px sans-serif';ctx.fillText('停靠 '+visits.size+' 座岛屿　 ·　收藏 '+found.size+' 件纪念品',70,721);
        ctx.fillText([...found].map(i=>items[i]).slice(-5).join('  /  '),70,791,640);
        ctx.save();ctx.translate(759,592);ctx.scale(.69,.69);ctx.fillStyle='#146589';ctx.fillRect(0,0,840,342);trace(ctx,840,342);ctx.restore();
        $('cardHolder').hidden=false;$('downloadCard').scrollIntoView({block:'nearest'});
    };
    function download(blob,name){
        const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    }
    $('downloadCard').onclick=()=>$('postcard').toBlob(blob=>download(blob,'island-'+today()+'.png'));
    const mail=makeDialog('mail','星愿湾 · 时光邮局',`<div class="journal-inner">
      <p>仅在本机按日期开封。信件及备份是明文，不会发送邮件。请妥善保存备份。</p>
      <form id="mailForm"><label>给未来的自己<textarea maxlength="4000" rows="5" required id="letter" placeholder="你好，未来的我……"></textarea></label>
      <label>开启日期　<input class="bay-select" type="date" required id="due"></label>
      <div class="journal-actions"><button>封存信件</button><button type="button" id="restoreLetter">导入备份</button></div>
      <input id="mailFile" hidden type="file" accept=".json,application/json"></form>
      <p id="mailStatus" role="status"></p><div id="mailList"></div></div>`);
    const report=(text,error=false)=>{$('mailStatus').textContent=text;$('mailStatus').classList.toggle('mail-error',error)};
    const valid=x=>x&&typeof x.text==='string'&&x.text.trim()&&x.text.length<=4000&&[x.date,x.due].every(t=>typeof t==='string'&&/^\d{4}-\d\d-\d\d$/.test(t)&&Number.isFinite(Date.parse(t))&&new Date(t).toISOString().slice(0,10)===t)&&x.due>=x.date;
    const letters=()=>list('letters').filter(valid);
    const persist=data=>{
        const raw=JSON.stringify(data);local('letters',raw);
        if(local('letters')!==raw){report('本地存储不可用，请先保留原文。',true);return false}
        render();return true;
    };
    function render(){
        $('mailList').replaceChildren();
        letters().forEach((item,i)=>{
            const article=document.createElement('article'),head=document.createElement('strong'),actions=document.createElement('div');
            head.textContent=item.date+' 寄出 · '+item.due+' 开启';
            actions.className='journal-actions';article.append(head,actions);
            function button(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;actions.append(b);return b}
            const open=button('拆信',()=>{
                if(item.due>today())return;
                const body=document.createElement('p');body.textContent=item.text;article.append(body);open.remove();
                const data=letters();data[i].read=true;persistRead(data);
            });
            if(item.due>today()){open.textContent='尚未到期';open.disabled=true}
            else if(!item.read)open.textContent='新来信 · 拆信';
            button('备份',()=>download(new Blob([JSON.stringify(item,null,2)],{type:'application/json'}),'letter-'+item.due+'.json'));
            button('删除',()=>{if(confirm('删除这封信的本机副本？'))persist(letters().filter((_,n)=>n!==i))});
            $('mailList').append(article);
        });
    }
    function persistRead(data){local('letters',JSON.stringify(data))}
    $('mailForm').onsubmit=e=>{
        e.preventDefault();
        const item={date:today(),due:$('due').value,text:$('letter').value.trim(),read:false};
        if(!valid(item))return report('请填写信件，选择今天或将来的日期。',true);
        if(persist([item,...letters()])){$('letter').value='';report('已封存。下次回到邮局，可以在开启日期拆信。')}
    };
    $('restoreLetter').onclick=()=>$('mailFile').click();
    $('mailFile').onchange=async e=>{
        const file=e.target.files[0];e.target.value='';if(!file)return;
        try{
            if(file.size>60000)throw Error();
            const x=JSON.parse(await file.text());if(!valid(x))throw Error();
            if(letters().some(l=>l.date===x.date&&l.text===x.text&&l.due===x.due))return report('这封信已经在邮局里了。');
            if(persist([{text:x.text,due:x.due,date:x.date,read:false},...letters()]))report('已恢复信件。');
        }catch{report('无法识别，请选择邮局导出的 JSON 备份。',true)}
    };
    function enter(){
        if(mail.open)return;
        log.close();$('due').min=today();report('');render();mail.showModal();
    }
    $('sendLater').onclick=enter;$('post').onclick=enter;
    if(location.hash==='#mail'||letters().some(x=>!x.read&&x.due<=today()))enter();
    else if(location.hash==='#log')journal();
})();
