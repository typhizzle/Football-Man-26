// SWIPE BENCHMARK, REAL INPUT (Tyler 2026-11-29): real mouse drags (slightly off-target, like a real finger) in a given camera, game running in
// real time, fixed dice. Compared against the build Tyler rated 91% (commit 530aed3). Measures: ball to the receiver you swiped at, caught, INT.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F,w:1280,h:800});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');const CAM=+(process.env.CAM||0),N=+(process.env.N||45);
await pg.evaluate(async(j,CAM)=>{window.confirm=()=>true;window.alert=()=>{};S=mig(JSON.parse(j));save=()=>{};S.thm='swipe';startGame0(1,'reg');ovHide();CAMI=CAM;window.__P=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]=='pass')__P.push([c,i])})},j,CAM);
await new Promise(r=>setTimeout(r,800));const R={short:{n:0,hit:0,cmp:0,int:0},medium:{n:0,hit:0,cmp:0,int:0},deep:{n:0,hit:0,cmp:0,int:0}};
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
for(let k=0;k<N;k++){const cls=['short','medium','deep'][k%3],T={short:1.3,medium:1.9,deep:2.6}[cls];
 const ok=await pg.evaluate((k,seedv)=>{let a=seedv>>>0;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  ovHide();g.ph='pre';g.y=30;g.dn=1;g.tg=10;g.two=false;g.paused=0;setup(0);const pp=__P[k%__P.length];snap(pp[0],pp[1]);inp.x=inp.y=0;return g.ph==='live'},k,2000+k);
 if(!ok)continue;await new Promise(r=>setTimeout(r,T*1000*0.25));   // the game runs; ~T seconds of play time (rate-scaled loop)
 const tg=await pg.evaluate((cls)=>{const P=g.pl;if(!P||g.ph!=='live'||P.air||P.car!==P.qb)return null;const dd=w=>w.y-g.los;const C=P.wr.filter(w=>w&&!w.hold&&!w.out&&(cls==='short'?dd(w)>0&&dd(w)<10:cls==='medium'?dd(w)>=10&&dd(w)<20:dd(w)>=20));if(!C.length)return null;
  const sep=w=>Math.min(...P.def.map(d=>Math.hypot(d.x-w.x,d.y-w.y)));const w=C.sort((a,b)=>sep(b)-sep(a))[0];window.__W=w;const O=swBall()||pj(P.qb.x,P.qb.y,1.4),Rw=pj(w.x,w.y,1.0);const r=cv.getBoundingClientRect(),sx=r.width/W,sy=r.height/H;
  return {O:[r.left+O[0]*sx,r.top+O[1]*sy],R:[r.left+Rw[0]*sx,r.top+Rw[1]*sy]}},cls);
 if(!tg)continue;const jit=(rnd()-.5)*0.28,len=.85+rnd()*.3;   // up to ~8 degrees off, 85-115% of the way
 const dx=tg.R[0]-tg.O[0],dy=tg.R[1]-tg.O[1],c=Math.cos(jit),s=Math.sin(jit),ex=tg.O[0]+(dx*c-dy*s)*len,ey=tg.O[1]+(dx*s+dy*c)*len;
 await pg.mouse.move(tg.O[0],tg.O[1]);await pg.mouse.down();for(let i=1;i<=6;i++){await pg.mouse.move(tg.O[0]+(ex-tg.O[0])*i/6,tg.O[1]+(ey-tg.O[1])*i/6);await new Promise(r=>setTimeout(r,16))}await pg.mouse.up();
 await new Promise(r=>setTimeout(r,150));const thrown=await pg.evaluate(()=>{const P=g.pl;return P&&P.air?(P.air.tgt===__W):null});R[cls].n++;if(thrown)R[cls].hit++;
 let res='inc';for(let u=0;u<30;u++){await new Promise(r=>setTimeout(r,120));const st=await pg.evaluate(()=>{const P=g.pl;if(!P)return 'end';if(P.ir)return 'int';if(P.car&&P.car!==P.qb&&P.passed&&!P.air)return P.wr.includes(P.car)?'cmp':'int';if(g.ph!=='live')return 'end';return null});if(st&&st!=='end'){res=st;break}if(st==='end')break}
 if(res==='cmp')R[cls].cmp++;if(res==='int')R[cls].int++}
const pc=(a,b)=>b?Math.round(a/b*100):null,o={cam:CAM};for(const c in R){const x=R[c];o[c]={n:x.n,toAimed:pc(x.hit,x.n),caught:pc(x.cmp,x.n),int:pc(x.int,x.n)}}console.log(JSON.stringify(o));await b.close()})();
