// Shared setup for the Duo glitch tests (2026-12-06): two browsers, a local PeerServer, two linked careers (QB=Tyler on A, RB=Jordan on B).
const H=require('./h.js');
exports.w=ms=>new Promise(r=>setTimeout(r,ms));const w=exports.w;
exports.setup=async(name)=>{const port=9100+Math.floor(Math.random()*800);const {PeerServer}=require('/home/claude/mpnet/node_modules/peer');const srv=PeerServer({port,path:'/fm',host:'127.0.0.1'});
const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const cfg=async pg=>pg.evaluate(p=>{window.MPCFG={host:'127.0.0.1',port:p,path:'/fm',secure:false,ice:[]};window.alert=()=>{};window.confirm=()=>true},port);
const open=async()=>{const o=await H.open({file:process.env.F,w:390,h:844,pass:['http://127.0.0.1:'+port,'ws://127.0.0.1:'+port]});await cfg(o.pg);return o};
const A=await open(),B=await open();
const tap=async(pg,txt,sel)=>{for(let k=0;k<40;k++){const q=await pg.evaluate((txt,sel)=>{const L=[...document.querySelectorAll(sel||'button')].filter(x=>x.offsetParent!==null&&!x.disabled&&(typeof txt==='string'?x.textContent.includes(txt):new RegExp(txt.src).test(x.textContent)));const e=L[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {x:r.left+r.width/2,y:r.top+r.height/2,hit:t===e||e.contains(t)}},typeof txt==='string'?txt:{src:txt.source},sel);
  if(q&&q.hit){await pg.mouse.click(q.x,q.y);await w(350);return true}await w(250)}F.push('could not tap "'+txt+'"');return false};
const type=async(pg,sel,v)=>{await pg.evaluate(sel=>{const e=document.querySelector(sel);e.value='';e.focus()},sel);await pg.click(sel);await pg.keyboard.type(v);await w(150)};
const until=async(pg,fn,arg,ms=20000)=>{const t0=Date.now();while(Date.now()-t0<ms){try{if(await pg.evaluate(fn,arg))return true}catch(e){}await w(200)}return false};
const done=async()=>{const pe=[...A.errs,...B.errs].filter(e=>!/peer|WebRTC|Could not connect|ICE|ERR_FAILED|Lost connection|disconnect|net::/i.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
 console.log(JSON.stringify({F},null,1));console.log(F.length?'FAIL '+name:'PASS '+name);try{await A.b.close();await B.b.close()}catch(e){}try{srv.close()}catch(e){}process.exit(F.length?1:0)};
const bail=async m=>{F.push(m);await done()};
// lobby → linked careers
const link=async()=>{
 await A.pg.evaluate(()=>{localStorage.clear();S=null;localStorage.setItem('fm_mpme',JSON.stringify({id:'uhost',name:'Tyler'}));menu();mpHostMode('duo',1)});
 if(!await until(A.pg,()=>/Online/.test((document.getElementById('mpst')||{}).textContent||'')))await bail('host never online');
 const code=await A.pg.evaluate(()=>document.getElementById('mpcode').textContent);
 await B.pg.evaluate(c=>{localStorage.clear();S=null;localStorage.setItem('fm_mpme',JSON.stringify({id:'uguest',name:'Jordan'}));menu();mpJoin(c)},code);
 if(!await until(B.pg,()=>/invited you/.test(document.body.innerText)))await bail('no invite');await tap(B.pg,'Accept');
 await until(A.pg,()=>/Accepted/.test(document.body.innerText));await tap(A.pg,'🏈 QB','.mpchip');await w(300);await tap(B.pg,'🏃 RB','.mpchip');await w(500);
 const create=async(pg,nm)=>{await tap(pg,/Create your/);await type(pg,'#nm',nm);for(let k=0;k<6;k++){if(await pg.evaluate(()=>!!document.querySelector('.mpv')))break;await tap(pg,'Start career')}};
 await create(A.pg,'Tyler Gunn');await create(B.pg,'Jordan Dash');
 await until(A.pg,()=>{const l=mpL();return l.guest&&l.guest.pl});await tap(A.pg,'Ready','#mpready');await tap(B.pg,'Ready','#mpready');
 if(!await until(A.pg,()=>{const b=document.getElementById('mpstart');return b&&!b.disabled}))await bail('start never unlocked');
 await tap(A.pg,'Start career','#mpstart');
 if(!await until(B.pg,()=>S&&S.mp&&S.mp.linked,null,25000))await bail('RB device never linked');
 // random drug tests / crime events would stop a player's Play at a screen a real player taps through; these tests are about the link, so crime is off
 for(const pg of [A.pg,B.pg])await pg.evaluate(()=>{try{S.noCrime=1;save()}catch(e){}});
 return {code,sid:await A.pg.evaluate(()=>S.mp.sid)}};
// both onto the field; QB device runs turbo
const kick=async()=>{await B.pg.evaluate(()=>{try{play()}catch(e){}});await A.pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}play()});
 for(let k=0;k<20;k++){const st=await A.pg.evaluate(()=>!!(typeof g!=='undefined'&&g&&g.mpA&&!g.mpEnd));if(st)break;await A.pg.evaluate(()=>{const V=[...document.querySelectorAll('button')].filter(x=>{if(!x.offsetParent||x.disabled||/Sim|Skip|Back|Quit|Abandon|Delete/i.test(x.textContent))return false;const r=x.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));const t=document.elementFromPoint(cx,cy);return t===x||x.contains(t)});const b=V.find(x=>/Play game|Kick ?off|Resume|Take the field|Start game|Let.?s go/i.test(x.textContent))||V.find(x=>/Player menu/i.test(x.textContent))||V.find(x=>/^Play|Go to|Field|Got it|OK\b|Continue|Next|Done|Close|Start/i.test(x.textContent.trim()));if(b)b.click()});await w(400)}
 const r=await until(B.pg,()=>typeof g!=='undefined'&&g&&g.mpF&&cv.style.display==='block',null,15000);
 if(!r){const sa=await A.pg.evaluate(()=>({a:typeof g!=='undefined'&&!!g&&!!g.mpA,end:typeof g!=='undefined'&&g&&g.mpEnd,gid:typeof g!=='undefined'&&g&&g.mpGid,cv:cv.style.display,st:MPN.st,wv:S.mp.wv,ack:S.mp.ackWv,pt:!!S.mp.pt,t:document.body.innerText.slice(0,160)}));
  const sb=await B.pg.evaluate(()=>({f:typeof g!=='undefined'&&!!g&&!!g.mpF,gid:typeof g!=='undefined'&&g&&g.mpGid,cv:cv.style.display,st:MPN.st,wv:S.mp.wv,linked:S.mp.linked,done:Object.keys(S.mp.done||{}),stage:S.stage,t:document.body.innerText.slice(0,160)}));
  F.push('kick diag A='+JSON.stringify(sa)+' B='+JSON.stringify(sb))}
 return r};
