// RB PLAYED LIKE A PERSON (Tyler 2026-12-07: "none of the buttons work for running back... first person, make sure you can see all
// that happening... you would be carrying the ball... the camera angle still switches after every play. So instead of lying to me,
// actually do it"). Nothing here calls a game function to make a play happen: every snap, play call, camera change and move is a
// real touch on what is on top of the phone screen. Two fingers: thumb on the stick, other thumb on the move buttons.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const cdp=await pg.target().createCDPSession();await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t)});await w(1500);
// the test browser draws a few frames a second and a busy machine is slower still: game time moves ONLY when this test moves it (its own
// tick, in phone-size steps), so a carry can never be over before the thumb lands. Touches, buttons and drawing stay real.
await pg.evaluate(()=>{const U=upd,K=kTick,P=preTick;window.__in=0;upd=function(d){if(window.__in||(g&&g.watch))return U.apply(this,arguments)};kTick=function(d){if(window.__in||(g&&g.watch))return K.apply(this,arguments)};preTick=function(d){if(window.__in||(g&&g.watch))return P.apply(this,arguments)};
 window.__adv=ms=>{for(let t=0;t<ms;t+=16){try{if(!g||cv.style.display!=='block'||g.paused)return;const dt=.016;window.__in=1;preTick(dt);inp=(kb.x||kb.y)?kb:joy||{x:0,y:0};if(g.ft>0)g.ft-=dt;if(g.ph=='live')upd(dt);else if(g.ph=='kick')kTick(dt);else if(g.ph=='dead'){g.dt-=dt;if(g.dt<=0)after()}}catch(e){}finally{window.__in=0}}}});
