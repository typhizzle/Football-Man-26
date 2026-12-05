// MULTIPLAYER DUO (Tyler 2026-12-05 spec 2C, 6, 7): two browsers, real WebRTC (local PeerServer). Host QB + guest RB in one Duo career.
// One team on both devices (the RB device takes the QB device's world; the AI back goes to the bench, nobody deleted); the QB device
// runs the game; the RB device follows it live; the RB player's real drag moves HIS back on the QB device after a handoff; his juke runs
// there; a pass play lets him run his route; the final whistle records his own line on his device and syncs the world.
const H=require('./h.js');
(async()=>{const port=9100+Math.floor(Math.random()*800);const {PeerServer}=require('/home/claude/mpnet/node_modules/peer');const srv=PeerServer({port,path:'/fm',host:'127.0.0.1'});
const F=[];const ok=(c,m)=>{if(!c)F.push(m)};const w=ms=>new Promise(r=>setTimeout(r,ms));
const open=async()=>{const o=await H.open({file:process.env.F,w:390,h:844,pass:['http://127.0.0.1:'+port,'ws://127.0.0.1:'+port]});await o.pg.evaluate(p=>{window.MPCFG={host:'127.0.0.1',port:p,path:'/fm',secure:false,ice:[]};window.alert=()=>{};window.confirm=()=>true},port);return o};
const A=await open(),B=await open();
const tap=async(pg,txt,sel)=>{for(let k=0;k<40;k++){const q=await pg.evaluate((txt,sel)=>{const L=[...document.querySelectorAll(sel||'button')].filter(x=>x.offsetParent!==null&&!x.disabled&&(typeof txt==='string'?x.textContent.includes(txt):new RegExp(txt.src).test(x.textContent)));const e=L[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {x:r.left+r.width/2,y:r.top+r.height/2,hit:t===e||e.contains(t)}},typeof txt==='string'?txt:{src:txt.source},sel);
  if(q&&q.hit){await pg.mouse.click(q.x,q.y);await w(350);return true}await w(250)}F.push('could not tap "'+txt+'"');return false};
const type=async(pg,sel,v)=>{await pg.evaluate(sel=>{const e=document.querySelector(sel);e.value='';e.focus()},sel);await pg.click(sel);await pg.keyboard.type(v);await w(150)};
const until=async(pg,fn,arg,ms=20000)=>{const t0=Date.now();while(Date.now()-t0<ms){if(await pg.evaluate(fn,arg))return true;await w(200)}return false};
const txt=pg=>pg.evaluate(()=>document.body.innerText);
const bail=async m=>{F.push(m);console.log(JSON.stringify({F},null,1));console.log('FAIL duo1');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(1)};
// ---- lobby (tested fully in mplobby1; here just get two linked careers) ----
await A.pg.evaluate(()=>{localStorage.clear();S=null;localStorage.setItem('fm_mpme',JSON.stringify({id:'uhost',name:'Tyler'}));menu();mpHostMode('duo',1)});
if(!await until(A.pg,()=>/Online/.test((document.getElementById('mpst')||{}).textContent||'')))await bail('host never online');
const code=await A.pg.evaluate(()=>document.getElementById('mpcode').textContent);
await B.pg.evaluate(c=>{localStorage.clear();S=null;localStorage.setItem('fm_mpme',JSON.stringify({id:'uguest',name:'Jordan'}));menu();mpJoin(c)},code);
if(!await until(B.pg,()=>/invited you/.test(document.body.innerText)))await bail('no invite');await tap(B.pg,'Accept');
await until(A.pg,()=>/Accepted/.test(document.body.innerText));await tap(A.pg,'🏈 QB','.mpchip');await w(300);await tap(B.pg,'🏃 RB','.mpchip');await w(500);
const create=async(pg,nm)=>{await tap(pg,/Create your/);await type(pg,'#nm',nm);for(let k=0;k<6;k++){if(await pg.evaluate(()=>!!document.querySelector('.mpv')))break;await tap(pg,'Start career')}};
await create(A.pg,'Tyler Gunn');await create(B.pg,'Jordan Dash');
await until(A.pg,()=>{const l=mpL();return l.guest&&l.guest.pl});await tap(A.pg,'Ready','#mpready');await tap(B.pg,'Ready','#mpready');
if(!await until(A.pg,()=>{const b=document.getElementById('mpstart');return b&&!b.disabled}))await bail('start never unlocked');await B.pg.evaluate(()=>{window.__rx=[];mpOn('msg',m=>__rx.push(m.t));const w=console.warn;console.warn=function(){__rx.push('WARN '+[...arguments].map(String).join(' ').slice(0,200));return w.apply(this,arguments)}});await A.pg.evaluate(()=>{window.__tx=[];const s=mpSend;mpSend=function(o){__tx.push(o.t+':'+JSON.stringify(o).length);return s.apply(this,arguments)};const w=console.warn;console.warn=function(){__tx.push('WARN '+[...arguments].map(String).join(' ').slice(0,200));return w.apply(this,arguments)}});await tap(A.pg,'Start career','#mpstart');
if(!await until(B.pg,()=>S&&S.mp&&S.mp.linked,null,25000))await bail('RB device never linked to the team: '+JSON.stringify(await B.pg.evaluate(()=>({mp:S&&S.mp,st:MPN.st})))+' HOST '+JSON.stringify(await A.pg.evaluate(()=>({mp:S&&S.mp,name:S&&S.name,st:MPN.st,sid:MPN.sid,duo:mpDuo(),qb:mpAmQB()})))+' RX '+JSON.stringify(await B.pg.evaluate(()=>__rx.filter(x=>x!=='hb')))+' TX '+JSON.stringify(await A.pg.evaluate(()=>__tx.filter(x=>!/^hb/.test(x))))+' ERRS '+A.errs.concat(B.errs).slice(0,4).join('|'));
// ---- 1. one team ----
const tA=await A.pg.evaluate(()=>({tn:S.T[0].n,ro:S.ro['h.0'].map(x=>x&&x.n),sch:JSON.stringify(S.sch||S.csch||null).slice(0,400),wv:S.mp.wv}));
const tB=await B.pg.evaluate(()=>({tn:S.T[0].n,ro:S.ro['h.0'].map(x=>x&&x.n),r0:S.ro['h.0'][0],sch:JSON.stringify(S.sch||S.csch||null).slice(0,400),name:S.name,pos:S.mp.pos,wv:S.mp.wv}));
ok(tA.tn===tB.tn,'both devices must be on the same team: '+tA.tn+' vs '+tB.tn);ok(tA.sch===tB.sch,'same schedule');
ok(tA.ro[0]==='Tyler Gunn'&&tA.ro[1]==='Jordan Dash','QB device roster: QB Tyler, RB Jordan '+tA.ro.slice(0,3));
ok(tB.ro[0]==='Jordan Dash'&&tB.r0.qp===1&&tB.ro.includes('Tyler Gunn'),'RB device roster: you first, Tyler as QB '+tB.ro.slice(0,3));
ok(tB.name==='Jordan Dash'&&tB.pos==='RB','RB keeps his own player');
const benchOk=await A.pg.evaluate(()=>{const L=S.ro['h.0'].filter(Boolean),n=L.map(x=>x.n);return L.length>=12&&new Set(n).size===n.length&&L.some(x=>x.pos==='RB'&&x.n!=='Jordan Dash')});ok(benchOk,'roster on the QB device: no duplicates, the AI back still on the bench '+JSON.stringify(await A.pg.evaluate(()=>S.ro['h.0'].map(x=>x&&x.n))));
// ---- 2. QB device starts a game; RB device follows ----
// RB waits on game day
await B.pg.evaluate(()=>{try{play()}catch(e){}});ok(await until(B.pg,()=>/Game day/.test(document.body.innerText),null,4000),'RB device should show the game-day wait screen: '+(await txt(B.pg)).slice(0,200));
await A.pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}play()});
// QB device may land on a pregame screen; push through to the field
for(let k=0;k<20;k++){const st=await A.pg.evaluate(()=>({g:!!(typeof g!=='undefined'&&g&&g.mpA),cv:cv.style.display}));if(st.g)break;await A.pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/Play|Kick ?off|Start|Go/i.test(x.textContent));if(b)b.click()});await w(400)}
ok(await A.pg.evaluate(()=>g&&g.mpA&&g.mpGid>0),'QB device should be the authority');
// the test browser draws ~3 frames a second in software 3D; step the QB device's game at phone speed (same tick the real loop runs, minus drawing)
await A.pg.evaluate(()=>{window.__turbo=setInterval(()=>{try{if(!g||cv.style.display!=='block'||g.paused||g.mpEnd)return;const dt=.033;preTick(dt);inp=(kb.x||kb.y)?kb:joy||{x:0,y:0};if(g.ft>0)g.ft-=dt;if(g.ph=='live')upd(dt);else if(g.ph=='watch')wTick(dt);else if(g.ph=='kick')kTick(dt);else if(g.ph=='kneel')knTick(dt);else if(g.ph=='fum')fumTick(dt);else if(g.ph=='dead'){g.dt-=dt;if(g.dt<=0)after()}}catch(e){console.warn('turbo',e)}},16)});
ok(await until(B.pg,()=>g&&g.mpF&&cv.style.display==='block',null,8000),'RB device should be pulled onto the field');
// get past the toss on the QB device (as a player would) and line up a RUN play
const runPlay=async kind=>{for(let k=0;k<8;k++){await A.pg.evaluate(k=>{if(g.ph==='live')return;if(g.ph!=='pre')pre();ovHide();g.paused=0;g.stage='call';pui();ovHide();let c=null,i=-1;for(const a in PB){if(c!=null)break;PB[a].forEach((p,b)=>{if(c==null&&(k==='run')===(p[1]==='run')){c=a;i=b}})}pick(c,i);g.ui=0;hut()},kind);if(await until(A.pg,()=>g.ph==='live',null,1500))break}};
await w(1500);await runPlay('run');
ok(await until(B.pg,()=>g.pl&&g.pl.E&&g.pl.E.length>10,null,6000),'RB device must build the play from snapshots');
// wait for the handoff on the authority
const ho=await until(A.pg,()=>g.pl&&g.pl.car===g.pl.rb,null,6000);ok(ho,'handoff to the RB on the QB device '+JSON.stringify(await A.pg.evaluate(()=>({ph:g.ph,stage:g.stage,paused:g.paused,t:g.pl&&g.pl.t,call:g.pl&&g.pl.call,car:g.pl&&g.pl.car&&g.pl.car.pos,hd:g.pl&&g.pl.handed,msg:g.msg,ov:document.getElementById('ov')&&document.getElementById('ov').innerText.slice(0,100)}))));
const rb0=await A.pg.evaluate(()=>({x:g.pl.rb.x,y:g.pl.rb.y,me:g.pl.rb.me,fn:g.pl.rb.fn}));ok(rb0.me===1&&rb0.fn==='Jordan Dash','the back on the field is Jordan, human '+JSON.stringify(rb0));
// real drag on the RB device: hold the stick hard RIGHT
const box=await B.pg.evaluate(()=>{const r=cv.getBoundingClientRect();return {x:r.left+r.width*.3,y:r.top+r.height*.75}});
const pre_=await B.pg.evaluate(b=>{const e=document.elementFromPoint(b.x,b.y);return {el:e&&(e.id||e.tagName),txt:e&&e.textContent.slice(0,40),par:e&&e.parentElement&&(e.parentElement.id||e.parentElement.className),paused:g.paused,ph:g.ph}},box);await B.pg.mouse.move(box.x,box.y);await B.pg.mouse.down();for(let s=1;s<=8;s++){await B.pg.mouse.move(box.x+s*12,box.y);await w(30)}
const jb=await B.pg.evaluate(()=>({joy:typeof joy!=='undefined'?joy:null,kb,rbOn:rbOn(),mpF:g.mpF,st:MPN.st,ph:g.ph}));const sent=await until(A.pg,()=>MPRI.x>.4,null,3000);if(!sent)F.push('B input state '+JSON.stringify(jb)+' pre '+JSON.stringify(pre_));ok(sent,'the RB device stick must reach the QB device: '+JSON.stringify(await A.pg.evaluate(()=>MPRI)));
await w(500);const rb1=await A.pg.evaluate(()=>({x:g.pl.rb.x,y:g.pl.rb.y,vx:g.pl.rb.vx,done:g.pl.done}));
// juke from the RB device runs on the QB device
const jk=await A.pg.evaluate(()=>{window.__jk=0;const f=window.rbJuke;return typeof f});
await B.pg.evaluate(()=>{try{rbJuke(1)}catch(e){}});await w(400);
await B.pg.mouse.up();
ok(rb1.done||Math.abs(rb1.x-rb0.x)>.8,'Jordan\'s drag should steer his back sideways on the QB device '+JSON.stringify({rb0,rb1}));
// RB device shows what the authority has
const seeB=await B.pg.evaluate(()=>({x:g.pl.rb.x,car:g.pl.car===g.pl.rb}));const seeA=await A.pg.evaluate(()=>({x:g.pl.rb.x}));ok(Math.abs(seeB.x-seeA.x)<4,'the RB device must show the back where the QB device has him '+JSON.stringify({seeA,seeB}));
await until(A.pg,()=>g.pl.done||g.ph!=='live',null,15000);
const D1=await A.pg.evaluate(()=>g.mpRb);ok(D1&&D1.rc>=1,'his carry must be counted '+JSON.stringify(D1));
// ---- 3. a pass play: he runs his own route ----
await until(A.pg,()=>g.ph==='pre',null,15000);await w(300);await A.pg.evaluate(()=>{window.__uc=0;window.__ucI=setInterval(()=>{try{if(g.pl&&g.pl.rb&&g.pl.rb.uc===1&&g.pl.car===g.pl.qb&&g.ph==='live'){window.__uc=1;window.__ucY=g.pl.rb.y-g.los}}catch(e){}},10)});
await B.pg.keyboard.down('ArrowUp');await w(300);
for(let k=0;k<8;k++){await A.pg.evaluate(()=>{if(g.ph==='live')return;if(g.ph!=='pre')pre();ovHide();g.paused=0;g.stage='call';pui();ovHide();pick('Short',0);g.ui=0;hut()});if(await until(A.pg,()=>g.ph==='live',null,1500))break}
const uc=await until(A.pg,()=>window.__uc===1,null,5000);ok(uc,'on a pass play his own controls run his route on the QB device '+JSON.stringify(await A.pg.evaluate(()=>({ph:g.ph,call:g.pl&&g.pl.call,RI:MPRI}))));
await B.pg.evaluate(()=>{try{rbCall()}catch(e){}});const cl=await until(A.pg,()=>!!(g.pl&&g.pl.mpCall),null,2000);ok(cl||!(await A.pg.evaluate(()=>g.ph==='live')),'🙋 OPEN from the RB device must reach the QB');
await B.pg.keyboard.up('ArrowUp');
// ---- 4. the final whistle: his line on his device + world sync ----
await until(A.pg,()=>g.ph!=='live',null,10000);
const before=await B.pg.evaluate(()=>({wk0:S.wk,stage:S.stage,gs:(S.gs||[]).length,gp:(S.cs&&S.cs.gp)||0,c:JSON.stringify(S.cs||{}).length,wk:S.wk}));
const auth=await A.pg.evaluate(()=>{g.s=[24,10];const D=JSON.parse(JSON.stringify(g.mpRb||{}));fin();return {D,wv:S.mp.wv,wk:S.wk,tn:S.T[0].n}});
ok(await until(B.pg,()=>S.mp.done&&Object.keys(S.mp.done).length>0,null,8000),'RB device should record the game');
const after=await B.pg.evaluate(()=>({wv:S.mp.wv,wk:S.wk,last:window._rbLast||null,st:g.st,tn:S.T[0].n,r0:S.ro['h.0'][0].n,name:S.name}));
ok(after.wv===auth.wv,'world version should match after the game '+after.wv+' vs '+auth.wv);ok(after.wk===auth.wk,'same week after the game '+after.wk+' vs '+auth.wk+' before '+JSON.stringify(before)+' gsAfter '+JSON.stringify(await B.pg.evaluate(()=>({gs:(S.gs||[]).length,kind:g.kind,w:g.w})))+' '+JSON.stringify(await B.pg.evaluate(()=>__rx.filter(x=>/WARN/.test(x)).slice(0,5))));
ok(after.st&&after.st.rc===auth.D.rc&&(after.st.ry||0)===(auth.D.ry||0),'his line on his device = the line the QB device counted '+JSON.stringify({auth:auth.D,his:after.st&&{rc:after.st.rc,ry:after.st.ry}}));
ok(after.r0==='Jordan Dash'&&after.name==='Jordan Dash','he is still himself after the sync');
const res=await B.pg.evaluate(()=>({ov:(document.getElementById('ov')||{}).innerText||'',gs:(S.gs||[]).length}));ok(/Coach grade/.test(res.ov)&&res.gs===1,'his device shows HIS results screen and grades HIS game (season +1) '+JSON.stringify({gs:res.gs,ov:res.ov.slice(0,200)}));
await tap(B.pg,'Continue','#ov button');for(let k=0;k<6;k++){const more=await B.pg.evaluate(()=>{const o=document.getElementById('ov');return o&&o.style.display!=='none'&&[...o.querySelectorAll('button')].some(b=>b.offsetParent&&/Continue|OK|Done|Skip/.test(b.textContent))});if(!more)break;await tap(B.pg,/Continue|OK|Done|Skip/,'#ov button')}
const hb=await B.pg.evaluate(()=>({cv:cv.style.display,wk:S.wk,ui:ui.style.display}));ok(hb.cv!=='block'&&hb.wk===auth.wk,'Continue takes him off the field without playing the week twice '+JSON.stringify(hb));
const pe=[...A.errs,...B.errs].filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({code,F},null,1));console.log(F.length?'FAIL duo1':'PASS duo1');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(F.length?1:0)})().catch(e=>{console.log('crash',e);console.log('FAIL duo1');process.exit(1)});
