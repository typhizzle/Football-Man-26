// ===== 📋 a coach who moves up keeps one true exit line (2026-12-27) =====
// The coaching carousel (m-cmv) already writes "left for the pros" / "moved up from high school" when a coach is hired away. The next
// load then saw a new man in his old job and wrote a second, false "left" line, and marked him out of work while he was coaching his new
// team. His replacement's hire could be written twice the same way. The record of who holds each job is kept exactly as before; only the
// false extra lines are no longer added. Lines already in a save are not touched.
(()=>{try{if(typeof crSync!=='function')return;
window.crSync=function(s,yr){try{const R_=crS(s);if(!R_)return;const now={};crWalk(s,(c,t)=>{if(t&&c&&c.cid)now[c.cid]=1});
 crWalk(s,(c,t,role)=>{const id=crId(c,s,role=='pool'?'free':'active');if(!id||!t)return;
  const L=crLbl(t),key=role+'|'+L,was=R_.tm[key],e=R_.c[id];if(was===id)return;
  if(was&&R_.c[was]){const o=R_.c[was],mv=/^(left for the pros|moved up from high school)$/;
   if(!o.out.some(q=>q[3]===L&&(q[0]===yr||(q[0]===yr-1&&mv.test(q[1])))))o.out.push([yr,o.st==='retired'?'retired':'left',crLv(t),L]);
   if(o.st==='active'&&!now[was])o.st='free'}
  if((was||R_.init)&&!e.hired.some(q=>q[0]===yr&&q[2]===L))e.hired.push([yr,crLv(t),L]);
  R_.tm[key]=id;e.st='active'});
 R_.init=1}catch(e){}}}catch(e){}})();
// ===== 🕐 watched drive: the clock never flicks back when a play ends (2026-12-27) =====
// On the frame a watched play ended, the clock showed the time the play started (up to 40 seconds back) until the next frame.
(()=>{try{const _t=wTick;wTick=function(dt){const r=_t.apply(this,arguments);try{if(typeof W_!=='undefined'&&W_&&W_.ck!=null&&g&&g.watch&&g.ph==='wdead'&&g.clk<W_.ck)g.clk=W_.ck}catch(e){}return r};window.wTick=wTick}catch(e){}})();
