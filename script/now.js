(() => {
    const $=id=>document.getElementById(id);
    const {local,tell}=Bayson;
    const base=window.BAYSON_NOW;
    let data=base;
    const labels=['正在开发','正在研究','最近在读','一点想法'];
    try{
        const draft=JSON.parse(local('now'));
        if(draft?.items?.length===4&&Array.isArray(draft.goals)&&Array.isArray(draft.updates))data=draft;
    }catch{}
    function el(tag,text){
        const node=document.createElement(tag);node.textContent=text;return node;
    }
    function draw(){
        $('nowDate').textContent=data.date;
        for(const id of ['current','goals','updates','editFields'])$(id).replaceChildren();
        labels.forEach((label,i)=>{
            const card=el('article','');
            card.className='now-card';
            card.append(el('small','0'+(i+1)+' / '+label),el('p',data.items[i]||'还没有公开记录。'));
            if(i===2&&!data.items[i]){
                card.querySelector('small').textContent='03 / 推荐阅读';
                const a=el('a','一笔跨境订单，怎样从 30 分钟跑到 3.5 分钟？ ↗');
                a.href='essay-erp.html';card.querySelector('p').replaceChildren(a);
            }
            $('current').append(card);
            const row=el('label',label),input=el('textarea','');
            input.rows=2;input.value=data.items[i];row.append(input);
            $('editFields').append(row);
        });
        let completed=0;
        for(const goal of data.goals){
            const done=goal.startsWith('[x]');
            const item=el('div',goal.replace(/^\[x\]\s*/,''));
            item.prepend(el('span',done?'✓':'○'));
            $('goals').append(item);
            if(done)completed++;
        }
        $('goalCount').textContent=completed+' / '+data.goals.length+' 已完成';
        const bar=el('progress','');bar.max=Math.max(data.goals.length,1);bar.value=completed;
        bar.setAttribute('aria-label','年度目标完成度');
        $('goals').prepend(bar);
        $('editGoals').value=data.goals.join('\n');
        $('editLog').value='';
        for(const [date,text,url] of data.updates){
            const row=el('div','');row.append(el('time',date));
            const link=el(url?'a':'span',text+(url?' ↗':''));
            if(url && /^(\.\.\/index|islands|semantic-space|cases|journal)\.html(#projects|#tour)?$/.test(url))link.href=url;
            row.append(link);$('updates').append(row);
        }
    }
    function read(){
        const items=[...$('editFields').querySelectorAll('textarea')].map(t=>t.value.trim());
        const goals=$('editGoals').value.split('\n').map(g=>g.trim()).filter(Boolean);
        const date=new Date().toLocaleDateString('sv-SE');
        const text=$('editLog').value.trim();
        return {items,goals,date,updates:text?[[date,text],...data.updates]:data.updates};
    }
    const editor=$('editor');
    $('editNow').onclick=()=>{draw();editor.showModal();};
    editor.querySelector('header button').onclick=()=>editor.close();
    editor.querySelector('form').onsubmit=e=>{
        e.preventDefault();data=read();
        const json=JSON.stringify(data);
        local('now',json);draw();editor.close();
        tell(local('now')===json?'本机副本已保存':'浏览器禁止存储，本次修改只在当前页面有效');
    };
    $('exportNow').onclick=()=>{
        const file=new Blob(['window.BAYSON_NOW = '+JSON.stringify(read(),null,4)+';\n'],{type:'text/javascript'});
        const link=el('a','');
        link.download='now.js';link.href=URL.createObjectURL(file);link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),4000);
    };
    $('clearNow').onclick=()=>{
        if(!confirm('删除本机副本，恢复公开版本？'))return;
        local('now','');data=base;draw();editor.close();
    };
    draw();
})();
