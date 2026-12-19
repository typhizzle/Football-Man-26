// Takeover careers: the seasons before you took him over keep their real champions (2026-12-19).
// A takeover spreads the QB's real rings evenly over his estimated past years ("Pro yr N: Ultra Bowl Champion"),
// so Ricky MaClones' 3 rings landed on 2022, 2023 AND 2024 and the 2024 history said Kansas City instead of the
// real Philadelphia / Jay-Jay Pain. Display only: no save is changed. Your own corrections (S.hOv) and seasons
// you actually played still win.
(()=>{const _c=uChamp;uChamp=function(Y){const r=_c.apply(this,arguments);try{
 if(!r||!S||!S.tk||S.stage!='pro'||!S.tkY||typeof RCH=='undefined')return r;const R=RCH[Y];if(!R)return r;
 const N=(S.py||0)-(yrN()-Y);if(!(N<S.tkY))return r;                       // only seasons before the takeover
 if(S.hOv&&S.hOv[Y])return r;if(Object.values(S.law||{}).some(a=>a&&a.yr==Y&&a.fin))return r;
 if(r.ub===R.ub&&r.sbm===R.sbm)return r;
 const x={...r,ub:R.ub,ru:R.ru,sbm:R.sbm};if(R.mvp!=null)x.mvp=R.mvp;return x}catch(e){}return r}})();
