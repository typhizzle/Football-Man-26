// YOU ARE YOU (Tyler 2026-12-05): "why are random jersey names appearing on the back of my jersey that should never happen to make that
// in your gate test for sure" + "It said this person has replaced your spot on the depth chart ... Don't do shit like that."
// Real taps through the new-career screens. Checks, for a pro RB takeover, a college RB takeover, a pro QB takeover, a created career and
// an old save whose jersey already had the wrong name:
//  - the name on your back is your own last name everywhere you are drawn (locker room, house, the field walk)
//  - no message says anybody took / replaced your spot; no save-repair notices on day one
//  - you are the starter; the best other back is next in line (not a free agent dropped into RB1)
//  - you exist once; the man you took over exists once (he is you)
const H=require('./h.js'),fs=require('fs');(async()=>{let {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const tap=async(fn)=>{await pg.evaluate(fn=>{const el=eval(fn);if(el)el.scrollIntoView({block:'nearest'})},fn);await w(600);
 const r=await pg.evaluate(fn=>{const el=eval(fn);if(!el)return {err:'missing'};const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,t=document.elementFromPoint(x,y);return {x,y,cov:t&&t!==el&&!el.contains(t)?(t.id||t.className||t.tagName)+' '+(t.textContent||'').slice(0,30):null}},fn);
 if(r.err)return r;await pg.mouse.click(r.x,r.y);await w(500);return r};
const B=re=>`[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&${re}.test(b.textContent)).pop()`;
const busy=async()=>{for(let i=0;i<80;i++){const on=await pg.evaluate(()=>{const e=document.getElementById('busy');return !!(e&&e.classList.contains('on'))});if(!on)return;await w(250)}};
// checks run inside the page after each career start
const CHECK=async(tag,o)=>{await busy();const r=await pg.evaluate(async(o)=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const f=[];const last=o.plate||String(nmLast(S.name)).toUpperCase();
  try{if(LR)lrExit()}catch(e){}const msg=(typeof HM==='string'?HM:'')+' '+(S.fmsg||'')+' '+ui.innerText;
  if(/(took|taken|takes over|replaced|replaces)[^.]{0,40}(your|old) spot|spot on the depth chart/i.test(msg))f.push('spot message: '+(msg.match(/[^.]*spot[^.]*\./i)||[''])[0]);
  if(o.fresh&&/NYPD University moves|League ages caught up/.test(msg))f.push('save-repair notice on a new career');
  if(!S.jy||S.jy.nm!==last)f.push('saved jersey says '+(S.jy&&S.jy.nm)+', you are '+S.name);
  // everywhere you are drawn
  const seen=[];const _m=mk3;window.mk3=mk3=function(){try{const lb=arguments[3];if(lb&&lb.nm!=null)seen.push(String(lb.nm)+'#'+lb.num)}catch(e){}return _m.apply(this,arguments)};
  const where={};for(const [k,fn] of [['locker',()=>lroom()],['house',()=>homeWalk()]]){seen.length=0;try{fn()}catch(e){f.push(k+' threw '+e.message)}await W(900);where[k]=seen.slice();
   if(!seen.includes(last+'#'+S.num))f.push(k+': no player wearing '+last+' #'+S.num+' (saw '+seen.slice(0,4).join(', ')+')');if(o.stale&&seen.some(s=>s.startsWith(o.stale+'#')))f.push(k+': '+o.stale+' still on a jersey');try{if(LR)lrExit()}catch(e){}try{hmExit&&hmExit()}catch(e){}await W(200)}
  window.mk3=mk3=_m;
  // you are the starter; best other back next
  const L=rost('h.0');if(!L||!L[0]||L[0].n!==S.name)f.push('you are not first on your roster');
  if(o.rb){const k=POSL.indexOf('RB'),a=L[k];const others=L.filter((z,j)=>z&&z.pos==='RB'&&z.n!==S.name);const best=others.reduce((m,z)=>Math.max(m,z.ovr||0),0);if(a&&a.n!==S.name&&(a.ovr||0)<best)f.push('RB1 slot holds '+a.n+' '+a.ovr+' while a '+best+' back sits behind him')}
  // once each
  const cnt=n=>{let c=0;const sn=new Set();for(const k in S.ro){const R_=S.ro[k];if(!Array.isArray(R_)||sn.has(R_))continue;sn.add(R_);R_.forEach(x=>{if(x&&x.n===n)c++})}return c};
  if(cnt(S.name)!==1)f.push('you appear '+cnt(S.name)+' times on rosters');
  hub();return {f,name:S.name,jy:S.jy&&S.jy.nm,where:Object.fromEntries(Object.entries(where).map(([k,v])=>[k,v.slice(0,3)]))}},o);
 r.f.forEach(x=>F.push(tag+': '+x));console.error(tag,JSON.stringify(r).slice(0,300));return r};
const fresh=async(pos)=>{await pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}localStorage.clear();window.confirm=()=>true;window.alert=()=>{};S=null;menuMain()});await w(400);
 let r=await tap(B('/Start a new career/'));ok(!r.cov&&!r.err,'new-career button '+JSON.stringify(r));r=await tap(B('/Single-player career/'));ok(!r.cov&&!r.err,'single-player button '+JSON.stringify(r));r=await tap(`document.querySelector('.posb button[data-v=${pos}]')`);ok(!r.cov&&!r.err,pos+' button '+JSON.stringify(r));
 return pg.evaluate(()=>S&&S.name||($('#nm')||{}).value||'')};
