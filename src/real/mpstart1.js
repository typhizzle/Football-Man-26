// MULTIPLAYER START OPTIONS (Tyler 2026-12-05): "Make sure it has start as pro, or start in college, existing or new, just like qb, same for rb".
// Real taps, two browsers, real WebRTC (local PeerServer). Every multiplayer creator has the single-player choices (high school / college /
// the pros, existing college player, existing pro player) for QB and for RB. A Duo is ONE team, so:
//  C. new college QB + new college RB: the RB's creator is locked to college and to the QB's school; both end on the same school, same schedule
//  P. existing pro QB + existing pro RB from ANOTHER team: the RB is moved to the QB's team; he exists exactly once in both leagues
//     (his old spot goes to a stand-in); his contract says his new team; a message tells him why
//  D. new pro QB + new pro RB: the RB's draft waits for the QB's; then the QB's team drafts him; both on one team
const H=require('./h.js');
(async()=>{const port=9100+Math.floor(Math.random()*800);const {PeerServer}=require('/home/claude/mpnet/node_modules/peer');const srv=PeerServer({port,path:'/fm',host:'127.0.0.1'});
const F=[];const ok=(c,m)=>{if(!c)F.push(m)};const w=ms=>new Promise(r=>setTimeout(r,ms));
const open=async()=>{const o=await H.open({file:process.env.F,w:390,h:844,pass:['http://127.0.0.1:'+port,'ws://127.0.0.1:'+port]});await o.pg.evaluate(p=>{window.MPCFG={host:'127.0.0.1',port:p,path:'/fm',secure:false,ice:[]};window.alert=()=>{};window.confirm=()=>true},port);return o};
const A=await open(),B=await open();
const tap=async(pg,txt,sel,must=true)=>{for(let k=0;k<30;k++){const q=await pg.evaluate((txt,sel)=>{const L=[...document.querySelectorAll(sel||'button')].filter(x=>x.offsetParent!==null&&!x.disabled&&(typeof txt==='string'?x.textContent.includes(txt):new RegExp(txt.src).test(x.textContent)));const e=L[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);return {x,y,hit:t===e||e.contains(t)}},typeof txt==='string'?txt:{src:txt.source},sel);
  if(q&&q.hit){await pg.mouse.click(q.x,q.y);await w(350);return true}await w(250)}if(must)F.push('could not tap "'+txt+'"');return false};
const type=async(pg,sel,v)=>{await pg.evaluate(sel=>{const e=document.querySelector(sel);e.value='';e.focus()},sel);await pg.click(sel);await pg.keyboard.type(v);await w(150)};
const until=async(pg,fn,arg,ms=20000)=>{const t0=Date.now();while(Date.now()-t0<ms){if(await pg.evaluate(fn,arg))return true;await w(200)}return false};
const txt=pg=>pg.evaluate(()=>document.body.innerText);
const busy=async pg=>{for(let i=0;i<80;i++){if(!await pg.evaluate(()=>{const e=document.getElementById('busy');return !!(e&&e.classList.contains('on'))}))return;await w(250)}};
// finish whatever screens the creator shows until we are back in the lobby
const toLobby=async(pg,tag)=>{for(let k=0;k<60;k++){await busy(pg);if(await pg.evaluate(()=>!!document.querySelector('.mpv #mpready, .mpv #mpstart')))return true;
  const did=await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&!x.disabled).find(x=>/^(Start career|Save|Done|Continue|OK|Let's go|Looks good|Keep)/i.test(x.textContent.trim()));if(b){b.click();return b.textContent.trim().slice(0,30)}return ''});if(!did)await w(400);else await w(500)}
 F.push(tag+': never got back to the lobby: '+(await txt(pg)).slice(0,120)+' STATE '+JSON.stringify(await pg.evaluate(()=>{const l=mpL();return {mp:S&&S.mp,st:S&&S.stage,name:S&&S.name,MPCR:window.MPCR,reg:JSON.parse(localStorage.getItem('fm_mp')||'{}'),g:l&&l.guest&&{pl:l.guest.pl,pos:l.guest.pos},net:MPN.st,scr:window.__mpScr}})).slice(0,900));return false};
const cnt=(pg,n)=>pg.evaluate(n=>{let c=0;const sn=new Set();for(const k in S.ro){const R_=S.ro[k];if(!Array.isArray(R_)||sn.has(R_))continue;sn.add(R_);R_.forEach(x=>{if(x&&x.n===n)c++})}return c},n);
const openCr=async pg=>{for(let k=0;k<8;k++){await tap(pg,/Create your/,null,false);await w(600);if(await pg.evaluate(()=>!!document.getElementById('nm')))return true}F.push(CASE+' creator never opened');return false};
let CASE='';process.on('unhandledRejection',async e=>{console.log(JSON.stringify({F,crash:CASE+' '+e.message,A:(await txt(A.pg)).slice(0,400),B:(await txt(B.pg)).slice(0,400)},null,1));console.log('FAIL mpstart1');process.exit(1)});
const lobby=async(mode)=>{await A.pg.evaluate(()=>{try{mpClose()}catch(e){}});await B.pg.evaluate(()=>{try{mpClose()}catch(e){}});await w(600);
 await A.pg.evaluate(()=>{localStorage.clear();S=null;localStorage.setItem('fm_mpme',JSON.stringify({id:'uhost',name:'Tyler'}));menu();mpHostMode('duo',1)});
 if(!await until(A.pg,()=>/Online/.test((document.getElementById('mpst')||{}).textContent||'')))return F.push(CASE+' host never online'),false;
 const code=await A.pg.evaluate(()=>document.getElementById('mpcode').textContent);
 await B.pg.evaluate(c=>{localStorage.clear();S=null;localStorage.setItem('fm_mpme',JSON.stringify({id:'uguest',name:'Jordan'}));menu();mpJoin(c)},code);
 if(!await until(B.pg,()=>/invited you/.test(document.body.innerText)))return F.push(CASE+' no invite'),false;await tap(B.pg,'Accept');
 await until(A.pg,()=>/Accepted/.test(document.body.innerText));await tap(A.pg,'🏈 QB','.mpchip');await w(300);await tap(B.pg,'🏃 RB','.mpchip');await w(500);return true};
const startBoth=async()=>{for(const pg of [A.pg,B.pg])await pg.evaluate(()=>{window.__W=[];const o=console.warn;console.warn=function(){__W.push([...arguments].map(String).join(' ').slice(0,200));return o.apply(this,arguments)};mpOn('msg',m=>__W.push('rx '+m.t))});await until(A.pg,()=>{const l=mpL();return l.guest&&l.guest.pl});await tap(A.pg,'Ready','#mpready');await tap(B.pg,'Ready','#mpready');
 if(!await until(A.pg,()=>{const b=document.getElementById('mpstart');return b&&!b.disabled}))return F.push(CASE+' start never unlocked: '+await A.pg.evaluate(()=>(document.getElementById('mpwhy')||{}).textContent)),false;
 await tap(A.pg,'Start career','#mpstart');return true};
const creatorInfo=pg=>pg.evaluate(()=>({lv:($('#cslv')||{}).value,lvDis:!!($('#cslv')||{}).disabled,col:($('#cscol')||{}).value,colDis:!!($('#cscol')||{}).disabled,
  btn:[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim()),note:($('#mpduolv')||{}).textContent||''}));
// ================= C. college, new + new =================
const ONLY=process.env.CASES||'CPD';
CASE='C';if(ONLY.includes('C')&&await lobby()){
 await openCr(A.pg);let ci=await creatorInfo(A.pg);
 ok(ci.btn.some(b=>/existing pro QB/.test(b))&&ci.btn.some(b=>/existing college QB/.test(b)),'C QB creator must offer existing pro + existing college: '+ci.btn.join(' | '));
 await A.pg.select('#cslv','col');await w(400);const opts=await A.pg.evaluate(()=>[...$('#cscol').options].map(o=>o.value).filter(v=>v!=='rand'));const school=opts[7];await A.pg.select('#cscol',school);
 await type(A.pg,'#nm','Tyler Gunn');await tap(A.pg,'Start career');await toLobby(A.pg,'C QB');
 const qa=await A.pg.evaluate(()=>({st:S.stage,t:S.T[0].n}));ok(qa.st==='col'&&qa.t===school,'C QB starts in college at '+school+': '+JSON.stringify(qa));
 await until(B.pg,()=>{const l=mpL();return l&&l.host&&l.host.pl});
 await openCr(B.pg);ci=await creatorInfo(B.pg);
 ok(ci.lv==='col'&&ci.lvDis,'C RB creator locked to college '+JSON.stringify(ci));ok(ci.col===school&&ci.colDis,'C RB creator locked to the QB school '+JSON.stringify(ci));
 ok(ci.btn.some(b=>/existing college RB/.test(b))&&!ci.btn.some(b=>/existing pro RB/.test(b)),'C RB creator: existing college yes, existing pro no '+ci.btn.join(' | '));
 ok(/Duo: one team/.test(ci.note),'C the RB creator explains the lock');
 await type(B.pg,'#nm','Jordan Dash');await tap(B.pg,'Start career');await toLobby(B.pg,'C RB');
 if(await startBoth()){ok(await until(B.pg,()=>S&&S.mp&&S.mp.linked,null,25000),'C RB never linked');
  const a=await A.pg.evaluate(()=>({t:S.T[0].n,st:S.stage,sch:JSON.stringify(S.csch||S.sch||null).slice(0,300),ro:S.ro['h.0'].slice(0,3).map(x=>x&&x.n)})),b=await B.pg.evaluate(()=>({t:S.T[0].n,st:S.stage,sch:JSON.stringify(S.csch||S.sch||null).slice(0,300),ro:S.ro['h.0'].slice(0,3).map(x=>x&&x.n),all:S.ro['h.0'].map(x=>x&&x.n)}));
  ok(a.t===school&&b.t===school&&b.st==='col','C both at '+school+': '+JSON.stringify([a,b]));ok(a.sch===b.sch,'C same schedule');
  ok(a.ro[0]==='Tyler Gunn'&&a.ro[1]==='Jordan Dash','C QB device roster '+a.ro);ok(b.ro[0]==='Jordan Dash'&&b.all.includes('Tyler Gunn'),'C RB device roster '+b.ro);
  for(const [pg,tg] of [[A.pg,'QB dev'],[B.pg,'RB dev']])for(const n of ['Tyler Gunn','Jordan Dash']){const c=await cnt(pg,n);ok(c===1,'C '+tg+': '+n+' appears '+c+' times')}}}
// ================= P. existing pro QB + existing pro RB on another team =================
CASE='P';if(ONLY.includes('P')&&await lobby()){
 await openCr(A.pg);await tap(A.pg,'existing pro QB');await busy(A.pg);await w(800);
 await tap(A.pg,'Play','[onclick^="tkGo"]');await busy(A.pg);await toLobby(A.pg,'P QB');
 const qa=await A.pg.evaluate(()=>({n:S.name,st:S.stage,t:S.T[0].n}));ok(qa.st==='pro','P QB is a pro '+JSON.stringify(qa));
 await until(B.pg,()=>{const l=mpL();return l&&l.host&&l.host.pl&&l.host.pl.lv==='pro'});
 await openCr(B.pg);let ci=await creatorInfo(B.pg);ok(ci.lv==='pro'&&ci.lvDis,'P RB creator locked to the pros '+JSON.stringify(ci.lv));
 ok(ci.btn.some(b=>/existing pro RB/.test(b))&&!ci.btn.some(b=>/existing college RB/.test(b)),'P RB creator: existing pro yes, college no '+ci.btn.join(' | '));
 await tap(B.pg,'existing pro RB');await busy(B.pg);await w(800);
 // a back NOT on the QB's team
 const pick=await B.pg.evaluate(t=>{const L=rbTkList().filter(e=>e.team!==t);return L[0]},qa.t);
 await tap(B.pg,'Play','[onclick="rbTkGo('+pick.i+','+pick.k+')"]');await busy(B.pg);await toLobby(B.pg,'P RB');
 const rb0=await B.pg.evaluate(()=>({n:S.name,st:S.stage,t:S.T[0].n}));ok(rb0.n===pick.n&&rb0.st==='pro','P RB took over '+pick.n+': '+JSON.stringify(rb0));
 if(await startBoth()){if(!await until(B.pg,()=>S&&S.mp&&S.mp.linked,null,25000))F.push('P RB never linked '+JSON.stringify(await B.pg.evaluate(()=>({mp:S.mp,st:S.stage,w:window.__W||[]})))+' QB '+JSON.stringify(await A.pg.evaluate(()=>({mp:S.mp,st:S.stage,w:window.__W||[]}))));await w(800);
  const b=await B.pg.evaluate(()=>({t:S.T[0].n,ct:S.ct&&S.ct.team,HM:typeof HM==='string'?HM:'',ro:S.ro['h.0'].slice(0,3).map(x=>x&&x.n)}));
  ok(b.t===qa.t,'P RB moved to the QB team '+qa.t+': '+b.t);ok(b.ct===qa.t,'P contract names the new team: '+b.ct);ok(/joined the/.test(b.HM)&&b.HM.includes(qa.n),'P RB is told why he moved: '+b.HM);
  for(const [pg,tg] of [[A.pg,'QB dev'],[B.pg,'RB dev']])for(const n of [qa.n,pick.n]){const c=await cnt(pg,n);ok(c===1,'P '+tg+': '+n+' appears '+c+' times')}
  const a=await A.pg.evaluate(()=>S.ro['h.0'].slice(0,2).map(x=>x&&x.n));ok(a[0]===qa.n&&a[1]===pick.n,'P QB device: '+a)}}
// ================= D. new pro QB + new pro RB: the RB is drafted by the QB's team =================
CASE='D';if(ONLY.includes('D')&&await lobby()){
 await openCr(A.pg);await A.pg.select('#cslv','pro');await w(300);await type(A.pg,'#nm','Tyler Gunn');await tap(A.pg,'Start career');await toLobby(A.pg,'D QB');
 ok(await A.pg.evaluate(()=>S.stage==='draft'),'D QB on draft day');
 await until(B.pg,()=>{const l=mpL();return l&&l.host&&l.host.pl});
 await openCr(B.pg);const ci=await creatorInfo(B.pg);ok(ci.lv==='pro'&&ci.lvDis,'D RB locked to the pros');
 await type(B.pg,'#nm','Jordan Dash');await tap(B.pg,'Start career');await toLobby(B.pg,'D RB');
 if(await startBoth()){await w(1500);
  // the RB device: draft day waits for the QB's draft
  await B.pg.evaluate(()=>hub());await w(500);ok(/Whichever team drafts/.test(await txt(B.pg)),'D RB draft waits for the QB: '+(await txt(B.pg)).slice(0,200));
  // the QB does his draft
  await A.pg.evaluate(()=>{let k=0;while(!S.dr.mine&&S.dr.pk<224&&k++<300)dPick();dnStartPro()});await w(500);await A.pg.evaluate(()=>{try{ovHide()}catch(e){}hub()});
  const qt=await A.pg.evaluate(()=>({st:S.stage,t:S.T[0].n}));ok(qt.st==='pro','D QB is a pro now');
  await until(B.pg,t=>S.mp.pt&&S.mp.pt.stage==='pro',null,10000);
  await tap(B.pg,'Check again');await w(500);ok(!/Whichever team drafts/.test(await txt(B.pg)),'D RB draft opens after the QB drafted');
  const dr=await B.pg.evaluate(()=>{let k=0;while(!S.dr.mine&&S.dr.pk<224&&k++<300)dPick();const m=S.dr.mine;return {ti:m&&m.ti,team:m&&S.pro[m.ti]&&S.pro[m.ti].n,pk:m&&m.pk}});
  ok(dr.team===qt.t,'D the QB team ('+qt.t+') drafts the RB: '+JSON.stringify(dr));
  await B.pg.evaluate(()=>{dnStartPro()});await w(400);await B.pg.evaluate(()=>{try{ovHide()}catch(e){}hub()});
  ok(await until(B.pg,()=>S.mp.linked,null,20000),'D RB linked after his draft '+JSON.stringify(await B.pg.evaluate(()=>({st:S.stage,mp:S.mp&&{l:S.mp.linked,pt:S.mp.pt&&S.mp.pt.stage}}))));
  const b=await B.pg.evaluate(()=>({t:S.T[0].n,st:S.stage,ct:S.ct&&S.ct.team}));ok(b.t===qt.t&&b.st==='pro','D RB on '+qt.t+': '+JSON.stringify(b));
  for(const [pg,tg] of [[A.pg,'QB dev'],[B.pg,'RB dev']])for(const n of ['Tyler Gunn','Jordan Dash']){const c=await cnt(pg,n);ok(c===1,'D '+tg+': '+n+' appears '+c+' times')}}}
const pe=[...A.errs,...B.errs].filter(e=>!/peer|WebRTC|Could not connect|ICE|ERR_FAILED/i.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
console.log(JSON.stringify({F},null,1));console.log(F.length?'FAIL mpstart1':'PASS mpstart1');await A.b.close();await B.b.close();try{srv.close()}catch(e){}process.exit(F.length?1:0)})();