const w0=w,wg=async ms=>{await w0(12);await pg.evaluate(ms=>__adv(ms),ms);await pg.evaluate(()=>new Promise(r=>{requestAnimationFrame(()=>r());setTimeout(r,400)}))};
const vis=()=>pg.evaluate(()=>[...document.querySelectorAll('button,[onclick]')].filter(x=>{const r=x.getBoundingClientRect();if(!r.width||!r.height||x.offsetParent===null)return false;const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return e&&(e===x||x.contains(e))}).map(x=>{const r=x.getBoundingClientRect();return {id:x.id,t:x.textContent.trim().slice(0,40),x:r.left+r.width/2,y:r.top+r.height/2}}));
const st=()=>pg.evaluate(()=>(typeof g==='undefined'||!g)?{ph:null,stage:null,CAMI:typeof CAMI!=='undefined'?CAMI:0,cam:($('#camb')||{}).textContent||'',watch:false,over:false}:({ph:g.ph,stage:g.stage,CAMI,cam:$('#camb').textContent,watch:!!g.watch,over:!!g.over||!!g.fin}));
const T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(p=>({x:p.x,y:p.y,id:p.id,radiusX:6,radiusY:6,force:1}))});
const tap=async(x,y)=>{await T('touchStart',[{x,y,id:9}]);await wg(60);await T('touchEnd',[])};
const MOVES=['SPRINT','SPIN','DIVE','STIFF','TRUCK','HURDLE','◀ JUKE','JUKE ▶'],done={},tries={};let fp=false,snaps=0,camBad=[],watchTaps=0,carries=0,fpCarry=null,runCalls=0;
const MOK={SPRINT:null,SPIN:s=>s.mt==='spin'||/SPIN/.test(s.fl),DIVE:s=>s.dv||/DIVE/.test(s.fl+s.msg),STIFF:s=>s.sa||/STIFF/.test(s.fl),TRUCK:s=>s.mt==='truck'||/TRUCK/.test(s.fl),HURDLE:s=>s.hu||/HURDLE/.test(s.fl),'◀ JUKE':s=>s.mt==='juke'||/JUKE/.test(s.fl),'JUKE ▶':s=>s.mt==='juke'||/JUKE/.test(s.fl)};
const t0=Date.now();
for(let i=0;i<20000&&Date.now()-t0<1200000;i++){const s=await st(),v=await vis();
 if(MOVES.every(m=>done[m])&&snaps>=10&&watchTaps>=3&&fp)break;
 const cb=v.find(a=>a.id==='camb');
 // a player picks first person once, before the first snap, with the camera button
 if(!fp&&s.ph==='pre'&&!s.watch&&cb){for(let k=0;k<6&&await pg.evaluate(()=>CAMI)!==1;k++){await tap(cb.x,cb.y);await wg(250)}fp=await pg.evaluate(()=>CAMI===1&&/First-person/.test($('#camb').textContent));ok(fp,'camera button never reached First-person');continue}
 // watching the other team's drive: the camera button runs the sideline views; that must not change your own camera
 if(s.watch&&cb&&watchTaps<6){await tap(cb.x,cb.y);watchTaps++;await wg(400);continue}
 const ovb=v.filter(a=>!['camb','pb','rbcoach'].includes(a.id)&&!/Sim|Skip|Quit|Abandon|Delete|Back/i.test(a.t)&&!(s.stage==='line'&&/^(⚡|📋|✕)$/.test(a.t)));
 if(ovb.length){const rc=ovb.find(a=>/^(Inside Run|Outside Run|Counter|Power|Draw|Toss|Stretch|Dive)/.test(a.t));const cat=ovb.find(a=>a.t==='Run');
  const pick=rc||(cat&&!rc&&s.stage==='call'?cat:null)||ovb.find(a=>!/^(Run|Short|Medium|Deep|Screen|Play Action|Special|Timeout|Chew)/.test(a.t))||ovb[0];if(rc)runCalls++;await tap(pick.x,pick.y);await wg(600);continue}
 if(s.ph==='pre'&&s.stage==='line'&&!s.watch){snaps++;const c=await pg.evaluate(()=>CAMI);if(fp&&c!==1)camBad.push('snap '+snaps+': camera '+c+' '+JSON.stringify(s));
  await tap(195,450);for(let q=0;q<40&&await pg.evaluate(()=>g.ph==='pre');q++)await wg(48);/* the stick only exists once the ball is snapped */const S1={x:70,y:690,id:1};await T('touchStart',[S1]);for(let k=1;k<=5;k++){S1.y=690-k*12;await T('touchMove',[S1]);await wg(30)}
  const p0=Date.now();let got=false;while(Date.now()-p0<5000){const q=await pg.evaluate(()=>({ph:g.ph,car:!!(g.pl&&g.pl.car===g.pl.rb)}));if(q.car&&q.ph==='live'){got=true;break}if(q.ph!=='live'&&Date.now()-p0>1500)break;await wg(60)}
  if(got){carries++;await wg(200);
   if(!fpCarry){fpCarry=await pg.evaluate(()=>({cam:CAMI,arms:!!(FPA&&FPA.visible),ball:!!(FPA&&FPA.ball&&FPA.ball.visible),glove:FPA&&FPA.R&&FPA.Lh?1:0,nearest:Math.min(...['ol','wr','def'].flatMap(k=>g.pl[k]||[]).filter(o=>o.m&&o.m.visible).map(o=>Math.hypot(o.x-26.5-cm.position.x,-o.y-cm.position.z)))}));if(process.env.SHOT)await pg.screenshot({path:process.env.SHOT+'/real_fp_carry.png'})}
   const mv=MOVES.find(m=>!done[m]&&(tries[m]||0)<(m==='SPRINT'?14:6));
   if(mv){tries[mv]=(tries[mv]||0)+1;const bn=await pg.evaluate(t=>{const e=document.querySelector('#rbbar [data-rb="'+t+'"]');if(!e)return null;const r=e.getBoundingClientRect();const top=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {x:r.left+r.width/2,y:r.top+r.height/2,top:!!top&&(top===e||e.contains(top)),by:top&&!(top===e||e.contains(top))?top.tagName+'#'+top.id+'.'+top.className:'',carrying:g.ph==='live'&&g.pl.car===g.pl.rb&&!g.pl.done,bar:document.getElementById('rbbar').style.display}},mv);
    if(!bn||!bn.top){if(!bn||bn.carrying)F.push(mv+': button not on screen while carrying '+JSON.stringify(bn))}
    else{const live0=await pg.evaluate(()=>g.ph==='live'&&g.pl.car===g.pl.rb);const v0=await pg.evaluate(()=>Math.hypot(g.pl.rb.vx,g.pl.rb.vy));await pg.evaluate(()=>{g.flash=''});const S2={x:bn.x,y:bn.y,id:2};await T('touchStart',[S1,S2]);
     if(mv==='SPRINT'){const sp=[];for(let k=0;k<5;k++){await wg(140);sp.push(await pg.evaluate(()=>{const r=g.pl.rb;return {v:Math.hypot(r.vx,r.vy),spr:RBIN.spr,live:g.ph==='live'&&g.pl.car===g.pl.rb,stum:+(r.stum>0),dd:Math.min(...g.pl.def.map(o=>Math.hypot(o.x-r.x,o.y-r.y))),mt:r.mt||'',mv:+(r.mv>0)}}))}await T('touchEnd',[S2]);/* the browser lifts the fingers listed: the move thumb goes up, the stick thumb stays */
      const live=sp.filter(q=>q.live);if(process.env.DBG)console.log('SPR',v0,JSON.stringify(sp));
      // held SPRINT must stay on every live moment; it counts as proven once the back is clearly faster while nobody is hitting him
      if(live0)live.forEach(q=>ok(q.spr===1,'SPRINT held with a thumb on the stick switched off '+JSON.stringify(sp)));
      const free=live.filter(q=>!q.stum);if(live0&&free.some(q=>q.v>v0*1.12&&q.v>7))done[mv]=1;
      await wg(200);if(await pg.evaluate(()=>g.ph==='live'))ok(await pg.evaluate(()=>RBIN.spr===0),'letting go of SPRINT must stop sprinting')}
     else{await wg(70);await T('touchEnd',[S2]);/* the browser lifts the fingers listed: the move thumb goes up, the stick thumb stays */const seen=[];for(let k=0;k<5;k++){await wg(70);seen.push(await pg.evaluate(()=>{const r=g.pl.rb;return {mt:r.mt||'',dv:!!r.dv,sa:(r.sa||0)>g.pl.t,hu:(r.huT||0)>g.pl.t,fl:g.flash||'',msg:g.msg||'',ph:g.ph}}))}
      const hit=seen.some(MOK[mv]);if(live0&&hit)done[mv]=1;else if(live0&&seen[0].ph==='live'&&!hit)F.push(mv+' tapped while carrying did nothing '+JSON.stringify(seen.slice(0,2)))}}}}
  while(Date.now()-p0<9000){if(await pg.evaluate(()=>g.ph!=='live'))break;await wg(200)}await T('touchEnd',[]);continue}
 await wg(500)}
