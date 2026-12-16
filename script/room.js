(() => {
 const $=id=>document.getElementById(id);
 const {season,time,meet,shade,local}=Bayson;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const darkNow=()=>['night','midnight'].includes(time());
 let dark=darkNow(),refresh=()=>{},reset=()=>{};
 const room=$('doll'),canvas=$('roomStage');
 const game=$('minigame'),board=$('catcher'),ctx=board.getContext('2d');
 let playing=false,boat=220,score=0,letters=[],prev=0,frameID,left=false,right=false;
 function scoreLine(){
    $('mailScore').textContent='收到 '+score+' / 12　最高 '+Math.max(score,Number(local('mailBest'))||0);
 }
 function paint(){
    const g=ctx.createLinearGradient(0,0,0,330);
    g.addColorStop(0,'#6764c3');g.addColorStop(.78,'#ffc294');g.addColorStop(.79,'#147699');g.addColorStop(1,'#254879');
    ctx.fillStyle=g;ctx.fillRect(0,0,440,330);
    ctx.fillStyle='#fff0ba';ctx.beginPath();ctx.arc(330,197,41,0,7);ctx.fill();
    for(let j=0;j<35;j++)ctx.fillRect(j*67%440,j*43%140,2,2);
    for(const item of letters)if(!item.done){
        ctx.fillStyle='#fff9e7';ctx.fillRect(item.x-15,item.y-10,30,20);ctx.strokeStyle='#a7624c';
        ctx.beginPath();ctx.moveTo(item.x-15,item.y-10);ctx.lineTo(item.x,item.y+1);ctx.lineTo(item.x+15,item.y-10);ctx.stroke();
    }
    ctx.translate(boat,270);ctx.fillStyle='#fff7d3';ctx.fill(new Path2D('M0 -51L30 -6H0ZM-4 -41V-6H-26Z'));
    ctx.fillStyle='#f04c35';ctx.fill(new Path2D('M-38 0H38L26 17H-22Z'));ctx.resetTransform();
 }
 function loop(t){
    if(!playing)return;
    const dt=Math.min(.05,(t-prev)/1000);prev=t;
    boat=Math.max(38,Math.min(402,boat+(right-left)*dt*320));
    letters.forEach(item=>{
        if(item.done)return;
        item.y+=dt*item.v;
        if(item.y>238&&item.y<278&&Math.abs(item.x-boat)<46){item.done=true;score++;scoreLine()}
        if(item.y>310)item.done=true;
    });
    paint();
    if(letters.every(l=>l.done)){
        playing=false;local('mailBest',String(Math.max(score,+local('mailBest')||0)));
        $('playMail').textContent='再来一轮';return;
    }
    frameID=requestAnimationFrame(loop);
 }
 function openGame(){
    if(!game.open)game.showModal();paint();scoreLine();
 }
 $('playMail').onclick=()=>{
    if(playing){playing=false;cancelAnimationFrame(frameID);$('playMail').textContent='继续';return}
    if($('playMail').textContent!=='继续'){
        letters=Array.from({length:12},(_,i)=>({x:42+Math.random()*356,y:-i*141-18,v:135+4*i}));score=0;scoreLine();
    }
    playing=true;prev=performance.now();board.focus();$('playMail').textContent='暂停';loop(prev);
 };
 game.querySelector('button').onclick=()=>game.close();
 game.onclose=()=>{cancelAnimationFrame(frameID);playing=left=right=false;letters=[];score=0;$('playMail').textContent='开始游戏'};
 for(const event of ['keydown','keyup'])game.addEventListener(event,e=>{
    if(e.key==='ArrowLeft')left=event==='keydown';
    if(e.key==='ArrowRight')right=event==='keydown';
 });
 function move(e){const r=board.getBoundingClientRect();boat=Math.max(38,Math.min(402,(e.clientX-r.left)/r.width*440))}
 board.onpointermove=move;board.onpointerdown=move;
 function light(){
    room.dataset.dark=String(dark);
    $('roomClock').textContent=dark?'切到白天':'打开夜灯';refresh();
 }
 $('roomClock').onclick=()=>{dark=!dark;light()};
 $('roomReset').onclick=()=>{dark=darkNow();reset();light()};
 const actions=[['电脑','../index.html#projects'],['书架','AI.html'],['奖杯','../index.html#awards'],['相框','../index.html#school'],['窗户',()=>$('roomClock').click()],['橘子',meet],['信封','../index.html#contact'],['游戏机',openGame],['四季',Bayson.settings]];
 function select(i){const target=actions[i][1];if(typeof target==='string')location.assign(target);else target()}
 const buttons=actions.map(([name],i)=>{
    const b=document.createElement('button');b.innerHTML='<span>0'+(i+1)+'</span>'+name;
    b.onclick=()=>select(i);$('roomList').append(b);return b;
 });
 if(location.hash==='#game')openGame();
 light();
 function fallback(){
    canvas.hidden=true;room.classList.add('flat');$('roomHint').textContent='简易工作室 · 选择下方物件';
 }
 const T=window.THREE;
 if(!T)return fallback();
 T.ColorManagement.legacyMode=false;
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})}catch{return fallback()}
 renderer.outputEncoding=T.sRGBEncoding;
 renderer.setPixelRatio(Math.min(devicePixelRatio,window.islandLite?1:1.7));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 canvas.addEventListener('webglcontextlost',fallback);
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,5,-5,.1,85);
 const amb=new T.HemisphereLight(0xfff4f1,0xf7c694,.98);
 const sun=new T.DirectionalLight(0xffebc1,1.05);
 sun.position.set(3,9,5);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:25});
 sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005;sun.shadow.normalBias=.015;
 const bulb=new T.PointLight(0xffab49,1.8,5),screenGlow=new T.PointLight(0x6adfff,1,3.7);
 bulb.position.set(2.55,2.25,-1.65);screenGlow.position.set(0,2,-1.4);scene.add(amb,sun,bulb,screenGlow);
 const mats=new Map(),targets=[];
 let pick=null;
 function mesh(geo,c,x,y,z,parent=scene){
    if(typeof c!=='object'&&!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.83}));
    const o=new T.Mesh(geo,mats.get(c)||c);
    o.position.set(x,y,z);o.castShadow=!c.isMeshBasicMaterial;o.receiveShadow=true;
    parent.add(o);if(pick!==null){o.userData.action=pick;targets.push(o)}
    return o;
 }
 const cube=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,20,14);
 function box(c,x,y,z,w,h,d,parent){const o=mesh(cube,c,x,y,z,parent);o.scale.set(w,h,d);return o}
 function oval(c,x,y,z,w,h,d,parent){const o=mesh(sphere,c,x,y,z,parent);o.scale.set(w,h,d);return o}
 const cyl=(c,x,y,z,r,h,r2=r,parent)=>mesh(new T.CylinderGeometry(r,r2,h,24),c,x,y,z,parent);
 const glow=c=>new T.MeshBasicMaterial({color:c});
 const wood=0xb4613b,oak=0xf0aa61,brown=0x683831,ink=0x252948,white=0xfff0cc,orange=0xf3943d,gold=0xffbb19;
 const books=[0x327887,0xd96745,0xf5bc56,0x374889,0xffe3a5,0x7e98db];
 // Open-front timber model, with individually laid floorboards and recessed frames.
 box(brown,0,-.22,0,8.34,.4,6.38);
 for(let i=0;i<16;i++)box(i%2?0xd98954:0xe49961,i*.5-3.75,.01,0,.493,.10,6.12);
 box(0xffd7a1,-4,2.34,0,.19,4.78,6.27);
 box(0xf5bd9a,0,2.34,-3,8.16,4.78,.19);
 box(wood,-4,4.75,0,.26,.12,6.28);box(wood,0,4.75,-3,8.24,.12,.27);
 box(wood,-4,2.35,3.08,.26,4.8,.14);box(wood,4,2.35,-3,.16,4.8,.28);
 box(wood,-3.87,.2,0,.14,.35,6);box(wood,0,.2,-2.89,8,.35,.13);
 // Draw the window on a canvas texture. It is also a lamp at night.
 pick=4;
 const vista=document.createElement('canvas');vista.width=896;vista.height=360;
 const view= vista.getContext('2d'),texture=new T.CanvasTexture(vista);texture.encoding=T.sRGBEncoding;
 const glass=new T.MeshBasicMaterial({map:texture});
 const windowPane=box(glass,.46,3.28,-2.85,5.64,2.05,.12);windowPane.castShadow=false;
 function sky(){
    const palette={winter:['#7ca7e8','#fff6ce','#afdbef'],summer:['#4db8ff','#fff4c8','#11a99b'],spring:['#8cd0ff','#ffe6d5','#ff8aac'],autumn:['#fd9661','#fff5a8','#e5621d']}[season()];
    const grad=view.createLinearGradient(0,0,0,300);
    grad.addColorStop(0,dark?'#111046':palette[0]);grad.addColorStop(1,dark?'#8348b2':palette[1]);
    view.fillStyle=grad;view.fillRect(0,0,896,360);
    view.fillStyle='#fff5b4';view.beginPath();view.arc(652,105,47,0,Math.PI*2);view.fill();
    if(dark)for(let i=0;i<74;i++)view.fillRect(i*67%896,i*189%172,3,3);
    view.fillStyle=dark?'#1b2041':'#6899bc';
    for(let i=0;i<30;i++){
        const y=140+i*47%120;
        view.fillRect(i*31,y,28,170);
        if(dark){view.fillStyle='#ffe67d';for(let j=0;j<4;j++)view.fillRect(i*31+5,y+j*15+6,8,6);view.fillStyle='#1b2041'}
    }
    view.fillStyle=dark?'#253776':'#65bfd8';view.fillRect(0,280,896,80);
    view.fillStyle=dark?'#37335a':palette[2];
    for(let i=0;i<22;i++){view.beginPath();view.arc(i%2?850+i*9%80:i*11%106,i*39%360,17+i%4*7,0,7);view.fill()}
    texture.needsUpdate=true;
 }
 for(const x of [-2.4,-.52,1.35,3.29])box(white,x,3.28,-2.7,.09,2.18,.2);
 for(const y of [2.2,4.36])box(white,.46,y,-2.68,5.93,.13,.28);
 box(white,.46,3.91,-2.72,5.7,.045,.11);
 for(let i=0;i<7;i++)cyl(i%2?0x348c88:0x51a3a0,3.12+i*.12,2.57,-2.51+i%2*.08,.095,3.98,.105);
 // Shelves and book spines.
 pick=1;
 for(let i=0;i<=5;i++)box(oak,-3.42,.19+i*.73,-1.3,.88,.105,2.74);
 for(const z of [-2.67,.06])box(wood,-3.42,2.02,z,.88,3.79,.13);
 for(let r=0;r<5;r++)for(let j=0;j<11;j++){
    if((j>7&&r%2===0)||(r===3&&j<4))continue;
    const h=.4+(r*7+j)%4*.054,z=-2.43+j*.224,y=.25+r*.73;
    box(books[(r+j)%6],-3.4,y+h/2,z,.66,h,.2);
    box(white,-3.06,y+h*.7,z,.013,.026,.139);
 }
 pick=2;
 box(brown,-3.36,3.98,-.6,.54,.17,.55);cyl(gold,-3.36,4.2,-.6,.09,.38,.2);cyl(gold,-3.36,4.49,-.6,.32,.35,.135);
 for(const z of [-.9,-.3])mesh(new T.TorusGeometry(.145,.036,8,24),gold,-3.36,4.48,z).rotation.y=Math.PI/2;
 pick=3;
 box(brown,-3.84,3.24,1.54,.13,1.66,1.9);box(white,-3.75,3.24,1.54,.08,1.5,1.74);
 box(0x72bbcf,-3.69,3.24,1.54,.055,1.27,1.49);
 oval(0xffcc56,-3.64,3.57,1.83,.04,.2,.2);
 for(let i=0;i<3;i++)box(i%2?0x377f6a:0x41667e,-3.62+i*.02,2.9,1.14+i*.4,.055,.64,.64).rotation.x=.785;
 // Desk, monitor, keyboard, small lamp and paper envelope.
 pick=null;
 box(oak,.38,1.29,-1.89,5.2,.19,1.73);
 for(const x of [-1.94,2.65])for(const z of [-2.53,-1.25])box(brown,x,.68,z,.14,1.26,.14);
 for(let j=0;j<3;j++){box(wood,2.13,.32+j*.33,-1.87,1.15,.3,1.38);box(white,2.13,.32+j*.33,-1.16,.34,.05,.06)}
 pick=0;
 box(ink,0,1.45,-2.02,.76,.09,.48);box(ink,0,1.69,-2.09,.18,.53,.17);
 box(ink,0,2.24,-2.05,2.21,1.22,.18);box(glow(0x263563),0,2.24,-1.94,2.07,1.08,.035);
 for(let j=0;j<9;j++)box(glow([0x92ece2,0xffad82,0x82b6ff][j%3]),-.63+j%3*.22,2.65-j*.097,-1.916,.39+(j%3)*.28,.034,.02);
 box(ink,.08,1.42,-1.33,1.46,.07,.45);
 for(let j=0;j<3;j++)for(let i=0;i<12;i++)box(i===11?orange:white,-.55+i*.115,1.47,-1.46+j*.12,.09,.04,.09);
 oval(white,1.14,1.46,-1.4,.14,.075,.2);
 pick=6;
 box(white,-1.58,1.41,-1.52,.78,.042,.52);
 for(const side of [-1,1])box(wood,-1.58+side*.18,1.44,-1.56,.44,.012,.019).rotation.y=side*.57;
 cyl(0xc8342a,-1.58,1.461,-1.45,.078,.021);
 pick=null;
 cyl(0x295957,2.38,1.45,-1.88,.31,.1);
 cyl(0x295957,2.38,1.94,-1.88,.037,1.04);
 cyl(0x35837a,2.38,2.57,-1.88,.21,.47,.44);
 oval(glow(0xffed97),2.38,2.34,-1.88,.34,.07,.34);
 cyl(white,1.58,1.58,-1.96,.18,.38,.16);cyl(brown,1.58,1.777,-1.96,.146,.012);
 // Rug, padded chair and floor console.
 for(let j=0;j<4;j++)oval([0x734055,0xffebbb,0xdb6043,0xd76148][j],.2,.067+j*.014,.89,2.68-j*.115,.022,1.92-j*.095);
 for(let i=0;i<30;i++)oval(white,.2+2.25*Math.cos(i*.2094),.14,.89+1.56*Math.sin(i*.2094),.072,.01,.04);
 const seat=0x328c85;
 for(const x of [-.96,.06])for(const z of [-.68,.17])cyl(wood,x,.47,z,.062,.75,.086);
 oval(seat,-.45,.92,-.23,.89,.25,.71);
 oval(seat,-.45,1.42,.26,.82,.77,.19).rotation.x=.18;
 for(let i=0;i<3;i++)oval(0x66b4ac,-.85+i*.4,1.59,.47,.065,.065,.024);
 pick=7;
 box(ink,-2.48,.38,1.52,1.47,.56,1.14);box(oak,-2.48,.7,1.52,1.6,.12,1.24);
 const consoleBox=box(ink,-2.48,1.09,1.49,.96,.57,.16);consoleBox.rotation.x=-.08;
 box(glow(0x629bd0),-2.48,1.1,1.58,.82,.436,.026);
 for(const i of [-1,1]){
    box(i===1?0xf84f3c:0x20c9cb,-2.48+i*.535,1.09,1.49,.21,.56,.205);
    oval(ink,-2.48+i*.535,1.14,1.599,.062,.062,.03);
 }
 for(let i=0;i<4;i++)box(glow(0xffe4a4),-2.82+i*.21,.965+i%3*.074,1.6,.15,.07,.03);
 pick=8;
 cyl(white,3.17,.51,-.07,.52,.86,.38);cyl(brown,3.17,.952,-.07,.47,.03);
 for(let j=0;j<14;j++){
    const a=j*2.4;
    const leaf=oval([0x158059,0x75a839,0x2f956c][j%3],3.17+.3*Math.cos(a),1.37+j%3*.25,-.07+.3*Math.sin(a),.16,.72,.21);
    leaf.rotation.z=-Math.cos(a)*.68;leaf.rotation.x=Math.sin(a)*.68;
 }
 // Cat curled on a cushion. Its collar follows the visitor's saved choice.
 pick=5;
 oval(0xffcb61,1.61,.29,1.51,.98,.19,.79);
 const cat=new T.Group();cat.position.set(1.53,.51,1.57);scene.add(cat);
 oval(orange,.12,.22,-.09,.61,.32,.44,cat);
 oval(orange,-.22,.52,.24,.39,.36,.34,cat);
 const collar=cyl(shade(),-.22,.32,.24,.34,.085,.34,cat);
 for(const j of [-1,1]){
    cyl(orange,-.22+j*.225,.82,.24,.015,.31,.132,cat);
    oval(brown,-.22+j*.136,.55,.545,.033,.045,.027,cat);
    oval(white,-.22+j*.17,.057,.39,.13,.09,.14,cat);
 }
 oval(0xaa4934,-.22,.465,.57,.045,.026,.028,cat);
 oval(orange,.37,.105,.32,.36,.098,.109,cat);
 pick=null;
 addEventListener('baypet',e=>{collar.material=new T.MeshStandardMaterial({color:e.detail});dirty=true});
 let dirty=true,angle=.61,drag=null,visible=true,last=0;
 function position(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const k=Math.min(w/11.9,(h-(w<705?217:110))/9.5);
    camera.left=-w/(2*k);camera.right=-camera.left;
    camera.top=(h/2-(w<705?22:0))/k;camera.bottom=camera.top-h/k;
    camera.position.set(15*Math.sin(angle),12.6,15*Math.cos(angle));
    camera.lookAt(0,1.9,0);camera.updateProjectionMatrix();
    dirty=true;
 }
 refresh=()=>{
    sky();amb.intensity=dark?.36:.99;amb.color.setHex(dark?0x91aaff:0xfff7ef);
    sun.intensity=dark?.28:1.12;sun.color.setHex(dark?0x9babff:0xffe3c6);
    bulb.intensity=dark?3:.58;screenGlow.intensity=dark?1.3:.26;
    dirty=true;
 };
 reset=()=>{angle=.61;position()};
 addEventListener('bayweather',refresh);
 new ResizeObserver(()=>{renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);position()}).observe(canvas);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting}).observe(canvas);
 const ray=new T.Raycaster();
 function hit(e){
    const r=canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),camera);
    return ray.intersectObjects(targets,false)[0]?.object.userData.action;
 }
 function hover(i,e){
    const tip=$('roomTip');
    buttons.forEach((b,j)=>b.classList.toggle('highlight',i===j));
    tip.hidden=i===undefined;canvas.style.cursor=tip.hidden?'grab':'pointer';
    if(!tip.hidden){
        const r=canvas.getBoundingClientRect();
        tip.style.left=Math.max(50,Math.min(r.width-50,e.clientX-r.left))+'px';tip.style.top=(e.clientY-r.top)+'px';
        tip.textContent=actions[i][0]+' ↗';
    }
 }
 canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,angle};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{
    if(!drag)return hover(hit(e),e);
    angle=Math.max(.14,Math.min(1.25,drag.angle-(e.clientX-drag.x)*.006));position();hover();
 };
 canvas.onpointerup=e=>{
    if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6){
        const id=hit(e);if(id!==undefined)select(id);
    }
    drag=null;hover();
 };
 canvas.onpointercancel=()=>{drag=null};canvas.onpointerleave=()=>hover();
 function frame(t){
    if(canvas.hidden)return;
    requestAnimationFrame(frame);
    if(!visible||document.hidden||(!dirty&&(still||t-last<(window.islandLite?90:67))))return;
    if(!still)cat.scale.y=1+Math.sin(t*.002)*.032;
    renderer.render(scene,camera);last=t;dirty=false;
 }
 position();light();requestAnimationFrame(frame);
})();
