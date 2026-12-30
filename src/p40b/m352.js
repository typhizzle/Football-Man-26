// ===== ❤️ A NEW NAME IS NOT A RETIREMENT (player lives, 2026-12-30) =====
// In a brand new career a made-up high schooler can roll the exact name of one of Tyler's stars. The game renames the kid (right), but the
// register of everyone (s.allp, kept by name) then missed the old name and wrote "retired: left the league" under it, so the REAL star with
// that name (Jah Sawyer, Jacob Jackson, Joseph Shiesty ...) was treated as retired: an undrafted rookie took his spot the first time the
// career was reopened. About 16 stars in 27 new careers. Now the register follows the man to his new name.
// The old name rides on the player himself (x.on0) until the register has read it, so it works on any career object and survives a save.
(()=>{const mark=(x,o)=>{if(x&&o&&x.n!==o&&!x.on0)x.on0=o};window.plRenamed=mark;
 const _n=window.nmSwap;window.nmSwap=function(x){const o=x&&x.n,r=_n.apply(this,arguments);try{mark(x,o)}catch(e){}return r};
 const _l=window.laFix;window.laFix=function(s){const k=((s&&s.laLog)||[]).length,r=_l.apply(this,arguments);try{const N=new Map(((s&&s.laLog)||[]).slice(k).map(q=>[q.now,q.was]));if(N.size)for(const t in s.ro)(Array.isArray(s.ro[t])?s.ro[t]:[]).forEach(x=>{if(x&&N.has(x.n))mark(x,N.get(x.n))})}catch(e){}return r};
 const _w=window.plWhere;window.plWhere=function(s){const m=_w.apply(this,arguments);try{for(const n in m){const x=m[n].ref;if(!x||!x.on0)continue;const o=x.on0,q=s.allp&&s.allp[o];delete x.on0;if(!q||m[o])continue;   // somebody else really has that name: his entry stays
   if(!s.allp[n])s.allp[n]=q;delete s.allp[o]}}catch(e){}return m}})();