ok(fp,'never got into first person');ok(snaps>=10,'only '+snaps+' snaps played');ok(watchTaps>=3,'never watched a drive and tapped the camera there ('+watchTaps+')');ok(runCalls>0,'never called a run play');
ok(!camBad.length,'camera changed without you touching it: '+camBad.slice(0,3).join(' | '));
MOVES.forEach(m=>ok(done[m],m+' never confirmed working with a real thumb ('+(tries[m]||0)+' carries tried)'));
ok(fpCarry&&fpCarry.cam===1&&fpCarry.arms&&fpCarry.ball,'first person while carrying: your arms and the ball must show '+JSON.stringify(fpCarry));
// next game (and a fresh page): the camera you picked is still yours
const nx=await pg.evaluate(()=>{CAMI=0;try{g.paused=1}catch(e){}let e=evt();startGame(e.o,e.t);TST=null;ovHide();g.paused=0;pre();return {cam:CAMI,saved:S.rbCam,lab:$('#camb').textContent}});
ok(nx.cam===1&&/First-person/.test(nx.lab),'the next game must start in the camera you picked '+JSON.stringify(nx));
// first person: the tackler right on top of you is not drawn inside your eyes
for(let k=0;k<40;k++){if(await pg.evaluate(()=>!!(g&&g.pl&&g.pl.def&&g.pl.def.some(o=>o.m))))break;await wg(200)}/* the new game draws its players on the next frames */
const near=await pg.evaluate(()=>{g.paused=1;const P=g.pl,rb=P.rb;CAMI=1;const d=P.def.find(o=>o.m);d.x=rb.x+.1;d.y=rb.y+.6;try{draw()}catch(e){}const a=d.m.visible;d.y=rb.y+8;try{draw()}catch(e){}return {close:a,back:d.m.visible}});
ok(near.close===false&&near.back===true,'first person: a player on top of you must not fill the screen, and comes back when he moves off '+JSON.stringify(near));
const pe=errs.filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({snaps,carries,runCalls,watchTaps,done,tries,fpCarry,nx,near,F},null,1));console.log(F.length?'FAIL rbreal1':'PASS rbreal1');await b.close()})();
