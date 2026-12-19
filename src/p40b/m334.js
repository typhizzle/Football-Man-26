// ===== 🔗 the live league and the saved league stay ONE league after a load (2026-12-19) =====
// The base load joins S.T (the live league) to S.pro (or the college conferences) by team name, so both
// lists hold the same team objects. rosList, the Oct 31 roster-name pass, runs once per save (until rl31
// is set) and rebuilds the whole save from JSON, which quietly splits them again. For that one session
// the game changed S.T (coach hires, firings, records) while S.pro kept the old copy, and the next load
// joined S.T back to the stale S.pro: everything that changed on a team that session was thrown away.
// This joins them again after every load, the same way the base load does. Nothing else is touched.
window.lgRelink=function(s){try{if(!s||!Array.isArray(s.T))return s;
 if(s.stage==='pro'&&Array.isArray(s.pro)){if(s.T.every(t=>!t||!t.dv||s.pro.includes(t)))return s;
  s.T=s.T.map(x=>x&&x.dv&&!s.pro.includes(x)?(s.pro.find(y=>y&&y.n==x.n&&(y.city||'')==(x.city||''))||x):x)}
 else if(s.stage==='col'&&Array.isArray(s.col)){const F=s.col.flatMap(c=>(c&&c.t)||[]);if(s.T.every(t=>!t||F.includes(t)))return s;
  s.T=s.T.map(x=>x&&!F.includes(x)?(F.find(y=>y&&y.n==x.n)||x):x)}
}catch(e){}return s};
(()=>{try{const _m=mig;mig=function(){return lgRelink(_m.apply(this,arguments))}}catch(e){}})();
