// MULTIPLAYER = THE SAME CAREER, JUST WITH A FRIEND (Tyler 2026-12-05: "make your own gates to keep it just a multiplayer version of the same exact career modes"). Based on duo1 setup: two browsers, real WebRTC (local PeerServer). Host QB + guest RB in one Duo career.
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
const bail=async m=>{F.push(m);console.log(JSON.stringify({F},null,1));console.log('FAIL mpsame1');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(1)};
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

// single-player careers to compare against, on a third phone
const C=await open();
const nm=t=>String(t).replace(/\s+/g,' ').replace(/[0-9$,.%#+\-–]+/g,'').trim();
const hubOf=pg=>pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}try{ovHide()}catch(e){}hub();return [...document.querySelectorAll('#ui button')].filter(b=>b.offsetParent!==null).map(b=>b.textContent)});
const sp=async pos=>{await C.pg.evaluate(p=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=p==='RB'?2:1;S=null;newC();if(p==='RB')posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}},pos);await w(800);return {hub:await hubOf(C.pg),keys:await C.pg.evaluate(()=>{save();return Object.keys(load(SLOT)).sort()})}};
const cmpHub=(lab,mp,solo)=>{const a=new Set(mp.map(nm)),b=new Set(solo.map(nm));const miss=[...b].filter(x=>!a.has(x)),extra=[...a].filter(x=>!b.has(x)&&!/👥|multiplayer|teammate|partner/i.test(x));
 ok(!miss.length,lab+': the multiplayer hub is missing things a single-player career has: '+JSON.stringify(miss));ok(!extra.length,lab+': the multiplayer hub has things a single-player career does not: '+JSON.stringify(extra))};
const ALLOW=new Set(['mp',...await A.pg.evaluate(()=>MPWK)]);
// a field the multiplayer save has and this fresh single-player save doesn't is fine only if the single-player game itself writes it
// (logs that appear as a league ages: retirements, transactions, renames); the multiplayer code may never invent its own fields
const SRC=require('fs').readFileSync(process.env.F,'utf8');const mpA=SRC.indexOf('MULTIPLAYER CAREERS · PART'),mpB=SRC.indexOf('// the partner\'s look on the field');const MPSRC=SRC.slice(SRC.lastIndexOf('// =====',SRC.indexOf('MULTIPLAYER CAREERS')),mpB+400),SPSRC=SRC.replace(MPSRC,'');
const spWrites=k=>new RegExp('\\b(S|s)\\.'+k+'\\b').test(SPSRC);
const mpOwn=[...new Set([...MPSRC.matchAll(/\bS\.([a-zA-Z_][a-zA-Z0-9_]*)\s*=[^=]/g)].map(m=>m[1]))].filter(k=>!ALLOW.has(k)&&k!=='q'&&!spWrites(k));
ok(!mpOwn.length,'the multiplayer code writes its own save fields: '+mpOwn);
const cmpKeys=(lab,mp,solo)=>{const a=new Set(mp),b=new Set(solo);const extra=mp.filter(k=>!b.has(k)&&!ALLOW.has(k)&&!spWrites(k)),miss=solo.filter(k=>!a.has(k)&&['name','num','q','ap','cash','stage','wk','yr','T','ro','cs','ss','gs','jy','age','pos','pts','trust'].includes(k));
 ok(!extra.length,lab+': save has fields a single-player save never has: '+extra);ok(!miss.length,lab+': save is missing single-player fields: '+miss)};
// 1. QB: same hub, same save
const spQB=await sp('QB');const mpQB={hub:await hubOf(A.pg),keys:await A.pg.evaluate(()=>{save();return Object.keys(load(SLOT)).sort()})};cmpHub('QB',mpQB.hub,spQB.hub);cmpKeys('QB',mpQB.keys,spQB.keys);
// 2. RB: same hub, same save
const spRB=await sp('RB');const mpRB={hub:await hubOf(B.pg),keys:await B.pg.evaluate(()=>{save();return Object.keys(load(SLOT)).sort()})};cmpHub('RB',mpRB.hub,spRB.hub);cmpKeys('RB',mpRB.keys,spRB.keys);
// 3. the same game line ends the same way: results screen, season stats, grade (single-player RB game vs the Duo final whistle on the RB phone)
const LINE={rbm:1,rc:14,ry:88,rtd:1,lng:31,rec:3,recy:22,tgt:4};
const soloEnd=await C.pg.evaluate(L=>{let e=evt();if(e.t=='bye'){play();e=evt()}g=undefined;startGame(e.o,e.t);if(!g){const B=document.querySelector('#ov button');if(B)B.click()}g.s=[21,17];g.w=1;g.st={...Z(),...L};const cs0={...S.cs},gs0=(S.gs||[]).length;window._rbLast=null;endGame();
 const ov=document.getElementById('ov');return {btn:[...ov.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent),grade:/Coach grade/.test(ov.innerText),d:Object.fromEntries(Object.keys(L).map(k=>[k,(S.cs[k]||0)-(cs0[k]||0)])),g:(S.cs.g||0)-(cs0.g||0),gs:(S.gs||[]).length-gs0}},LINE);
const duoEnd=await B.pg.evaluate(L=>{const cs0={...S.cs},gs0=(S.gs||[]).length;const e=evt();(MPN.h['d.ge']||[]).forEach(f=>f({t:'d.ge',gid:999,s:[21,17],w:1,kind:e.t||'reg',oi:e.o||1,rb:L,q:{}}));
 const ov=document.getElementById('ov');return {btn:[...ov.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent),grade:/Coach grade/.test(ov.innerText),d:Object.fromEntries(Object.keys(L).map(k=>[k,(S.cs[k]||0)-(cs0[k]||0)])),g:(S.cs.g||0)-(cs0.g||0),gs:(S.gs||[]).length-gs0}},LINE);
ok(soloEnd.grade&&duoEnd.grade,'both end on the results screen with a coach grade '+JSON.stringify({soloEnd,duoEnd}));
ok(JSON.stringify(soloEnd.btn.map(nm))===JSON.stringify(duoEnd.btn.map(nm)),'results screen buttons match single-player '+JSON.stringify([soloEnd.btn,duoEnd.btn]));
ok(JSON.stringify(soloEnd.d)===JSON.stringify(duoEnd.d)&&soloEnd.g===duoEnd.g&&soloEnd.gs===duoEnd.gs,'the same line adds the same season stats and grade '+JSON.stringify({soloEnd,duoEnd}));
const pe=[...A.errs,...B.errs,...C.errs].filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({F},null,1));console.log(F.length?'FAIL mpsame1':'PASS mpsame1');await A.b.close();await B.b.close();await C.b.close();try{srv.close()}catch(e){}process.exit(F.length?1:0)})().catch(e=>{console.log('crash',e);console.log('FAIL mpsame1');process.exit(1)});
