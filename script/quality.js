// All three scenes share one preference. Re-evaluate automatic mode on each visit.
(() => {
    let mode;
    try { mode=localStorage.getItem('bayson.quality'); } catch {}
    const limited=navigator.connection?.saveData||navigator.deviceMemory<=4||
        navigator.hardwareConcurrency<=4||matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.islandLite=mode==='lite'||(mode!=='high'&&limited);
})();
