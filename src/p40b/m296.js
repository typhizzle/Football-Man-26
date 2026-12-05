// ===== 🩹 A BYE WEEK IS NOT A GAME MISSED =====
// Found by the games-started test (2026-12-05): a hurt player's "games missed" went up every week, bye weeks included, so a QB
// who was out over his team's bye showed one more game missed than he really missed (and his games started looked one too many
// next to it: "gs 14, played 17, out 4"). Now on a team's bye week the injury still heals a week, but no game is counted as
// missed and the bye isn't logged as a missed game.
(()=>{
const byeOf=(i)=>{try{const st=S.stage;if(st!=='pro'&&st!=='col')return false;const W=st==='col'?S.csch:S.psch;const wk=st==='col'?(S.wk||0)-1:(S.wk||0);
 if(!Array.isArray(W)||!Array.isArray(W[wk])||!W[wk].length)return false;return !W[wk].some(p=>p&&(p[0]==i||p[1]==i))}catch(e){return false}};
window.gmByeOf=byeOf;
(()=>{try{const _t=injTick;injTick=function(){const pre=[];try{const T=S&&S.T||[];for(let i=0;i<T.length;i++){const L=S.ro&&S.ro['h.'+i];if(!Array.isArray(L))continue;if(!byeOf(i))continue;
  L.forEach(x=>{if(x)pre.push([x,x.gm||0,(x.gmW||[]).slice()])})}}catch(e){}
 const r=_t.apply(this,arguments);
 try{pre.forEach(([x,g0,w0])=>{if((x.gm||0)>g0){x.gm=g0;x.gmW=w0}})}catch(e){}return r};window.injTick=injTick}catch(e){}})();
})();
