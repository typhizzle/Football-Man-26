// DUO STAND-INS NEVER SHARE A NAME (found 2026-12-06 by the duo5 loop: the same name twice in a Duo league, 2 runs in 8).
// When your teammate takes over a back, any other copy of him becomes a stand-in with a new name. That new name must not already be
// used ANYWHERE in the save (rosters, free agents, draft classes, recruits...). Stress: 400 stand-ins made in a full pro league, with the
// random name maker forced to offer names that already exist first.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const r=await pg.evaluate(()=>{localStorage.clear();S=null;SLOT=1;newC();posPick('RB');try{S.stage='pro'}catch(e){}csGo();try{if(LR)lrExit()}catch(e){}
 const existing=[];for(const t in S.ro)(S.ro[t]||[]).forEach(p=>{if(p&&p.n)existing.push(p.n)});(S.fa||[]).forEach(p=>{if(p&&p.n&&!existing.includes(p.n))existing.push(p.n)});existing.sort(()=>0);const faN=(S.fa||[]).map(p=>p&&p.n).filter(Boolean);existing.unshift(...faN);let k=0;const ru=window.uNm;
 // the name maker first offers existing names (the worst case), then real new ones
 window.uNm=function(){if(k<existing.length&&Math.random()<.7)return existing[(k++*37)%existing.length];return ru.apply(this,arguments)};
 const teams=Object.keys(S.ro).filter(t=>Array.isArray(S.ro[t])&&S.ro[t].length>5&&t!=='fa');let made=0;
 for(let i=0;i<400;i++){const t=teams[i%teams.length];const L=S.ro[t];L.push({n:'Jordan Dash',pos:'RB',ovr:70});made+=mpOnlyOnce('Jordan Dash',null,-1)}
 window.uNm=ru;
 const c={};const add=(n,w)=>{(c[n]=c[n]||[]).push(w)};for(const t in S.ro)(S.ro[t]||[]).forEach(p=>{if(p&&p.n)add(p.n,t)});(S.fa||[]).forEach(p=>{if(p&&p.n)add(p.n,'fa')});
 const dup=Object.keys(c).filter(n=>c[n].length>1);const left=Object.values(S.ro).reduce((a,L)=>a+(Array.isArray(L)?L.filter(p=>p&&p.n==='Jordan Dash').length:0),0);
 return {made,dup:dup.slice(0,5).map(n=>n+'@'+c[n].join(',')),nd:dup.length,left,stage:S.stage,teams:teams.length}});
ok(r.made>=380,'stand-ins were made '+JSON.stringify(r));ok(r.nd===0,'a stand-in got a name already in the league '+JSON.stringify(r.dup));ok(r.left===0,'the human is left nowhere as a copy '+r.left);
const pe=errs.filter(e=>!/ERR_FAILED/.test(e));ok(!pe.length,'page errors '+pe.slice(0,2));console.log(JSON.stringify({r,F}));console.log(F.length?'FAIL duonm1':'PASS duonm1');await b.close();process.exit(F.length?1:0)})();
