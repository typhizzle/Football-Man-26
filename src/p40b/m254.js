// ===== 📊 A SEASON'S RESULTS ARE NEVER ERASED MID-SEASON + MISSING WEEKS ARE REBUILT (Tyler 2026-11-29: "quarterbacks only averaging like 100 yards") =====
// Weekly results (S.gr, which every league stat, leader and box score is built from) were keyed by stage+year. When a career's year was
// corrected mid-season (Hilton III: weeks 1-2 played as "2030", then corrected to 2026), the game took it for a new season and erased
// the results while the standings kept them: every other QB was missing those weeks. Now:
//  1. A new key only erases results at the start of a season (week 0). Mid-season the results stay and box scores/user lines move to the new key.
//  2. On load, any past week of this season with games missing from the results is rebuilt: your own games from your saved box scores, the
//     other games simulated so every team's wins and losses match its record exactly. Your stats and your teammates' are never touched.
(()=>{try{window.grRec=function(a,b,s){if(!S||!s)return;const K=grK();if(S.grk!=K){const old=S.grk||'';if(!old||(S.wk||0)<=0||String(old).replace(/\d+$/,'')!==String(K).replace(/\d+$/,'')){S.gr=[]}else grRekey(old,K);S.grk=K}const w=S.wk||0;(S.gr[w]=S.gr[w]||[]).push([a,b,s[0],s[1]])}}catch(e){}})();
window.grRekey=function(old,K){try{['bx','ugl'].forEach(f=>{const O=S[f];if(!O)return;Object.keys(O).forEach(k=>{if(k.startsWith(old+'|')){const nk=K+k.slice(old.length);if(O[nk]==null)O[nk]=O[k];delete O[k]}})})}catch(e){}};
window.grSched=function(w){try{if(S.stage==='pro')return (S.psch||[])[w]||[];if(S.stage==='col')return (S.csch||[])[w]||[];return mkSched()[w]||[]}catch(e){return []}};
window.grRepair=function(){try{if(!S||!(S.stage==='pro'||S.stage==='col')||!S.T)return 0;const K=grK(),wk=S.wk||0;if(S.stage==='pro'&&wk>18)return 0;
 if(S.grk&&S.grk!==K){const old=S.grk;grRekey(old,K);S.grk=K}if(!S.grk)S.grk=K;S.gr=S.gr||[];
 // also move this season's box scores / your lines saved under an older label for the same week numbers
 const sfx=k=>k.split('|').slice(1).join('|');['bx','ugl'].forEach(f=>{const O=S[f];if(!O)return;Object.keys(O).forEach(k=>{const p=k.split('|')[0];if(p!==K&&/^(pro|col)\d+$/.test(p)&&p.replace(/\d+$/,'')===K.replace(/\d+$/,'')){const w=+k.split('|')[1];const nk=K+'|'+sfx(k);if(w<wk&&O[nk]==null&&!(S.gr[w]||[]).length){O[nk]=O[k]}}})});
 const T=S.T,n=T.length,rw=new Array(n).fill(0),rl=new Array(n).fill(0),tie=new Array(n).fill(0);
 const has=(w,a,b)=>(S.gr[w]||[]).some(g_=>g_&&((g_[0]==a&&g_[1]==b)||(g_[0]==b&&g_[1]==a)));
 for(let w=0;w<wk;w++)(S.gr[w]||[]).forEach(g_=>{if(!g_||g_.length<4)return;const[a,b,x,y]=g_;if(x>y){rw[a]++;rl[b]++}else if(y>x){rw[b]++;rl[a]++}else{tie[a]++;tie[b]++}});
 const miss=[];for(let w=0;w<wk;w++)grSched(w).forEach(([a,b])=>{if(a==null||b==null||a<0||b<0)return;if(!has(w,a,b))miss.push([w,a,b])});if(!miss.length)return 0;
 const dw=T.map((t,i)=>Math.max(0,(t.w||0)-rw[i])),dl=T.map((t,i)=>Math.max(0,(t.l||0)-rl[i]));let fixed=0;const made=[];
 miss.forEach(([w,a,b])=>{let s=null;
  if(a===0||b===0){const o=a===0?b:a,k=K+'|'+w+'|'+Math.min(a,b)+'|'+Math.max(a,b),bx=S.bx&&S.bx[k];if(bx&&Array.isArray(bx.s)){const me=bx.s[0],op=bx.s[1];s=a===0?[me,op]:[op,me]}}
  if(!s){let win=dw[a]>dw[b]?a:dw[b]>dw[a]?b:(dl[b]>dl[a]?a:dl[a]>dl[b]?b:(R()<.5?a:b));const lose=win===a?b:a;let sc=simGame(teff(T[a]),teff(T[b]));if(sc[0]===sc[1])sc[R()<.5?0:1]+=3;
   const hi=Math.max(sc[0],sc[1]),lo=Math.min(sc[0],sc[1]);s=win===a?[hi,lo]:[lo,hi];if(dw[win]>0)dw[win]--;if(dl[lose]>0)dl[lose]--}
  const rec=[a,b,s[0],s[1]];(S.gr[w]=S.gr[w]||[]).push(rec);if(a!==0&&b!==0)made.push(rec);fixed++});
 // make every team's wins/losses match its record exactly: flip rebuilt games between a team short of wins and one with too many
 // make every team's wins/losses match its record exactly: flip a chain of rebuilt games from a team short of wins to one with too many
 for(let it=0;it<200;it++){const W=new Array(n).fill(0);for(let w=0;w<wk;w++)(S.gr[w]||[]).forEach(g_=>{if(!g_||g_.length<4)return;if(g_[2]>g_[3])W[g_[0]]++;else if(g_[3]>g_[2])W[g_[1]]++});
  const need=i=>(T[i].w||0)-W[i];const start=[...Array(n).keys()].filter(i=>need(i)>0);if(!start.length)break;let path=null;
  for(const s0 of start){const prev={};prev[s0]=null;const Q=[s0];while(Q.length&&!path){const x=Q.shift();for(const g_ of made){const win=g_[2]>g_[3]?g_[0]:g_[1],los=win===g_[0]?g_[1]:g_[0];if(los!==x||win in prev)continue;prev[win]={from:x,g:g_};if(need(win)<0){path=[];let c=win;while(prev[c]){path.push(prev[c].g);c=prev[c].from}break}Q.push(win)}}if(path)break}
  if(!path)break;path.forEach(g_=>{const t=g_[2];g_[2]=g_[3];g_[3]=t})}
 try{szCache=null}catch(e){}return fixed}catch(e){return 0}};
(()=>{try{const _m=mig;mig=function(s){const r=_m.apply(this,arguments);try{const o=S;S=r;try{grRepair()}finally{S=o}}catch(e){}return r};window.mig=mig}catch(e){}})();
