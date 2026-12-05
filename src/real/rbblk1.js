// RB AFTER THE THROW + CAMERA STAYS (Tyler 2026-12-05: "for some reason camera switches after every play, also you can't move once the
// pass has been made should be able to block if u can"). Real taps on the camera button, real held keys for the stick.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t);if(typeof g=='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}});await w(1500);
for(let i=0;i<12;i++){const t=await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST);if(!t)break;const bt=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#ov button')].filter(x=>x.offsetParent!==null)[0];if(!b)return null;const q=b.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});if(bt)await pg.mouse.click(bt[0],bt[1]);await w(2500)}
// the test browser draws ~6 frames a second; step the game at phone speed with the same tick the real loop runs (minus drawing)
await pg.evaluate(()=>{setInterval(()=>{try{if(!g||cv.style.display!=='block'||g.paused)return;const dt=.033;preTick(dt);inp=(kb.x||kb.y)?kb:joy||{x:0,y:0};if(g.ft>0)g.ft-=dt;if(g.ph=='live')upd(dt);else if(g.ph=='kick')kTick(dt);else if(g.ph=='dead'){g.dt-=dt;if(g.dt<=0)after()}}catch(e){}},16)});
const snapPlay=async kind=>{for(let k=0;k<10;k++){await pg.evaluate(k=>{if(g.ph==='live')return;if(g.ph!=='pre')pre();ovHide();g.paused=0;g.stage='call';pui();ovHide();let c=null,i=-1;for(const a in PB){if(c!=null)break;PB[a].forEach((p,b)=>{if(c==null&&(k==='run')===(p[1]==='run')&&(k!=='pass'||a==='Short'||a==='Medium'))c=a,i=b})}pick(c,i);g.ui=0;hut()},kind);
 const t0=Date.now();while(Date.now()-t0<1500){if(await pg.evaluate(()=>g.ph==='live'))return true;await w(100)}}return false};
const waitDead=async()=>{const t0=Date.now();while(Date.now()-t0<20000){if(await pg.evaluate(()=>g.ph==='pre'))return true;await w(150)}return false};
// A. camera: every running-back camera stays put across plays (tap the camera button like a player)
const camTap=async()=>{const r=await pg.evaluate(()=>{const e=document.getElementById('camb');e.style.display='block';const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});await pg.mouse.click(r[0],r[1]);await w(200)};
const seen={};for(let k=0;k<6;k++){await camTap();const c=await pg.evaluate(()=>CAMI);if(seen[c])break;seen[c]=1;
 const kept=[];for(let p=0;p<2;p++){ok(await snapPlay('run'),'snap '+c);await waitDead();kept.push(await pg.evaluate(()=>CAMI))}
 ok(kept.every(x=>x===c),'camera '+c+' must stay after each play, got '+kept)}
ok(seen[1],'first-person must be one of the running-back cameras '+JSON.stringify(seen));
// B. pass to someone else: hold the stick, the back keeps moving after the throw; run into a defender and block him
let moved=null,blocked=null;
for(let tries=0;tries<8&&(!moved||!blocked);tries++){await waitDead();await pg.keyboard.down('ArrowUp');
 if(!await snapPlay('pass')){await pg.keyboard.up('ArrowUp');continue}
 const t0=Date.now();while(Date.now()-t0<8000){if(await pg.evaluate(()=>!!(g.pl&&g.pl.passed)||g.ph!=='live'))break;await w(50)}
 const st=await pg.evaluate(()=>{const P=g.pl;return P&&P.passed&&g.ph==='live'&&P.air&&P.air.tgt!==P.rb?{x:P.rb.x,y:P.rb.y}:null});
 if(!st){await pg.keyboard.up('ArrowUp');continue}
 await w(400);const st2=await pg.evaluate(()=>({x:g.pl.rb.x,y:g.pl.rb.y,ph:g.ph}));moved=Math.hypot(st2.x-st.x,st2.y-st.y);
 // put the nearest defender right in his path and keep running at him
 blocked=await pg.evaluate(async()=>{const P=g.pl,rb=P.rb;if(g.ph!=='live'||P.done)return null;const d=P.def.filter(x=>!x.kd).sort((a,b)=>Math.hypot(a.x-rb.x,a.y-rb.y)-Math.hypot(b.x-rb.x,b.y-rb.y))[0];d.stun=0;d.rbBk=0;d.x=rb.x;d.y=rb.y+.9;
  await new Promise(r=>setTimeout(r,300));return {tried:(d.rbBk||0)>0,won:d.stun>0,flash:g.flash}});
 await pg.keyboard.up('ArrowUp')}
ok(moved!=null&&moved>.8,'after the throw to someone else his back must keep moving with the stick (moved '+moved+')');
ok(blocked&&blocked.tried&&/BLOCK|SHED/.test(blocked.flash||''),'running into a defender after the throw must be a block attempt '+JSON.stringify(blocked));
const pe=errs.filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({seen,moved,blocked,F},null,1));console.log(F.length?'FAIL rbblk1':'PASS rbblk1');await b.close();process.exit(F.length?1:0)})().catch(e=>{console.log('crash',e);console.log('FAIL rbblk1');process.exit(1)});