const turbo=async(on=1)=>A.pg.evaluate(on=>{clearInterval(window.__turbo);if(!on)return;window.__turbo=setInterval(()=>{try{if(!g||cv.style.display!=='block'||g.paused||g.mpEnd)return;const dt=.033;preTick(dt);inp=(kb.x||kb.y)?kb:joy||{x:0,y:0};if(g.ft>0)g.ft-=dt;if(g.ph=='live')upd(dt);else if(g.ph=='watch')wTick(dt);else if(g.ph=='kick')kTick(dt);else if(g.ph=='kneel')knTick(dt);else if(g.ph=='fum')fumTick(dt);else if(g.ph=='dead'){g.dt-=dt;if(g.dt<=0)after()}}catch(e){console.warn('turbo',e)}},16)},on);
// PLM snapshot: every name in the world, counted
const plm=pg=>pg.evaluate(()=>{const c={};const add=n=>{if(n)c[n]=(c[n]||0)+1};try{for(const k in S.ro)(S.ro[k]||[]).forEach(p=>add(p&&p.n))}catch(e){}try{(S.fa||[]).forEach(p=>add(p&&p.n))}catch(e){}const dup=Object.keys(c).filter(n=>c[n]>1);const where={};dup.slice(0,3).forEach(n=>{where[n]=[];try{for(const k in S.ro)(S.ro[k]||[]).forEach((p,i)=>{if(p&&p.n===n)where[n].push(k+'#'+i+':'+(p.pos||p.p||'')+':'+(p.ovr||'')+(p.me?':me':'')+(p.mpSt?':standin':''))})}catch(e){}try{(S.fa||[]).forEach((p,i)=>{if(p&&p.n===n)where[n].push('fa#'+i)})}catch(e){}});return {n:Object.keys(c).length,dup,where,me:S.name}});
return {A,B,F,ok,tap,type,until,done,bail,link,kick,turbo,cfg,plm,port,srv,w}};
