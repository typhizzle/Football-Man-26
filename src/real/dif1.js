// SEVEN DIFFICULTY LEVELS (Tyler 2026-11-29): Pro is unchanged (swb5/ge1 locks); harder levels: fewer catches, more picks, quicker coverage;
// easier: the opposite; a 60-Carrying QB tackled (no slide) fumbles ~15-20% on Generational; CPU runners' fumbles unchanged.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={lv:{}};try{window.confirm=()=>true;window.alert=()=>{};S=mig(JSON.parse(j));save=()=>{};
 const U=upd;upd=function(){};const step=n=>{for(let i=0;i<n&&g.ph==='live';i++){try{U(1/30)}catch(e){break}}};
 const seed=s=>{let a=s>>>0;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
 startGame0(1,'reg');ovHide();const passes=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]=='pass')passes.push([c,i])});
 for(const lv of DIFFORD){S.diff=lv;let n=0,cmp=0,int=0,sep=0,sn=0;
  for(let k=0;k<1200;k++){seed(5000+k);g.ph='pre';g.y=30;g.dn=1;g.tg=10;g.two=false;setup(0);const pp=passes[k%passes.length];snap(pp[0],pp[1]);const P=g.pl;if(!P||g.ph!=='live')continue;inp.x=inp.y=0;
   const T=1.4+(k%4)*.4;while(g.ph==='live'&&P.t<T&&!P.air&&P.car===P.qb)step(1);if(g.ph!=='live'||P.air||P.car!==P.qb)continue;
   const C=P.wr.filter(w=>w&&!w.hold&&!w.out&&w.y>g.los+2);if(!C.length)continue;const sp=w=>Math.min(...P.def.map(d=>Math.hypot(d.x-w.x,d.y-w.y)));const w=C[k%C.length];sep+=sp(w);sn++;
   ctlThrow(P.wr.indexOf(w)>=0?(ctlRecv().indexOf(w)>=0?ctlRecv().indexOf(w):0):0);if(!P.air)continue;n++;let res='inc';
   for(let u=0;u<200&&g.ph==='live';u++){step(1);if(P.ir){res='int';break}if(P.car&&P.car!==P.qb&&P.passed&&!P.air){res=P.wr.includes(P.car)?'cmp':'int';break}if(P.done)break}
   if(res==='cmp')cmp++;if(res==='int')int++}
  o.lv[lv]={n,cmp:Math.round(cmp/n*100),int:Math.round(int/n*100),sep:+(sep/Math.max(1,sn)).toFixed(2)}}
 for(const lv of ['greatest','generational','pro']){S.diff=lv;let n=0,pk=0;for(let k=0;k<80;k++){seed(9000+k);g.ph='pre';g.y=30;g.dn=1;g.tg=10;setup(0);const pp=passes[k%passes.length];snap(pp[0],pp[1]);const P=g.pl;if(!P||g.ph!=='live')continue;
   while(g.ph==='live'&&P.t<1.8&&!P.air&&P.car===P.qb)step(1);if(g.ph!=='live'||P.air||P.car!==P.qb)continue;const D=P.db.concat(P.lb).filter(d=>P.wr.every(w=>Math.hypot(w.x-d.x,w.y-d.y)>6)&&d.y>g.los+3)[0];if(!D)continue;
   const w=P.wr.find(x=>x&&!x.hold);doThrow(w,D.x,D.y+.5);if(!P.air)continue;n++;for(let u=0;u<200&&g.ph==='live';u++){step(1);if(P.ir){pk++;break}if(P.done)break}}o['thrInt_'+lv]=n?Math.round(pk/n*100):null}
 S.diff='generational';S.q.sec=60;o.fum60gen=+dfQbFum(.02).toFixed(3);S.q.sec=80;o.fum80gen=+dfQbFum(.02).toFixed(3);S.diff='greatest';S.q.sec=60;o.fum60gt=+dfQbFum(.02).toFixed(3);S.diff='pro';o.fumPro=+dfQbFum(.02).toFixed(3);
 const L=o.lv,ord=DIFFORD.map(k=>L[k].cmp);o.mono=ord.every((v,i)=>i===0||v>=ord[i-1]-2);o.ok=o.mono&&L.greatest.cmp<=L.pro.cmp-5&&L.varsity.cmp>=L.pro.cmp+5&&L.greatest.int>=L.pro.int&&L.varsity.int<=L.pro.int&&o.fum60gen>=.15&&o.fum60gen<=.2&&o.fumPro===.02;
 }catch(e){o.err=e.message+' '+e.stack.slice(0,200)}return o},j);console.log(JSON.stringify(r));await b.close()})();
