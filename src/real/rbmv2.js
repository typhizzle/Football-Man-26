// EVERY RB MOVE WORKS WITH A THUMB ON THE STICK + REAL FIRST PERSON (Tyler 2026-12-05: "First person needs to show a real first person
// experience, should be able to see you holding the ball. Also sprint doesn't work, dive doesn't work, make sure all the moves work").
// Real multi-touch: finger 1 holds the run stick on the field, finger 2 taps/holds the move button. Every move must do its thing.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const cdp=await pg.target().createCDPSession();await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t);if(typeof g=='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}});await w(1500);
for(let i=0;i<12;i++){const t=await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST);if(!t)break;const bt=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#ov button')].filter(x=>x.offsetParent!==null)[0];if(!b)return null;const q=b.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});if(bt)await pg.mouse.click(bt[0],bt[1]);await w(2500)}
await pg.evaluate(()=>{window.__T=setInterval(()=>{try{if(!g||cv.style.display!=='block'||g.paused||window.__hold)return;const dt=.016;preTick(dt);inp=(kb.x||kb.y)?kb:joy||{x:0,y:0};if(g.ft>0)g.ft-=dt;if(g.ph=='live')upd(dt);else if(g.ph=='kick')kTick(dt);else if(g.ph=='dead'){g.dt-=dt;if(g.dt<=0)after()}}catch(e){}},16)});
const snapRun=async()=>{for(let k=0;k<10;k++){await pg.evaluate(async()=>{const W_=ms=>new Promise(r=>setTimeout(r,ms));for(let j=0;j<60&&g.ph==='live';j++)await W_(80);try{TST=null}catch(e){}ovHide();g.paused=0;g.dn=1;g.tg=10;g.y=g.los=Math.min(g.los||30,60);pre();ovHide();g.paused=0;g.stage='call';pui();ovHide();
  let c=null,i=-1;for(const a in PB){if(c!=null)break;PB[a].forEach((p,b)=>{if(c==null&&p[1]==='run')c=a,i=b})}pick(c,i);g.ui=0;hut()});const t0=Date.now();while(Date.now()-t0<1500){if(await pg.evaluate(()=>g.ph==='live'))return true;await w(100)}}return false};
const waitPre=async()=>{const t0=Date.now();while(Date.now()-t0<4000){if(await pg.evaluate(()=>g.ph==='pre'))return;await w(150)}
 // the ball went the other way (punt, turnover, score): give our offense a fresh first down so every move gets a carry
 await pg.evaluate(()=>{try{ovHide()}catch(e){}g.paused=0;g.y=35;g.los=35;g.dn=1;g.tg=10;g.fd=45;pre();ovHide()});await w(300)};
const stick=await pg.evaluate(()=>({x:innerWidth*.2,y:innerHeight*.8}));
const T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(p=>({x:p.x,y:p.y,id:p.id,radiusX:6,radiusY:6,force:1}))});
const btn=t=>pg.evaluate(t=>{const e=document.querySelector('#rbbar [data-rb="'+t+'"]');if(!e||getComputedStyle(e).visibility==='hidden'||document.getElementById('rbbar').style.display==='none')return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}},t);
// a carry with finger 1 holding the stick up; returns once the back has the ball
const carry=async()=>{for(let a=0;a<10;a++){await pg.evaluate(()=>{CAMI=1});await snapRun();let got=false;const t0=Date.now();while(Date.now()-t0<5000){const s=await pg.evaluate(()=>({got:!!(g.pl&&g.pl.car===g.pl.rb&&g.ph==='live'),run:!!(g.pl&&g.pl.call&&g.pl.call.t==='run'),ph:g.ph}));if(s.got){got=true;await pg.evaluate(()=>{window.__hold=1});break}if(!s.run&&s.ph==='live'){await pg.evaluate(()=>{window.__hold=0})}if(s.ph!=='live'&&Date.now()-t0>1500)break;await w(40)}if(got)break}
 const S1={x:stick.x,y:stick.y,id:1};await T('touchStart',[S1]);for(let s=1;s<=6;s++){S1.y=stick.y-s*9;await T('touchMove',[S1]);await w(25)}return S1};
