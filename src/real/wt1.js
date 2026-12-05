// Watched drives (Tyler 2026-11-15/16 "stutter and run in place whenever the tackle should be made"): the carrier never stumbles from missed contact while watching; nobody hangs on him.
const H=require('/home/claude/real/h.js'),fs=require('fs');const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
(async()=>{const {b,pg}=await H.open({file:process.env.ST_FILE});
const o=await pg.evaluate(async(j)=>{window.confirm=()=>true;S=mig(JSON.parse(j));save=()=>{};startGame0(1,'reg');ovHide();const res=[];
 let hits=0;const _h=hit;hit=function(d){if(g.ph==='watch')hits++;return _h.apply(this,arguments)};
 for(let dr=0;dr<14;dr++){g.clk=600;const pl=[];for(let i=0;i<6;i++)pl.push({k:i%2?'run':'pass',gn:6+i,y0:30+i*7,dn:1,tg:10,s:1100-i*30});g.r={pts:0,next:25,sec:1100,res:'x',log:[],pl};hits=0;try{(dr%2?watchO:watchU)()}catch(e){continue}
  let stum=0,frames=0,closeNoTk=0,maxClose=0,cur=0;for(let i=0;i<1500&&g.watch;i++){try{wTick(1/60)}catch(e){break}const P=g.pl;if(!P)break;const c=P.car;if(c&&c!==P.qb&&g.ph==='watch'){frames++;if(c.stum>0)stum++;const nd=Math.min(...P.def.map(d=>Math.hypot(d.x-c.x,d.y-c.y)));if(nd<1.3){cur++;maxClose=Math.max(maxClose,cur)}else cur=0}
   if(g.ph==='wdead'){g.dt=0;try{wTick(1/60)}catch(e){}}}
  res.push({dr,hits,stumPct:frames?Math.round(stum/frames*100):0,maxCloseFrames:maxClose})}
 return res},j);const out={drives:o,maxStum:Math.max(...o.map(r=>r.stumPct)),maxClose:Math.max(...o.map(r=>r.maxCloseFrames))};console.log(JSON.stringify(out));await b.close()})();