// A. pro RB takeover through the buttons
let stale=await fresh('RB');let r=await tap(B('/existing pro RB/'));ok(!r.cov&&!r.err,'A existing pro RB button '+JSON.stringify(r));await busy();await w(800);
const preName=await pg.evaluate(()=>String(S&&S.name||''));
r=await tap(`[...ui.querySelectorAll('[onclick]')].filter(e=>/rbTkGo/.test(e.getAttribute('onclick')))[5]`);ok(!r.cov&&!r.err,'A pick '+JSON.stringify(r));await busy();await w(800);
await CHECK('A pro RB takeover',{rb:1,fresh:1,stale:String(preName.split(' ').pop()).toUpperCase()});
// B. college RB takeover
stale=await fresh('RB');r=await tap(B('/existing college RB/'));ok(!r.cov&&!r.err,'B existing college RB button '+JSON.stringify(r));await busy();await w(800);
const preB=await pg.evaluate(()=>String(S&&S.name||''));
r=await tap(`[...ui.querySelectorAll('[onclick]')].filter(e=>/rbTcSchool/.test(e.getAttribute('onclick')))[2]`);ok(!r.cov&&!r.err,'B school '+JSON.stringify(r));await busy();await w(800);
r=await tap(`[...ui.querySelectorAll('[onclick]')].filter(e=>/rbTcGo/.test(e.getAttribute('onclick')))[0]`);ok(!r.cov&&!r.err,'B back '+JSON.stringify(r));await busy();await w(800);
await CHECK('B college RB takeover',{rb:1,fresh:1,stale:String(preB.split(' ').pop()).toUpperCase()});
// C. pro QB takeover
await fresh('QB');r=await tap(B('/existing pro QB/'));ok(!r.cov&&!r.err,'C existing pro QB button '+JSON.stringify(r));await busy();await w(800);
r=await tap(`[...ui.querySelectorAll('[onclick]')].filter(e=>/tkGo\\(/.test(e.getAttribute('onclick'))&&!/rbTkGo/.test(e.getAttribute('onclick')))[4]`);ok(!r.cov&&!r.err,'C pick '+JSON.stringify(r));await busy();await w(800);
await CHECK('C pro QB takeover',{fresh:1});
// E. created careers (QB and RB), made with the buttons
for(const pos of ['QB','RB']){await fresh(pos);let q=await tap(B('/^Start career$/'));ok(!q.cov&&!q.err,'E '+pos+' Start career '+JSON.stringify(q));q=await tap(B('/^Start career$/'));ok(!q.cov&&!q.err,'E '+pos+' jersey Start career '+JSON.stringify(q));await busy();await w(800);
 await CHECK('E created '+pos,{fresh:1})}
// F. a name plate you type yourself is yours: kept after creating, after reopening the save, and in the locker room / house
await fresh('QB');{let q=await tap(B('/^Start career$/'));ok(!q.cov&&!q.err,'F Start career '+JSON.stringify(q));
 await pg.evaluate(()=>{const e=document.getElementById('jn');e.focus();e.value='';});await pg.type('#jn','TyPhizzle');q=await tap(B('/^Start career$/'));ok(!q.cov&&!q.err,'F jersey Start career '+JSON.stringify(q));await busy();await w(800);
 await CHECK('F custom name plate',{fresh:1,plate:'TYPHIZZLE'});
 await pg.evaluate(()=>{S=mig(JSON.parse(JSON.stringify(S)));hub()});await CHECK('F custom name plate after reopening',{plate:'TYPHIZZLE'})}
// D. an old save whose jersey already had someone else's name: fixed when it opens
const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
await pg.evaluate(j=>{const s=JSON.parse(j);s.jy=s.jy||{};s.jy.nm='DUBSTON';s.tk=s.name;delete s.jyFor;S=mig(s);save=()=>{};HM='';hub()},j);await w(300);
await CHECK('D old save with a wrong name plate',{stale:'DUBSTON'});
const pe=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
console.log(JSON.stringify(F,null,1));console.log(F.length?'FAIL id1':'PASS id1');await b.close();process.exit(F.length?1:0)})();
