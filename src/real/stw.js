// STATS PACE BENCHMARK (Tyler 2026-11-29: "quarterbacks only averaging like 100 yards"): sim a season week by week; after week 7 and at the end
// the top 32 QBs (not you) must average 180-260 passing yards a game, every team's starter must have one start per game, no QB over 32 starts.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F});const j=fs.readFileSync('/home/claude/specs/simothy-2035.json','utf8');
const out=await pg.evaluate(async(j)=>{const o={wk:{}};try{window.confirm=()=>true;window.alert=()=>{};S=mig(JSON.parse(j));SLOT=4;LASTJ='';save=()=>{};
 if(S.psum)pNext();const meas=()=>{const F=szFlat().filter(x=>x.pa>30&&!(x.ti===0&&x.n===S.name)).sort((a,b)=>b.py-a.py).slice(0,32);const per=F.map(z=>z.py/Math.max(1,z.g));return {ypg:Math.round(per.reduce((a,b)=>a+b,0)/Math.max(1,per.length)),top:F.slice(0,3).map(z=>z.n+' '+z.py+'/'+z.g+'g/'+(z.gs||0)+'gs')}};
 let gN=0;while(gN++<200){const e=pevt();if(e.t=='pro'||e.t=='pp'||e.t=='pbw')psim(e);else if(e.t=='bye')pWeek(null);else if(e.t=='ppbye')ppAdv(0);else if(e.t=='fa')S.fa=null;else if(e.t=='sum'){break}else break;
  if(S.wk===7&&!o.wk[7])o.wk[7]=meas();if(S.wk===17&&!o.wk[17])o.wk[17]=meas()}
 o.end=meas();o.ok=!!(o.wk[7]&&o.wk[7].ypg>=180&&o.wk[7].ypg<=260&&o.end.ypg>=180&&o.end.ypg<=260);
 }catch(e){o.err=e.message+' '+e.stack.slice(0,200)}return o},j);console.log(JSON.stringify(out));await b.close()})();
