// ===== 💰 CONTRACTS (Tyler 2026-12-01) =====
// QB max: $65M this offseason (2026), up evenly about $3.3M a year ($75M three offseasons later) to an absolute top of $90M.
// RB max: $35M now, up about $3.75M a year to $65M (reached when the QB max reaches $90M). Calendar based. Other positions unchanged.
// Only elite players get near the max. Length by age: young elite QBs long (4-6, a true superstar 7-10), prime 3-5, older QBs (32+)
// 2-3 years. Running backs age faster: 3-5 young, 2-3 from 27-28, 1-2 from 29. Only new contracts; signed deals never change.
(()=>{
const capYear=n=>{try{return (n==null)?yrN():yrN()-capN()+n}catch(e){return 2026}};
window.capQB=n=>{const k=Math.max(0,capYear(n)-2026);return Math.min(90,+(65+k*10/3).toFixed(1))};
window.capRB=n=>{const k=Math.max(0,capYear(n)-2026);return Math.min(65,+(35+k*3.75).toFixed(1))};
const _c=capMax;capMax=function(p,n){const G=capGrp(p);if(G==='QB')return capQB(n);if(G==='RB')return capRB(n);return _c.apply(this,arguments)};window.capMax=capMax;
capNext=function(){const a=capQB(),b=capQB(capN()+1);return a>=90?'The QB max is at its top ($90M).':`The QB max goes up to $${b}M next offseason (top: $90M).`};window.capNext=capNext;
// how long a deal runs, by position, age and how good he is
window.ctYears=function(pos,age,ovr,base){const G=capGrp(pos),a=age||26,o=ovr||60,r=Math.random;
 if(G==='QB'){if(a>=35)return 1+(r()<.5?1:0);if(a>=32)return 2+(r()<.5?1:0);if(a>=29)return 3+Math.floor(r()*3);
  if(o>=95&&a<=27&&r()<.35)return 7+Math.floor(r()*4);if(o>=88)return 4+Math.floor(r()*3);return base||3+Math.floor(r()*3)}
 if(G==='RB'){if(a>=29)return 1+(r()<.5?1:0);if(a>=27)return 2+(r()<.5?1:0);return o>=85?3+Math.floor(r()*3):(base||2+Math.floor(r()*3))}
 return base};
// your offers
(()=>{const _n=negOffer;negOffer=function(){const o=_n.apply(this,arguments);try{o.yrs=ctYears(S.pos||'QB',S.age,qo(S.q),o.yrs)}catch(e){}return o};window.negOffer=negOffer})();
// league signings and extensions
(()=>{const _l=lgCtNew;lgCtNew=function(x,yrs,sal,how){try{if(x&&(capGrp(x.pos)==='QB'||capGrp(x.pos)==='RB')&&how!=='real')yrs=ctYears(x.pos,x.age,x.ovr,yrs)}catch(e){}return _l.call(this,x,yrs,sal,how)};window.lgCtNew=lgCtNew})();
})();
