// LOST WEEKS REBUILT (Tyler 2026-11-29, his real HILTONIII save): weeks 1-2 of league results were erased when the career's year was corrected.
// After load every team has a result for every week played, records match exactly, CPU QBs have 3 games at a normal pace, his own stats untouched.
const H=require('/home/claude/real/h.js'),fs=require('fs');const code=fs.readFileSync('/home/claude/specs/hilton/hilton-wk3.txt','utf8');
(async()=>{const {b,pg}=await H.open({file:process.env.F});
const r=await pg.evaluate(async(code)=>{const o={};try{S=await readCode(code);
 o.gr=(S.gr||[]).slice(0,S.wk).map(w=>w?w.length:0);
 const n=S.T.length,W=new Array(n).fill(0),L=new Array(n).fill(0);(S.gr||[]).slice(0,S.wk).forEach(w=>(w||[]).forEach(([a,b,x,y])=>{if(x>y){W[a]++;L[b]++}else if(y>x){W[b]++;L[a]++}}));
 o.recMatch=S.T.every((t,i)=>W[i]===t.w&&L[i]===t.l);o.bad=S.T.map((t,i)=>W[i]!==t.w||L[i]!==t.l?t.n+' '+t.w+'-'+t.l+' vs '+W[i]+'-'+L[i]:null).filter(Boolean).slice(0,5);
 const Dz=szGet();const q=[];for(const ti in Dz)for(const nm in Dz[ti]){const z=Dz[ti][nm];if(z&&z.pa>30&&nm!==S.name)q.push(z)}q.sort((a,b)=>b.py-a.py);const top=q.slice(0,32);
 o.qbGames=[...new Set(top.map(z=>z.g))];o.ypg=Math.round(top.reduce((a,z)=>a+z.py/z.g,0)/Math.max(1,top.length));
 o.me=[S.ss.g,S.ss.yds,S.ss.td];o.meLeague=(Dz[0]&&Dz[0][S.name])?[Dz[0][S.name].g,Dz[0][S.name].py]:null;
 o.ok=o.gr.every(x=>x===16)&&o.recMatch&&o.qbGames.length===1&&o.qbGames[0]===3&&o.ypg>=180&&o.ypg<=280&&o.me.join()==='3,823,11';
 }catch(e){o.err=e.message+' '+e.stack.slice(0,200)}return o},code);console.log(JSON.stringify(r));await b.close()})();
