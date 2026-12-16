(() => {
    const hero=document.querySelector('.hero'), control=document.getElementById('period');
    const cat=document.getElementById('shoreCat'),star=document.getElementById('meteor');
    const fx=document.getElementById('weatherFX');
    const {local,tell,earn}=Bayson;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let seed=331;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const grass=(x,y,n,scale)=>repeat(n,()=>{
        const X=x+rand()*scale,Y=y+rand()*scale*.72;
        const height=rand()*18+4;
        return '<path d="M'+X+' '+Y+'q-2 -9 -6 -'+height+'q7 6 9 '+height+'Z" fill="'+['#438585','#286f8e','#78a84b','#629c91','#89c56d'][Math.floor(rand()*5)]+'"/>';
    });
    fx.innerHTML='<defs><radialGradient id="glow"><stop stop-color="#fff2b6"/><stop stop-color="#ffc666" offset="1" stop-opacity="0"/></radialGradient><linearGradient id="cloud"><stop stop-color="#fff" stop-opacity="0"/><stop stop-color="#fff" offset=".55"/><stop stop-color="#fff" stop-opacity="0" offset="1"/></linearGradient></defs>'+
        '<g class="sky-stars">'+repeat(135,()=>'<circle cx="'+(rand()*610+390)+'" cy="'+(rand()*147+8)+'" r="'+(rand()*.96+.2)+'" fill="#fff" opacity="'+(.4+rand()*.6)+'"/>')+'</g>'+
        '<g class="high-clouds" fill="url(#cloud)"><ellipse cx="585" cy="73" rx="108" ry="9"/><ellipse cx="600" cy="65" rx="39" ry="13"/><ellipse cx="890" cy="140" rx="114" ry="9"/></g>'+
        '<g class="mist" fill="url(#cloud)"><ellipse cx="619" cy="260" rx="225" ry="28"/><ellipse cx="514" cy="228" rx="128" ry="17"/></g>'+
        '<g class="moon"><circle cx="654" cy="96" r="50" fill="url(#glow)" opacity=".55"/><circle cx="654" cy="96" r="15" fill="#fff5d4"/></g>'+
        '<g class="sun"><circle cx="546" cy="177" r="110" fill="url(#glow)"/><circle cx="546" cy="177" r="19" fill="#fff6c7"/>'+
        repeat(22,()=>'<rect x="'+(522+rand()*32)+'" y="'+(280+rand()*32)+'" width="'+(rand()*26)+'" height=".95" fill="#fff7c4"/>')+'</g>'+
        '<g class="street-lights">'+repeat(98,()=>'<rect x="'+(434+rand()*157)+'" y="'+(253+rand()*21)+'" width="1.6" height="1.2" fill="'+(rand()>.6?'#9ef6ff':'#ffd17d')+'"/>')+
        '<path d="m599 225 69 18 15 39-61 11Z" fill="#5587cc" opacity=".42"/><path d="M615 230 664 242" stroke="#aeefff" stroke-width="2"/><circle cx="674" cy="268" r="36" fill="url(#glow)" opacity=".42"/></g>'+
        '<g class="cat-bed"><path fill="#357788" d="M826 263 866 263 870 299 878 320 926 321 926 346 827 346Z"/>'+grass(825,263,340,44)+grass(824,294,390,55)+grass(872,323,260,53)+'</g>'+
        '<g class="meadow">'+grass(580,355,110,52)+grass(946,263,85,39)+grass(761,345,80,29)+'</g>'+
        '<g class="sparks">'+repeat(26,i=>'<circle cx="'+(rand()*414+578)+'" cy="'+(280+rand()*80)+'" r="'+(.66+rand()*1.4)+'" fill="#fff79d" style="animation-delay:-'+i*.4+'s"/>')+'</g>';
    cat.innerHTML='<svg aria-hidden="true" viewBox="0 0 120 110" preserveAspectRatio="none">'+
      '<ellipse cx="52" cy="96" rx="33" ry="6" fill="#19436e" opacity=".4"/>'+
      '<g class="cat-wake" stroke="#aa602d" stroke-linejoin="round">'+
      '<g class="cat-tail"><path d="M52 89Q72 95 86 85T113 86" stroke-width="9" fill="none" stroke="#e98c3a" stroke-linecap="round"/><path d="M76 86l4 7m4-12 5 7m4-12 3 8" stroke-width="3"/></g>'+
      '<path fill="#ffaa41" d="M35 47Q31 65 22 78Q16 94 35 95H55Q72 96 61 78L48 47Z"/>'+
      '<path d="M36 49Q32 66 22 79Q18 93 34 94H55Q34 82 39 49" fill="#fff9d8" stroke="none"/><path d="m51 60 1 9 4-4m-1 4-8 4 13 2" fill="#cb7335" stroke="none"/>'+
      '<g class="cat-head"><path fill="#ffaf49" d="M20 37 17 15 29 22Q38 19 44 22L55 14 53 31Q60 51 40 54Q18 53 20 37Z"/><path d="M21 31Q32 30 25 48L21 44Z" stroke="none" fill="#fff4d9"/><path d="M31 22l4 9 2-10m2 0 3 8 2-7" fill="#d67630" stroke="none"/><path d="M25 51Q40 58 55 46" fill="none" stroke="#345eee" stroke-width="4"/></g></g>'+
      '<g class="cat-sleep"><ellipse cx="53" cy="81" rx="35" ry="16" fill="#fdaa4a"/><path d="M28 79Q39 104 75 84" fill="none" stroke-linecap="round" stroke="#fff0c5" stroke-width="10"/><path d="M12 73 13 56 25 65 39 60 43 78Q32 99 14 85Z" fill="#ffaf49"/><path d="M18 78q3 4 7 0m5-1q3 4 6-1" stroke="#5f402c" stroke-width="2" fill="none"/><text x="29" y="54" fill="#fff" font-size="18">z Z</text></g></svg>';
    let active='',taps=0,last=0;
    function change(){
        const hour=new Date().getHours();
        const auto=hour<5||hour>=23?'midnight':hour<8?'dawn':hour<17?'day':hour<19?'dusk':'night';
        const name=control.value==='auto'?auto:control.value;
        if(name===active)return;
        active=name;hero.dataset.period=name;
        star.hidden=!['night','midnight'].includes(name);
        document.getElementById('salute').textContent={dawn:'Good morning!',day:'Hello, World!',dusk:'Golden hour!',night:'Good evening!',midnight:'夜深了，记得休息。'}[name];
        if(auto==='midnight')earn('owl');
    }
    const mode=local('period');
    if([...control.options].some(o=>o.value===mode))control.value=mode;
    control.onchange=()=>{local('period',control.value);change();};
    change();setInterval(change,60000);
    cat.addEventListener('click',()=>{
        taps=Date.now()-last<1000?taps+1:1;last=Date.now();
        if(taps<3){
            cat.classList.add('stretch');
            setTimeout(()=>cat.classList.remove('stretch'),640);
            tell(taps===1?'喵？':'再来一下！');
        }else{
            taps=0;earn('cat');
            cat.classList.add('away');
            setTimeout(()=>cat.classList.remove('away'),reduced.matches?300:2400);
        }
    });
    // Match the illustrated 5:2 artboard at every responsive crop.
    function position(){
        const w=hero.clientWidth,h=hero.clientHeight;
        const artW=w<=700?w*1.76:w<=960?w*1.22:w<=1160?h*2.5:w;
        const artH=w<=700?artW*.4:h;
        const x=(w-artW)*(w<=700?.97:.58),y=h-artH;
        hero.style.setProperty('--art-x',x+'px'); hero.style.setProperty('--art-y',y+'px');
        hero.style.setProperty('--art-w',artW+'px');hero.style.setProperty('--art-h',artH+'px');
    }
    new ResizeObserver(position).observe(hero);position();
})();
