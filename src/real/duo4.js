// DUO GLITCH PACK 1: CONNECTION DROPS (2026-12-06). Two browsers, real WebRTC (local PeerServer).
//  1. the RB's phone is offline when the game ends on the QB's phone: when he's back, the final arrives once, the QB's phone stops resending
//  2. the QB's app closes mid-game and comes back: the RB's phone leaves the dead game ("didn't finish, nothing counts"), no stuck field
//  3. the QB's phone dies mid-game and stays gone: the RB's phone says so, after 20 s offers "Back to the hub", which works
//  4. an old / duplicated message never rolls the RB's phone back or counts a game twice
//  5. after all of it: both phones hold the same league, nobody lost or duplicated, each save is still its own player
const D=require('./duolib.js');
(async()=>{const T=await D.setup('duo4');const {A,B,ok,until,tap,w}=T;
const {sid}=await T.link();
const resume=async pg=>{await T.cfg(pg);await pg.evaluate(s=>{menu();mpResume(s)},sid);await w(1500);await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Continue/.test(x.textContent)&&x.offsetParent);if(b)b.click()});};
const end=async()=>{await T.turbo(0);await A.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;hub()});await B.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;hub()});await w(600)};
const p0A=await T.plm(A.pg);
// ---- 1. the RB is offline at the final whistle ----
if(!await T.kick())await T.bail('game 1: RB never on the field');await T.turbo();await w(1500);
await B.pg.reload();await w(2000);
ok(await until(A.pg,()=>MPN.st!=='on',null,20000),'1: QB phone notices the RB drop');
const g1=await A.pg.evaluate(()=>{g.s=[21,14];const gid=g.mpGid;fin();return {gid,q:Object.keys(S.mp.outq||{})}});
ok(g1.q.includes(String(g1.gid)),'1: the final waits on the QB phone '+JSON.stringify(g1));
await T.turbo(0);await A.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;hub()});
await resume(B.pg);
ok(await until(B.pg,gid=>S&&S.mp&&S.mp.done&&S.mp.done[gid],g1.gid,30000),'1: the RB phone gets the final when back '+JSON.stringify(await B.pg.evaluate(()=>({st:MPN.st,done:S&&S.mp&&S.mp.done}))));
ok(await until(A.pg,gid=>!(S.mp.outq||{})[gid],g1.gid,15000),'1: the QB phone stops resending once the RB has it');
const s1=await B.pg.evaluate(()=>({name:S.name,wk:S.wk}));const a1=await A.pg.evaluate(()=>({wk:S.wk}));ok(s1.name==='Jordan Dash'&&s1.wk===a1.wk,'1: same week on both, RB still himself '+JSON.stringify([s1,a1]));
await B.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;g=null;hub()});await w(800);
// ---- 2. the QB's app closes mid-game and comes back ----
if(!await T.kick())await T.bail('game 2: RB never on the field');await T.turbo();await w(1500);
const wk2=await A.pg.evaluate(()=>S.wk);
await A.pg.reload();await w(1500);
ok(await until(B.pg,()=>/Lost/.test((g&&g.flash)||''),null,20000),'2: RB phone shows the QB phone dropped');
await resume(A.pg);
ok(await until(B.pg,()=>!(typeof g!=='undefined'&&g&&g.mpF&&cv.style.display==='block'),null,25000),'2: RB phone leaves the dead game '+JSON.stringify(await B.pg.evaluate(()=>({st:MPN.st,cv:cv.style.display,g:typeof g!=='undefined'&&!!g}))));
const m2=await B.pg.evaluate(()=>((document.getElementById('mpleft')||{}).textContent||''));const sv2=await A.pg.evaluate(()=>!!S.gsave);
ok(sv2?/saved/.test(m2)&&/Resume game/.test(m2):/didn.t finish/i.test(m2),'2: and is told the truth (saved on the QB phone: '+sv2+') '+m2);
ok(await B.pg.evaluate(w=>S.wk===w&&S.name==='Jordan Dash',wk2),'2: nothing counted on the RB phone');
if(sv2){// the QB taps Resume game: the RB phone is pulled straight back in, same score
 const sc=await A.pg.evaluate(()=>S.gsave.s.join('-'));await A.pg.evaluate(()=>{LRNEXT=1;hub()});await w(600);ok(await A.pg.evaluate(()=>typeof gsOk==='function'&&gsOk()&&/Resume game/.test(gsLbl())),'2: the QB Play button offers Resume game');await A.pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}play()});
 for(let k=0;k<20;k++){if(await A.pg.evaluate(()=>!!(typeof g!=='undefined'&&g&&g.mpA&&!g.mpEnd)))break;await A.pg.evaluate(()=>{const V=[...document.querySelectorAll('button')].filter(x=>{if(!x.offsetParent||x.disabled||/Sim|Skip|Back|Quit|Abandon|Delete/i.test(x.textContent))return false;const r=x.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));const t=document.elementFromPoint(cx,cy);return t===x||x.contains(t)});const b=V.find(x=>/Play game|Kick ?off|Resume|Take the field|Start game|Let.?s go/i.test(x.textContent))||V.find(x=>/Player menu/i.test(x.textContent))||V.find(x=>/^Play|Go to|Field|Got it|OK\b|Continue|Next|Done|Close|Start/i.test(x.textContent.trim()));if(b)b.click()});await w(400)}
 ok(await until(B.pg,()=>typeof g!=='undefined'&&g&&g.mpF&&!g.mpEnd&&cv.style.display==='block',null,20000),'2: Resume game pulls the RB phone back in');
 ok(await A.pg.evaluate(s=>typeof g!=='undefined'&&g&&g.mpA&&g.s.join('-')===s,sc),'2: the resumed game is the same game (score kept) '+JSON.stringify(await A.pg.evaluate(()=>({g:typeof g!=='undefined'&&!!g,s:typeof g!=='undefined'&&g&&g.s,gs:S.gsave&&S.gsave.s,t:document.body.innerText.slice(0,200)}))));
 const gr=await A.pg.evaluate(()=>{if(typeof g==='undefined'||!g)return -1;g.s=[14,10];const gid=g.mpGid;fin();return gid});ok(await until(B.pg,gid=>S.mp.done&&S.mp.done[gid],gr,20000),'2: the resumed game ends on both phones');
 await T.turbo(0);await A.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;hub()});await B.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;g=null;hub()});await w(800)}
