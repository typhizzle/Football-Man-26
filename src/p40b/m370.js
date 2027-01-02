// m370 (2027-01-02) A MAN WITH A CAREER KEEPS HIS NAME. Tyler: two different men may share a name; nobody is ever renamed, lost or doubled.
// The old offseason clean-up (lgDedup) and the same-team check (rost) gave one of two same-name men a new name, veterans with years of stats
// included, and left his sealed record under the old name. Now only a brand-new man without any career yet can be handed another name, and
// his record goes with him. Everybody else is told apart by his id.
(()=>{try{
 window.hasCar=function(x){try{if(!x||x.pid!=null)return true;if((x.h||[]).length||(x.hx||[]).length||(x.ny|0)>0||(x.tm||[]).filter(Boolean).length>1||x.ed||x.npx!=null||x.dkx||x.al)return true;if(x.cs&&Object.keys(x.cs).length)return true;
  const id=x.pid;if(id==null)return false;const e=S.pc&&S.pc.p&&S.pc.p[id];if(e&&(e.r||[]).length)return true;const q=S.seal&&S.seal[id];return !!(q&&(q.hL||[]).length)}catch(e){return true}};
 lgDedup=function(){const by=new Map();for(const k in S.ro){if(!/^h\.\d+$|^fa$/.test(k))continue;const L=S.ro[k];if(Array.isArray(L))L.forEach(x=>{if(x&&x.n){if(!by.has(x.n))by.set(x.n,[]);by.get(x.n).push(x)}})}
  by.forEach((A,n)=>{if(A.length<2||n==S.name||lgStar(n))return;let keep=A.filter(hasCar).length;A.forEach(x=>{if(hasCar(x))return;if(!keep){keep=1;return}nmSwap(x,[n],'dd')})})};
 const _s=nmSwap;nmSwap=window.nmSwap=function(x,avoid,salt){if(salt==='team'&&hasCar(x))return x.n;return _s.apply(this,arguments)};
 // A NAMED QUARTERBACK IS BUILT ONCE. qbbEns put a brand-new copy of him (starting-list history, no id) on a team whenever he was on no roster at
 // that moment, for example in the middle of being signed; the copy could then take the real man's place, with the stats he really earned.
 // Once he has a record in this career he is never built again: he lives in the league like everybody else.
 let QS=null,QN=-1,QK=null;const known=()=>{const n=(S.pidN||0);if(QK===S&&QN===n&&QS)return QS;const W=new Set();for(const k in S.seal||{}){const e=S.seal[k];if(e&&e.p==='QB')W.add(e.n)}QK=S;QN=n;return QS=W};
 const _q=qbbEns;qbbEns=function(){const sv=[];try{const K=known();if(K.size)QBB.forEach(b=>{if(K.has(b[0])){sv.push([b,b[3]]);b[3]=-99}})}catch(e){}try{return _q.apply(this,arguments)}finally{sv.forEach(([b,v])=>b[3]=v)}};
 // GOOD YOUNG FREE AGENTS GET A TEAM. The pool was cut to 200 by "retiring" the rest, so a 24-year-old rated 83 could be out of football.
 // Before that, a team whose worst bench man at his position is clearly worse signs him on a one-year deal; the bench man goes to the pool.
 window.lgPlace=function(TT,FA){let n=0;try{FA.filter(p=>p&&p.n!==S.name&&(p.age||26)<31&&(p.ovr||0)>=74).sort((a,b)=>lgVal(b)-lgVal(a)).forEach(p=>{let bt=null,bx=null,bv=lgVal(p)-4;
   TT.forEach(T=>T.L.forEach((x,k)=>{if(!x||k<25||lgMe(T,k,x)||lgStar(x.n)||x.npx!=null||x.pal||x.ed||lgGrp(x.pos)!==lgGrp(p.pos))return;const v=lgVal(x);if(v<bv){bv=v;bt=T;bx=x}}));
   if(!bt)return;const fr=p.prev;lgToFA(bt,bx,'rel');FA.splice(FA.indexOf(p),1);lgCtNew(p,1,Math.max(.9,+(lgMkt(p)*.35).toFixed(1)),'fa');lgAdd(bt,p);n++;
   lgTx({t:'sign',n:p.n,pos:p.pos,ovr:p.ovr,age:p.age,from:fr||'FA',to:bt.code,d:'1 yr · $'+p.ct.sal+'M (prove-it deal)',big:lgBig(p)})})}catch(e){console.warn('lgPlace',e)}return n};
 // A STAR ROOKIE TAKES A SPOT, NOT A LIFE. npxIns wrote the rookie over whoever stood there (the backup quarterback, the first back, a receiver) and
 // that man was gone from the league. He moves to the bench of the same team now.
 const _i=npxIns;npxIns=function(a,t,L){const was=S&&S.stage==='pro'&&Array.isArray(L)?L.slice():null;const r=_i.apply(this,arguments);
  try{if(was)was.forEach(o=>{if(!o||L.includes(o)||(o.npx!=null&&L.some(x=>x&&x.npx===o.npx)))return;let z=25;while(L[z])z++;while(L.length<z)L.push(null);L[z]=o})}catch(e){console.warn('m370 npx',e)}return r};
 // THE SAFETY NET USES THE REAL MAN. If a star is still missing, svFix rebuilt him from the starting list as a stranger. When he has a record
 // in this career he gets his own id and his own seasons back.
 const _sv=svFix;svFix=function(){const old=new Set();try{if(S&&S.ro)for(const k in S.ro)if(Array.isArray(S.ro[k]))S.ro[k].forEach(x=>x&&old.add(x))}catch(e){}const r=_sv.apply(this,arguments);
  try{if(r&&S.stage==='pro'&&S.seal){const held=new Set(),nw=[];for(const k in S.ro)if(Array.isArray(S.ro[k]))S.ro[k].forEach(x=>{if(!x)return;if(x.pid)held.add(x.pid);if(!old.has(x)&&x.sv===1&&!x.pid)nw.push(x)});
   nw.forEach(x=>{const ids=Object.keys(S.seal).filter(id=>{const e=S.seal[id];return e&&e.n===x.n&&e.p===x.pos&&!held.has(id)});if(!ids.length)return;
    const id=ids.sort((p,q)=>(S.seal[q].hL||[]).length-(S.seal[p].hL||[]).length)[0],e=S.seal[id],H=(e.hL||[]).map(z=>JSON.parse(z));held.add(id);x.pid=id;
    if(H.length){x.h=H;x.ny=H.length;x.tm=(e.tm||[]).slice();const g=SG(x.pos);x.cs={};if(g)H.forEach(h=>{if(h.length>2)csAdd(x,g,h.slice(2))})}})}}catch(e){console.warn('m370 sv',e)}return r};
 // THE RODNEY STORY COSTS NOBODY HIS CAREER (Coleridge Dawson in an 'existing RB' save). rdRelease wrote Mason Reindeer over the backup quarterback, who
 // was gone from the league. The backup now stays on the bench. If Reindeer already plays somewhere else, the two teams swap the two backups instead
 // of a second Reindeer being made.
 const _rr=rdRelease;rdRelease=window.rdRelease=function(n,code,next){let T=null,was=null;try{T=rdTeam(code);if(T&&T.L.some(x=>x&&x.n===n)){const L=T.L;
   if(next&&!L.some(x=>x&&x.n===next)){let at=null;for(const k in S.ro){if(k===T.key||!Array.isArray(S.ro[k])||!/^(h|p)\.\d+$|^fa$/.test(k))continue;const i=S.ro[k].findIndex(x=>x&&x.n===next&&x.pos==='QB');if(i>=0){at=[S.ro[k],i,k];break}}
    if(at){let j=[24,23,25].find(k=>L[k]&&L[k].pos==='QB'&&L[k].n!==n&&L[k].n!==S.name);if(at[2]==='fa'){const r=at[0].splice(at[1],1)[0];let z=25;while(L[z])z++;while(L.length<z)L.push(null);L[z]=r}else if(j!=null)[L[j],at[0][at[1]]]=[at[0][at[1]],L[j]]}}
   was=L.slice()}}catch(e){console.warn('m370 rr',e)}const r=_rr.apply(this,arguments);
  try{if(was){const L=T.L,FA=S.ro.fa||[];was.forEach(o=>{if(!o||L.includes(o)||FA.includes(o)||o.n===n)return;let z=25;while(L[z])z++;while(L.length<z)L.push(null);L[z]=o})}}catch(e){console.warn('m370 rr2',e)}return r};
}catch(e){console.warn('m370',e)}})();
// the graphics card answers 'any errors?' slowly for every new kind of surface; players never need the answer (half a second on the first new screen)
try{rd.debug.checkShaderErrors=false}catch(e){}
