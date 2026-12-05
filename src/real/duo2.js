// MULTIPLAYER DUO · DROPPED CONNECTION (Tyler 2026-12-05 spec 7: interruptions, disconnects, reconnect, no duplicate results). Based on duo1: two browsers, real WebRTC (local PeerServer). Host QB + guest RB in one Duo career.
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
const bail=async m=>{F.push(m);console.log(JSON.stringify({F},null,1));console.log('FAIL duo2');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(1)};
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

// the game starts with both connected
await B.pg.evaluate(()=>{try{play()}catch(e){}});await A.pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}play()});
for(let k=0;k<20;k++){if(await A.pg.evaluate(()=>!!(typeof g!=='undefined'&&g&&g.mpA)))break;await A.pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/Play|Kick ?off|Start|Go/i.test(x.textContent));if(b)b.click()});await w(400)}
ok(await A.pg.evaluate(()=>!!(g&&g.mpA)),'QB device should start the game');
ok(await until(B.pg,()=>g&&g.mpF,null,8000),'RB device should follow the game');
const sid=await B.pg.evaluate(()=>S.mp.sid);const gs0=await B.pg.evaluate(()=>(S.gs||[]).length);
// his phone loses the connection mid-game
await B.pg.evaluate(()=>{window.__off=1;mpClose()});await w(500);
// the QB device finishes the game while he's away: it keeps his line
const auth=await A.pg.evaluate(()=>{g.s=[17,14];g.mpRb={rbm:1,rc:9,ry:61,rtd:1,lng:22};fin();return {gid:g.mpGid,wv:S.mp.wv,wk:S.wk,q:Object.keys(S.mp.outq||{})}});
ok(auth.q.includes(String(auth.gid)),'the QB device must keep his line until his device has it '+JSON.stringify(auth));
// he comes back (MP → Continue), gets his line once, the world catches up
await B.pg.evaluate(s=>{mpResume(s)},sid);
ok(await until(B.pg,()=>S.mp.done&&Object.keys(S.mp.done).length===1,null,25000),'his device should record the game after reconnecting');
ok(await until(A.pg,()=>!S.mp.outq||!Object.keys(S.mp.outq).length,null,10000),'the QB device should drop the kept line once he has it');
const b1=await B.pg.evaluate(()=>({gs:(S.gs||[]).length,wv:S.mp.wv,wk:S.wk,st:g&&g.st&&{rc:g.st.rc,ry:g.st.ry}}));
ok(b1.gs===gs0+1,'exactly one game added to his record '+gs0+' -> '+b1.gs);ok(b1.wv===auth.wv&&b1.wk===auth.wk,'world and week caught up '+JSON.stringify({b1,auth}));
ok(b1.st&&b1.st.rc===9&&b1.st.ry===61,'his line is the one the QB device counted '+JSON.stringify(b1.st));
// a repeat of the same packet (another reconnect) is not counted twice
await A.pg.evaluate(gid=>{S.mp.outq={[gid]:{t:'d.ge',gid,s:[17,14],w:1,kind:'reg',oi:1,rb:{rbm:1,rc:9,ry:61},q:{}}};mpSend({t:'hi'})},auth.gid);await A.pg.evaluate(()=>{});await w(500);
await A.pg.evaluate(()=>{const p={...Object.values(S.mp.outq)[0],W:mpWorldOf(),wv:S.mp.wv,qb:{name:S.name,num:S.num,pos:'QB',ovr:60}};mpSend(p)});
ok(await until(A.pg,()=>!Object.keys(S.mp.outq||{}).length,null,8000),'repeat should be acknowledged');
const b2=await B.pg.evaluate(()=>(S.gs||[]).length);ok(b2===gs0+1,'a repeated final whistle must not add a second game '+b2);
const pe=[...A.errs,...B.errs].filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({F},null,1));console.log(F.length?'FAIL duo2':'PASS duo2');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(F.length?1:0)})().catch(e=>{console.log('crash',e);console.log('FAIL duo2');process.exit(1)});
