// ===== 2️⃣ TWO-POINT TRIES (2026-12-29, found playing a first game to the end) =====
// 1. A try counted in your stats: an attempt, a completion, the yards, even a touchdown pass (3 TD passes + a good try = 4). In the real book a
//    try has no passing, rushing or receiving stats at all, and your teammates' lines already left it out. The numbers go back to what they
//    were when the try started. The points count, of course.
// 2. (in p47) A touchdown as the half or the game ran out: "Go for two" was cut off by the clock, so a last-second score could not win or tie it,
//    and after halftime your first drive was still marked as the try and was over after one play. The try is now an untimed down.
// 3. (in p47) Closing the game during a try came back as 1st & goal from the 3 with the six points already on the board.
(()=>{try{const KS=['st','qst','rcv','rc','pst'],cl=o=>o==null?null:JSON.parse(JSON.stringify(o));
const _p=pre;pre=function(){try{if(g&&g.two){if(!g._t0){g._t0={};KS.forEach(k=>g._t0[k]=cl(g[k]))}}else if(g)g._t0=null}catch(e){}return _p.apply(this,arguments)};window.pre=pre;
const _a=after;after=function(){try{if(g&&g.two&&g._t0){const T=g._t0;g._t0=null;KS.forEach(k=>{const o=g[k],w=T[k];if(w==null){if(o!=null)delete g[k]}else if(o&&typeof o==='object'){Object.keys(o).forEach(q=>{delete o[q]});Object.assign(o,w)}else g[k]=w})}}catch(e){console.log('m349',e)}return _a.apply(this,arguments)};window.after=after;
}catch(e){console.log('m349',e)}})();
