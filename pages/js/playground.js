(() => {
    const $=id=>document.getElementById(id);
    const fields=['Color','Dark','Radius','Space','Component','Layout','Motion','Speed'];
    const title=name=>$('pg'+name).selectedOptions[0].textContent;
    const settings=()=>Object.fromEntries(fields.map(k=>[k,k==='Dark'?$('pgDark').checked:$('pg'+k).value]));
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
        return {brand,contrast:luma(brand)>.179?'#000000':'#ffffff',soft:mix(brand,dark?18:255,dark?.69:.89),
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
                    if(b)b.animate([{transform:'scale(1)'},{transform:'scale(.91)'},{transform:'scale(1)'}],parseInt(getComputedStyle(b).getPropertyValue('--duration'),10));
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
    function build(s){
        const theme=colors(s);
        const keys=s.Component==='board'?['summary','table','button','form','modal']:[s.Component];
        const label=panels[keys[0]][0];
        const css=`:root{
${Object.entries(theme).map(([k,v])=>'  --'+k+': '+v+';').join('\n')}
  --r:${s.Radius}px; --gap:${s.Space}px; --duration:${s.Speed}ms;
}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--text);font:16px/1.6 system-ui,sans-serif}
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
h1{font-size:28px}h2{font-size:19px}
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
.graph i{background:var(--brand);height:var(--height);border-radius:var(--r) var(--r) 0 0}
#feedback:not(:empty){position:fixed;left:50%;bottom:35px;transform:translateX(-50%);padding:10px 20px;color:var(--contrast);background:var(--brand);border-radius:var(--r)}
.top main{display:block}.top nav{flex-direction:row}
.split .cards{grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))}
.split .cards:has(>article:only-child){max-width:760px;margin:auto}
.split main{grid-template-columns:150px minmax(0,1fr) 210px}
aside{padding:var(--gap);background:var(--surface)}
@media(max-width:800px){main,.split main{display:block}nav{flex-direction:row}nav button{font-size:14px;padding:7px}section{padding:var(--gap)}.metrics>div{font-size:13px;padding:10px}.metrics b{font-size:20px}}
@media(max-width:480px){.metrics{gap:5px}.metrics>div{padding:8px 5px}article{padding:13px}nav{gap:4px}header small{font-size:11px}.actions{gap:7px}}
@media(prefers-reduced-motion:no-preference){
.rise article,.scroll article.shown{animation:rise var(--duration) ease-out both}
.zoom article{animation:zoom var(--duration) ease-out both}
.load:before{position:fixed;z-index:5;content:"";top:0;width:100%;height:5px;background:var(--brand);transform-origin:left;animation:load var(--duration) both}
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
<div id="feedback" role="status"></div>`;
        const js='('+demo.toString()+')();';
        const full='<!doctype html>\n<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>bayson · 组件预览</title><style>\n'+css+'\n</style></head>\n'+html+'\n<script>\n'+js+'\n</script>\n</body></html>';
        return {full,html:html+'</body>',css,js,theme};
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
    function update(){
        const s=settings();
        current=build(s);
        $('pgHex').textContent=s.Color;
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
    $('pgReset').onclick=()=>{
        fields.forEach(k=>$('pg'+k)[k==='Dark'?'checked':'value']=defaults[k]);
        update();
    };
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
    $('pgSave').onclick=()=>{
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([current.full],{type:'text/html;charset=utf-8'}));
        a.download='bayson-studio.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    };
    $('pgSize').textContent=device+' px';
    new ResizeObserver(resize).observe($('pgFrames'));
    update();
})();
