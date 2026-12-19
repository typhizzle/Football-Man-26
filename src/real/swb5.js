// LOCKED: swipe must stay at least as good as the build Tyler rated 91% (530aed3, Nov 16): min ball-to-aimed short 75 / medium 90 / deep 80, caught short 55 / medium 65 / deep 60.
// SWIPE BENCHMARK THROUGH THE REAL INPUT HANDLERS (Tyler 2026-11-29): pointer events on the field (down at the ball, moves, up) exactly like a
// finger/mouse, slightly off-target (up to ~8 degrees, 85-115% length), the clock stepped by hand, fixed dice. Locked against the 91% build (530aed3).
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F,w:1280,h:800});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j,CAM,N,process_env_Q)=>{const o={cam:CAM};try{window.confirm=()=>true;window.alert=()=>{};S=mig(JSON.parse(j));save=()=>{};S.thm='swipe';if(process_env_Q)for(const k in S.q)S.q[k]=Math.max(S.q[k],process_env_Q);o.qo=qo(S.q);   /* the benchmark was tuned on Tyler's prime-age QB; practice saves get a QB at that level */
 const U=upd;upd=function(){};const step=n=>{for(let i=0;i<n&&g.ph==='live';i++){try{U(1/30)}catch(e){break}}};
 const M0=Math.random;const seed=s=>{let a=s>>>0;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
 startGame0(1,'reg');ovHide();CAMI=CAM;const passes=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]=='pass')passes.push([c,i])});await new Promise(r=>setTimeout(r,500));
 let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const R={short:{n:0,hit:0,cmp:0,int:0},medium:{n:0,hit:0,cmp:0,int:0},deep:{n:0,hit:0,cmp:0,int:0}};
 const pe=(type,x,y)=>cv.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:1,isPrimary:true,bubbles:true,pointerType:'touch'}));
 for(let k=0;k<N;k++){const cls=['short','medium','deep'][k%3],T={short:1.3,medium:1.9,deep:2.6}[cls];seed(3000+k);
  ovHide();g.ph='pre';g.y=30;g.dn=1;g.tg=10;g.two=false;g.paused=0;setup(0);const pp=passes[k%passes.length];snap(pp[0],pp[1]);const P=g.pl;if(!P||g.ph!=='live')continue;inp.x=inp.y=0;
  while(g.ph==='live'&&P.t<T&&!P.air&&P.car===P.qb)step(1);if(g.ph!=='live'||P.air||P.car!==P.qb)continue;
  const dd=w=>w.y-g.los,C=P.wr.filter(w=>w&&!w.hold&&!w.out&&(cls==='short'?dd(w)>0&&dd(w)<10:cls==='medium'?dd(w)>=10&&dd(w)<20:dd(w)>=20));if(!C.length)continue;
  const sep=w=>Math.min(...P.def.map(d=>Math.hypot(d.x-w.x,d.y-w.y)));const w=C.sort((a,b)=>sep(b)-sep(a))[0];
  const O=swBall()||pj(P.qb.x,P.qb.y,1.4),Rw=pj(w.x,w.y,1.0);if(!O||!Rw)continue;const rc=cv.getBoundingClientRect(),sx=rc.width/W,sy=rc.height/H,ox=rc.left+O[0]*sx,oy=rc.top+O[1]*sy,tx=rc.left+Rw[0]*sx,ty=rc.top+Rw[1]*sy;
  const jit=(rnd()-.5)*.28,len=.85+rnd()*.3,dx=tx-ox,dy=ty-oy,c=Math.cos(jit),s=Math.sin(jit),ex=ox+(dx*c-dy*s)*len,ey=oy+(dx*s+dy*c)*len;
  pe("pointerdown",ox,oy);for(let i=1;i<=6;i++)pe("pointermove",ox+(ex-ox)*i/6,oy+(ey-oy)*i/6);pe("pointerup",ex,ey);
  R[cls].n++;const a=P.air;if(a&&a.tgt===w)R[cls].hit++;let res='inc';
  for(let u=0;u<200&&g.ph==='live';u++){step(1);if(P.ir){res='int';break}if(P.car&&P.car!==P.qb&&P.passed&&!P.air){res=P.wr.includes(P.car)?'cmp':'int';break}if(P.done)break}
  if(res==='cmp')R[cls].cmp++;if(res==='int')R[cls].int++}
 Math.random=M0;upd=U;const pc=(a,b)=>b?Math.round(a/b*100):null;for(const c in R){const x=R[c];o[c]={n:x.n,toAimed:pc(x.hit,x.n),caught:pc(x.cmp,x.n),int:pc(x.int,x.n)}}
 }catch(e){o.err=e.message+' '+e.stack.slice(0,200)}return o},j,+(process.env.CAM||0),+(process.env.N||210),+(process.env.SWQ||92));console.log(JSON.stringify(r));await b.close()})();
