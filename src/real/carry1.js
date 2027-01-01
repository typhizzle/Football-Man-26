// EVERY CAREER SURVIVES AN UPDATE (Tyler 2026-12-11: "even my friends and others ... if they made a career, none of their shit should
// go whatsoever. People are gonna be playing some long ass careers" / "you shouldn't fuck up just cause you have an update").
// Careers are made and played on the version that is LIVE right now (origin/main index.html), in every kind of start, then the SAME
// phone storage is opened by the new build. Every career must come back identical (name, number, stage, season, week, cash, ratings,
// every stat line, history, awards, every player on every roster), keep playing without an error, and survive save + reopen.
const H=require('./h.js'),fs=require('fs'),cp=require('child_process'),path=require('path');
(async()=>{const F=[];const ok=(c,m)=>{if(!c)F.push(m)};const w=ms=>new Promise(r=>setTimeout(r,ms));
const repo=path.resolve(__dirname,'..','..');const OLD=process.env.OLD||'/tmp/carry1_live.html';
if(!process.env.OLD){try{cp.execSync('git -C '+repo+' fetch -q origin main',{stdio:'ignore'})}catch(e){}fs.writeFileSync(OLD,cp.execSync('git -C '+repo+' show origin/main:index.html',{maxBuffer:1<<28}))}
const NEW=process.env.F||'/mnt/user-data/outputs/football-man.html';
const {b,pg,errs}=await H.open({file:OLD});
const prep=()=>pg.evaluate(()=>{if(!window.__E){window.__E=[];addEventListener('error',e=>{__E.push((e.error&&e.error.stack||e.message).slice(0,500)+' || '+window.__st+' slot '+(typeof SLOT!='undefined'?SLOT:'')+' stage '+(S&&S.stage)+' wk '+(S&&S.wk))})}window.alert=()=>{};window.confirm=()=>true;window.prompt=()=>'';try{window.open=()=>null}catch(e){}});
await prep();
// the careers: [slot, how it starts, weeks to play on the live version]
const STEPDEF=()=>pg.evaluate(()=>{window.STEP=function(){window.__st='';const bs=[...document.querySelectorAll('#ui button')].filter(x=>x.offsetParent!==null);
 const sim=bs.find(x=>/^Sim (this )?game|Simulate/i.test(x.textContent.trim()));const main=bs.find(x=>!x.classList.contains('g')&&!/relV|Open/.test((x.getAttribute('onclick')||'')+x.textContent));
 if(main&&/Play game|Play scrimmage|Kick ?off|Resume/i.test(main.textContent)){if(sim){sim.click();return 'sim'}simUser();return 'simUser'}
 if(main){window.__st='main '+main.textContent.trim().slice(0,30)+'@'+main.getAttribute('onclick');main.click();return 'main:'+main.textContent.trim().slice(0,30)}play();return 'play'}});
await STEPDEF();
const PLAN=[[1,'hsQB',9],[2,'hsRB',9],[3,'colQB',7],[4,'proRB',6],[5,'tkPro',6],[6,'tcCol',6],[7,'proQBlong',40]].filter(p=>!process.env.ONLYS||process.env.ONLYS.split(',').includes(String(p[0])));
const made={};
for(const [slot,kind,n] of PLAN){
 const r=await pg.evaluate(async(slot,kind,n)=>{const W_=ms=>new Promise(r=>setTimeout(r,ms));const log=[];
  try{S=null;SLOT=slot;newC();
   const set=(id,v)=>{const e=document.getElementById(id);if(e){e.value=v;try{e.onchange&&e.onchange()}catch(x){}}};
   set('nm',{hsQB:'Carry Hsqb',hsRB:'Carry Hsrb',colQB:'Carry Colqb',proRB:'Carry Prorb',tkPro:'x',tcCol:'x',proQBlong:'Carry Longpro'}[kind]);
   if(/RB/.test(kind)){try{posPick('RB')}catch(e){}}else{try{posPick('QB')}catch(e){}}
   set('nm',{hsQB:'Carry Hsqb',hsRB:'Carry Hsrb',colQB:'Carry Colqb',proRB:'Carry Prorb',tkPro:'x',tcCol:'x',proQBlong:'Carry Longpro'}[kind]);
   if(kind==='colQB')set('cslv','col');if(kind==='proRB'||kind==='proQBlong')set('cslv','pro');
   if(kind==='tkPro'){tkStart();await W_(400);const bt=[...document.querySelectorAll('#ui button')].find(x=>/tkGo/.test(x.getAttribute('onclick')||''));bt.click()}
   else if(kind==='tcCol'){tcStart();await W_(400);const bt=[...document.querySelectorAll('#ui button')].find(x=>/tcGo/.test(x.getAttribute('onclick')||''));bt.click()}
   else csGo();
   await W_(300);try{if(typeof LR!=='undefined'&&LR)lrExit()}catch(e){}try{ovHide()}catch(e){}try{save()}catch(e){}
   // play on: sim each game, take every week forward the way the hub's own button does
   for(let i=0;i<n;i++){const k0=JSON.stringify([S.stage,S.yr,S.cy,S.wk,(S.hist||[]).length]);
    try{STEP()}catch(e){log.push(String(e).slice(0,80))}
    await W_(60);try{if(typeof LR!=='undefined'&&LR)lrExit()}catch(e){}try{ovHide()}catch(e){}try{if(typeof g!=='undefined'&&g&&g.st){try{endGame&&0}catch(e){}}}catch(e){}
    try{hub()}catch(e){}try{ovHide()}catch(e){}
    }
   try{save()}catch(e){}try{if(window.zFlush)zFlush()}catch(e){}
   return {ok:1,name:S.name,stage:S.stage,yr:S.yr,wk:S.wk,g:(S.cs&&S.cs.g)||0,log}}catch(e){return {ok:0,err:String(e.stack||e).slice(0,300),log}}},slot,kind,n);
 made[slot]=r;ok(r.ok,'could not make a '+kind+' career on the live version '+JSON.stringify(r))}
// what each career looks like on the live version
const DIG=`(()=>{const nm=[];const walk=(o,d)=>{if(!o||d>3)return;if(Array.isArray(o)){o.forEach(x=>{if(x&&typeof x==='object'&&typeof x.n==='string')nm.push(x.n);else walk(x,d+1)})}else if(typeof o==='object')for(const k in o)walk(o[k],d+1)};walk(S.ro,0);
 const at={};for(const k in S.ro||{}){const L=S.ro[k];if(Array.isArray(L))L.forEach((x,i)=>{if(x&&x.n)at[k+'#'+i]=x.n})}
 const cnt={};nm.forEach(n=>cnt[n]=(cnt[n]||0)+1);
 return {name:S.name,num:String(S.num),stage:S.stage||'hs',yr:S.yr,cy:S.cy,wk:S.wk,age:S.age,cash:S.cash,earn:S.earn,pos:(S.q&&S.q.rb)?'RB':'QB',
  q:JSON.stringify(S.q),cs:JSON.stringify(S.cs),ss:JSON.stringify(S.ss),cst:JSON.stringify(S.cst||null),hist:JSON.stringify(S.hist||[]),aw:JSON.stringify(S.aw||[]),gs:JSON.stringify(S.gs||[]),
  team:S.T&&S.T[0]&&S.T[0].n,teams:(S.T||[]).map(t=>t.n).join('|'),rec:JSON.stringify(S.T&&S.T[0]&&[S.T[0].w,S.T[0].l]),pop:S.pop,trust:S.trust,
  npx:JSON.stringify((S.npx||[]).map(p=>p.n)),names:cnt,at,own:JSON.stringify(S.own||[])}})()`;
const A={};for(const [slot] of PLAN){A[slot]=await pg.evaluate((slot,DIG)=>{S=null;SLOT=slot;S=load(slot);if(!S)return null;return eval(DIG)},slot,DIG)}
// 2027-01-01 Tyler renamed one man: "Femmifer Allen is now Fin Willie" / "Fim*". He must come back as the same man with the new name; nothing else may differ.
for(const k in A)if(A[k])A[k]=JSON.parse(JSON.stringify(A[k]).split('Femmifer'+' Allen').join('Fim Willie').split('Jaquan'+' Barker').join('JaQuon Barker').split('Christopher McCunn'+'gingham').join('Christopher McCunningham'));
const raw=await pg.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o});
// the update: the same phone opens the new build
const e0=errs.length;await pg.goto('file://'+NEW);await w(1800);await prep();await STEPDEF();
const kept=await pg.evaluate(raw=>{const miss=[];for(const k in raw)if(localStorage.getItem(k)===null)miss.push(k);return miss},raw);
ok(!kept.length,'opening the new build lost stored saves '+kept.join(','));
const B={},B2={};
for(const [slot,kind] of PLAN){if(!A[slot]){F.push(kind+': no career was stored on the live version');continue}
 B[slot]=await pg.evaluate((slot,DIG)=>{S=null;SLOT=slot;S=load(slot);if(!S)return null;return eval(DIG)},slot,DIG);
 if(!B[slot]){F.push(kind+': the new build could not open this career');continue}
 const a=A[slot],bb=B[slot];
 for(const k of Object.keys(a)){if(k==='names'||k==='at')continue;if(JSON.stringify(a[k])!==JSON.stringify(bb[k]))F.push(kind+': '+k+' changed on update: '+String(JSON.stringify(a[k])).slice(0,160)+' -> '+String(JSON.stringify(bb[k])).slice(0,160))}
 const lost=Object.keys(a.names).filter(n=>!bb.names[n]);if(lost.length){F.push(kind+': players gone after the update: '+lost.slice(0,8).map(n=>{const at=Object.keys(a.at).filter(k=>a.at[k]===n);return n+' ['+at.map(k=>k+' is now '+bb.at[k]).join(', ')+']'}).join(', '));try{fs.writeFileSync('/tmp/carry1_lost_'+Date.now()+'.json',JSON.stringify({slot,kind,lost,raw}))}catch(e){}}
 const dup=Object.keys(bb.names).filter(n=>bb.names[n]>(a.names[n]||1));if(dup.length)F.push(kind+': players duplicated by the update: '+dup.slice(0,8).join(', '));
 // the hub opens, the career keeps going, save + reopen gives the same career
 const r=await pg.evaluate(async(slot,DIG)=>{const W_=ms=>new Promise(r=>setTimeout(r,ms));const out={err:[]};try{hub()}catch(e){out.err.push('hub '+String(e).slice(0,120))}await W_(100);try{ovHide()}catch(e){}
  const before=eval(DIG);for(let i=0;i<3;i++){try{STEP()}catch(e){out.err.push('sim '+String(e).slice(0,120))}await W_(60);try{if(typeof LR!=='undefined'&&LR)lrExit()}catch(e){}try{ovHide()}catch(e){}try{hub()}catch(e){out.err.push('hub2 '+String(e).slice(0,120))}try{ovHide()}catch(e){}}
  const after=eval(DIG);try{save()}catch(e){out.err.push('save '+e)}try{if(window.zFlush)zFlush()}catch(e){}
  S=null;S=load(slot);const re=eval(DIG);out.before=before;out.after=after;out.re=re;return out},slot,DIG);
 ok(!r.err.length,kind+': errors playing on in the new build '+r.err.join(' | '));
 if(r.after&&r.re){ok(r.re.name===r.after.name&&r.re.stage===r.after.stage&&r.re.cs===r.after.cs&&r.re.hist===r.after.hist&&r.re.cash===r.after.cash,kind+': save + reopen on the new build did not give the same career '+JSON.stringify([r.after.cs,r.re.cs]).slice(0,200));
  ok(r.after.name===a.name&&String(r.after.num)===a.num&&r.after.pos===a.pos,kind+': who you are changed while playing on '+JSON.stringify([a.name,a.num,a.pos,r.after.name,r.after.num,r.after.pos]));
  const g0=JSON.parse(a.cs||'{}').g||0,g1=JSON.parse(r.after.cs||'{}').g||0;ok(g1>=g0,kind+': career games went backwards '+g0+' -> '+g1)}
 B2[slot]=r.after?{stage:r.after.stage,yr:r.after.yr,wk:r.after.wk}:null}
const pe=errs.slice(e0).filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)console.log('STACKS',JSON.stringify(await pg.evaluate(()=>window.__E||[]),null,1));if(pe.length)F.push('page errors on the new build '+pe.slice(0,4).join(' | '));
console.log(JSON.stringify({made,live:Object.fromEntries(Object.entries(A).map(([k,v])=>[k,v&&{name:v.name,stage:v.stage,yr:v.yr,wk:v.wk,players:Object.keys(v.names).length}])),onward:B2,F},null,1));
console.log(F.length?'FAIL carry1':'PASS carry1');await b.close()})();
