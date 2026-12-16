// Browser-only utilities. Never send a visitor's input to another service.
(() => {
    function cron(text){
        const fields=text.trim().split(/\s+/);
        if(fields.length!==5)throw Error('请按 分 时 日 月 周 输入五段表达式。');
        const parts=fields.map((field,i)=>{
            const min=[0,0,1,1,0][i],max=[59,23,31,12,7][i],values=new Set();
            for(const term of field.split(',')){
                const m=/^(\*|\d+)(?:-(\d+))?(?:\/(\d+))?$/.exec(term);
                if(!m||m[1]==='*'&&m[2])throw Error('不支持的字段 '+term);
                const a=m[1]==='*'?min:Number(m[1]),b=m[2]?+m[2]:m[1]==='*'||m[3]?max:a,step=Number(m[3]||1);
                if(a<min||b>max||a>b||step<1)throw Error('范围或步长无效，第 '+(i+1)+' 段');
                for(let n=a;n<=b;n+=step)values.add(i===4?n%7:n);
            }
            return [...values].sort((a,b)=>a-b);
        });
        const [minutes,hours,days,months,week]=parts;
        const next=[],now=new Date(),d=new Date(now);
        d.setHours(0,0,0,0);
        for(let i=0;i<365*24&&next.length<5;i++,d.setDate(d.getDate()+1)){
            if(!months.includes(d.getMonth()+1))continue;
            const dom=days.includes(d.getDate()),dow=week.includes(d.getDay());
            if(!(fields[2].startsWith('*')||fields[4].startsWith('*')?dom&&dow:dom||dow))continue;
            for(const h of hours)for(const m of minutes){
                const t=new Date(d);t.setHours(h,m);
                if(t>now&&t.getHours()===h&&next.length<5)next.push(t.toLocaleString('zh-CN',{hour12:false}));
            }
        }
        return fields.map((s,i)=>'分时日月周'[i]+' '+(s==='*'?'任意':s)).join(' · ')+'\n周日为 0 或 7，日与周均指定时取并集。\n'+(next.join('\n')||'未找到有效日期');
    }
    function diff(a,b){
        const x=a.split('\n'),y=b.split('\n');
        if(x.length>2000||y.length>2000)throw Error('每栏最多 2000 行。');
        const dp=Array.from({length:x.length+1},()=>new Uint16Array(y.length+1));
        for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--){
            dp[i][j]=x[i]===y[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
        }
        let i=0,j=0;const lines=[];
        while(i<x.length||j<y.length){
            if(i<x.length&&x[i]===y[j]){lines.push('  '+x[i++]);j++}
            else if(j===y.length||i<x.length&&dp[i+1][j]>=dp[i][j+1])lines.push('- '+x[i++]);
            else lines.push('+ '+y[j++]);
        }
        return lines.join('\n');
    }
    function sql(source){
        const token=/--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/|'(?:''|\\.|[^'])*'|"(?:""|\\.|[^"])*"|`[^`]*`|\b(?:(?:left|right|full|inner|cross)(?:\s+outer)?\s+join|order\s+by|group\s+by|insert\s+into|select|from|where|join|union|having|limit|offset|update|set|values|and|or)\b/gi;
        const output=source.replace(token,t=>/^[a-z]/i.test(t)?'\n'+(/^(and|or)$/i.test(t)?'  ':'')+t.toUpperCase():t);
        return output.trim();
    }
    function regex(pattern,flags,source){
        const workerCode=()=>{
            onmessage=e=>{
                try{
                    const [pattern,flags,text]=e.data;
                    const re=new RegExp(pattern,flags.includes('g')?flags:flags+'g');
                    const rows=[];
                    for(const m of text.matchAll(re)){
                        rows.push(m.index+'　'+JSON.stringify([...m]).slice(0,800));
                        if(rows.length===300){rows.push('只展示前 300 处。');break}
                    }
                    postMessage(rows.join('\n')||'没有匹配项');
                }catch(err){postMessage(err.message)}
            };
        };
        return new Promise((resolve,reject)=>{
            const url=URL.createObjectURL(new Blob(['('+workerCode.toString()+')()'],{type:'text/javascript'}));
            const worker=new Worker(url);
            const done=text=>{clearTimeout(timer);worker.terminate();URL.revokeObjectURL(url);resolve(text)};
            const timer=setTimeout(()=>done('匹配超时，请简化表达式。'),1200);
            worker.onmessage=e=>done(e.data);worker.onerror=()=>done('当前环境无法运行匹配。');
            worker.postMessage([pattern,flags,source]);
        });
    }
    function tree(data){
        let count=0;
        function node(k,val,depth){
            if(++count>3000||depth>65)throw Error('树形预览最多支持 3000 个节点、65 层。');
            if(!val||typeof val!=='object'){
                const leaf=document.createElement('div');leaf.textContent=k+' · '+JSON.stringify(val);return leaf;
            }
            const d=document.createElement('details'),s=document.createElement('summary');
            const items=Object.entries(val);
            s.textContent=k+'　'+(Array.isArray(val)?'数组':'对象')+' ['+items.length+']';
            d.open=depth<2;d.append(s);
            items.forEach(([key,v])=>d.append(node(key,v,depth+1)));
            return d;
        }
        return node('root',data,0);
    }
    async function image(box,input){
        const file=input('file').files[0],max=+input('width').value;
        if(!file||!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>25e6)throw Error('请选择 25 MB 以内的 PNG、JPEG 或 WebP。');
        if(!Number.isInteger(max)||max<1||max>6000)throw Error('最长边需在 1–6000 像素之间。');
        const bmp=await createImageBitmap(file),scale=Math.min(1,max/Math.max(bmp.width,bmp.height));
        const c=document.createElement('canvas'),type=input('type').value;
        c.width=Math.max(1,Math.round(bmp.width*scale));c.height=Math.max(1,Math.round(bmp.height*scale));
        const ctx=c.getContext('2d');
        if(type==='jpeg'){ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height)}
        ctx.drawImage(bmp,0,0,c.width,c.height);bmp.close();
        const blob=await new Promise(r=>c.toBlob(r,'image/'+type,+input('quality').value/100));
        if(!blob||blob.type!=='image/'+type)throw Error('该浏览器不支持此格式，请尝试 PNG。');
        const link=box.querySelector('a'),img=box.querySelector('img');
        if(link.href)URL.revokeObjectURL(link.href);
        img.src=link.href=URL.createObjectURL(blob);link.download='bayson.'+type;
        link.hidden=img.hidden=false;
        return c.width+' × '+c.height+'　'+(file.size/1024).toFixed(1)+' → '+(blob.size/1024).toFixed(1)+' KB';
    }
    document.querySelectorAll('.xt-box').forEach(box=>{
        const type=box.parentElement.id.slice(4);
        const input=k=>box.querySelector('[name="'+k+'"]'),v=k=>input(k).value;
        const output=box.querySelector('pre'),copy=box.querySelector('.xt-copy');
        copy.onclick=async()=>{
            try{await navigator.clipboard.writeText(output.textContent);copy.textContent='已复制'}
            catch{const r=document.createRange();r.selectNodeContents(output);getSelection().removeAllRanges();getSelection().addRange(r);copy.textContent='已选中，请手动复制'}
        };
        async function run(action){
            switch(type){
                case 'Clock':{
                    const raw=v('value').trim();
                    if(action==='read'&&!/^-?\d{1,15}$/.test(raw))throw Error('请输入秒或毫秒整数。');
                    const date=action==='now'?new Date():action==='write'?new Date(v('date')):new Date(Number(raw)*(raw.replace('-','').length<=10?1000:1));
                    if(!Number.isFinite(date.getTime()))throw Error('日期无效。');
                    input('date').value=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,-1);
                    input('value').value=date.getTime();
                    return date.toLocaleString('zh-CN')+'\nUTC  '+date.toISOString()+'\n秒  '+Math.floor(date/1000)+'\n毫秒  '+date.getTime();
                }
                case 'Cron':return cron(v('expr'));
                case 'Regex':return regex(v('pattern'),v('flags'),v('source'));
                case 'Sql':return sql(v('source'));
                case 'Diff':return diff(v('left'),v('right'));
                case 'Photo':return image(box,input);
                case 'Tree':{
                    const target=box.querySelector('.xt-tree');
                    if(!action||!target.childElementCount)target.replaceChildren(tree(JSON.parse(v('source'))));
                    if(action)target.querySelectorAll('details').forEach(d=>d.open=action==='open');
                    return '';
                }
                case 'Paint':{
                    const g='linear-gradient('+v('angle')+'deg, '+v('a')+', '+v('b')+')';
                    const s='0 '+v('offset')+'px '+v('blur')+'px rgb(12 40 88 / '+v('alpha')+'%)';
                    Object.assign(box.querySelector('.xt-swatch').style,{background:g,boxShadow:s});
                    return 'background: '+g+';\nbox-shadow: '+s+';';
                }
            }
        }
        async function update(action){
            copy.hidden=true;copy.textContent='复制结果';
            try{output.textContent=await run(action);copy.hidden=!output.textContent}
            catch(err){output.textContent=err.message}
        }
        box.querySelectorAll('[data-run]').forEach(b=>b.onclick=async()=>{b.disabled=true;await update(b.dataset.run);b.disabled=false});
        if(type==='Paint'){box.oninput=()=>update();update()}
        if(type==='Clock')update('now');
        if(type==='Tree')input('source').oninput=()=>box.querySelector('.xt-tree').replaceChildren();
    });
})();