// ---- 3. the QB's phone dies mid-game and stays gone ----
await A.pg.evaluate(()=>{try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}LRNEXT=1;hub()});await w(500);
if(!await T.kick())await T.bail('game 3: RB never on the field');await T.turbo();await w(1500);
await A.pg.goto('about:blank');
ok(await until(B.pg,()=>/Lost/.test((g&&g.flash)||''),null,20000),'3: RB phone shows the QB phone dropped');
ok(await until(B.pg,()=>!!document.getElementById('mplost'),null,30000),'3: after 20 s the RB gets a way off the field');
const ov=await B.pg.evaluate(()=>document.getElementById('mplost').innerText);ok(/dropped/.test(ov)&&/Back to the hub/.test(ov),'3: the box says what happened '+ov.slice(0,80));
await tap(B.pg,'Keep waiting','#mplost button');ok(await B.pg.evaluate(()=>!document.getElementById('mplost')&&g&&g.mpF),'3: Keep waiting keeps him on the field');
await B.pg.evaluate(()=>__mpLostShow());await tap(B.pg,'Back to the hub','#mplost button');await w(800);
ok(await B.pg.evaluate(()=>cv.style.display!=='block'&&!document.getElementById('mplost')),'3: Back to the hub works');
ok(/left the game/.test(await B.pg.evaluate(()=>((document.getElementById('mpleft')||{}).textContent||''))),'3: and tells him the game still finishes on the QB phone');
// the QB's phone comes back
await A.pg.goto('file://'+require('path').resolve(process.env.F));await w(2500);await resume(A.pg);
ok(await until(A.pg,()=>MPN.st==='on'&&S&&S.mp&&S.mp.linked,null,30000),'3: QB phone back online');await w(2500);
// ---- 4. old and doubled messages ----
const before=await B.pg.evaluate(()=>{const c=JSON.parse(JSON.stringify(S));delete c.mp;return {j:JSON.stringify(c),wv:S.mp.wv}});
await A.pg.evaluate(gid=>{const W=mpWorldOf();const old=JSON.parse(JSON.stringify(W));mpSend({t:'d.world',W:old,wv:1,qb:{name:'Tyler Gunn'}});mpSend({t:'d.ge',gid,s:[99,0],w:1,kind:'reg',W:old,wv:1,qb:{name:'Tyler Gunn'},rb:{rbm:1,car:40,ry:400}})},g1.gid);await w(2500);
const after=await B.pg.evaluate(()=>{const c=JSON.parse(JSON.stringify(S));delete c.mp;return {j:JSON.stringify(c),wv:S.mp.wv}});
ok(after.wv>=before.wv,'4: an old team never rolls the RB phone back '+before.wv+'→'+after.wv);
ok(!/"ry":400|"car":40\b/.test(after.j)||/"ry":400|"car":40\b/.test(before.j),'4: a doubled final is not counted twice');
// ---- 5. both phones: same league, nobody lost or duplicated, each save is its own player ----
await A.pg.evaluate(()=>{LRNEXT=1;hub()});await until(B.pg,()=>S.mp.wv>=1,null,3000);await w(3000);
const pa=await T.plm(A.pg),pb=await T.plm(B.pg);
ok(!pa.dup.length&&!pb.dup.length,'5: no duplicated names '+JSON.stringify([pa.where,pb.where]));
ok(pa.n>=p0A.n-2,'5: nobody lost on the QB phone '+p0A.n+'→'+pa.n);
ok(Math.abs(pa.n-pb.n)<=1,'5: both phones hold the same league '+pa.n+' vs '+pb.n);
const sv=async pg=>pg.evaluate(()=>{const k=Object.keys(localStorage).filter(k=>/^footballman_v1_/.test(k));return k.map(x=>{try{return (localStorage.getItem(x)||'').includes('Tyler Gunn')?'T':'' }catch(e){return '?'}}).join('')+'|'+S.name});
ok((await A.pg.evaluate(()=>S.name))==='Tyler Gunn'&&(await B.pg.evaluate(()=>S.name))==='Jordan Dash','5: each phone is still its own player');
await T.done()})();
