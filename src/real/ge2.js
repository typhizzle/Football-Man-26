// QB scrambles: a runner that heads for daylight from the pocket. Average gain, % of 20+ yard runs, % TDs from the 35.
const H=require('/home/claude/real/h.js'),fs=require('fs');const sim=fs.readFileSync('/home/claude/specs/'+(process.env.GE_SAVE||'simothy-2037')+'.json','utf8');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.GE_FILE});
const out=await pg.evaluate(async(sim)=>{const o={};try{window.confirm=()=>true;window.alert=()=>{};save=()=>{};S=mig(JSON.parse(sim));startGame0(1,'reg');ovHide();
 const passes=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]=='pass')passes.push([c,i])});
 let n=0,yd=0,big=0,td=0,caughtFromBehind=0,longOpen=0;const G=[];
 for(let k=0;k<70;k++){g.ph='pre';g.y=35;g.dn=1;g.tg=10;setup(0);const pp=passes[k%passes.length];snap(pp[0],pp[1]);if(g.ph!=='live')continue;const P=g.pl,q=P.qb;let maxFree=0;
  for(let t=0;t<400&&g.ph==='live';t++){if(P.t>.9){// steer: forward, sliding away from the nearest defender ahead
    let sx=0;P.def.forEach(d=>{const dx=q.x-d.x,dy=d.y-q.y;if(dy>-1&&dy<8&&Math.abs(dx)<6)sx+=Math.sign(dx||1)*(6-Math.abs(dx))/6});if(q.x<6)sx+=1;if(q.x>47)sx-=1;inp.x=cl(sx,-1,1);inp.y=1}else{inp.x=0;inp.y=0}
   try{upd(.03)}catch(e){break}
   if(P.car===q&&q.y>g.los+15){const fr=Math.min(...P.def.map(d=>Math.hypot(d.x-q.x,d.y-q.y)));if(fr>maxFree)maxFree=fr}
   if(P.done||g.ph!=='live')break}
  inp.x=inp.y=0;if(!g.out||P.passed)continue;n++;const gn=Math.round(g.out.y-g.los);yd+=gn;G.push(gn);if(gn>=20)big++;if(g.out.k==='td')td++;
  if(gn>=20&&g.out.k!=='td')caughtFromBehind++;if(maxFree>6)longOpen++}
 G.sort((a,b)=>a-b);o.n=n;o.avg=n?+(yd/n).toFixed(1):null;o.median=G[G.length>>1];o.big20=n?+(big/n*100).toFixed(1):null;o.tdPct=n?+(td/n*100).toFixed(1):null;o.bigButCaught=caughtFromBehind;o.sprintsFree=longOpen;o.mob=S.q.mob;
}catch(e){o.err=e.message+' '+(e.stack||'').split('\n')[1]}return o},sim);
console.log(JSON.stringify(out));await b.close()})();
