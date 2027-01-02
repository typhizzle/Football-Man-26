// RB: YOUR OWN ROUTE + 3 RB TYPES (Tyler 2026-12-05: "make sure you can run your own routes as a running back" /
// "you would just need power back, speed back, and receiving back"). Phone-size screen, real game loop, real on-screen stick.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
// 1. the type menu on a new running back
const ty=await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick('RB');const e=document.getElementById('rbt'),L=document.getElementById('rbtL');return {o:e?[...e.options].map(o=>o.textContent):null,vis:!!(L&&L.offsetParent!==null)}});
ok(ty.o&&ty.o.join('|')==='Power back|Speed back|Receiving back','RB types should be exactly Power / Speed / Receiving: '+JSON.stringify(ty));ok(ty.vis,'RB type menu not shown for a running back');
// picking one for real (tap the select, choose Speed back) makes a Speed back
await pg.select('#rbt','3');const arch=await pg.evaluate(()=>{csGo();return S.arch});ok(arch==='Speed back','picked Speed back, got '+arch);
// a back made before the change (Elusive) keeps his type
const old=await pg.evaluate(()=>{S.arch='Elusive back';try{save()}catch(e){}const k=JSON.parse(JSON.stringify(S));const m=mig(k);return m&&m.arch});ok(old==='Elusive back','an existing Elusive back lost his type: '+old);
// 2. your own route on a pass play
await pg.evaluate(()=>{try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t)});await w(1500);
// a rivalry opener starts with the coach's speech: tap through it
for(let i=0;i<8;i++){if(await pg.evaluate(()=>!!g))break;await pg.evaluate(()=>{const b=[...document.querySelectorAll('#ov button')].filter(x=>x.offsetParent!==null)[0];if(b)b.click()});await w(500)}
for(let i=0;i<12;i++){const t=await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST);if(!t)break;await pg.evaluate(()=>{const b=[...document.querySelectorAll('#ov button')].filter(x=>x.offsetParent!==null)[0];if(b)b.click()});await w(400)}
const pas=await pg.evaluate(()=>{const o=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]==='pass'&&c!=='Deep')o.push([c,i])});return o});
let got=null;const trace=[];
for(let k=0;k<8&&!got;k++){
 await pg.evaluate(async()=>{const W_=ms=>new Promise(r=>setTimeout(r,ms));for(let j=0;j<150&&g.ph==='live';j++)await W_(80);await W_(200);try{TST=null}catch(e){}ovHide();g.paused=0;g.dn=1;g.tg=10;g.y=g.los=30;pre();ovHide();g.paused=0;g.stage='call';pui()});
 const side=k%2?1:-1;await pg.evaluate((rp)=>{CAMI=0;ovHide();pick(rp[0],rp[1]);g.ui=0;hut()},pas[k%pas.length]);await w(150);
 const st=await pg.evaluate(()=>({x:g.pl.rb.x,y:g.pl.rb.y}));
 // real drag on the on-screen stick: hard to one side, then upfield
 const box=await pg.evaluate(()=>[W*.18,H*.82]);await pg.mouse.move(box[0],box[1]);await pg.mouse.down();await pg.mouse.move(box[0]+side*60,box[1]-8,{steps:5});{const t0=await pg.evaluate(()=>g.pl.t);for(let i=0;i<60;i++){await w(60);const t=await pg.evaluate(()=>g.ph==='live'?g.pl.t:99);if(t-t0>.8)break}}
 const mid=await pg.evaluate(()=>({x:g.pl.rb.x,y:g.pl.rb.y,uc:!!g.pl.rb.uc,car:g.pl.car===g.pl.qb}));
 await pg.mouse.move(box[0]+side*10,box[1]-60,{steps:5});
 const r=await pg.evaluate(async()=>{const W_=ms=>new Promise(r=>setTimeout(r,ms));const T0=g.pl.t||0;for(let i=0;i<400&&(g.pl.t||0)-T0<4.5;i++){/* seconds of game time, a busy machine runs slower */await W_(60);const P=g.pl;if(g.ph!=='live')return {end:1};if(!P.passed&&!P.cfp&&P.t>.9)rbCall();const A=P.air;if(A&&A.tgt===P.rb){const rb=P.rb;return {lx:A.lx,ly:A.ly,rx:rb.x,ry:rb.y,T:A.T,t:A.t}}}return {none:1}});
 await pg.mouse.up();trace.push({st,mid,r});
 if(!mid.car)continue;   // play broke before the route (sack / flag): try again
 ok(mid.uc,'the stick did not take over your route '+JSON.stringify(mid));ok((mid.x-st.x)*side>1.2,'your route did not go where you pushed the stick '+JSON.stringify([st,mid,side]));
 if(r.lx!=null){got=r;await w(Math.max(0,(r.T-r.t)*1000+300))}}
ok(got,'the QB never threw to you on your own route in 8 plays '+JSON.stringify(trace).slice(0,600));
if(got){const pr=await pg.evaluate(()=>({x:g.pl.rb.x,y:g.pl.rb.y}));ok(Math.hypot(got.lx-got.rx,got.ly-got.ry)<9,'pass thrown far from where your route took you '+JSON.stringify(got))}
const e2=errs.filter(e=>!/favicon|net::/.test(e));ok(!e2.length,'page errors '+e2.slice(0,3));
console.log(JSON.stringify({ty,arch,old,got,F},null,1));console.log(F.length?'FAIL rbrt1':'PASS rbrt1');await b.close();process.exit(F.length?1:0)})();