const release=async S1=>{await T('touchEnd',[]);await pg.evaluate(()=>{joy=null;window.__hold=0})};
const res={};
// SPRINT: hold it with finger 2 (and let the thumb drift a little): top speed goes up and stays up
{const S1=await carry();await pg.evaluate(()=>{window.__hold=0});await w(500);const v0=await pg.evaluate(()=>{const r=g.pl.rb;return Math.hypot(r.vx,r.vy)});const b=await btn('SPRINT');
 if(b){const S2={x:b.x,y:b.y,id:2};await T('touchStart',[S1,S2]);await w(150);S2.x+=22;await T('touchMove',[S1,S2]);await w(500);const v1=await pg.evaluate(()=>({v:Math.hypot(g.pl.rb.vx,g.pl.rb.vy),spr:RBIN.spr,live:g.ph}));res.sprint={v0,v1};
  ok(v1.live!=='live'||(v1.spr===1&&v1.v>v0*1.12),'SPRINT held (thumb drifted) must keep sprint on and be clearly faster '+JSON.stringify(res.sprint));await T('touchEnd',[S2]);await w(150);ok(await pg.evaluate(()=>RBIN.spr===0),'letting go of SPRINT (thumb still on the stick) must stop sprinting')}else F.push('no SPRINT button while carrying');
 await release(S1)}
// first person while carrying: your arms, the ball in them
{const S1=await carry();await pg.evaluate(()=>{window.__hold=0});await w(150);await pg.evaluate(()=>{window.__hold=1;try{fpArms(g.pl)}catch(e){}});const fp=await pg.evaluate(()=>({cam:CAMI,arms:!!(FPA&&FPA.visible),ball:!!(FPA&&FPA.ball&&FPA.ball.visible),body:!!(FPB&&FPB.visible)}));res.fp=fp;
 ok(fp.cam===1&&fp.arms&&fp.ball&&fp.body,'first person carrying: arms, body and the ball in your arms must show '+JSON.stringify(fp));
 await pg.screenshot({path:'/tmp/claude-0/-home-user-Football-Man-26/5e6d261b-7bbf-5295-ac15-f9b161a4792b/scratchpad/rb_fp.png'});await release(S1)}
// each move: finger 2 taps it while finger 1 keeps running
const MV=[['DIVE',()=>({ok:!!(g.pl.rb.dv||/DIVE/.test(g.flash||'')||(g.pl.done&&/DIVE/.test(g.msg||'')))})],['◀ JUKE',()=>({ok:(g.pl.rb.mv>0&&/juke/i.test(g.pl.rb.mt||''))||/JUKE/i.test(g.flash||'')})],['JUKE ▶',()=>({ok:(g.pl.rb.mv>0)||/JUKE/i.test(g.flash||'')})],
 ['SPIN',()=>({ok:g.pl.rb.mv>0||/SPIN/i.test(g.flash||'')})],['STIFF',()=>({ok:(g.pl.rb.sa||0)>g.pl.t||/STIFF/.test(g.flash||'')})],['TRUCK',()=>({ok:(g.pl.rb.mv>0&&g.pl.rb.mt==='truck')||/TRUCK/i.test(g.flash||'')})],['HURDLE',()=>({ok:(g.pl.rb.huT||0)>g.pl.t||/HURDLE/.test(g.flash||'')})]];
for(const [name,chk] of MV){const S1=await carry();if(!await pg.evaluate(()=>g.pl&&g.pl.car===g.pl.rb&&g.ph==='live')){F.push(name+': never got the ball '+JSON.stringify(await pg.evaluate(()=>({ph:g.ph,stage:g.stage,car:g.pl&&g.pl.car&&g.pl.car.pos,t:g.pl&&g.pl.t,call:g.pl&&g.pl.call,hd:g.pl&&g.pl.handed,done:g.pl&&g.pl.done,msg:g.msg,paused:g.paused}))));await release(S1);continue}
 const b=await btn(name);if(!b){F.push(name+': button not showing while carrying');await release(S1);continue}
 await pg.evaluate(()=>{window.__hold=1;g.flash='';g.ft=0});const S2={x:b.x,y:b.y,id:2};await T('touchStart',[S1,S2]);await w(60);await T('touchEnd',[S2]);await pg.evaluate(()=>{for(let i=0;i<3;i++){try{upd(.016)}catch(e){}}});await w(40);
 const r=await pg.evaluate(chk);await pg.evaluate(()=>{window.__hold=0});res[name]=r;ok(r.ok,name+' tapped with a thumb on the stick must work '+JSON.stringify(r));await release(S1)}
const pe=errs.filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({res,F},null,1));console.log(F.length?'FAIL rbmv2':'PASS rbmv2');await b.close();process.exit(F.length?1:0)})().catch(e=>{console.log('crash',e);console.log('FAIL rbmv2');process.exit(1)});
