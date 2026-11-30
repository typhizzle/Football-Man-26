// Tyler 2026-11-30 screenshot: Flick view, opp 10, receiver at the back corner of the end zone by the sideline; a swipe right
// to him (ending a little past him) must go TO him and land inside the field, not sail out as a throw-away.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={f:[],cases:[]};const F=(c,m)=>{if(!c)o.f.push(m)};try{S=mig(JSON.parse(j));save=()=>{};
 const U=upd;upd=function(){};const passes=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]=='pass')passes.push([c,i])});
 let n=0,toHim=0,inside=0,away=0;
 for(const cam of [2,0]){for(const [wx,wy,over] of [[2,106,.10],[51.3,106,.10],[3,108,.18],[50,104,.18],[26,108.5,.15],[1.6,103,.12],[5,107,.25]]){
  startGame0(1,'reg');ovHide();CAMI=cam;g.y=90;g.dn=2;g.tg=8;setup(0);snap(passes[0][0],passes[0][1]);const P=g.pl;for(let k=0;k<20&&g.ph==='live';k++){try{U(1/30)}catch(e){}}
  if(g.ph!=='live'||P.air||P.car!==P.qb)continue;const q=P.qb,w=P.wr[0];w.x=wx;w.y=wy;w.vx=w.vy=0;P.wr.slice(1).forEach((x,i)=>{x.x=10+i*9;x.y=g.los+2+i*3;x.vx=x.vy=0});try{U(1/30)}catch(e){}
  const O=(CAMI==1&&!g.sw)?[W/2,H*.84]:(swBall()||pj(q.x,q.y,1.4)),s=pj(w.x,w.y,1.0);if(!O||!s)continue;const dx=s[0]-O[0],dy=s[1]-O[1],L=Math.hypot(dx,dy),rx=s[0]+dx*over,ry=s[1]+dy*over;
  const pts=[{x:O[0],y:O[1],t:performance.now()-180},{x:rx,y:ry,t:performance.now()}];swThrow(dx/L,dy/L,.75,O[0],O[1],pts,rx,ry);n++;
  const a=P.air,ok=a&&a.tgt===w,ins=a&&a.lx>=0&&a.lx<=53.3&&a.ly<=110;if(ok)toHim++;if(ok&&ins)inside++;if(a&&(a.lx<0||a.lx>53.3))away++;o.cases.push([cam,wx,wy,over,a?a.tgt===w:'none',a?+a.lx.toFixed(1):null,a?+a.ly.toFixed(1):null])}}
 o.n=n;o.toHim=toHim;o.inside=inside;o.away=away;F(n>=10,'too few cases '+n);F(toHim===n,'went to someone else / nobody: '+(n-toHim));F(inside===toHim,'landed out of the field: '+(toHim-inside));F(away===0,'threw it away');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}o.ok=!o.err&&!o.f.length;return o},j);console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
