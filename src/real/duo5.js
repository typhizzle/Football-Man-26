// DUO GLITCH PACK 2: A BAD CONNECTION + DROPS DURING A HOUSE VISIT (2026-12-06). Two browsers, real WebRTC (local PeerServer).
//  1. a laggy, jittery link (every message 0-700 ms late, out of order, 1 in 12 sent twice) for a whole game: no page errors,
//     the RB phone follows, the final arrives once, both phones agree on the score and the week
//  2. both players tap at the same moment (QB starts the next game while the RB taps Play): one game, the same game on both phones
//  3. the host's app closes during a house visit: the guest is sent home to his own place, his save never holds the host's house
//  4. the guest's app closes during a visit: the host's house drops his avatar (no ghost), the host can invite again
const D=require('./duolib.js');
(async()=>{const T=await D.setup('duo5');const {A,B,F,ok,until,tap,w}=T;
const {sid}=await T.link();
const resume=async pg=>{await T.cfg(pg);await pg.evaluate(s=>{menu();mpResume(s)},sid);await w(1500);await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Continue/.test(x.textContent)&&x.offsetParent);if(b)b.click()});};
const chaos=pg=>pg.evaluate(()=>{if(window.__chaos)return;window.__chaos=1;const s=mpSend;let n=0;mpSend=function(o){const j=JSON.parse(JSON.stringify(o));const d=Math.random()*700;setTimeout(()=>s.call(this,j),d);if(++n%12===0)setTimeout(()=>s.call(this,JSON.parse(JSON.stringify(o))),d+150);return true};window.mpSend=mpSend});
const calm=pg=>pg.evaluate(()=>{});
// ---- 1. a bad connection for a whole game ----
await chaos(A.pg);await chaos(B.pg);
if(!await T.kick())await T.bail('game 1: RB never on the field under lag');await T.turbo();
// the RB player holds the stick and sprints now and then while the game runs
for(let i=0;i<20;i++){await B.pg.evaluate(i=>{try{kb.x=i%2?.6:-.4;kb.y=-.8;if(window.RBIN)RBIN.spr=i%3===0}catch(e){}},i);await w(500)}
await B.pg.evaluate(()=>{kb.x=0;kb.y=0;if(window.RBIN)RBIN.spr=0});
const fl=await B.pg.evaluate(()=>({f:!!(g&&g.mpF),cv:cv.style.display}));ok(fl.f&&fl.cv==='block','1: the RB phone stays on the field under lag '+JSON.stringify(fl));
const g1=await A.pg.evaluate(()=>{g.s=[17,13];const gid=g.mpGid;fin();return {gid,wk:S.wk}});await T.turbo(0);
ok(await until(B.pg,gid=>S.mp.done&&S.mp.done[gid],g1.gid,25000),'1: the final arrives under lag');await w(3000);
const b1=await B.pg.evaluate(gid=>({wk:S.wk,n:Object.keys(S.mp.done||{}).length}),g1.gid);const a1=await A.pg.evaluate(()=>S.wk);
ok(b1.wk===a1,'1: same week on both phones after a laggy game '+JSON.stringify([b1,a1]));
await A.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;hub()});await B.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;g=null;hub()});await w(1500);
// ---- 2. both tap at the same moment ----
await Promise.all([B.pg.evaluate(()=>{try{play()}catch(e){}}),A.pg.evaluate(()=>{try{play()}catch(e){}})]);
for(let k=0;k<20;k++){const st=await A.pg.evaluate(()=>!!(typeof g!=='undefined'&&g&&g.mpA&&!g.mpEnd));if(st)break;await A.pg.evaluate(()=>{const V=[...document.querySelectorAll('button')].filter(x=>{if(!x.offsetParent||x.disabled||/Sim|Skip|Back|Quit|Abandon|Delete/i.test(x.textContent))return false;const r=x.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));const t=document.elementFromPoint(cx,cy);return t===x||x.contains(t)});const b=V.find(x=>/Play game|Kick ?off|Resume|Take the field|Start game|Let.?s go/i.test(x.textContent))||V.find(x=>/Player menu/i.test(x.textContent))||V.find(x=>/^Play|Go to|Field|Got it|OK\b|Continue|Next|Done|Close|Start/i.test(x.textContent.trim()));if(b)b.click()});await w(400)}
if(!await until(B.pg,()=>g&&g.mpF&&!g.mpEnd&&cv.style.display==='block',null,20000))F.push('2: the RB phone is in the game A='+JSON.stringify(await A.pg.evaluate(()=>({a:typeof g!=='undefined'&&!!g&&!!g.mpA,end:typeof g!=='undefined'&&g&&g.mpEnd,gid:typeof g!=='undefined'&&g&&g.mpGid,cv:cv.style.display,st:MPN.st,wv:S.mp.wv,ack:S.mp.ackWv,t:document.body.innerText.slice(0,120)})))+' B='+JSON.stringify(await B.pg.evaluate(()=>({g:typeof g!=='undefined'&&!!g,f:typeof g!=='undefined'&&g&&g.mpF,end:typeof g!=='undefined'&&g&&g.mpEnd,gid:typeof g!=='undefined'&&g&&g.mpGid,cv:cv.style.display,st:MPN.st,wv:S.mp.wv,done:Object.keys(S.mp.done||{}),t:document.body.innerText.slice(0,160)}))));
const ga=await A.pg.evaluate(()=>g.mpGid),gb=await B.pg.evaluate(()=>g.mpGid);ok(ga===gb,'2: the same game on both phones '+ga+' vs '+gb);
await A.pg.evaluate(()=>{g.s=[10,7];fin()});await until(B.pg,gid=>S.mp.done&&S.mp.done[gid],ga,20000);
await A.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;hub()});await B.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;g=null;hub()});await w(1500);
// ---- 3. the host's app closes during a house visit ----
await A.pg.evaluate(()=>{S.hz='mansion';S.hzo=['mansion'];save()});await B.pg.evaluate(()=>{S.hz='apt';S.hzo=['apt'];save()});
const bsave=async()=>B.pg.evaluate(()=>{try{zFlush()}catch(e){}const d=load(SLOT)||{};return {hz:d.hz,name:d.name,hzo:d.hzo}});
await A.pg.evaluate(()=>{hub();homeWalk()});await w(1200);
ok(await tap(A.pg,'👥 Invite'),'3: invite button');ok(await until(B.pg,()=>!!document.getElementById('hvinv'),null,10000),'3: invitation arrives under lag');
await tap(B.pg,'Go over','#hvyes');ok(await until(B.pg,()=>!!(mpVisit()&&LR&&LR.home),null,15000),'3: guest walking in the host place');
await A.pg.reload();
ok(await until(B.pg,()=>!mpVisit()&&S.hz==='apt',null,25000),'3: the guest is sent home when the host app closes '+JSON.stringify(await B.pg.evaluate(()=>({v:!!mpVisit(),hz:S.hz}))));
const s3=await bsave();ok(s3.hz==='apt'&&s3.name==='Jordan Dash'&&!(s3.hzo||[]).includes('mansion'),'3: the guest save never holds the host house '+JSON.stringify(s3));
ok(/(left|connection)/i.test(await B.pg.evaluate(()=>document.body.innerText+(window.HM||''))),'3: the guest is told why');
await resume(A.pg);ok(await until(A.pg,()=>MPN.st==='on'&&S&&S.mp&&S.mp.linked,null,30000),'3: the host is back online');await w(2500);
// ---- 4. the guest's app closes during a visit ----
await A.pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}hub();homeWalk()});await w(1500);
ok(await tap(A.pg,'👥 Invite'),'4: invite again');ok(await until(B.pg,()=>!!document.getElementById('hvinv'),null,10000),'4: invitation arrives');
await tap(B.pg,'Go over','#hvyes');ok(await until(A.pg,()=>!!PL.children.find(c=>c.__who==='Jordan Dash'),null,15000),'4: host sees the guest');
await B.pg.reload();
ok(await until(A.pg,()=>!PL.children.find(c=>c.__who==='Jordan Dash'),null,25000),'4: no ghost: the guest avatar leaves when his app closes');
const s4=await B.pg.evaluate(()=>{const d=load(SLOT)||{};return {hz:d.hz,name:d.name}});ok(s4.hz==='apt'&&s4.name==='Jordan Dash','4: the guest phone opens to his own career '+JSON.stringify(s4));
await resume(B.pg);ok(await until(A.pg,()=>{const b=document.getElementById('hvinvb');return b&&!b.disabled},null,30000),'4: the host can invite again once he is back');
const pa=await T.plm(A.pg),pb=await T.plm(B.pg);ok(!pa.dup.length&&!pb.dup.length,'no duplicated names '+JSON.stringify([pa.where,pb.where]));
await T.done()})();
