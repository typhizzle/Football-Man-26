// MULTIPLAYER LOBBY (Tyler 2026-12-05 spec part 1-3, 8): two separate browsers (own storage, like two phones), REAL WebRTC through a local
// copy of the PeerJS matchmaking server, driven by real taps only. New career asks Single-player / Multiplayer; host picks Duo; guest joins
// by code; wrong version refused; decline shows on the host; leaving before start puts the lobby back to waiting; a third device is
// refused; both must pick different positions in Duo; Start stays locked until both made players and tapped Ready; both careers start
// in their own new slot (single-player saves untouched); reload + rejoin uses the same career (no duplicates).
const H=require('./h.js');const path=require('path');
(async()=>{const port=9100+Math.floor(Math.random()*800);const {PeerServer}=require('/home/claude/mpnet/node_modules/peer');const srv=PeerServer({port,path:'/fm',host:'127.0.0.1'});
const F=[];const ok=(c,m)=>{if(!c)F.push(m)};const w=ms=>new Promise(r=>setTimeout(r,ms));const log=[];
const open=async()=>{const o=await H.open({file:process.env.F,w:390,h:844,pass:['http://127.0.0.1:'+port,'ws://127.0.0.1:'+port]});await o.pg.evaluate(p=>{window.MPCFG={host:'127.0.0.1',port:p,path:'/fm',secure:false,ice:[]};window.alert=()=>{};window.confirm=()=>true},port);return o};
const A=await open(),B=await open();
// a single-player save that must never be touched
await A.pg.evaluate(()=>{localStorage.clear();SLOT=2;S=null;newC();csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}S.name='Solo Keeper';save();window.__soloN=()=>{const x=load(2);if(x&&x.laLog)x.laLog=x.laLog.map(o=>({...o,t:0}));return JSON.stringify(x)};window.__solo=__soloN();window.__soloL=JSON.stringify(load(2));S=null;menu();menuMain()});
await B.pg.evaluate(()=>{localStorage.clear();S=null;menu();menuMain()});
const vis=(pg,txt,sel)=>pg.evaluate((txt,sel)=>{const L=[...document.querySelectorAll(sel||'button')].filter(x=>x.offsetParent!==null&&!x.disabled&&(typeof txt==='string'?x.textContent.includes(txt):new RegExp(txt.src).test(x.textContent)));return L.length},typeof txt==='string'?txt:{src:txt.source},sel);
const tap=async(pg,txt,sel)=>{for(let k=0;k<40;k++){const q=await pg.evaluate((txt,sel)=>{const L=[...document.querySelectorAll(sel||'button')].filter(x=>x.offsetParent!==null&&!x.disabled&&(typeof txt==='string'?x.textContent.includes(txt):new RegExp(txt.src).test(x.textContent)));const e=L[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {x:r.left+r.width/2,y:r.top+r.height/2,hit:t===e||e.contains(t)}},typeof txt==='string'?txt:{src:txt.source},sel);
  if(q&&q.hit){await pg.mouse.click(q.x,q.y);await w(350);return true}await w(250)}F.push('could not tap "'+txt+'"');return false};
const type=async(pg,sel,v)=>{await pg.evaluate(sel=>{const e=document.querySelector(sel);e.value='';e.focus()},sel);await pg.click(sel);await pg.keyboard.type(v);await w(150)};
const until=async(pg,fn,arg,ms=20000)=>{const t0=Date.now();while(Date.now()-t0<ms){if(await pg.evaluate(fn,arg))return true;await w(250)}return false};
const joinAs=async(pg,nm,code)=>{await tap(pg,'👥 Multiplayer');await until(pg,()=>!!document.getElementById('mpjc'));await type(pg,'#mpjc',code);await tap(pg,'Join');await w(400);if(await pg.evaluate(()=>!!document.getElementById('mpnm'))){await type(pg,'#mpnm',nm);await tap(pg,'Continue')}};
const txt=pg=>pg.evaluate(()=>document.body.innerText);
// 1. host: New career → Multiplayer → name → Duo → lobby with a code
ok(await vis(A.pg,'👥 Multiplayer'),'main menu (with a save) must show 👥 Multiplayer');ok(await tap(A.pg,'Start a new career'),'host: no "Start a new career"');ok(await vis(A.pg,'Single-player career')&&await vis(A.pg,'Multiplayer career'),'new career must offer Single-player and Multiplayer');
await tap(A.pg,'Multiplayer career');await type(A.pg,'#mpnm','Tyler');await tap(A.pg,'Continue');
ok(await vis(A.pg,'QB vs. QB')&&await vis(A.pg,'RB vs. RB')&&await vis(A.pg,'QB / RB Duo'),'the three modes must be offered');await tap(A.pg,'QB / RB Duo');
ok(await until(A.pg,()=>/Online/.test((document.getElementById('mpst')||{}).textContent||'')),'host never came online: '+(await txt(A.pg)).slice(0,300));
const code=await A.pg.evaluate(()=>(document.getElementById('mpcode')||{}).textContent);ok(/^[A-Z0-9]{6}$/.test(code||''),'no invite code '+code);
ok(!(await vis(A.pg,'Start career','#mpstart')),'Start must be locked with nobody in the lobby');
// 2. guest with the wrong version is refused
await B.pg.evaluate(()=>{window.__b0=window.BUILD;window.BUILD='99999'});await joinAs(B.pg,'Jordan',code);ok(await until(B.pg,()=>/Can't join/.test(document.body.innerText)&&/version/i.test(document.body.innerText)),'wrong version should be refused: '+(await txt(B.pg)).slice(0,200));
await B.pg.evaluate(()=>{window.BUILD=window.__b0;mpClose()});await tap(B.pg,'OK');
// 3. guest joins, sees the invitation, DECLINES → host sees it
await joinAs(B.pg,'Jordan',code);
ok(await until(B.pg,()=>/invited you/.test(document.body.innerText)),'guest never saw the invitation: '+(await txt(B.pg)).slice(0,300));
const inv=await txt(B.pg);ok(/Tyler/.test(inv)&&/QB \/ RB Duo/.test(inv),'invitation must name the host and the mode');
await tap(B.pg,'Decline');ok(await until(A.pg,()=>/declined/.test(document.body.innerText)),'host should see the decline');
// 4. join again and ACCEPT
await joinAs(B.pg,'Jordan',code);await until(B.pg,()=>/invited you/.test(document.body.innerText));await tap(B.pg,'Accept');
ok(await until(A.pg,()=>/Accepted/.test(document.body.innerText)&&/Jordan/.test(document.body.innerText)),'host should show Jordan accepted');
ok(await until(B.pg,()=>/Host: Tyler/.test(document.body.innerText)),'guest lobby should show the host');
// 5. a third device is refused
const C=await open();await C.pg.evaluate(()=>{localStorage.clear();S=null;menu();menuMain()});await joinAs(C.pg,'Third',code);
ok(await until(C.pg,()=>/two players/.test(document.body.innerText)),'third device should be refused: '+(await txt(C.pg)).slice(0,200));await C.b.close();
ok(await until(B.pg,()=>/Host: Tyler/.test(document.body.innerText)),'guest must still be in the lobby after the third device');
// 6. guest leaves → host back to waiting; guest rejoins
await tap(B.pg,'Leave lobby');ok(await until(A.pg,()=>/Waiting for your friend/.test(document.body.innerText)),'host lobby should go back to waiting');
await joinAs(B.pg,'Jordan',code);await until(B.pg,()=>/invited you/.test(document.body.innerText));await tap(B.pg,'Accept');await until(A.pg,()=>/Accepted/.test(document.body.innerText));
// 7. positions: both pick QB → blocked; guest switches to RB
await tap(A.pg,'🏈 QB','.mpchip');await w(400);await tap(B.pg,'🏈 QB','.mpchip');
ok(await until(A.pg,()=>/different positions/.test(document.body.innerText)),'two QBs in a Duo must be blocked');await tap(B.pg,'🏃 RB','.mpchip');
// 8. both create players through the real creator (position locked)
const create=async(pg,nm)=>{await tap(pg,/Create your/);const lock=await pg.evaluate(()=>{const l=mpL(),o=MPN.role==='host'?l.guest:l.host,op=o&&o.pl;return {h:(ui.querySelector('h2')||{}).textContent,ex:[...ui.querySelectorAll('button')].some(b=>b.offsetParent&&/existing/.test(b.textContent)),want:!(op&&op.lv==='hs')}});ok(/Create your/.test(lock.h)&&lock.ex===lock.want,'creator should be the multiplayer one, with the single-player existing-player choices (none once a Duo teammate is in high school) (Tyler 2026-12-05) '+JSON.stringify(lock));
 await type(pg,'#nm',nm);for(let k=0;k<6;k++){if(await pg.evaluate(()=>!!document.querySelector('.mpv')))break;await tap(pg,'Start career')}};
await create(A.pg,'Tyler Gunn');await create(B.pg,'Jordan Dash');
const pls=await A.pg.evaluate(()=>{const l=mpL();return [l.host.pl,l.guest&&l.guest.pl]});ok(pls[0]&&pls[0].pos==='QB'&&pls[0].name==='Tyler Gunn','host player '+JSON.stringify(pls[0]));
ok(await until(A.pg,()=>{const l=mpL();return l.guest&&l.guest.pl&&l.guest.pl.pos==='RB'&&l.guest.pl.name==='Jordan Dash'}),'guest player should reach the host '+JSON.stringify(pls[1]));
const slots=await A.pg.evaluate(()=>({mp:S&&S.mp,slot:SLOT,solo:__soloN()===window.__solo}));ok(slots.slot!==2&&slots.mp&&slots.mp.pos==='QB','host career must go in a free slot, marked multiplayer '+JSON.stringify(slots));if(!slots.solo){const d=await A.pg.evaluate(()=>{const a=JSON.parse(window.__soloL),b=load(2);return Object.keys({...a,...b}).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).map(k=>k+':'+JSON.stringify(a[k]).slice(0,80)+' -> '+JSON.stringify(b[k]).slice(0,80))});F.push('the single-player save changed: '+d.join(' || ').slice(0,900))}
// 9. ready → start
ok(!(await vis(A.pg,'Start career','#mpstart')),'Start must stay locked until both are ready');await tap(A.pg,'Ready','#mpready');await tap(B.pg,'Ready','#mpready');
ok(await until(A.pg,()=>{const b=document.getElementById('mpstart');return b&&!b.disabled}),'Start should unlock when both are ready: '+(await A.pg.evaluate(()=>(document.getElementById('mpwhy')||{}).textContent)));
await tap(A.pg,'Start career','#mpstart');
ok(await until(A.pg,()=>S&&S.mp&&S.name==='Tyler Gunn'&&!(document.querySelector('.mpv')&&document.querySelector('.mpv').offsetParent)),'host should be in their career: '+JSON.stringify(await A.pg.evaluate(()=>({nm:S&&S.name,mp:S&&S.mp,scr:document.body.innerText.slice(0,300),L:mpL()&&mpL().st}))));ok(await until(B.pg,()=>S&&S.mp&&S.name==='Jordan Dash'&&!(document.querySelector('.mpv')&&document.querySelector('.mpv').offsetParent)),'guest should be in their career');
// 10. reload the guest: Multiplayer → continue the same career (no duplicate), reconnects
await B.pg.reload();await w(1800);await B.pg.evaluate(p=>{window.MPCFG={host:'127.0.0.1',port:p,path:'/fm',secure:false,ice:[]};S=null;menu();menuMain()},port);
const lab=await B.pg.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.dataset.mp).map(b=>b.textContent));ok(lab.length===1&&/Duo/.test(lab[0]),'the guest slot should be labeled as the multiplayer Duo career '+JSON.stringify(lab));
await tap(B.pg,'👥 Multiplayer');ok(await until(B.pg,()=>/Your multiplayer careers/.test(document.body.innerText)),'MP home should list the career');await tap(B.pg,'Continue');
ok(await until(B.pg,()=>S&&S.name==='Jordan Dash'),'continue should open Jordan');ok(await until(B.pg,()=>MPN.st==='on'),'guest should reconnect to the host');
const n=await B.pg.evaluate(()=>Object.keys(mpReg()).length);ok(n===1,'rejoining must not make a duplicate career: '+n);
const pe=[...A.errs,...B.errs].filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({code,F},null,1));console.log(F.length?'FAIL mplobby1':'PASS mplobby1');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(F.length?1:0)})().catch(e=>{console.log('crash',e);console.log('FAIL mplobby1');process.exit(1)});
