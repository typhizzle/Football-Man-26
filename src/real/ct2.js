// CONTRACTS (Tyler 2026-12-01): QB max $65M in 2026, ~$75M three offseasons later, top $90M; RB $35M → $65M; length by age
// (young elite QB long, 32+ QB 2-3 yrs, RB short from 27-29). Signed deals and history untouched.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};try{S=mig(JSON.parse(j));save=()=>{};
 const at=y=>{const k=y-yrN();return [capQB(capN()+k),capRB(capN()+k)]};o.tab=[2026,2027,2029,2030,2032,2034,2040].map(y=>y+':'+at(y).join('/'));
 F(at(2026)[0]===65&&at(2026)[1]===35,'2026 max');F(at(2029)[0]===75,'QB 75 three offseasons later');F(at(2040)[0]===90&&at(2040)[1]===65,'tops');F(at(2034)[0]<=90&&at(2034)[1]<=65,'never above top');
 const L=[];for(let i=0;i<400;i++){L.push(['QB',24,96,ctYears('QB',24,96)],['QB',33,94,ctYears('QB',33,94)],['RB',30,90,ctYears('RB',30,90)],['RB',24,88,ctYears('RB',24,88)])}
 const mx=(p,a)=>Math.max(...L.filter(x=>x[0]===p&&x[1]===a).map(x=>x[3])),mn=(p,a)=>Math.min(...L.filter(x=>x[0]===p&&x[1]===a).map(x=>x[3]));
 o.len={youngQB:[mn('QB',24),mx('QB',24)],oldQB:[mn('QB',33),mx('QB',33)],oldRB:[mn('RB',30),mx('RB',30)],youngRB:[mn('RB',24),mx('RB',24)]};
 F(mn('QB',24)>=4&&mx('QB',24)>=7,'young elite QB should get long deals');F(mx('QB',33)<=3&&mn('QB',33)>=2,'32+ QB 2-3 yrs');F(mx('RB',30)<=2,'29+ RB 1-2 yrs');F(mx('RB',24)<=5,'young RB 3-5');
 // a signed deal is not touched
 const any=Object.values(S.ro).flat().find(x=>x&&x.ct&&x.pos==='QB');const before=JSON.stringify(any.ct);LASTJ='';mig(S);F(JSON.stringify(any.ct)===before,'a signed deal changed');
 }catch(e){o.err=e.message}o.ok=!o.err&&!o.f.length;return o},j);r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
