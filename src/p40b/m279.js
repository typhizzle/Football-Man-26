// ===== 🏃 RUNNING BACK MODE — college & pro basics =====
// • You start when you are at least as good as the other backs on your team (the QB competition is for QBs). Your roster spot reads RB.
// • Simmed college/pro games give you a running back line (from m277); the team plays with its real QB.
(()=>{
const meIdx=L=>(L||[]).findIndex(x=>x&&x.n===S.name);
window.rbRoomTop=function(){try{const L=rost('h.0');let best=0;(L||[]).forEach(x=>{if(x&&x.pos==='RB'&&x.n!==S.name&&(x.ovr||0)>best)best=x.ovr||0});return best||50}catch(e){return 50}};
function rbSync(){try{if(!rbCareer()||!S.T)return;const st=S.stage||'hs';if(st==='hs')return;const L=rost('h.0'),i=meIdx(L);if(i>=0&&L[i].pos!=='RB')L[i].pos='RB';
 // the "starter" bar is the best other back on your team
 S.sq=rbRoomTop()}catch(e){}}
window.rbSync=rbSync;
(()=>{const _h=hub;hub=function(){rbSync();return _h.apply(this,arguments)};window.hub=hub})();
['enroll','proStart'].forEach(n=>{try{const f=window[n];if(typeof f!=='function')return;window[n]=function(){const r=f.apply(this,arguments);rbSync();return r}}catch(e){}});
})();
