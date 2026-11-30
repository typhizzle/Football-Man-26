// ===== 🎯 SWIPE NEAR THE SIDELINE / BACK OF THE END ZONE (Tyler 2026-11-30, screenshot: Flick view, opp 10, #9 at the back
// corner of the end zone; "I'm obviously swiping the ball right to him. And then it just sails over the end zone.") =====
// The throw-away rule fired whenever the spot you let go over was out of bounds, unless your finger was almost exactly on a man.
// A receiver standing on the sideline makes that spot out of bounds on a normal swipe. Now:
//  - it is NOT a throw-away when a receiver is near where you let go (generous), or stands near that sideline close to that spot;
//  - a pass to a man always lands inside the field: never past the sideline or the end line.
(()=>{const _a=window.swAway;if(typeof _a!='function')return;window.swAway=function(rx,ry){const G=_a.apply(this,arguments);if(!G)return G;try{const P=g.pl,q=P&&P.qb,M=Math.min(W,H);
 const near=(P.wr||[]).filter(w=>w&&!w.out&&w.y>q.y-4).some(w=>{const s=pj(w.x,w.y,1.0);if(!s)return false;const r_=Math.max(typeof swHitR=='function'?swHitR(w)*2.5:0,M*.13);if(Math.hypot(s[0]-rx,s[1]-ry)<r_)return true;
  const side=G[0]<0?w.x<5:w.x>48.3;return side&&Math.abs(w.y-G[1])<8});
 if(near)return null}catch(e){}return G}})();
(()=>{const _d=doThrow;doThrow=function(w,lx,ly){try{if(w&&lx>-1&&lx<54.3){lx=cl(lx,1.2,52.1);if(ly>109.2)ly=109.2}}catch(e){}return _d.call(this,w,lx,ly)}})();
