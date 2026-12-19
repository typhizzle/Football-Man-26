// Award ballots: a finalist who has since retired is found in the retired records (full career kept in S.retq),
// so his season line shows instead of only "98 OVR" (aw5, Dec 19).
(()=>{try{if(typeof awFind!=='function')return;const _f=awFind;awFind=function(n){const r=_f.apply(this,arguments);if(r)return r;
 try{const Q=Array.isArray(S.retq)?S.retq:[];for(let k=Q.length-1;k>=0;k--){const s=Q[k]&&Q[k].s;if(s&&s.n===n&&Array.isArray(s.h)&&s.h.length)return {x:s,i:-1}}
  const D=Array.isArray(S.retd)?S.retd:[];for(let k=D.length-1;k>=0;k--){const s=D[k];if(s&&s.n===n&&Array.isArray(s.h)&&s.h.length)return {x:s,i:-1}}}catch(e){}return null}}catch(e){}})();
