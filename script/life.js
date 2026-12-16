// Environment, travel preferences and the island's cat.
(() => {
    const script=document.currentScript;
    const root=new URL('../',script.src);
    const route=location.pathname.split('/').pop().split('.')[0];
    const now=new Date(), day=now.getDate(),month=now.getMonth()+1;
    const $=s=>document.querySelector(s);
    const get=k=>{try{return localStorage.getItem('bayson.'+k)}catch{return null}};
    const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(get('motion')!=='off' && document.referrer.startsWith(location.origin+'/')){
        document.body.classList.add('landing-'+route);
    }
    if(!window.Bayson)return;
    const {makeDialog,local,tell,earn}=Bayson;
    const seasons={spring:'春日',summer:'夏日',autumn:'秋日',winter:'冬日'};

    const chinese=new Intl.DateTimeFormat('zh-CN-u-ca-chinese',{month:'long',day:'numeric'});
    const festival=()=>{
        if(month===12&&day>=23&&day<=26)return 'christmas';
        if(month===12&&day===31||month===1&&day===1)return 'newyear';
        for(let i=0;i<2;i++){
            const d=new Date(now);d.setDate(day+i);
            const parts=chinese.formatToParts(d);
            if(parts.some(p=>p.type==='month'&&p.value==='正月')&&parts.some(p=>p.type==='day'&&p.value==='1'))return 'springday';
        }
        return 'none';
    };
    function season(){
        return Object.hasOwn(seasons,get('season'))?get('season'):['winter','spring','summer','autumn','winter'][Math.floor(month/3)];
    }
    function time(){
        const hour=new Date().getHours();
        const mode=get('period');
        if(['dawn','day','dusk','night','midnight'].includes(mode))return mode;
        return hour<5||hour>=23?'midnight':hour<8?'dawn':hour<17?'day':hour<19?'dusk':'night';
    }
    const hero=$('.weather-box');
    const settings=makeDialog('seasons','小岛偏好',`<div class="journal-inner">
        <label class="bay-label">海湾四季<select class="bay-select" id="seasonPick"><option value="auto">跟随月份</option>${Object.entries(seasons).map(([k,s])=>'<option value="'+k+'">'+s+'</option>').join('')}</select></label>
        <label class="bay-label">节日场景<select class="bay-select" id="holidayPick"><option value="auto">跟随日历</option><option value="none">关闭</option><option value="springday">春节烟花</option><option value="christmas">圣诞树</option><option value="newyear">跨年倒计时</option></select></label>
        <label class="bay-label">页面转场<input type="checkbox" id="motionPick"></label>
        <label class="bay-label">允许橘猫在阅读时出现<input type="checkbox" id="catPick"></label>
        <p>场景应用到首页。工作室窗外跟随季节，转场同时遵守系统的减少动态效果设置。</p>
        <div class="journal-actions"><button type="button" id="goCat">去看橘猫</button><button type="button" id="saveSky">完成</button></div></div>`);
    const preferences=$('#journal .journal-actions');
    const openButton=document.createElement('button');
    openButton.textContent='小岛偏好';preferences.append(openButton);
    const open=()=>{$('#journal').close();settings.showModal()};
    openButton.onclick=open;
    if(hero)$('#season').onclick=open;
    $('#saveSky').onclick=()=>settings.close();
    for(const [id,key] of [['seasonPick','season'],['holidayPick','holiday'],['motionPick','motion'],['catPick','roam']]){
        const el=$('#'+id),check=el.type==='checkbox';
        if(check)el.checked=get(key)!=='off';
        else el.value=get(key)||'auto';
        el.onchange=()=>{
            local(key,check?(el.checked?'on':'off'):el.value);
            draw();showPocket();window.dispatchEvent(new Event('bayweather'));
        };
    }
    let clock;
    function draw(){
        if(!hero)return;
        clearInterval(clock);
        const s=season(),holiday=($('#holidayPick').value==='auto'?festival():$('#holidayPick').value);
        $('.hero').dataset.season=s;
        $('#season').textContent=seasons[s];
        const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('viewBox','0 0 1000 400');svg.setAttribute('preserveAspectRatio','none');
        svg.classList.add('season-art');
        const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
        const colors={spring:['#ff9bb7','#ffe0ec','#fcbdce'],summer:['#feee91','#fffceb','#fee06e'],autumn:['#e87327','#ef9a35','#f5ca57'],winter:['#fafcff','#e2f6ff','#c8eaff']}[s];
        const flake=(i,color)=>s==='winter'?`<circle r="${i%3+1}" fill="${color}"/>`:s==='autumn'?`<path d="M0 0l-7-5 4 1-1-6 3 3 2-5 1 7 5-2-3 4 4 1z" fill="${color}"/>`:`<path d="M0 0Q-5-6 1-8Q6-3 0 0" fill="${color}"/>`;
        const tree=`<path d="M1010 19Q965 18 912 57M974 25L948 0M960 31L903 28M949 36L931 64M977 28L969 74" fill="none" stroke="#704c47" stroke-width="4"/>`+
            series(95,i=>`<g transform="translate(${990-(i*47)%99} ${i*19%58-12}) rotate(${i*37})"><circle r="${5+i%8}" fill="${colors[i%3]}" opacity=".88"/>${flake(i,colors[(i+1)%3])}</g>`);
        let art=s==='summer'?`<g fill="none" stroke="white" stroke-width="2">${series(16,i=>`<path class="wave" style="--delay:-${i*1.7}s" d="M${435+i*61%138} ${275+i*7%55}h${8+i%6*3}"/>`)}</g>
          <g transform="translate(916 226) rotate(15)"><path stroke="#794333" stroke-width="2.6" d="M0 0v98"/><path fill="#ef7054" d="M-48 16Q0-36 48 16Z"/><path fill="#fff5c7" d="M-18 16Q0-36 18 16Z"/></g>`:
            (s==='winter'?`<path d="M724 198q13 9 45 3l-1 9-24 6-15-6zM755 209l12 4 22 13-5 9-23-14z" fill="#b53642"/><path fill="#fff" opacity=".47" d="M837 338Q920 275 1000 265V400H757Z"/>`:tree)+
            series(s==='winter'?65:27,i=>`<g transform="translate(${464+i*137%557} 0)"><g class="flake" style="--fall:${8+i%8}s;--delay:-${(i*.73+2)%18}s;--pos:${i*37%370}px">${flake(i,colors[i%3])}</g></g>`);
        if(s==='spring')art+=series(4,i=>`<g transform="translate(${560+i*109} ${127+i*51%125})"><path class="wave" fill="#ed839f" d="M0 0Q-12-12-9 1Q-7 9 0 2Q9 9 10-2Q8-10 0 0"/></g>`);
        if(holiday==='christmas')art+=`<g transform="translate(945 187)"><path fill="#337658" d="M0 0l-34 60h14l-28 39h96L21 60h12Z"/><path fill="#ffd467" d="M0-11l4 10h10L5 6l4 11-9-7-9 7 4-11-9-7h10z"/>${series(14,i=>`<circle cx="${(i*17%31)-15}" cy="${37+i*19%53}" r="3" fill="${i%2?'#ffe694':'#ff6459'}"/>`)}</g>`;
        if(['newyear','springday'].includes(holiday)){
            art+=series(3,i=>`<g transform="translate(${[581,675,885][i]} ${[96,55,122][i]})"><g class="burst" style="--delay:-${i}s" stroke="${['#ffc041','#ff7565','#ffe38e'][i]}" stroke-width="2.8" stroke-linecap="round">${series(19,j=>`<path transform="rotate(${j*19})" d="M0 9v17m0 7v4"/>`)}</g></g>`);
            art+='<text id="countdown" x="745" y="89" fill="#a12035" stroke="#fff7d2" stroke-width="3" paint-order="stroke" text-anchor="middle" font-weight="bold" font-size="17"></text>';
        }
        svg.innerHTML=art;
        hero.querySelector('.season-art')?.remove();
        hero.querySelector('.coast').append(svg);
        if($('#countdown')){
            const tick=()=>{
                const t=Math.max(0,Math.floor((new Date(now.getFullYear()+1,0,1)-Date.now())/1000));
                $('#countdown').textContent=holiday==='springday'?'新春快乐':month===1&&day===1?'新年快乐':`距跨年 ${Math.floor(t/86400)} 天 ${[Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map(x=>String(x).padStart(2,'0')).join(':')}`;
            };
            tick();clock=setInterval(tick,1000);
        }
    }
    draw();
    let pet={};
    try{pet=JSON.parse(get('pet'))||{}}catch{}
    let sleeping=false;
    const clothes=['蓝丝带','薄荷领巾','星光项圈','红围巾'];
    const shade=()=>['#3062da','#109273','#9362da','#bd3733'][pet.look||0];
    const cat=makeDialog('catDialog','橘子 · 小岛居民',`<div class="journal-inner">
        <div class="cat-view"><button aria-label="摸摸橘子" type="button" id="headPat"></button></div>
        <p id="palStatus" role="status"></p><small id="lastVisit"></small>
        <div class="journal-actions"><button id="feedPet">喂小鱼</button><button id="patPet">摸摸头</button><button id="dressPet">换装</button></div>
        <a hidden id="secretTrail" href="${new URL('pages/room.html#game',root)}">跟橘子去工作室玩游戏 ↗</a>
        <a href="${new URL('pages/room.html',root)}">到工作室陪它晒太阳 ↗</a></div>`);
    const pocket=document.createElement('button');
    pocket.className='pocket-cat';pocket.setAttribute('aria-label','与橘子互动');pocket.hidden=true;
    document.body.append(pocket);
    function showPocket(){
        pocket.hidden=get('roam')==='off'||!(['journal','AI','profile','now'].includes(route)||route.startsWith('essay-'))||(!sleeping&&scrollY<260)||location.hash==='#map';
    }
    let seen=pet.visit;
    function update(msg){
        const color=shade();
        const drawing=`<svg viewBox="0 0 132 102" aria-hidden="true"><ellipse cx="63" cy="91" rx="55" ry="6" fill="#78533533"/>
        <path d="M85 83Q123 94 119 62Q116 47 107 58" stroke="#e88531" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M35 51Q15 98 39 91H88Q107 94 88 48Z" fill="#fca242"/><ellipse cx="62" cy="78" rx="21" ry="14" fill="#fff1c4"/>
        <path d="M23 32L23 5L43 17Q59 11 75 17L96 5L96 35C109 85 7 79 23 32" fill="#ffad4b"/>
        <path d="M30 24V14L39 20M81 20L91 14V25" fill="#e97362"/>
        <path d="M51 16l3 9m7-10v12m9-11l-2 9" fill="none" stroke="#bf6625" stroke-width="4"/>
        <g fill="#3e2b24" class="cat-eyes"><ellipse cx="43" cy="42" rx="3" ry="5"/><ellipse cx="78" cy="42" rx="3" ry="5"/></g>
        <path d="M54 51q5 4 7-2q2 6 7 2M58 47h6" stroke="#693720" stroke-width="2.5" fill="none"/>
        <g class="cat-zzz"><path d="M37 43q5 5 11 0m24 0q6 5 11 0" stroke="#59391e" stroke-width="3" fill="none"/><text x="102" y="27" font-size="18" fill="#5086bc">zZ</text></g>
        <path fill="${color}" d="M34 62Q55 74 88 62L87 70Q54 80 35 70Z${pet.look===3?'M70 71l21 13 6-5-16-12z':''}"/>
        ${pet.look===2?'<path fill="#ffed65" d="M60 64l3 6h7l-5 5 1 8-6-5-7 5 2-8-6-5h8z"/>':'<circle fill="#ffe088" cx="61" cy="73" r="5"/>'}</svg>`;
        pocket.innerHTML=drawing;$('#headPat').innerHTML=drawing;
        const mood=Date.now()-(pet.meal||0)>21600000?'想吃点鱼':pet.points>=4?'黏人又开心':'吃饱啦';
        $('#palStatus').textContent=(msg||mood)+' · '+clothes[pet.look||0]+' · 亲密度 '+(pet.points||0);
        $('#secretTrail').hidden=!(pet.points>=3);
        $('#lastVisit').textContent=seen?'上次见面　'+new Date(seen).toLocaleString('zh-CN'):'今天是我们第一次见面。';
        const band=$('#shoreCat .cat-wake');
        if(band){
            $('#shoreCat .dress')?.remove();
            $('#shoreCat').insertAdjacentHTML('beforeend',`<svg class="dress" viewBox="0 0 120 110"><path d="M25 50Q39 59 54 50" stroke-width="5" fill="none" stroke="${color}"/><circle cx="39" cy="56" r="3" fill="#ffd765"/></svg>`);
        }
        window.dispatchEvent(new CustomEvent('baypet',{detail:color}));
    }
    function meet(){
        if(!cat.open)cat.showModal();
        seen=pet.visit;update();pet.visit=Date.now();local('pet',JSON.stringify(pet));earn('cat');
    }
    function care(action){
        if(action===0)pet.meal=Date.now();
        if(action===2)pet.look=((pet.look||0)+1)%4;
        pet.points=(pet.points||0)+1;
        window.Isle?.diary(['喂了小鱼','摸了摸头','换了衣服'][action]);
        local('pet',JSON.stringify(pet));update(['好吃！','呼噜呼噜','新衣服真好看'][action]);
        if(!quiet)$('#headPat').animate([{transform:'translateY(0)'},{transform:'translateY(-9px) rotate(6deg)'},{transform:'translateY(0)'}],{duration:370});
    }
    ['feedPet','patPet','dressPet','headPat'].forEach((k,i)=>$('#'+k).onclick=()=>care(i===3?1:i));
    $('.island-pal')?.addEventListener('click',meet);
    pocket.onclick=meet;$('#goCat').onclick=()=>{settings.close();meet()};
    function delaySleep(){
        sleeping=false;pocket.classList.remove('asleep');
        clearTimeout(delaySleep.timer);
        delaySleep.timer=setTimeout(()=>{sleeping=true;pocket.classList.add('asleep');showPocket()},38000);
        showPocket();
    }
    ['scroll','pointerdown','keydown'].forEach(type=>addEventListener(type,delaySleep,{passive:true}));
    if(hero){
        const greet=document.createElement('button');
        greet.className='pet-hello';greet.textContent='陪橘子玩 ↗';greet.hidden=true;
        const orange=$('#shoreCat');orange.after(greet);
        let timer;
        orange.addEventListener('click',()=>{
            greet.hidden=false;clearTimeout(timer);timer=setTimeout(()=>greet.hidden=true,7800);
        });
        greet.onclick=()=>{greet.hidden=true;meet()};
        try{
            const letters=JSON.parse(get('letters'))||[];
            if(letters.some(l=>!l.read&&l.due<=new Date().toLocaleDateString('sv-SE'))){
                const inbox=document.createElement('a');
                inbox.href='pages/islands.html#mail';inbox.className='mail-ready';inbox.textContent='有一封未来的信等你拆开 ↗';
                $('.hero-copy').append(inbox);
            }
        }catch{}
    }
    delaySleep();update();
    Object.assign(Bayson,{season,time,meet,shade,settings:open});
})();
