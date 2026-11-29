// SWIPE BENCHMARK (Tyler 2026-11-29: locked to the build he rated 91%, commit 530aed3, Nov 16): the same 150 swipes (fixed dice) short/medium/deep
// at the most open man; measures: ball goes to the man you swiped at, caught, intercepted. A later build may not do worse than the locked numbers.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={};try{window.confirm=()=>true;window.alert=()=>{};S=mig(JSON.parse(j));save=()=>{};
 const M0=Math.random;const seed=s=>{let a=s>>>0;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
 startGame0(1,'reg');ovHide();const passes=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]=='pass')passes.push([c,i])});
 await new Promise(r=>setTimeout(r,500));
 const R={short:{n:0,hit:0,cmp:0,int:0},medium:{n:0,hit:0,cmp:0,int:0},deep:{n:0,hit:0,cmp:0,int:0}};
 for(let k=0;k<150;k++){const cls=['short','medium','deep'][k%3],T={short:1.3,medium:1.9,deep:2.6}[cls];seed(1000+k);
  g.ph='pre';g.y=30;g.dn=1;g.tg=10;g.two=false;setup(0);const pp=passes[k%passes.length];snap(pp[0],pp[1]);const P=g.pl;if(!P||g.ph!=='live')continue;inp.x=inp.y=0;
  let done=false;for(let t=0;t<120&&g.ph==='live'&&!done;t++){try{upd(1/30)}catch(e){break}
   if(P.t>=T&&P.car===P.qb&&!P.air&&!P.passed){const dd=w=>w.y-g.los;const C=P.wr.filter(w=>w&&!w.hold&&!w.out&&(cls==='short'?dd(w)>0&&dd(w)<10:cls==='medium'?dd(w)>=10&&dd(w)<20:dd(w)>=20));
    if(!C.length){done=true;break}const sep=w=>Math.min(...P.def.map(d=>Math.hypot(d.x-w.x,d.y-w.y)));const w=C.sort((a,b)=>sep(b)-sep(a))[0];
    const O=swBall()||pj(P.qb.x,P.qb.y,1.4),Rw=pj(w.x,w.y,1.0);if(!O||!Rw){done=true;break}const L=Math.hypot(Rw[0]-O[0],Rw[1]-O[1])||1,d=Math.hypot(w.x-P.qb.x,w.y-P.qb.y);
    swThrow((Rw[0]-O[0])/L,(Rw[1]-O[1])/L,Math.min(1,d/thrR()),O[0],O[1],[],Rw[0],Rw[1]);const a=P.air;R[cls].n++;if(a&&a.tgt===w)R[cls].hit++;
    let res='inc';for(let u=0;u<200&&g.ph==='live';u++){try{upd(1/30)}catch(e){break}if(P.ir){res='int';break}if(P.car&&P.car!==P.qb&&P.passed&&!P.air){res=P.car===w||P.wr.includes(P.car)?'cmp':'int';break}if(P.done)break}
    if(res==='cmp')R[cls].cmp++;if(res==='int')R[cls].int++;done=true}}}
 Math.random=M0;const pc=(a,b)=>b?Math.round(a/b*100):null;for(const c in R){const x=R[c];o[c]={n:x.n,aimed:pc(x.hit,x.n),caught:pc(x.cmp,x.n),int:pc(x.int,x.n)}}
 }catch(e){o.err=e.message+' '+e.stack.slice(0,200)}return o},j);console.log(JSON.stringify(r));await b.close()})();
