// m363 (2027-01-01) "Regenerate" on a roster: the whole team comes back, not just the 23 starters. Before, the 17 backups were gone until the
// career was reopened, and then could come back under other names. Backups you never renamed keep their own name, number and player id.
(()=>{try{window.regenTeam=function(a){const old=(S.ro[a]||[]).slice();delete S.ro[a];rost(a);try{depEnsure();pnEnsure()}catch(e){console.log('m363',e)}const L=S.ro[a]||[],has=new Set();for(const k in S.ro)if(Array.isArray(S.ro[k]))S.ro[k].forEach(x=>x&&x.n&&has.add(x.n));
 const left=old.slice(23).filter(o=>o&&o.n&&!o.ed&&!has.has(o.n)),on=new Set(old.filter(Boolean).map(o=>o.n));
 for(let i=23;i<L.length;i++){const x=L[i];if(!x||on.has(x.n))continue;const j=left.findIndex(o=>o.pos===x.pos);if(j<0)continue;const o=left.splice(j,1)[0];x.n=o.n;if(o.pid)x.pid=o.pid;if(!L.some(y=>y&&y!==x&&y.num===o.num))x.num=o.num}
 save();ro(a)}}catch(e){console.log('m363',e)}})();
