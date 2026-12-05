// ===== 🏃 RB: KEEP MOVING AFTER THE THROW · BLOCK (Tyler 2026-12-05) =====
// "you can't move once the pass has been made, should be able to block if u can"
// Before: the moment the QB let go of the ball your back stopped answering your stick (and nobody else moved him either), so he froze
// in place, even when the ball was coming to him. Now you keep him the whole play: a pass to you, you go get it (the ball-tracking
// help still works); a pass to someone else, you can run downfield and BLOCK. Run into a defender and you engage him: your strength
// against his decides it. Win and he's stood up for a moment (BLOCK!), lose and you stumble. One try per defender every ~1.2 s.
(()=>{
const _cu=window.rbCU;
window.rbCU=function(P){try{const rb=P&&P.rb;if(rb&&rb.me&&!P.done&&P.car!==rb&&(P.passed||P.air||(P.car&&P.car!==P.qb))){rb.uc=1;return rb}}catch(e){}return _cu.apply(this,arguments)};
try{rbCU=window.rbCU}catch(e){}
window.rbBlockTry=function(c,P,Q){if(!c||!P||P.done||P.car===c||!(P.passed||P.air||(P.car&&P.car!==P.qb)))return;if(c.stum>0||c.kd)return;
 for(const d of P.def){if(!d||d.kd||d.stun>0||(d.rbBk||0)>P.t)continue;if(Math.hypot(d.x-c.x,d.y-c.y)>1.2)continue;d.rbBk=P.t+1.2;
  const p=Math.max(.15,Math.min(.8,.45+((Q.str||60)-(d.str||70))/120+((Q.trk||60)-60)/400));
  if(Math.random()<p){d.stun=.9;d.cd=.9;d.vx=(d.vx||0)*.2;d.vy=(d.vy||0)*.2;const dx=d.x-c.x,dy=d.y-c.y,dd=Math.hypot(dx,dy)||1;d.x+=dx/dd*.6;d.y+=dy/dd*.6;g.flash='BLOCK!';g.ft=.7;try{g.st.blk=(g.st.blk||0)+1}catch(e){}}
  else{c.stum=.35;g.flash='SHED';g.ft=.5}break}};
const _m=window.rbMove;
window.rbMove=function(c,dt){const r=_m.apply(this,arguments);try{if(!r)rbBlockTry(c,g.pl,S.q)}catch(e){}return r};
try{rbMove=window.rbMove}catch(e){}
})();
// ===== Request sub as a running back: the coach talks to his running back, and a running back takes your place =====
// (the shared sub-out rules are unchanged; before this an RB heard "You're my quarterback" and was told the backup QB would finish)
(()=>{try{const _s=subReq;subReq=function(){if(!(S&&S.q&&S.q.rb))return _s.apply(this,arguments);const _t=talk;
 let bk='your backup';try{const L=(S.ro&&S.ro['h.0'])||[];const b=L.slice(1).find(x=>x&&x.pos==='RB'&&x.n!==S.name&&!x.mpH);if(b)bk=b.n}catch(e){}
 talk=function(who,nm,tx){try{tx=String(tx).replace("You're my quarterback","You're my running back");if(S.bu&&S.bu.n)tx=tx.split(S.bu.n).join(bk)}catch(e){}arguments[2]=tx;return _t.apply(this,arguments)};
 try{return _s.apply(this,arguments)}finally{talk=_t}};window.subReq=subReq}catch(e){}})();
