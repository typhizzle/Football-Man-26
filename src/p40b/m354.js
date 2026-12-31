// ===================== A RUNNING BACK'S SIMMED GAME NEVER SAVES THE BORROWED RATINGS (player lives, 2026-12-31) =====================
// The sim lends S.q / S.sq to the team's passer. The game was saved and the hub drawn in the middle of that, so closing right after a sim
// brought the career back with flat quarterback ratings. While they are lent out (window._rbHold), saving and drawing use his own.
(()=>{const own=f=>function(){const h=window._rbHold;if(!h||!S||h.S!==S||S.q===h.q)return f.apply(this,arguments);const q=S.q,sq=S.sq,s0=S;S.q=h.q;S.sq=h.sq;
  try{return f.apply(this,arguments)}finally{s0.q=q;s0.sq=sq}};
 try{save=own(save);window.save=save;hub=own(hub);window.hub=hub}catch(e){console.warn('m354',e)}})();
