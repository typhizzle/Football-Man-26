// ---------- Starting money for careers that start in college (Tyler 2026-12-13) ----------
// "Running Back – Starting College Money: 5-Star $105,000 · 4-Star $65,000 · 3-Star $25,000 · 2-Star $8,000 · 1-Star $4,000"
// "Quarterback – Starting College Money: 5-Star $300,000 · 4-Star $125,000 · 3-Star $30,000 · 2-Star $9,000 · 1-Star $5,000"
// For the players who skip high school and start in college ("Play as an existing college QB / RB").
// The stars are the Prospect rating picked on the new-career screen. Paid once, only when the takeover goes through.
// Existing careers are never touched: this only runs inside the college takeover of a brand-new career.
(()=>{
 const COLCASH={QB:[0,5000,9000,30000,125000,300000],RB:[0,4000,8000,25000,65000,105000]};
 window.COLCASH=COLCASH;
 const pay=(pos)=>{try{const st=Math.max(1,Math.min(5,Math.round(+S.stars||3)));S.cash=COLCASH[pos][st];S.colCash={pos,st,amt:S.cash}}catch(e){}};
 const _q=window.tcGo;
 if(typeof _q==='function')window.tcGo=function(k){let ok=false;try{ok=!!tcList()[k]}catch(e){}if(ok)pay('QB');return _q.apply(this,arguments)};
 const _r=window.rbTcGo;
 if(typeof _r==='function')window.rbTcGo=function(k){let ok=false;try{const x=rost('h.0')[k];ok=!!x&&k!==0&&x.pos==='RB'}catch(e){}if(ok)pay('RB');return _r.apply(this,arguments)};
})();
