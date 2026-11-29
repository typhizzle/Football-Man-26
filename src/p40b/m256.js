// ===== 🎯 SWIPE PICKS THE MAN IN THE DIRECTION YOU SWIPED (Tyler 2026-11-29: "swipe to throw is just awful") =====
// A swipe used to choose the receiver nearest to where the finger came off. A swipe that ran long (past the man you meant) took
// whoever stood further down the line, and with the short routes now sitting in the flats that happened a lot on short throws.
// Now: a receiver right under your finger still wins first; otherwise it's the receiver closest to the DIRECTION of the swipe
// (angle), with length only breaking near-ties. Measured against the build Tyler rated 91%.
window.swPickCore=function(rx,ry,ox,oy){try{const P=g.pl;if(!P||rx==null)return null;const q=P.qb;const el=(P.wr||[]).filter(w=>w&&!w.out&&(!q||w.y>q.y-4));if(!el.length)return null;
 let hit=null,bd=1e9;el.forEach(w=>{const s=pj(w.x,w.y,1.0);if(!s)return;const d=Math.hypot(s[0]-rx,s[1]-ry),R_=swHitR(w);if(R_>0&&d<R_&&d<bd){bd=d;hit=w}});if(hit){try{const vx=rx-ox,vy=ry-oy,vl=Math.hypot(vx,vy);if(vl>=20){const ux=vx/vl,uy=vy/vl;let thr_=null,ta=1e9;el.forEach(w=>{if(w===hit)return;const s=pj(w.x,w.y,1.0);if(!s||!swOnScr(s))return;const ax=s[0]-ox,ay=s[1]-oy,al=ax*ux+ay*uy;if(al<vl*.2||al>vl*.6)return;const an=Math.atan2(Math.abs(ax*uy-ay*ux),al);if(an<.12&&an<ta){ta=an;thr_=w}});
   if(thr_)return{w:thr_,how:'through',off:ta}}}catch(e){}return{w:hit,how:'box',off:bd}}   /* you swiped straight over a man well before letting go: him, not whoever sits at the end of an overshoot */
 const vx=rx-ox,vy=ry-oy,vl=Math.hypot(vx,vy);if(vl<20)return null;const ux=vx/vl,uy=vy/vl;let best=null,bs=1e9;
 el.forEach(w=>{const s=pj(w.x,w.y,1.0);if(!s||!swOnScr(s))return;const ax=s[0]-ox,ay=s[1]-oy,along=ax*ux+ay*uy;if(along<vl*.30)return;const perp=Math.abs(ax*uy-ay*ux),ang=Math.atan2(perp,along);if(ang>.40)return;
  const sc=ang+.15*Math.min(2,Math.abs(along-vl)/vl);if(sc<bs){bs=sc;best=w}});
 return best?{w:best,how:'ray',off:bs}:null}catch(e){return null}};
