(() => {
    const $=id=>document.getElementById(id);
    const knobs=['X1','Y1','X2','Y2'];
    const easing={soft:[.2,.7,.3,1],spring:[.38,1.6,.48,.84]};
    const fonts={sans:'"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif',serif:'Georgia,"Songti SC",SimSun,serif',mono:'Consolas,"Microsoft YaHei",monospace'};
    $('pgKnobs').innerHTML=knobs.map((k,i)=>`<label>${k}<output id="out${k}"></output><input id="pg${k}" type="range" step=".01" min="${i%2?-.6:0}" max="${i%2?1.6:1}" value="${easing.soft[i]}"></label>`).join('');
    const themes=[
        ['clean','极简','#5059dc',false,14,16,'sans'],['glass','玻璃','#006fb8',false,22,18,'sans'],
        ['tech','科技','#54e5de',true,6,14,'mono'],['press','杂志','#a52d28',false,2,20,'serif'],
        ['retro','复古','#93622a',false,10,16,'serif'],['pixel','像素','#376bdc',false,0,12,'mono']
    ];
    let style='clean',order=['summary','table','button','form','modal'];
    const curve=s=>easing[s.Ease]||knobs.map(k=>Number(s[k]));
    const getEase=s=>'cubic-bezier('+curve(s).join(',')+')';
    const fields=['Color','Dark','Radius','Space','Component','Layout','Motion','Speed','Font','SizeText','Leading','Ratio','Ease','Height','Action','State',...knobs];
    const title=name=>$('pg'+name).selectedOptions[0].textContent;
    const settings=()=>({style,order:[...order],...Object.fromEntries(fields.map(k=>[k,k==='Dark'?$('pgDark').checked:$('pg'+k).value]))});
    const defaults=settings();
    let pinned=defaults,comparing=false,device=1200,current,format='prompt';
    function mix(input,to,amount){
        const channels=input.slice(1).match(/../g).map(pair=>Math.round(parseInt(pair,16)*(1-amount)+to*amount));
        return '#'+channels.map(c=>c.toString(16).padStart(2,'0')).join('');
    }
    function luma(hex){
        const c=hex.slice(1).match(/../g).map(pair=>parseInt(pair,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
        return .2126*c[0]+.7152*c[1]+.0722*c[2];
    }
    function colors({Color:brand,Dark:dark}){
        return {brand,accent:mix(brand,dark?255:0,.22),contrast:luma(brand)>.179?'#000000':'#ffffff',soft:mix(brand,dark?18:255,dark?.69:.89),
            surface:dark?'#172238':'#ffffff',paper:dark?'#0b1221':mix(brand,255,.95),
            text:dark?'#edf3ff':'#19233f',muted:dark?'#b7c6dc':'#53617a',line:dark?'#39465f':'#dfe5ee'};
    }
    // All interaction code below is also bundled in the downloaded single file.
    function demo(){
        const $=s=>document.querySelector(s);
        const message=text=>{
            $('#feedback').textContent=text;
            clearTimeout(message.timer);
            message.timer=setTimeout(()=>$('#feedback').textContent='',2200);
        };
        if(parent!==window){
            const measure=()=>parent.postMessage({kind:'studio-size',overflow:document.documentElement.scrollWidth>innerWidth+1},'*');
            new ResizeObserver(measure).observe(document.body);
            addEventListener('resize',measure);measure();
        }
        const modal=$('dialog');
        document.querySelectorAll('button[data-demo]').forEach(b=>b.onclick=()=>{
            if(b.dataset.demo==='open')modal.showModal();
            if(b.dataset.demo==='save')message('已保存演示状态');
            if(b.dataset.demo==='view'){
                document.querySelectorAll('.switch').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
                $('h1').textContent=b.textContent;
                document.querySelectorAll('article[data-panel]').forEach(panel=>{
                    panel.hidden=b.value!=='all' && panel.dataset.panel!==b.value;
                });
            }
        });
        modal.onclose=()=>{if(modal.returnValue==='yes')message('确认成功');};
        const search=$('input[type=search]');
        if(search)search.oninput=()=>{
            const terms=search.value.toLowerCase();
            let count=0;
            document.querySelectorAll('tbody tr').forEach(row=>{
                row.hidden=!row.textContent.toLowerCase().includes(terms);
                if(!row.hidden)count++;
            });
            $('#empty').hidden=count>0;
        };
        if($('#record'))$('#record').onsubmit=e=>{e.preventDefault();message('演示提交成功');};
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
            if(document.body.classList.contains('scroll')){
                const io=new IntersectionObserver(items=>items.forEach(item=>{
                    if(item.isIntersecting){item.target.classList.add('shown');io.unobserve(item.target);}
                }));
                document.querySelectorAll('article').forEach(card=>io.observe(card));
            }
            if(document.body.classList.contains('press')){
                document.addEventListener('click',e=>{
                    const b=e.target.closest('button');
                    if(b)b.animate([{transform:'scale(1)'},{transform:'scale(.91)'},{transform:'scale(1)'}],{duration:parseInt(getComputedStyle(b).getPropertyValue('--duration'),10),easing:getComputedStyle(b).getPropertyValue('--ease')});
                });
            }
        }
    }
    const panels={
        summary:['业务概览','<div class="metrics"><div>今日订单<b>128</b></div><div>待处理<b>16</b></div><div>已完成<b>112</b></div></div><div class="graph" aria-label="七天订单量示意">'+[38,69,46,82,61,93,77].map((h,i)=>'<div style="--height:'+h+'%"><i></i>周'+'一二三四五六日'[i]+'</div>').join('')+'</div>'],
        button:['按钮状态','<div class="actions"><button data-demo="save" class="primary">保存更改</button><button data-demo="open">查看详情</button><button disabled>不可用</button></div>'],
        table:['订单列表','<input type="search" placeholder="搜索编号或项目" aria-label="搜索演示订单"><div class="table"><table><thead><tr><th>编号</th><th>项目</th><th>进度</th><th>操作</th></tr></thead><tbody>'+['设计校对','图标更新','应用发布','页面验收'].map((name,i)=>'<tr><td>BS-0'+(i+1)+'</td><td>'+name+'</td><td><span>'+(i%2?'已完成':'处理中')+'</span></td><td><button data-demo="open">查看</button></td></tr>').join('')+'</tbody></table><p id="empty" hidden>没有匹配的订单</p></div>'],
        form:['录入表单','<form id="record"><label>项目名称<input required placeholder="输入项目名称"></label><label>类别<select><option>设计</option><option>研发</option></select></label><button class="primary">提交</button></form>'],
        modal:['弹窗反馈','<p>打开确认窗口，试试取消、确认和 Esc。</p><button class="primary" data-demo="open">打开弹窗</button>']
    };
    const skins={
        clean:'',
        glass:'body{background:linear-gradient(130deg,var(--paper),var(--soft),var(--paper))}body>header,nav,article{backdrop-filter:blur(15px);background:color-mix(in srgb,var(--surface) 68%,transparent);box-shadow:0 9px 26px #142b6315}',
        tech:'article{border-color:var(--brand);box-shadow:inset 0 0 25px var(--soft)}h2:before{content:"// ";color:var(--brand)}',
        press:'article{border:0;border-top:4px solid var(--text)}h1{font-style:italic}h2{letter-spacing:.08em}',
        retro:'body{background:repeating-linear-gradient(0deg,var(--paper) 0 25px,var(--line) 26px)}article{outline:1px solid var(--brand);outline-offset:-6px;box-shadow:4px 5px var(--soft)}',
        pixel:'article,button{border:2px solid var(--text);box-shadow:4px 4px var(--text)}h1{text-shadow:3px 3px var(--soft)}'
    };
    const usage={
        board:['业务看板','把高频操作放在首屏，用相同的间距组织信息。'],
        button:['提交与保存','同一组操作只保留一个主按钮，处理中阻止重复提交。'],
        form:['信息录入','保留字段标签，必填项就近校验，错误时保留输入。'],
        table:['检索与核对','缩小屏幕后仍保留完整编号，提供检索空态。'],
        modal:['关键操作确认','明确后果并提供取消、Esc 和可见的焦点。']
    };
    function example(s,t,react){
        const button=s.State==='busy'?'处理中…':s.Action;
        const attrs=s.State==='normal'?'':s.State==='busy'?'disabled aria-busy="true"':'disabled';
        const css=`.bay-example{display:grid;gap:${s.Space}px;padding:${s.Space}px;color:${t.text};background:${t.surface};font-size:${s.SizeText}px}
.bay-example button,.bay-example input{border:1px solid ${t.line};border-radius:${s.Radius}px;min-height:${s.Height}px;padding:6px 14px}
.bay-example button{background:${t.brand};color:${t.contrast};cursor:pointer}
.bay-example button:focus-visible{outline:3px solid ${t.accent};outline-offset:3px}`;
        const partial={
            board:'<p>今日订单 128 · 已完成 112</p>',
            button:'',
            table:'<table><thead><tr><th>编号</th><th>项目</th></tr></thead><tbody><tr><td>BS-01</td><td>设计校对</td></tr></tbody></table>',
            form:'<label>项目名称 <input required name="project" /></label>',
            modal:react?'<button type="button" onClick={e=>e.currentTarget.nextElementSibling.showModal()}>打开确认</button>':'<button type="button" @click="panel.showModal()">打开确认</button>'
        }[s.Component];
        const area=s.Component==='modal';
        if(react)return `import { useState } from "react";

export default function BayExample() {
  const [message, setMessage] = useState("");
  function submit(e) {
    e.preventDefault();
    setMessage("操作完成");
    e.currentTarget.closest("dialog")?.close();
  }
  return <section className="bay-example">
    <style>{`+JSON.stringify(css)+`}</style>
    <strong>${usage[s.Component][0]} · 演示数据</strong>
    ${area?partial+'<dialog>':''}
    <form onSubmit={submit}>
      ${area?'<button type="button" onClick={e=>e.currentTarget.closest("dialog").close()}>取消</button>':partial}
      <button ${attrs}>${button}</button>
    </form>
    ${area?'</dialog>':''}
    <output>{message}</output>
  </section>;
}`;
        return `<script setup>
import { ref } from 'vue'
const panel = ref(null)
const message = ref('')
function submit() {
  message.value = '操作完成'
  panel.value?.close()
}
</script>
<template>
  <section class="bay-example">
    <strong>${usage[s.Component][0]} · 演示数据</strong>
    ${area?partial+'<dialog ref="panel">':''}
    <form @submit.prevent="submit">
      ${area?'<button type="button" @click="panel.close()">取消</button>':partial}
      <button ${attrs}>${button}</button>
    </form>
    ${area?'</dialog>':''}
    <output>{{ message }}</output>
  </section>
</template>
<style scoped>
${css}
</style>`;
    }
    function build(s){
        const theme=colors(s);
        const keys=s.Component==='board'?s.order:[s.Component];
        const label=panels[keys[0]][0];
        const css=`:root{
${Object.entries(theme).map(([k,v])=>'  --'+k+': '+v+';').join('\n')}
  --ease:${getEase(s)}; --r:${s.Radius}px; --gap:${s.Space}px; --duration:${s.Speed}ms;
}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--text);font:${s.SizeText}px/${s.Leading} ${fonts[s.Font]}}
body>header,nav,.actions{display:flex;align-items:center;gap:var(--gap);flex-wrap:wrap}
body>header{background:var(--surface);border-bottom:1px solid var(--line);padding:var(--gap) calc(var(--gap)*1.4);justify-content:space-between}
header strong{font-size:22px;letter-spacing:-.06em}
small,p{color:var(--muted)}
main{display:grid;grid-template-columns:180px minmax(0,1fr);min-height:90vh}
nav{background:var(--surface);padding:var(--gap);flex-direction:column;align-items:stretch;align-content:stretch;gap:8px}
nav button{background:transparent;text-align:left;border-color:transparent}
button[aria-pressed=true]{background:var(--soft);color:var(--text);font-weight:700}
section{padding:calc(var(--gap)*1.45);min-width:0}
h1,h2{margin:0 0 var(--gap);line-height:1.3}
h1{font-size:${(s.SizeText*s.Ratio**2).toFixed(1)}px}h2{font-size:${(s.SizeText*s.Ratio).toFixed(1)}px}
article,dialog{background:var(--surface);color:var(--text);border:1px solid var(--line);border-radius:var(--r);padding:calc(var(--gap)*1.35);min-width:0}
dialog{width:min(380px,90%)}dialog::backdrop{background:#0b173b70}
.cards,.metrics,form{display:grid;gap:var(--gap)}
.metrics{grid-template-columns:repeat(3,1fr)}
.metrics>div,td span{background:var(--soft);border-radius:var(--r);padding:var(--gap)}
.metrics b{font-size:28px;display:block}
button,input,select{font:inherit;color:inherit;border:1px solid var(--line);background:var(--surface);padding:10px 15px;border-radius:var(--r);min-width:0}
input,select{width:100%;margin-top:5px}
button{cursor:pointer}
button:disabled{cursor:default;opacity:.42}
button:enabled:hover{box-shadow:0 3px 9px #10192e25}
.primary{background:var(--brand);color:var(--contrast);border-color:transparent}
.table{overflow:auto}table{width:100%;text-align:left;border-collapse:collapse;margin-top:var(--gap);white-space:nowrap}
th,td{padding:10px;border-bottom:1px solid var(--line)}
td span,td button{padding:5px 9px;font-size:14px}
.graph{display:flex;height:190px;gap:4%;margin:var(--gap) 0 0;text-align:center}
.graph div{flex:1;display:flex;flex-direction:column;justify-content:end;font-size:12px;gap:6px}
.graph i{background:linear-gradient(145deg,var(--brand),var(--accent));height:var(--height);border-radius:var(--r) var(--r) 0 0}
#feedback:not(:empty){position:fixed;left:50%;bottom:35px;transform:translateX(-50%);padding:10px 20px;color:var(--contrast);background:var(--brand);border-radius:var(--r)}
.top main{display:block}.top nav{flex-direction:row}
.split .cards{grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))}
.split .cards:has(>article:only-child){max-width:760px;margin:auto}
.split main{grid-template-columns:150px minmax(0,1fr) 210px}
aside{padding:var(--gap);background:var(--surface)}
@media(max-width:800px){main,.split main{display:block}nav{flex-direction:row}nav button{font-size:14px;padding:7px}section{padding:var(--gap)}.metrics>div{font-size:13px;padding:10px}.metrics b{font-size:20px}}
@media(max-width:480px){.metrics{gap:5px}.metrics>div{padding:8px 5px}article{padding:13px}nav{gap:4px}header small{font-size:11px}.actions{gap:7px}}
button,input,select{min-height:${s.Height}px}
button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
${skins[s.style]}
@media(prefers-reduced-motion:no-preference){
.rise article,.scroll article.shown{animation:rise var(--duration) var(--ease) both}
.zoom article{animation:zoom var(--duration) var(--ease) both}
.load:before{position:fixed;z-index:5;content:"";top:0;width:100%;height:5px;background:var(--brand);transform-origin:left;animation:load var(--duration) var(--ease) both}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}
@keyframes zoom{from{opacity:0;transform:scale(.94)}}
@keyframes load{from{transform:scaleX(0)}90%{transform:scaleX(1);opacity:1}to{opacity:0}}
}`;
        const html=`<body class="${s.Layout} ${s.Motion}">
<header><strong>bayson.</strong><small>本地交互样例 · 演示数据</small></header>
<main><nav><button class="switch" data-demo="view" value="all" aria-pressed="true">工作台</button>
${keys.map(k=>'<button class="switch" data-demo="view" value="'+k+'">'+panels[k][0]+'</button>').join('\n')}</nav>
<section><h1>${s.Component==='board'?'工作台':label}</h1><div class="cards">
${keys.map(k=>'<article data-panel="'+k+'"><h2>'+panels[k][0]+'</h2>'+panels[k][1]+'</article>').join('\n')}
</div></section>
${s.Layout==='split'?'<aside><h2>工作动态</h2><p>09:20　设计已确认</p><p>11:00　等待验收</p></aside>':''}</main>
<dialog aria-label="操作确认"><form method="dialog"><h2>确认操作？</h2><p>此操作仅用于界面演示。</p><div class="actions"><button value="cancel">取消</button><button class="primary" value="yes">确认</button></div></form></dialog>
<div id="feedback" role="status"></div>`.replace('保存更改',s.Action).replace(/<button class="primary"|<button data-demo="save" class="primary"/g,m=>m+(s.State==='normal'?'':' disabled'+(s.State==='busy'?' aria-busy="true"':''))).replace(/(<button[^>]+aria-busy="true"[^>]*>)[^<]*/g,'$1处理中…');
        const js='('+demo.toString()+')();';
        const full='<!doctype html>\n<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>bayson · 组件预览</title><style>\n'+css+'\n</style></head>\n'+html+'\n<script>\n'+js+'\n</script>\n</body></html>';
        const json=JSON.stringify({colors:theme,gradient:'linear-gradient(145deg,'+theme.brand+','+theme.accent+')',font:fonts[s.Font],curve:getEase(s),settings:s},null,2);
        return {json,full,vue:example(s,theme,false),react:example(s,theme,true),html:html+'</body>',css,js,theme};
    }
    function render(frame,code){
        const stage=frame.querySelector('.pg-view');
        const iframe=stage.querySelector('iframe');
        if(code)iframe.srcdoc=code.full;
        const scale=Math.min(1,stage.clientWidth/device);
        const height=Math.max(device===390?812:740,Math.round(420/Math.max(scale,.15)));
        iframe.style.width=device+'px';
        iframe.style.height=height+'px';
        iframe.style.setProperty('transform','scale('+scale+')','important');
        stage.style.height=height*scale+'px';
    }
    function resize(){
        render($('pgNew'));
        if(comparing)render($('pgOld'));
    }
    async function copy(text,status){
        try{await navigator.clipboard.writeText(text);status.textContent='已复制';}
        catch{
            const input=document.createElement('textarea');input.value=text;
            status.parentElement.append(input);input.select();
            let ok=false;
            try{ok=document.execCommand('copy');}catch{}
            input.remove();status.textContent=ok?'已复制':'请手动复制所选内容';
            if($('pgCode').open)$('pgSource').select();
        }
    }
    function arrange(){
        $('pgOrder').replaceChildren();
        const move=(i,j)=>{
            order.splice(j,0,order.splice(i,1)[0]);
            $('pgComponent').value='board';arrange();update();
        };
        order.forEach((key,i)=>{
            const row=document.createElement('div');
            row.draggable=true;row.innerHTML='<span>⠿　'+panels[key][0]+'</span>';
            row.ondragstart=e=>e.dataTransfer.setData('text/plain','pg-'+i);
            row.ondragover=e=>e.preventDefault();
            row.ondrop=e=>{
                e.preventDefault();const data=e.dataTransfer.getData('text/plain');
                if(/^pg-[0-4]$/.test(data))move(Number(data.slice(-1)),i);
            };
            [-1,1].forEach(dir=>{
                const b=document.createElement('button');b.textContent=dir===1?'↓':'↑';
                b.disabled=!order[i+dir];b.setAttribute('aria-label',panels[key][0]+(dir===1?'下移':'上移'));
                b.onclick=()=>{move(i,i+dir);$('pgOrder').children[i+dir].querySelector('button:enabled')?.focus()};
                row.append(b);
            });
            $('pgOrder').append(row);
        });
    }
    function restore(s){
        for(const k of fields){
            const el=$('pg'+k);
            el[k==='Dark'?'checked':'value']=s[k]??defaults[k];
            if(!el.value&&el.tagName==='SELECT')el.value=defaults[k];
        }
        style=themes.some(t=>t[0]===s.style)?s.style:'clean';
        order=Array.isArray(s.order)&&s.order.length===defaults.order.length&&defaults.order.every(k=>s.order.includes(k))?s.order.slice():defaults.order.slice();
        arrange();update();
    }
    for(const [id,label,color,dark,r,g,font] of themes){
        const b=document.createElement('button');b.dataset.preset=id;
        b.style.setProperty('--chip',color);b.textContent=label;
        b.onclick=()=>{style=id;$('pgColor').value=color;$('pgDark').checked=dark;$('pgRadius').value=r;$('pgSpace').value=g;$('pgFont').value=font;update()};
        $('pgPresets').append(b);
    }
    let saved=[];
    try{
        const list=JSON.parse(localStorage.getItem('bayson.design'));
        if(Array.isArray(list))saved=list.filter(v=>typeof v?.name==='string'&&v?.data);
    }catch{}
    function favorites(){
        $('pgSaved').replaceChildren();
        if(!saved.length)$('pgSaved').add(new Option('暂无收藏',''));
        saved.forEach((v,i)=>$('pgSaved').add(new Option(v.name,i)));
        $('pgDelete').disabled=$('pgApply').disabled=!saved.length;
    }
    function persist(){
        favorites();
        try{localStorage.setItem('bayson.design',JSON.stringify(saved));$('pgTip').textContent='本机收藏已更新。'}
        catch{$('pgTip').textContent='存储不可用，请导出 JSON。'}
    }
    $('pgFavorite').onclick=()=>{
        const name=$('pgName').value.trim()||'方案 '+(saved.length+1);
        saved.unshift({name,data:settings()});persist();$('pgName').value='';
    };
    $('pgDelete').onclick=()=>{saved.splice(Number($('pgSaved').value),1);persist()};
    $('pgApply').onclick=()=>restore(saved[$('pgSaved').value].data);
    function ratio(x,y){
        const [a,b]=[luma(x),luma(y)].sort((a,b)=>b-a);return (a+.05)/(b+.05);
    }
    function inspect(s,theme){
        const contrast=ratio(theme.brand,theme.contrast);
        const text=ratio(theme.surface,theme.text);
        const label=ratio(theme.soft,theme.text);
        const worst=Math.min(contrast,text,label);
        $('pgAudit').innerHTML=`<span>最低文字对比 ${worst.toFixed(2)} ∶ 1　${worst>=4.5?'✓':'建议调整'}</span><span>${s.Space%4?'间距偏离 4px 网格':'间距 4px 网格 ✓'}</span><span id="pgWidthCheck">测量中…</span>`;
        $('pgUse').textContent=usage[s.Component][0]+' · 设计原则';
        $('pgAdvice').textContent=usage[s.Component][1];
        $('pgAudit').insertAdjacentHTML('beforeend','<span>'+ (Number(s.Height)<44?'触控建议至少 44px':'控件高度 ✓')+'</span><span>'+ (ratio(theme.accent,theme.surface)<3?'焦点与背景对比偏低':'焦点与底色可区分')+'</span>');
        $('fontOut').textContent=s.SizeText+'px';$('leadingOut').textContent=s.Leading;$('ratioOut').textContent=s.Ratio;
        $('pgKnobs').hidden=s.Ease!=='curve';
        knobs.forEach(k=>$('out'+k).textContent=s[k]);
        const [a,b,c,d]=curve(s);$('easePath').setAttribute('d',`M40 100 C${40+120*a} ${100-b*100} ${40+c*120} ${100-d*100} 160 0`);
        document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preset===style)));
    }
    addEventListener('message',e=>{
        if(e.source!==$('pgNew').querySelector('iframe').contentWindow||e.data?.kind!=='studio-size')return;
        $('pgWidthCheck').textContent=e.data.overflow?'页面有横向溢出':'当前宽度无横向溢出 ✓';
    });
    favorites();arrange();
    function update(){
        const s=settings();
        current=build(s);inspect(s,current.theme);
        $('pgHex').textContent=s.Color;
        const gradient='linear-gradient(145deg,'+current.theme.brand+','+current.theme.accent+')';
        $('pgGradient').style.background=gradient;
        $('pgGradient').onclick=()=>copy(gradient,$('pgTip'));
        $('palette').replaceChildren();
        Object.entries(current.theme).forEach(([name,color])=>{
            const swatch=document.createElement('button');swatch.type='button';
            swatch.title=name+' '+color;swatch.setAttribute('aria-label','复制 '+swatch.title);
            swatch.style.background=color;
            swatch.onclick=()=>copy(color,$('pgTip'));$('palette').append(swatch);
        });
        $('radiusNum').textContent=s.Radius+'px';$('spaceNum').textContent=s.Space+'px';$('speedNum').textContent=s.Speed+'ms';
        $('pgTip').textContent=s.Motion==='press'?'点击预览中的按钮查看反馈。':s.Motion==='scroll'?'向下滚动预览，查看进入视口的卡片。':'点击色块可复制单个颜色值。';
        render($('pgNew'),current);
    }
    function compare(on){
        comparing=on;
        $('pgOld').hidden=!on;
        $('pgCompare').setAttribute('aria-pressed',String(on));
        $('pgCompare').textContent=on?'关闭对比':pinned===defaults?'对比初始设计':'对比版本 A';
        if(on)render($('pgOld'),build(pinned));
        resize();
    }
    fields.forEach(k=>$('pg'+k).oninput=update);
    $('pgReset').onclick=()=>restore(defaults);
    $('pgReplay').onclick=update;
    $('pgPin').onclick=()=>{pinned=settings();compare(true);$('pgTip').textContent='已固定 A。修改左侧参数即可对比。';};
    $('pgCompare').onclick=()=>compare(!comparing);
    const sizes=document.querySelectorAll('#playground [data-size]');
    sizes.forEach(b=>b.onclick=()=>{
        sizes.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
        device=Number(b.dataset.size);$('pgSize').textContent=device+' px';resize();
    });
    function exportView(type){
        format=type;
        const s=settings();
        const prompt=['设计可运行的中文'+title('Component')+'，采用'+title('Layout')+'及'+(s.Dark?'深色':'浅色')+'主题。',
            '风格为'+themes.find(t=>t[0]===s.style)[1]+'。字体 '+fonts[s.Font]+'，正文 '+s.SizeText+'px，标题比例 '+s.Ratio+'，行高 '+s.Leading+'，动效曲线 '+getEase(s)+'。',
            '组件顺序为 '+(s.Component==='board'?s.order:[s.Component]).map(k=>panels[k][0]).join('、')+'。',
            '以 '+device+'px 为预览宽度，兼容 390、768 和 1200px。窄屏导航换行，表格独立横向滚动。',
            '按以下 CSS 变量分配颜色，保持文字对比度。',Object.entries(current.theme).map(([name,c])=>'--'+name+' = '+c).join('，'),
            '圆角 '+s.Radius+'px，间距 '+s.Space+'px，动效选用'+title('Motion')+'，时长 '+s.Speed+'ms。尊重减少动态效果设置。',
            '实现键盘操作、焦点提示和交互反馈。数据标明演示用途，表单不向外提交。输出可直接运行的原生 HTML、CSS 与 JavaScript。'].join('\n');
        document.querySelectorAll('#pgTypes button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.type===type)));
        $('pgStatus').textContent='';
        $('pgSource').value=type==='prompt'?prompt:current[type];
    }
    $('pgExport').onclick=()=>{exportView(format);$('pgCode').showModal();};
    $('pgClose').onclick=()=>$('pgCode').close();
    document.querySelectorAll('#pgTypes button').forEach(button=>button.onclick=()=>exportView(button.dataset.type));
    $('pgCopy').onclick=()=>copy($('pgSource').value,$('pgStatus'));
    $('pgImport').onclick=()=>$('pgFile').click();
    $('pgFile').onchange=async e=>{
        try{
            const file=e.target.files[0];if(!file||file.size>100000)throw Error();
            const s=JSON.parse(await file.text()).settings;
            if(!s||!/^#[0-9a-f]{6}$/i.test(s.Color)||typeof s.Dark!=='boolean'||!Array.isArray(s.order)||s.order.length!==defaults.order.length||!defaults.order.every(k=>s.order.includes(k))||!themes.some(t=>t[0]===s.style))throw Error();
            for(const k of fields){
                const el=$('pg'+k);
                if(['Height','State','Action'].includes(k)&&s[k]==null)continue;
                if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===s[k]))throw Error();
                if(el.type==='range'&&(!Number.isFinite(+s[k])||+s[k]<+el.min||+s[k]>+el.max))throw Error();
            }
            restore(s);$('pgTip').textContent='已导入方案，可继续调整或保存。';
        }catch{$('pgTip').textContent='无法识别方案，请选择工作台导出的 JSON 文件。'}
        e.target.value='';
    };
    $('pgJson').onclick=()=>{
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([current.json],{type:'application/json'}));
        a.download='bayson-theme.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    };
    $('pgSave').onclick=()=>{
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([current.full],{type:'text/html;charset=utf-8'}));
        a.download='bayson-studio.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    };
    if(matchMedia('(max-width: 760px)').matches)device=390;
    sizes.forEach(t=>t.setAttribute('aria-pressed',String(Number(t.dataset.size)===device)));
    $('pgSize').textContent=device+' px';
    new ResizeObserver(resize).observe($('pgFrames'));
    update();
})();
