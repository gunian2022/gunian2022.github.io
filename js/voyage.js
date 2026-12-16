(() => {
    'use strict';
    const $=id=>document.getElementById(id);
    const {local,earn}=Bayson;
    const destinations=[
        ['内容小屋','拆开玻璃屋，看看 83 个语义片段。','semantic-space.html',.75,-.8,-3.35,.3],
        ['AI 实验室','探索视频生成、智能体和自动化项目。','../index.html?collection=ai#projects',-6.75,-4.4,-3.35,-6.3],
        ['知识图书馆','翻阅六个主题的 35 条笔记。','AI.html',6.75,-4.4,3.35,-6.3],
        ['工具工坊','打开十六个随手可用的开发工具。','tool.html',-6.75,3.3,-3.35,6.9],
        ['项目展示馆','从界面到录像，走过实际业务流程。','demo.html',6.75,3.3,3.35,6.9],
        ['成长灯塔','沿着站点，回看校园与工程经历。','../index.html#journey',-2,5.2,3.35,.3],
        ['星愿湾','隐藏坐标已解锁。向夜空的流星许个愿吧。','../index.html#wish',0,-6.6,0,12.8]
    ];
    const ocean=$('ocean'), canvas=$('sea');
    let existing;
    try{existing=JSON.parse(local('ports'));}catch{}
    const visits=new Set([0,...(Array.isArray(existing)?existing.filter(n=>Number.isInteger(n)&&n>=0&&n<7):[])]);
    const unlocked=()=>destinations.slice(0,6).every((_,i)=>visits.has(i));
    const count=()=>unlocked()?7:6;
    const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let night=false,paused=quiet,active=0,sailing=false,sceneAPI;
    const number=i=>String(i+1).padStart(2,'0');
    window.BayVoyage={destinations,visits,unlocked,position:()=>active,night:()=>night,sailing:()=>sailing};
    function paint() {
        $('portNo').textContent=number(active);
        $('portName').textContent=destinations[active][0];
        $('portDesc').textContent=destinations[active][1];
        $('state').textContent=sailing?'航行中　/　SAILING':'已靠岸　/　PORT '+number(active);
        $('counter').textContent='已到访 '+visits.size+' / '+count()+'　·　'+(sceneAPI?'点选目的地启航':'简易航线图');
        $('disembark').setAttribute('aria-disabled',String(sailing));
        $('disembark').textContent=sailing?'航行中':'上岛 ↗';
        if(sailing)$('disembark').removeAttribute('href');
        else $('disembark').href=destinations[active][2];
        $('atlasHint').textContent=unlocked()?'星愿湾已出现在航线表上。':'到访六座岛屿后，海图会多出一个秘密坐标。';
        [...$('ports').children].forEach((button,i)=>{
            button.setAttribute('aria-pressed',String(i===active));
            button.classList.toggle('visited',visits.has(i));
        });
    }
    function arrive() {
        sailing=false;
        visits.add(active);local('ports',JSON.stringify([...visits]));
        if(unlocked()&&$('ports').children.length===6){
            earn('map');addPort(6);sceneAPI?.layout();
        }
        if(active===6)earn('secret');
        dispatchEvent(new Event('moored'));
        paint();
    }
    function travel(i) {
        if(sailing||i===active)return;
        active=i;
        if(!sceneAPI||paused)return arriveAndSnap();
        sailing=true;paint();sceneAPI.travel(i);
    }
    function arriveAndSnap(){sceneAPI?.snap();arrive();}
    function addPort(i){
        const [name,,url]=destinations[i];
        const pin=document.createElement('button');
        pin.type='button';pin.textContent=name;pin.onclick=()=>travel(i);
        $('ports').append(pin);
        const row=document.createElement('div');
        const go=pin.cloneNode(true);
        go.textContent=number(i)+'　'+name;
        go.onclick=()=>{$('atlas').close();travel(i);};
        const link=document.createElement('a');
        link.href=url;link.textContent='直接打开 ↗';link.setAttribute('aria-label','打开'+name);
        row.append(go,link);$('locations').append(row);
    }
    for(let i=0;i<count();i++)addPort(i);
    $('routes').onclick=()=>$('atlas').showModal();
    $('atlas').querySelector('button').onclick=()=>$('atlas').close();
    $('weather').onclick=()=>{
        night=!night;ocean.classList.toggle('moonlit',night);
        $('weather').textContent=night?'日航':'夜航';
        $('weather').setAttribute('aria-pressed',String(night));
        sceneAPI?.illuminate();
    };
    function motion(){
        $('soundless').setAttribute('aria-pressed',String(paused));
        $('soundless').textContent=paused?'开始动画':'暂停动画';
    }
    $('soundless').onclick=()=>{
        paused=!paused;motion();
        if(paused&&sailing)arriveAndSnap();
        sceneAPI?.redraw();
    };
    motion();
    function flat(){
        ocean.classList.add('flat');canvas.hidden=true;$('soundless').hidden=true;
        sceneAPI=null;
        if(sailing)arrive();else paint();
    }
    if(!window.THREE)return flat();
    let renderer;
    try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});}
    catch{return flat();}
    canvas.addEventListener('webglcontextlost',flat);
    const T=THREE, scene=new T.Scene(),camera=new T.OrthographicCamera(-12,12,8,-8,.1,120);
    renderer.outputEncoding=T.sRGBEncoding;
    const ambient=new T.HemisphereLight(0xfff9ed,0x86b2df,.86);
    const key=new T.DirectionalLight(0xffedcb,1.12);
    key.position.set(-6,10,5);scene.add(ambient,key);
    const rim=new T.DirectionalLight(0x85e7ff,.4);
    rim.position.set(4,3,-5);scene.add(rim);
    const uniforms={
        uTime:{value:0},uNight:{value:0},uPorts:{value:destinations.map(()=>new T.Vector2(90,90))}
    };
    const water=new T.Mesh(new T.PlaneGeometry(210,210),new T.ShaderMaterial({
        uniforms,vertexShader:'varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
        fragmentShader:[
          'varying vec3 p;uniform float uTime,uNight;uniform vec2 uPorts[7];',
          'float h(vec2 x){return fract(sin(dot(x,vec2(83.21,147.6)))*4539.47);}',
          'void main(){vec2 q=p.xz;float t=uTime; float d=99.;',
          'for(int j=0;j<7;j++){d=min(d,length(q-uPorts[j])-(j==0?2.14:1.76));}',
          'float k=clamp(.57-.048*q.y+.07*sin(.7*q.x+.22*q.y),0.,1.);',
          'vec3 c=mix(mix(vec3(.095,.53,.82),vec3(.52,.92,.92),k),mix(vec3(.032,.1,.29),vec3(.09,.32,.49),k),uNight);',
          'float wave=sin(2.4*q.x+t)*.04+cos(q.y*3.+q.x*2.2-t*.9)*.05;',
          'c+=vec3(.0,.14,.065)*exp(-max(0.,d)*1.05);',
          'float band=fract((d+wave)*2.2-t*.17);',
          'c+=vec3(.5,.7,.75)*(1.-smoothstep(.45,1.75,d))*smoothstep(.86,.98,band)*.61;',
          'c*=.72+.28*smoothstep(-.14,.25,d);',
          'vec2 a=vec2(q.x*1.12+sin(q.y*17.+t)*.16,q.y*5.6+wave*2.);',
          'float f=h(floor(a));float b=length((fract(a)-.5)*vec2(1.,3.6));',
          'c+=vec3(.58,.76,.81)*step(.73,f)*(1.-smoothstep(.07,.32,b))*(.45+.43*sin(t*1.5+f*65.));',
          'gl_FragColor=vec4(c,1.);}'
        ].join('\n')
    }));
    water.rotation.x=-Math.PI/2;scene.add(water);
    const matte=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.8});
    const glass=new T.MeshBasicMaterial({vertexColors:true});
    const light=new T.MeshBasicMaterial({color:0xffdf86});
    // Batch each diorama by material to keep the number of WebGL draw calls small.
    function figure(build){
        const group=new T.Group(), batches=[[],[],[]];
        function place(geo,c,x,y,z,rx=0,ry=0,rz=0,kind=0){
            const color=new T.Color(c);
            if(T.ColorManagement.legacyMode)color.convertSRGBToLinear();
            geo.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
            const arr=geo.attributes.position,indices=geo.index;
            const batch=batches[kind];
            for(let k=0;k<(indices?indices.count:arr.count);k++){
                const i=indices?indices.getX(k):k;
                batch.push(arr.getX(i),arr.getY(i),arr.getZ(i),color.r,color.g,color.b);
            }
            geo.dispose();
        }
        const box=(c,x,y,z,w,height,d,ry=0,rz=0,k=0)=>place(new T.BoxGeometry(w,height,d),c,x,y,z,0,ry,rz,k);
        const cyl=(c,x,y,z,r,base,height,seg=16,k=0)=>place(new T.CylinderGeometry(r,base,height,seg),c,x,y,z,0,0,0,k);
        const ball=(c,x,y,z,r,k=0)=>place(new T.DodecahedronGeometry(r),c,x,y,z,0,.4,.18,k);
        build({place,box,cyl,ball});
        batches.forEach((a,j)=>{
            if(!a.length)return;
            const data=new T.InterleavedBuffer(new Float32Array(a),6);
            const geo=new T.BufferGeometry();
            geo.setAttribute('position',new T.InterleavedBufferAttribute(data,3,0));
            geo.setAttribute('color',new T.InterleavedBufferAttribute(data,3,3));
            geo.computeVertexNormals();
            group.add(new T.Mesh(geo,[matte,glass,light][j]));
        });
        return group;
    }
    const cream=0xfff4cf,navy=0x233b62,red=0xe54a36,wood=0xae6e45,gold=0xffad3a;
    const islands=destinations.map((_,i)=>{
        const base=figure(({place,box,cyl,ball})=>{
            const r=i===0?2.14:1.76;
            cyl(0x29c2b9,0,.018,0,r+.18,r+.25,.035,28);
            cyl(0xffd294,0,.127,0,r,r+.07,.2,20);
            cyl(0xffe6a2,0,.258,0,r-.07,r,.1,20);
            cyl(i===6?0xb191db:0x8fc759,0,.348,0,r-.31,r-.17,.15,20);
            cyl(0x78b86e,0,.434,-.1,r-.58,r-.58,.036,22);
            for(let j=0;j<10;j++){
                const a=j*2.399+i;
                ball(j%2?0x7893a1:0xbcd0c1,Math.sin(a)*(r+.06),.15,Math.cos(a)*(r+.06),.12+(j%3)*.043);
            }
            for(const [x,z,height] of [[-1.16,-.28,1.26],[1.15,-.48,1.59],[.98,.54,.85],[-1.16,.44,.68]]){
                const h=height*(i===0?1.18:1);
                cyl(wood,x,.63,z,.074,.09,.56,7);
                if(i%2){
                    ball(0x20a273,x,.42+h*.54,z,h*.3);
                    ball(0x78ca51,x-.12,.5+h*.66,z,h*.22);
                }else{
                    cyl(0x197e66,x,.42+h*.56,z,0,h*.32,h*.73,8);
                    cyl(0x35b26f,x,.42+h*.81,z,0,h*.24,h*.63,8);
                }
            }
            for(let f=0;f<13;f++){
                const a=1.2+f*.36;
                ball(f%2?cream:gold,Math.sin(a)*(r-.46),.49,Math.cos(a)*(r-.46),.055);
            }
            for(let j=0;j<7;j++)box(0xd79960,0,.36,r-.72+j*.215,.73,.095,.195);
            for(const x of [-.3,.3])for(const z of [r-.35,r+.54])cyl(wood,x,.27,z,.065,.065,.57,7);
            box(cream,0,.42,.93,.51,.04,.87);
            if(i===0 || i===2 || i===3){
                const roof=[red,0,0x3869b3,0xf09237][i];
                const w=i===3?1.45:1.72;
                box(cream,0,1.03,0,w,1.13,1.39);
                box(0xe3a16b,0,.56,0,w+.05,.18,1.44);
                for(const sign of [-1,1]){
                    box(roof,sign*w*.28,1.73,0,w*.72,.15,1.7,0,-sign*.49);
                    for(let j=0;j<8;j++)box(roof,sign*w*.28,1.81,j*.202-.72,w*.72,.063,.058,0,-sign*.49);
                    box(navy,sign*.54,1.18,.719,.28,.44,.05);
                    box(gold,sign*.54,1.2,.759,.21,.31,.032,0,0,2);
                    box(cream,sign*.54,1.19,.79,.029,.34,.023);
                    box(navy,sign*(w/2+.01),1.16,.03,.045,.53,.8);
                    box(0x92d8ed,sign*(w/2+.035),1.16,.03,.045,.43,.67);
                }
                box(wood,0,1,.73,.4,.88,.08);ball(gold,.13,1,.8,.045);
                box(0xb26043,.53,1.97,-.25,.24,.9,.29);
                box(cream,.53,2.41,-.25,.32,.1,.36);
                box(cream,0,1.64,0,.84,.34,1.4);
                if(i===0){
                    cyl(navy,-.98,1.85,.45,.025,.025,2.84,7);
                    box(red,-.73,3.05,.44,.46,.28,.052);
                    box(cream,-.72,3.05,.48,.12,.12,.036);
                }else if(i===2){
                    for(let b=0;b<4;b++)box([red,gold,0x69d4bc,0x6665b2][b],-.89,.56+.14*b,.85,.55,.13,.5,b*.14);
                }else{
                    cyl(0xb86b4b,-.32,1.47,-.39,.16,.22,1.95,12);
                    cyl(navy,-.32,2.44,-.39,.22,.22,.15,12);
                    for(let k=0;k<6;k++)box(gold,-.55,1.07,.8,.14,.85,.12,0,k*Math.PI/3);
                    ball(navy,-.55,1.07,.9,.19);
                }
            }else if(i===1){
                cyl(0x5384bc,0,.57,0,1.09,1.13,.25,16);
                cyl(cream,0,1.09,0,1,1,.95,16);
                cyl(navy,0,1.51,0,1.04,1.04,.3,16);
                place(new T.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),0x68beff,0,1.62,0);
                box(navy,0,2.38,.46,.35,.33,1.12,0,0);
                ball(0x72ffff,0,2.38,1.24,.17,1);
                for(let j=-2;j<=2;j++)box(0x8df6ec,j*.36,1.5,Math.sqrt(1.053-(j*.36)**2),.22,.16,.08,0,0,1);
                box(navy,0,.88,1,.4,.55,.12);
            }else if(i===4){
                box(navy,0,1.06,0,1.82,1.23,1.22);
                box(cream,0,1.44,.65,2.05,1.03,.15);
                box(0x4654aa,0,1.44,.75,1.86,.88,.06);
                place(new T.CylinderGeometry(.31,.31,.09,3),cream,.02,1.44,.81,Math.PI/2,0,Math.PI/2,1);
                for(let j=-3;j<=3;j++)box(j%2?red:cream,j*.27,.94,.86,.278,.16,.46);
                for(let j=-1;j<2;j++)box(gold,j*.48,.66,.64,.37,.4,.13,0,0,2);
                for(const x of [-.39,.39])place(new T.CylinderGeometry(.3,.3,.3,14),navy,x,2.1,.05,Math.PI/2);
            }else if(i===5){
                for(let j=0;j<5;j++)cyl(j%2?red:cream,0,.65+j*.44,0,.52-.047*j,.567-.047*j,.45,16);
                cyl(navy,0,2.84,0,.61,.6,.13,16);
                cyl(gold,0,3.18,0,.38,.38,.58,12,2);
                for(const x of [-.28,.28])box(navy,x,3.18,.26,.055,.61,.055);
                cyl(red,0,3.69,0,0,.63,.55,16);
                ball(gold,0,4.01,0,.085,1);
            }else{
                cyl(0x51578c,0,.58,0,.7,.87,.3);
                place(new T.OctahedronGeometry(.78),0x8755ed,0,1.62,0,0,.3,.14);
                place(new T.TorusGeometry(.98,.048,6,36),gold,0,1.6,0,.68,0,.34,1);
                ball(0xffefd4,.95,1.67,.16,.12,1);
            }
        });
        base.rotation.y=i%2?.28:-.32;
        base.traverse(child=>{child.userData.port=i;});
        scene.add(base);return base;
    });


    const lights=new T.BufferGeometry();
    const sparks=[];
    for(let j=0;j<17;j++){
        const angle=j*2.4,r=1.48+.39*Math.sin(j*9);
        sparks.push(r*Math.cos(angle),.77+.35*Math.sin(j*1.7),r*Math.sin(angle));
    }
    lights.setAttribute('position',new T.Float32BufferAttribute(sparks,3));
    const glow=new T.PointsMaterial({color:0xffea91,size:.072,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
    const fireflies=islands.map(island=>{
        const points=new T.Points(lights,glow);
        points.raycast=()=>{};
        island.add(points);
        return points;
    });
    const boat=figure(({place,box,cyl})=>{
        cyl(0x863c27,0,.14,0,.43,.28,.27,7);
        cyl(cream,0,.27,0,.45,.44,.09,7);
        cyl(wood,0,.81,0,.031,.04,1.16,6);
        box(red,.13,1.33,0,.25,.16,.05);
        const sail=new T.Shape();
        sail.moveTo(.03,.39);sail.lineTo(.04,1.23);sail.lineTo(.56,.42);
        place(new T.ShapeGeometry(sail),0xfffcda,0,0,0);
        place(new T.ShapeGeometry(sail),0xff8059,0,0,0,0,Math.PI);
    });
    const sailMaterial=matte.clone();sailMaterial.side=T.DoubleSide;
    boat.children[0].material=sailMaterial;
    scene.add(boat);
    const birds=Array.from({length:6},(_,i)=>{
        const wing=figure(({box})=>{
            for(const sign of [-1,1])box(cream,sign*.14,0,0,.32,.048,.095,0,sign*.33);
        });
        scene.add(wing);return wing;
    });
    const line=new T.Line(new T.BufferGeometry(),new T.LineDashedMaterial({color:0xe3ffff,dashSize:.18,gapSize:.19}));
    line.visible=false;scene.add(line);
    const beacon=new T.Mesh(new T.ConeGeometry(.74,5.8,18,1,true),new T.MeshBasicMaterial({color:0xffedb0,transparent:true,opacity:.19,depthWrite:false}));
    beacon.geometry.translate(0,-2.9,0);beacon.geometry.rotateZ(Math.PI/2);scene.add(beacon);
    const targets=destinations.map(()=>new T.Vector3());
    // Whales surface beyond the western shoal. A smaller pod crosses the east.
    const pod=[0,1,2].map(i=>{
        const animal=figure(({place,box,ball})=>{
            const skin=i?0x669fc6:0x285b92;
            const oval=(color,x,y,z,a,b,c,ry=0)=>{
                const shape=new T.SphereGeometry(1,12,8);shape.scale(a,b,c);
                place(shape,color,x,y,z,0,ry);
            };
            oval(skin,0,0,0,1.06,.39,.45);
            oval(0xe7fcff,.1,-.12,0,1,.31,.44);
            oval(skin,-.94,.06,0,.48,.17,.18);
            for(const side of [-1,1]){
                oval(skin,-1.3,.19,side*.21,.33,.07,.16,-side*.76);
                oval(skin,-.09,-.04,side*.42,.32,.064,.14,side*.73);
                ball(0x152947,.68,.065,side*.32,.055);
            }
            if(i){
                oval(skin,1.02,0,0,.36,.11,.11);
                place(new T.ConeGeometry(.17,.36,6),skin,-.24,.44,0,0,0,.41);
            }else for(let j=0;j<7;j++)ball(0xdcfdff,.26+.27*Math.cos(j),.42+j*.086,Math.sin(j)*.09,.05);
        });
        animal.scale.setScalar(i?.42:.77);scene.add(animal);return animal;
    });
    const wildlifePhase=Math.random()*6;
    let portrait=false,route=null,travelStart=0,seconds=0,dirty=true;

    function redraw(){dirty=true;}
    function layout(){
        const w=ocean.clientWidth,h=ocean.clientHeight;
        portrait=w/h<1.04;
        const width=portrait?13.2:22.5;
        const height=portrait?(unlocked()?20:16.4):unlocked()?13.7:12.4;
        const scale=Math.min((w-20)/width,(h-(portrait?238:190))/height);
        const middle=portrait?(unlocked()?3.2:.3):unlocked()?-.5:.3;

        renderer.setPixelRatio(Math.min(devicePixelRatio,window.islandLite?1:1.75));renderer.setSize(w,h,false);
        camera.position.set(0,26,middle+29);
        camera.lookAt(0,.72,middle);
        camera.left=-w/scale/2;camera.right=-camera.left;
        camera.top=(h*.5-(portrait?5:17))/scale;camera.bottom=camera.top-h/scale;
        camera.updateProjectionMatrix();camera.updateMatrixWorld();
        islands.forEach((island,i)=>{
            const id=portrait?5:3;
            const x=destinations[i][id];
            const stretch=portrait?Math.max(1,Math.min(1.46,(h-220)/(scale*height))):1;
            const z=middle+(destinations[i][id+1]-middle)*stretch;
            island.position.set(x,0,z);
            island.visible=i<count();
            uniforms.uPorts.value[i].set(island.visible?x:90,z);
            targets[i].copy(island.localToWorld(new T.Vector3(i%2?.86:-.86,.1,i?2.6:2.96)));
            if(!island.visible)return;
            const pos=new T.Vector3(x,0,z+(i?1.88:2.23)).project(camera);
            const pin=$('ports').children[i];
            pin.style.left=((pos.x+1)*w/2)+'px';
            pin.style.top=((1-pos.y)*h/2+10)+'px';
        });
        beacon.position.copy(islands[5].position);beacon.position.y=3.18;
        if(sailing)arriveAndSnap();else snap();
        redraw();
    }
    // Shortest visible path around the circular shorelines. The boat always
    // leaves and arrives at its jetty, including when the map reflows.
    function course(a,b){
        const centers=islands.slice(0,count()).map((island,i)=>({point:island.position,r:i===0?2.55:2.18}));
        const points=[a.clone(),b.clone()];
        for(const c of centers){
            for(let i=0;i<12;i++){
                const t=Math.PI*i/6;
                points.push(new T.Vector3(c.point.x+Math.sin(t)*(c.r+.18),.1,c.point.z+Math.cos(t)*(c.r+.18)));
            }
        }
        function clear(p,q){
            const segment=new T.Line3(p,q);
            return centers.every(c=>segment.closestPointToPoint(c.point,true,new T.Vector3()).distanceTo(c.point)>=c.r);
        }
        const dist=points.map(()=>Infinity),prev=[],seen=new Set();
        dist[0]=0;
        while(seen.size<points.length){
            let cur=-1;
            points.forEach((_,i)=>{if(!seen.has(i)&&(cur<0||dist[i]<dist[cur]))cur=i;});
            if(cur===1||!Number.isFinite(dist[cur]))break;
            seen.add(cur);
            points.forEach((p,i)=>{
                if(seen.has(i))return;
                const d=dist[cur]+points[cur].distanceTo(p);
                if(d<dist[i]&&clear(points[cur],p)){dist[i]=d;prev[i]=cur;}
            });
        }
        const path=[points[1]];
        for(let i=prev[1];i>0;i=prev[i])path.unshift(points[i]);
        path.unshift(points[0]);
        return new T.CatmullRomCurve3(path,false,'catmullrom',.3);
    }
    function beginSailing(i){
        route=course(boat.position,targets[i]);
        travelStart=performance.now();
        line.geometry.dispose();line.geometry=new T.BufferGeometry().setFromPoints(route.getPoints(90));
        line.computeLineDistances();line.visible=true;
        redraw();
    }
    function snap(){
        route=null;line.visible=false;
        boat.position.copy(targets[active]);redraw();
    }
    function illuminate(){
        uniforms.uNight.value=night?1:0;
        ambient.intensity=night?.69:.86;
        ambient.color.setHex(night?0x95c2ff:0xfff9ed);
        key.intensity=night?.48:1.12;
        key.color.setHex(night?0x8392ff:0xffedcb);
        light.color.setHex(night?0xffc455:0xffdf86);
        rim.intensity=night?1.15:.4;
        beacon.visible=night;
        fireflies.forEach(points=>{points.visible=night;});
        redraw();
    }
    const raycaster=new T.Raycaster();
    function hit(e){
        const rect=canvas.getBoundingClientRect();
        raycaster.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);
        return raycaster.intersectObjects(islands.slice(0,count()),true)[0]?.object.userData.port;
    }
    canvas.addEventListener('pointermove',e=>{canvas.style.cursor=hit(e)===undefined?'default':'pointer';});
    canvas.addEventListener('click',e=>{const i=hit(e);if(i!==undefined)travel(i);});
    let last=0,visible=true;
    function frame(now){
        if(!sceneAPI)return;
        requestAnimationFrame(frame);
        if(document.hidden||!visible||(!dirty&&(paused||now-last<(window.islandLite?50:33))))return;
        if(!paused)seconds+=Math.min(.065,(now-last)/1000);
        last=now;
        uniforms.uTime.value=seconds;
        if(route){
            const u=Math.min(1,(now-travelStart)/Math.min(3800,1100+route.getLength()*106));
            route.getPointAt(u*u*(3-2*u),boat.position);
            if(u===1){snap();arrive();}
        }
        boat.position.y=.12+.045*Math.sin(2*seconds);
        boat.rotation.z=Math.sin(seconds*2.8)*.06;
        beacon.rotation.y=seconds*.48;
        if(night){
            glow.opacity=.76+.21*Math.sin(seconds*2);
            fireflies.forEach((points,i)=>{
                points.rotation.y=seconds*.19+i;
                points.position.y=.17*Math.sin(seconds*1.42+i);
                points.rotation.x=.11*Math.sin(seconds+i);
            });
        }
        pod.forEach((animal,i)=>{
            const t=seconds*.68+wildlifePhase+i*.77;
            const x=portrait?0:i?7.9:-8;
            const z=portrait?(i?-3.1:3.5):-.52;
            animal.position.set(x+Math.sin(t*.43+i)*1.42,-.29+.43*Math.sin(t),z+(i===2?.87:0));
            animal.rotation.y=i?.23:-.3;animal.rotation.z=.29*Math.cos(t);
        });
        birds.forEach((bird,i)=>{
            bird.position.set(Math.sin(seconds*.11+i*6.16)*6+(i<3?-3:3),3.28+Math.sin(seconds*1.8+i)*.21,-2+(i<3?0:5)+i*.32);
            bird.rotation.z=Math.sin(seconds*3+i)*.25;
        });
        renderer.render(scene,camera);
        dirty=false;
    }
    sceneAPI={layout,travel:beginSailing,snap,redraw,illuminate};
    new ResizeObserver(layout).observe(ocean);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;redraw();}).observe(ocean);
    layout();illuminate();paint();requestAnimationFrame(frame);
})();
