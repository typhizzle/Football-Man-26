// ===== 🪪 ONE NAME, ONE PLAYER IN EVERY NEW LEAGUE (found 2026-12-06 by the Duo glitch loop; it was the old rare "same name twice") =====
// A brand-new league could (about 1 in 30) hold the same name twice: a random player on one team was given the name of one of Tyler's named
// prospects playing QB somewhere else (Archer Manny, Jameis Dubston, Marshawn Redd ...), or of another random player.
// When a NEW career's league is first opened, before a single game is played, any repeat is fixed: you keep your name, the named prospect
// keeps his, and the random player (no games, no stats, nobody has seen him yet) gets a fresh name used nowhere in the save.
// Saves that already exist are never touched: nobody who has played a down is ever renamed.
(()=>{
const allNames=()=>{const u=new Set();const walk=(v,d)=>{if(!v||d>3)return;if(Array.isArray(v)){v.forEach(x=>{if(x&&typeof x==='object'){if(typeof x.n==='string')u.add(x.n);if(d<3)walk(x,d+1)}})}else if(typeof v==='object'){for(const k in v){const x=v[k];if(x&&typeof x==='object')walk(x,d+1)}}};try{for(const k in S){walk(S[k],0)}}catch(e){}return u};
// your own line on the roster (a random TEAMMATE who rolled your name is not you: he used to be skipped, 1 new career in 250)
const myRec=()=>{const L=S.ro['h.0'];if(!Array.isArray(L))return null;try{if(typeof rbCareer==='function'&&rbCareer()){return L.find(p=>p&&p.n===S.name&&p.pos==='RB')||L.find(p=>p&&p.n===S.name)||null}}catch(e){}return L[0]&&L[0].n===S.name?L[0]:L.find(p=>p&&p.n===S.name)||null};
const rank=(p,t)=>{let r=0;if(p.me||p===myRec())r+=1e6;if(p.npx!=null)r+=1e5;if(p.real||p.rl)r+=1e4;if(p.h&&p.h.length)r+=1e3;return r+(+p.ovr||0)};
window.nameDedupe=function(){if(!S||!S.ro)return 0;const where={};const seen=new Set();
 for(const t in S.ro){const L=S.ro[t];if(!Array.isArray(L)||seen.has(L))continue;seen.add(L);L.forEach((p,i)=>{if(p&&p.n)(where[p.n]=where[p.n]||[]).push({t,i,p})})}
 (S.fa||[]).forEach((p,i)=>{if(p&&p.n&&!seen.has(S.fa))(where[p.n]=where[p.n]||[]).push({t:'fa',i,p})});
 const used=allNames();let n=0;
 for(const nm in where){const W=where[nm];if(W.length<2)continue;W.sort((a,b)=>rank(b.p,b.t)-rank(a.p,a.t));
  W.slice(1).forEach(w=>{const p=w.p;if(p.npx!=null||p.me||p===myRec())return;   // never rename you or a named prospect (the league is brand new: nobody has played a down)
   let x,k=0;do x=uNm(Math.random);while(used.has(x)&&k++<200);if(used.has(x))return;used.add(x);p.n=x;n++})}
 return n};
// run once, the moment a new career's league exists (every way to start one), then never again for that save
const once=()=>{try{if(S&&S.ro&&Object.keys(S.ro).length>3&&!S.nmDone){S.nmChk=nameDedupe();S.nmDone=1;try{save()}catch(e){}}}catch(e){}};
['csGo','tkStart','tcStart'].forEach(fn=>{try{const f=window[fn];if(typeof f!=='function')return;const w=function(){window.__nmPend=1;const r=f.apply(this,arguments);once();return r};window[fn]=w;try{eval(fn+'=w')}catch(e){}}catch(e){}});
// some starts build the league a moment later (after their own screens): the first hub of that new career catches it
try{const _h=hub;hub=function(){try{if(window.__nmPend&&S&&S.ro&&!S.nmDone&&!(S.wk>0)&&!((S.cs||{}).g)){window.__nmPend=0;once()}}catch(e){}return _h.apply(this,arguments)};window.hub=hub}catch(e){}
})();
