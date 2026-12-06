// DUO: MID-GAME REJOIN + THE OFFSEASON TOGETHER (2026-12-06). Two browsers, real WebRTC (local PeerServer).
//  1. the RB's phone dies mid-game (page reloaded): the QB's game keeps going; when the RB opens Football Man → Multiplayer → Continue,
//     he is pulled straight back into the SAME game, and the next play the back is his again (human-controlled on the QB's phone)
//  2. the calendar moves on on the QB's phone (a new week / a new season): the RB's phone gets the same team and schedule right away
//  3. a change to the team right before kickoff reaches the RB's phone before the game starts there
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
const bail=async m=>{F.push(m);console.log(JSON.stringify({F},null,1));console.log('FAIL duo3');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(1)};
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
const sid=await A.pg.evaluate(()=>S.mp.sid);
for(const pg of [A.pg,B.pg])await pg.evaluate(()=>{try{S.noCrime=1;save()}catch(e){}});   // crime offers / drug tests stop Play at a screen a person taps through; this test is about the link
// ---- 1. a game; then the RB's phone dies ----
await B.pg.evaluate(()=>{try{play()}catch(e){}});await A.pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}play()});
// QB device may land on a pregame screen; push through to the field
for(let k=0;k<20;k++){const st=await A.pg.evaluate(()=>({g:!!(typeof g!=='undefined'&&g&&g.mpA&&!g.mpEnd),cv:cv.style.display}));if(st.g)break;await A.pg.evaluate(()=>{const V=[...document.querySelectorAll('button')].filter(x=>{if(!x.offsetParent||x.disabled||/Sim|Skip|Back|Quit|Abandon|Delete/i.test(x.textContent))return false;const r=x.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));const t=document.elementFromPoint(cx,cy);return t===x||x.contains(t)});const b=V.find(x=>/Play game|Kick ?off|Resume|Take the field|Start game|Let.?s go/i.test(x.textContent))||V.find(x=>/Player menu/i.test(x.textContent))||V.find(x=>/^Play|Go to|Field|Got it|OK\b|Continue|Next|Done|Close|Start/i.test(x.textContent.trim()));if(b)b.click()});await w(400)}
await A.pg.evaluate(()=>{window.__turbo=setInterval(()=>{try{if(!g||cv.style.display!=='block'||g.paused||g.mpEnd)return;const dt=.033;preTick(dt);inp=(kb.x||kb.y)?kb:joy||{x:0,y:0};if(g.ft>0)g.ft-=dt;if(g.ph=='live')upd(dt);else if(g.ph=='watch')wTick(dt);else if(g.ph=='kick')kTick(dt);else if(g.ph=='kneel')knTick(dt);else if(g.ph=='fum')fumTick(dt);else if(g.ph=='dead'){g.dt-=dt;if(g.dt<=0)after()}}catch(e){console.warn('turbo',e)}},16)});
ok(await until(B.pg,()=>g&&g.mpF&&cv.style.display==='block',null,10000),'RB on the field');const gid=await A.pg.evaluate(()=>g.mpGid);
await B.pg.reload();await w(2500);await B.pg.evaluate(p=>{window.MPCFG={host:'127.0.0.1',port:p,path:'/fm',secure:false,ice:[]};window.alert=()=>{};window.confirm=()=>true},port);
ok(await until(A.pg,()=>MPN.st!=='on',null,20000),'QB phone notices the drop');
const play0=await A.pg.evaluate(()=>({ph:g.ph,end:!!g.mpEnd,cv:cv.style.display}));ok(play0.cv==='block'&&!play0.end,'the QB game keeps going '+JSON.stringify(play0));
// he opens the app again: Multiplayer → Continue
await B.pg.evaluate(s=>{menu();mpResume(s)},sid);await w(1500);await B.pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Continue/.test(x.textContent)&&x.offsetParent);if(b)b.click()});
ok(await until(B.pg,g0=>typeof g!=='undefined'&&g&&g.mpF&&g.mpGid===g0&&cv.style.display==='block',gid,25000),'the RB phone is pulled back into the same game '+JSON.stringify(await B.pg.evaluate(()=>({st:MPN.st,gid:typeof g!=='undefined'&&g&&g.mpGid,cv:cv.style.display,t:document.body.innerText.slice(0,120)}))));
ok(/back in the game/i.test(await B.pg.evaluate(()=>(window.__mpRjMsg||'')+((document.getElementById('mprj')||{}).textContent||''))),'he is told he is back');
// the next play: the back is human again on the QB phone
await A.pg.evaluate(()=>{for(let i=0;i<300&&g.ph==='live';i++){try{upd(.05)}catch(e){}}g.ph='pre';try{TST=null}catch(e){}ovHide();g.paused=0;pre();ovHide();g.stage='call';pui();ovHide();let c=null,j=-1;for(const a in PB){if(c!=null)break;PB[a].forEach((p,b)=>{if(c==null&&p[1]==='run'){c=a;j=b}})}pick(c,j);g.ui=0;hut()});
ok(await until(A.pg,()=>g.pl&&g.pl.rb&&g.pl.rb.me===1,null,8000),'next play the RB is human again '+JSON.stringify(await A.pg.evaluate(()=>({me:g.pl&&g.pl.rb&&g.pl.rb.me,st:MPN.st}))));
await A.pg.evaluate(()=>{clearInterval(window.__turbo);g.mpEnd=1;S.gsave=null;   /* the test ends the game early: like a real final whistle, no mid-game save is left */try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;hub()});await B.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}g=null;LRNEXT=1;hub()});await w(800);
// ---- 2. the calendar moves on: a new season on the QB phone ----
await A.pg.evaluate(()=>{S.yr=(S.yr||1)+1;S.wk=0;S.T[0].mkSeason='next';LRNEXT=1;hub()});
ok(await until(B.pg,()=>S.T&&S.T[0]&&S.T[0].mkSeason==='next'&&S.wk===0,null,10000),'the RB phone gets the new season right away '+JSON.stringify(await B.pg.evaluate(()=>({wk:S.wk,yr:S.yr,mk:S.T&&S.T[0]&&S.T[0].mkSeason}))));
ok(await B.pg.evaluate(()=>S.name==='Jordan Dash'&&S.ro['h.0'][0].n==='Jordan Dash'),'the RB stays himself');
// ---- 3. a team change right before kickoff reaches the RB first ----
await A.pg.evaluate(()=>{S.T[0].mkKick='pre';S.mp.wv=(S.mp.wv||1)+1;save()});
await B.pg.evaluate(()=>{try{play()}catch(e){}});await A.pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}play()});
// QB device may land on a pregame screen; push through to the field
for(let k2=0;k2<20;k2++){const st=await A.pg.evaluate(()=>({g:!!(typeof g!=='undefined'&&g&&g.mpA&&!g.mpEnd),cv:cv.style.display}));if(st.g)break;await A.pg.evaluate(()=>{const V=[...document.querySelectorAll('button')].filter(x=>{if(!x.offsetParent||x.disabled||/Sim|Skip|Back|Quit|Abandon|Delete/i.test(x.textContent))return false;const r=x.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));const t=document.elementFromPoint(cx,cy);return t===x||x.contains(t)});const b=V.find(x=>/Play game|Kick ?off|Resume|Take the field|Start game|Let.?s go/i.test(x.textContent))||V.find(x=>/Player menu/i.test(x.textContent))||V.find(x=>/^Play|Go to|Field|Got it|OK\b|Continue|Next|Done|Close|Start/i.test(x.textContent.trim()));if(b)b.click()});await w(400)}
ok(await until(B.pg,()=>g&&g.mpF&&cv.style.display==='block',null,25000),'RB on the field for the next game '+JSON.stringify(await A.pg.evaluate(()=>({a:typeof g!=='undefined'&&!!g&&!!g.mpA,cv:cv.style.display,st:MPN.st,ack:S.mp.ackWv,wv:S.mp.wv,t:document.body.innerText.slice(0,150)}))));
ok(await B.pg.evaluate(()=>S.T[0].mkKick==='pre'),'the RB phone had the latest team before kickoff');
const pe=[...A.errs,...B.errs].filter(e=>!/peer|WebRTC|Could not connect|ICE|ERR_FAILED|Lost connection|disconnect/i.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
console.log(JSON.stringify({F},null,1));console.log(F.length?'FAIL duo3':'PASS duo3');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(F.length?1:0)})();
