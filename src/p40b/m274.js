// ===== 🧬 PLAYER LIVES MATTER: NOBODY IS EVER ON TWO ROSTERS (Tyler 2026-11-17: "the ham luther glitch is something that can never
// happen again ... permanently reinforce to where players don't randomly duplicate themselves"; 2026-12-01 "that's PLM") =====
// Runs every time the game saves and every time a save is loaded, so a duplicate can never be written to a save.
//  • A real player (your QB lists, the named stars) on two rosters: the true one stays (the team the league moved him to, else the
//    longer career). The copy is the man who belonged in that slot: if the player designated for that slot (e.g. Bruce Old, the
//    Waves backup) is missing from the league, the slot gets his name back with the stats it earned. Otherwise it becomes a new,
//    uniquely named player (logged).
//  • An exact copy of a made-up player (same person twice): the second copy becomes a new player with no history.
//  • Two different made-up players who only share a name are two people: left alone. You are never touched.
(()=>{
const isStar=n=>{try{return QBX.some(q=>q[0]===n)||PKS.some(q=>q[2]===n)}catch(e){return false}};
// who belongs in team pi, slot k (by your lists)
function designated(pi,k){try{if(k===0&&QBP[pi])return QBP[pi][0];const b=QBB.find(b=>b[3]===pi&&(k===23||k===24||k===25));if(b&&(k===23||k===24||k===25))return b[0];const p=PKS.find(q=>q[0]===pi&&q[1]===k);if(p)return p[2]}catch(e){}return null}
function ident(x){return JSON.stringify([x.pos,x.age,x.ovr,(x.h||[]).length,(x.h||[])[0]||null,x.pid||x.id||null])}
function rows(x){return (x.h||[]).length+(x.tm||[]).length}
function freshName(have){let n,k=0;do n=uNm(Math.random);while(have.has(n)&&k++<80);have.add(n);return n}
window.plDupFix=function(s){const out=[];try{if(!s||!s.ro)return out;const So=S;S=s;try{
 const where={},have=new Set();for(const key in s.ro){if(!/^h\.\d+$|^fa$/.test(key))continue;const L=s.ro[key];if(!Array.isArray(L))continue;L.forEach((x,i)=>{if(!x||!x.n)return;have.add(x.n);(where[x.n]=where[x.n]||[]).push({key,i,x})})}
 (s.retd||[]).forEach(p=>p&&p.n&&have.add(p.n));
 const isMe=c=>c.x.n===s.name&&((c.key==='h.0'&&c.i===0)||c.x.me);
 for(const n in where){const C=where[n];if(C.length<2)continue;
  const star=isStar(n);
  // same person twice? (same object, or identical record) — or a real player on two rosters
  const groups=[];C.forEach(c=>{const g_=groups.find(g=>g.some(d=>d.x===c.x||ident(d.x)===ident(c.x)));if(g_)g_.push(c);else groups.push([c])});
  const fixList=[];
  if(star){// one true copy of a real player
   let keep=C.find(isMe);
   if(!keep)keep=C.find(c=>c.x.npx!=null);   // the prospect himself is the true one (2026-12-31)
   if(!keep&&s.plSlot)keep=C.find(c=>s.plSlot[c.key+'#'+c.i]===n);   // the slot he was in at the last save
   if(!keep&&s.mv&&s.mv[n]){const pi=s.mv[n][0];keep=C.find(c=>/^h\.\d+$/.test(c.key)&&s.T&&s.T[+c.key.slice(2)]&&pIdx(s.T[+c.key.slice(2)])===pi)}
   if(!keep)keep=C.filter(c=>c.key!=='fa').sort((a,b)=>rows(b.x)-rows(a.x))[0]||C.sort((a,b)=>rows(b.x)-rows(a.x))[0];
   C.forEach(c=>{if(c!==keep)fixList.push(c)})}
  else groups.forEach(g=>{if(g.length<2)return;const keep=g.find(isMe)||g.slice().sort((a,b)=>rows(b.x)-rows(a.x))[0];g.forEach(c=>{if(c!==keep)fixList.push(c)})});
  fixList.forEach(c=>{if(isMe(c))return;const L=s.ro[c.key];
   // a free-agent copy of someone who is on a team: just drop the copy (he is on that team)
   if(c.key==='fa'){const i=L.indexOf(c.x);if(i>=0)L.splice(i,1);out.push(n+': free-agent copy removed (he is on a roster)');return}
   const sameObj=C.some(d=>d!==c&&d.x===c.x);const x=sameObj?JSON.parse(JSON.stringify(c.x)):c.x;if(sameObj)L[c.i]=x;
   let des=null;try{const prev=s.plSlot&&s.plSlot[c.key+'#'+c.i];if(prev&&prev!==n&&!have.has(prev))des=prev}catch(e){}
   if(!des)try{if(/^h\.\d+$/.test(c.key)&&s.T){const pi=pIdx(s.T[+c.key.slice(2)]);const d=designated(pi,c.i);if(d&&d!==n&&!have.has(d))des=d}}catch(e){}
   if(des&&star){x.n=des;have.add(des);if(sameObj){x.h=[];x.cs={};x.aw={};x.tm=[];delete x.pid;delete x.id}out.push(n+' copy on '+c.key+' slot '+c.i+' → back to '+des+(sameObj?'':' (his stats kept)'))}
   else{const nn=freshName(have);x.n=nn;if(!star||sameObj){x.h=[];x.cs={};x.aw={};x.tm=[];delete x.pid;delete x.id}out.push(n+' copy on '+c.key+' slot '+c.i+' → new player '+nn)}});
 }
 // remember which real player is in which slot (so a copy that lands on top of one can be given back his name)
 try{const m={};for(const key in s.ro){if(!/^h\.\d+$/.test(key))continue;const L=s.ro[key];if(Array.isArray(L))L.forEach((x,i)=>{if(x&&x.n&&isStar(x.n))m[key+'#'+i]=x.n})}s.plSlot=m}catch(e){}
 if(out.length){s.dupLog=(s.dupLog||[]).concat(out.map(t=>({t,y:(s.y0||2022)+((s.hist||[]).length)}))).slice(-200)}
 }finally{S=So}}catch(e){console.warn('plDupFix',e)}return out};
// on every load and every save
(()=>{const _m=mig;mig=function(s){s=_m.apply(this,arguments);try{plDupFix(s)}catch(e){}return s};window.mig=mig})();
(()=>{const _s=save;save=function(){try{if(typeof S!=='undefined'&&S&&!(typeof RSEDIT!=='undefined'&&RSEDIT))plDupFix(S)}catch(e){}return _s.apply(this,arguments)};window.save=save})();
})();
