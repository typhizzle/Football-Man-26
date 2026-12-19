// Coaches' lives matter (Dec 19): the coach registry lives in S.cr, which the crime/weed system also uses (wd, gear, pkg...).
// When that side made S.cr first, the coach counter N was missing and every new coach got the id "cNaN", so all coaches shared one
// record. The counter now starts from the highest real coach id (or 0). Coaches that already got "cNaN" are not changed here.
(()=>{try{if(typeof crS!=='function')return;const _c=crS;crS=function(s){const R_=_c.apply(this,arguments);try{if(R_&&!(typeof R_.N==='number'&&isFinite(R_.N))){let m=0;for(const k in (R_.c||{})){const v=+String(k).slice(1);if(isFinite(v)&&v>m)m=v}R_.N=m}}catch(e){}return R_}}catch(e){}})();
// After a reload the pro league exists twice (S.pro and S.T are separate copies of the same teams); the coaching carousel updates S.T,
// so the stale S.pro copy made the registry write fake "hired" lines on the next load. Each pro team is now walked once, the live S.T copy first.
(()=>{try{if(typeof crWalk!=='function')return;crWalk=function(s,fn){try{const seen=new Set(),lab=new Set(),T=[];
 (s.T||[]).forEach(t=>T.push(t));(s.pro||[]).forEach(t=>T.push(t));(s.col||[]).forEach(c=>(c.t||[]).forEach(t=>T.push(t)));((s.hs&&s.hs.T)||[]).forEach(t=>T.push(t));
 T.forEach(t=>{if(!t||seen.has(t))return;seen.add(t);if(t.dv){const k=crLbl(t);if(lab.has(k))return;lab.add(k)}
  if(t.cch)fn(t.cch,t,'hc');if(t.gmr)fn(t.gmr,t,'gm')});
 for(const k in (s.cpool||{}))(s.cpool[k]||[]).forEach(c=>fn(c,null,'pool'))}catch(e){}}}catch(e){}})();
