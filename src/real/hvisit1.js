// HAVE YOUR TEAMMATE OVER (Tyler 2026-12-05): "Should be able to invite whatever co-op player is in the league to your house".
// Two browsers, real WebRTC (local PeerServer), real taps. A Duo career (QB host, RB guest). The QB, walking around his place (a mansion,
// different from the RB's apartment), taps "👥 Invite": the RB's phone gets the invitation, taps "Go over" and is now walking in the QB's
// mansion; both see each other and the other one moves when he moves. The guest can't use the host's stuff and his own save never changes
// during the visit. "Head home" puts his own career back. A second visit ends when the host leaves: the guest is sent home.
const H=require('./h.js');
(async()=>{const port=9100+Math.floor(Math.random()*800);const {PeerServer}=require('/home/claude/mpnet/node_modules/peer');const srv=PeerServer({port,path:'/fm',host:'127.0.0.1'});
const F=[];const ok=(c,m)=>{if(!c)F.push(m)};const w=ms=>new Promise(r=>setTimeout(r,ms));
const open=async()=>{const o=await H.open({file:process.env.F,w:390,h:844,pass:['http://127.0.0.1:'+port,'ws://127.0.0.1:'+port]});await o.pg.evaluate(p=>{window.MPCFG={host:'127.0.0.1',port:p,path:'/fm',secure:false,ice:[]};window.alert=()=>{};window.confirm=()=>true},port);return o};
const A=await open(),B=await open();
const tap=async(pg,txt,sel,must=true)=>{for(let k=0;k<30;k++){const q=await pg.evaluate((txt,sel)=>{const L=[...document.querySelectorAll(sel||'button')].filter(x=>x.offsetParent!==null&&!x.disabled&&(typeof txt==='string'?x.textContent.includes(txt):new RegExp(txt.src).test(x.textContent)));const e=L[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);return {x,y,hit:t===e||e.contains(t),cov:t&&(t.id||t.className)}},typeof txt==='string'?txt:{src:txt.source},sel);
  if(q&&q.hit){await pg.mouse.click(q.x,q.y);await w(350);return true}await w(250)}if(must)F.push('could not tap "'+txt+'"');return false};
const type=async(pg,sel,v)=>{await pg.evaluate(sel=>{const e=document.querySelector(sel);e.value='';e.focus()},sel);await pg.click(sel);await pg.keyboard.type(v);await w(150)};
const until=async(pg,fn,arg,ms=20000)=>{const t0=Date.now();while(Date.now()-t0<ms){if(await pg.evaluate(fn,arg))return true;await w(200)}return false};
const txt=pg=>pg.evaluate(()=>document.body.innerText);
const bail=async m=>{F.push(m);console.log(JSON.stringify({F},null,1));console.log('FAIL hvisit1');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(1)};
await A.pg.evaluate(()=>{localStorage.clear();S=null;localStorage.setItem('fm_mpme',JSON.stringify({id:'uhost',name:'Tyler'}));menu();mpHostMode('duo',1)});
if(!await until(A.pg,()=>/Online/.test((document.getElementById('mpst')||{}).textContent||'')))await bail('host never online');
const code=await A.pg.evaluate(()=>document.getElementById('mpcode').textContent);
await B.pg.evaluate(c=>{localStorage.clear();S=null;localStorage.setItem('fm_mpme',JSON.stringify({id:'uguest',name:'Jordan'}));menu();mpJoin(c)},code);
if(!await until(B.pg,()=>/invited you/.test(document.body.innerText)))await bail('no invite');await tap(B.pg,'Accept');
await until(A.pg,()=>/Accepted/.test(document.body.innerText));await tap(A.pg,'🏈 QB','.mpchip');await w(300);await tap(B.pg,'🏃 RB','.mpchip');await w(500);
const create=async(pg,nm)=>{for(let k=0;k<8;k++){await tap(pg,/Create your/,null,false);await w(500);if(await pg.evaluate(()=>!!document.getElementById('nm')))break}await type(pg,'#nm',nm);for(let k=0;k<6;k++){if(await pg.evaluate(()=>!!document.querySelector('.mpv #mpready')))break;await tap(pg,'Start career',null,false);await w(400)}};
await create(A.pg,'Tyler Gunn');await create(B.pg,'Jordan Dash');
await until(A.pg,()=>{const l=mpL();return l.guest&&l.guest.pl});await tap(A.pg,'Ready','#mpready');await tap(B.pg,'Ready','#mpready');
if(!await until(A.pg,()=>{const b=document.getElementById('mpstart');return b&&!b.disabled}))await bail('start never unlocked');await tap(A.pg,'Start career','#mpstart');
if(!await until(B.pg,()=>S&&S.mp&&S.mp.linked,null,25000))await bail('never linked');
// different places: QB has a mansion, RB the apartment
await A.pg.evaluate(()=>{S.hz='mansion';S.hzo=['mansion'];S.cash=5e6;S.noCrime=0;const c=crEns();c.wd[3]=7;c.gear.jt=3;c.ever=1;save()});await B.pg.evaluate(()=>{S.noCrime=0;crEns();save()});await B.pg.evaluate(()=>{S.hz='apt';S.hzo=['apt'];save()});
const before=await B.pg.evaluate(()=>{try{zFlush()}catch(e){}const d=load(SLOT)||{};const c={...d};delete c.ts;return JSON.stringify({n:Object.keys(d).length,hz:d.hz,name:d.name,c:JSON.stringify(c)})});
// ---- 1. invite (real tap in the house) ----
await A.pg.evaluate(()=>{hub();homeWalk()});await w(800);
ok(await tap(A.pg,'👥 Invite'),'the host house has an invite button');
ok(await until(B.pg,()=>!!document.getElementById('hvinv'),null,8000),'the teammate gets the invitation');ok(/Tyler Gunn<\/b> invited you over/.test(await B.pg.evaluate(()=>(document.getElementById('hvinv')||{}).innerHTML||'')),'the invitation names the host');
await tap(B.pg,'Go over','#hvyes');
ok(await until(B.pg,()=>!!(mpVisit()&&LR&&LR.home),null,10000),'the guest is walking in the host place');
const gv=await B.pg.evaluate(()=>({hz:S.hz,real:mpVisit()&&mpVisit().real.hz,lrh:(document.getElementById('lrh')||{}).textContent,rm:!!(PL.children.find(c=>c.__who)),btn:[...document.querySelectorAll('#lrw button')].map(b=>b.textContent)}));
ok(gv.hz==='mansion'&&gv.real==='apt','guest sees the host mansion, his own apt kept aside '+JSON.stringify(gv));ok(/Tyler's place/.test(gv.lrh),'guest is told whose place '+gv.lrh);ok(gv.rm,'guest sees the host in the house');
ok(gv.btn.includes('Head home')&&!gv.btn.some(b=>/Invite/.test(b)),'guest has Head home, no invite '+gv.btn);
ok(await until(A.pg,()=>!!PL.children.find(c=>c.__who==='Jordan Dash'),null,6000),'host sees the guest in the house');
// ---- 2. moving together: turbo the walk loop on both and move each one ----
for(const pg of [A.pg,B.pg])await pg.evaluate(()=>{window.__tw=setInterval(()=>{try{if(LR)lrTick(.05)}catch(e){}},50)});
await A.pg.evaluate(()=>{kb.x=1;kb.y=0});await w(1500);await A.pg.evaluate(()=>{kb.x=0;kb.y=0});await w(1200);
const ma=await A.pg.evaluate(()=>({x:LR.p.x,z:LR.p.z})),mb=await B.pg.evaluate(()=>{const m=PL.children.find(c=>c.__who);return {x:m.position.x,z:m.position.z}});
ok(Math.hypot(ma.x-mb.x,ma.z-mb.z)<.6,'the guest sees the host where he really is: host '+JSON.stringify(ma)+' seen at '+JSON.stringify(mb));
await B.pg.evaluate(()=>{kb.x=0;kb.y=1});await w(1500);await B.pg.evaluate(()=>{kb.x=0;kb.y=0});await w(1200);
const ga=await B.pg.evaluate(()=>({x:LR.p.x,z:LR.p.z})),gb=await A.pg.evaluate(()=>{const m=PL.children.find(c=>c.__who);return {x:m.position.x,z:m.position.z}});
ok(Math.hypot(ga.x-gb.x,ga.z-gb.z)<.6,'the host sees the guest where he really is: '+JSON.stringify(ga)+' seen at '+JSON.stringify(gb));
await B.pg.screenshot({path:'/tmp/claude-0/-home-user-Football-Man-26/5e6d261b-7bbf-5295-ac15-f9b161a4792b/scratchpad/visit_guest.png'});
// ---- 3. the guest uses the host's stuff: weed comes off the HOST's table, the high/happiness go to the guest; the host sees captions ----
const g0=await B.pg.evaluate(()=>{const r=mpVisit().real;return {wd:(r.cr&&r.cr.wd||[]).slice(),smk:(r.cr&&r.cr.smk)||0,hap:r.hap}});
const tb=await B.pg.evaluate(()=>{const o=LR.O.find(o=>o.k==='hweed');if(!o)return null;hmAct(o);return [...document.querySelectorAll('#ov button')].filter(b=>b.offsetParent).map(b=>b.textContent)});
ok(tb&&tb.some(b=>/Smoke/.test(b))&&!tb.some(b=>/Stash/.test(b)),'guest at the host weed table can smoke, not sell the host stash '+JSON.stringify(tb));
await B.pg.evaluate(()=>{ovHide();const c=crEns();CRSMK.q=3;CRSMK.e='jt';crSmoke()});
ok(await until(A.pg,()=>Math.abs(S.cr.wd[3]-6.5)<.01&&S.cr.gear.jt===2,null,15000),'the joint came off the HOST table: '+JSON.stringify(await A.pg.evaluate(()=>({wd:S.cr.wd,jt:S.cr.gear.jt}))));
ok(await until(A.pg,()=>(window.__hvCap||[]).some(t=>/Jordan smoked .*Joint|Jordan smoked .*joint/i.test(t)),null,4000),'host caption says the guest smoked his weed '+JSON.stringify(await A.pg.evaluate(()=>window.__hvCap)));
ok(await A.pg.evaluate(()=>{const d=document.getElementById('hvcap');const r=d&&d.getBoundingClientRect();return !!(r&&r.top>innerHeight*.75)}),'the caption sits toward the bottom');
await w(7000);await B.pg.evaluate(()=>{try{mpVisitSync()}catch(e){}});
const g1=await B.pg.evaluate(()=>{const r=mpVisit().real;return {wd:(r.cr&&r.cr.wd||[]).slice(),smk:(r.cr&&r.cr.smk)||0,hi:JSON.stringify(r.cr&&(r.cr.hi||r.cr.high||null))}});
ok(g1.smk===g0.smk+1,'the guest\'s own career records the smoke '+JSON.stringify([g0,g1]));ok(JSON.stringify(g1.wd)===JSON.stringify(g0.wd),'the guest\'s own stash untouched');
await B.pg.evaluate(()=>{hmEat()});ok(await until(A.pg,()=>(window.__hvCap||[]).some(t=>/Jordan ate from your kitchen/.test(t)),null,5000),'host caption: ate from your kitchen');
await B.pg.evaluate(()=>{try{save()}catch(e){}});
const during=await B.pg.evaluate(()=>{try{zFlush()}catch(e){}const d=load(SLOT)||{};const c={...d};delete c.ts;return JSON.stringify({n:Object.keys(d).length,hz:d.hz,name:d.name,c:JSON.stringify(c)})});
{const a=JSON.parse(before),b=JSON.parse(during);let diff=[];try{const x=JSON.parse(a.c),y=JSON.parse(b.c);diff=[...new Set([...Object.keys(x),...Object.keys(y)])].filter(k=>JSON.stringify(x[k])!==JSON.stringify(y[k]))}catch(e){}ok(b.n>0&&b.hz==='apt'&&!diff.some(k=>['hz','hzo','hzi','fam','gf','tro','aw','stage','name'].includes(k)),'the guest save never takes the host house; changed only: '+diff.join(','))}
// ---- 4. Head home ----
await tap(B.pg,'Head home');
ok(await until(B.pg,()=>!mpVisit()&&S.hz==='apt'&&!LR,null,6000),'Head home puts the guest career back '+JSON.stringify(await B.pg.evaluate(()=>({v:!!mpVisit(),hz:S.hz,LR:!!LR}))));
ok(await B.pg.evaluate(()=>S.name==='Jordan Dash'&&S.mp.pos==='RB'),'guest is himself again');
ok(await until(A.pg,()=>/headed home/.test((document.getElementById('lrh')||{}).textContent||'')&&!PL.children.find(c=>c.__who),null,6000),'host is told the guest headed home and he is gone');
// ---- 5. second visit; the host leaves -> the guest goes home ----
await tap(A.pg,'👥 Invite');ok(await until(B.pg,()=>!!document.getElementById('hvinv'),null,8000),'second invitation');await tap(B.pg,'Go over','#hvyes');
ok(await until(B.pg,()=>!!(mpVisit()&&LR&&LR.home),null,10000),'second visit started');
await tap(A.pg,'Leave');
ok(await until(B.pg,()=>!mpVisit()&&S.hz==='apt',null,8000),'host leaving sends the guest home');
ok(/left, so you headed home/.test(await B.pg.evaluate(()=>String(typeof HM==='string'?HM:'')+document.body.innerText)),'guest is told why');
// ---- 6. no invites while the teammate is in a game ----
await A.pg.evaluate(()=>{hub();homeWalk()});await w(800);await B.pg.evaluate(()=>mpSend({t:'h.st',g:1}));
ok(await until(A.pg,()=>{const b=document.getElementById('hvinvb');return b&&b.disabled&&/in a game/.test(b.textContent)},null,4000),'invite button says the teammate is in a game and is off');
await A.pg.evaluate(()=>mpHouseInvite());await w(1500);ok(!await B.pg.evaluate(()=>!!document.getElementById('hvinv')),'no invitation reaches a teammate in a game');
await B.pg.evaluate(()=>mpSend({t:'h.st',g:0}));ok(await until(A.pg,()=>{const b=document.getElementById('hvinvb');return b&&!b.disabled},null,4000),'button back on after the game');
// ---- 7. declining ----
await tap(A.pg,'👥 Invite');ok(await until(B.pg,()=>!!document.getElementById('hvinv'),null,8000),'third invitation');await tap(B.pg,'Not now','#hvno');
ok(await until(A.pg,()=>/can't come over/.test((document.getElementById('lrh')||{}).textContent||''),null,6000),'host told no');
const after=await B.pg.evaluate(()=>S.hz+'|'+S.name);ok(after==='apt|Jordan Dash','guest career intact '+after);
const pe=[...A.errs,...B.errs].filter(e=>!/peer|WebRTC|Could not connect|ICE|ERR_FAILED/i.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
console.log(JSON.stringify({F},null,1));console.log(F.length?'FAIL hvisit1':'PASS hvisit1');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(F.length?1:0)})();
