// ===== 🧢 DEPTH CHARTS: a backup at every position (two at running back), every team in your league =====
// Tyler 2026-12-05: "do it just like quarterbacks. Make a couple backups for each team for running backs. In fact, I would make sure
// each position has at least one backup, except for kicker and punter."
// Before: high school and college rosters were the 23 starters and a punter; pro rosters had some backups (the league office fills
// position GROUPS), so a team could have one running back behind the starter and no backup guard.
// Now every team in the league you play in carries at least: QB 2 (pro and college keep their own QB rooms), RB 3, WR 4, TE 2,
// LT/LG/C/RG/RT 2 each, DE 3, DT 3, OLB 3, MLB 2, CB 3, S 3. A team short at a spot signs a new man for it, the same way the punters
// came in: a name from your name lists that nobody else has, rated a bit under the starter at that spot (and for the level),
// no made-up past seasons, his own player id, saved with the roster for good. Starting spots never move (backups go at the end).
(()=>{
const NEED={RB:3,WR:4,TE:2,LT:2,LG:2,C:2,RG:2,RT:2,DE:3,DT:3,OLB:3,MLB:2,CB:3,S:3};
const MAXR=53;
window.DEPNEED=NEED;
const lvOf=s=>s.stage==='pro'||s.stage==='draft'?'pro':s.stage==='col'?'col':'hs';
window.depMake=function(s,L,ti,lv,pos,taken,k){const r=rng((((s.seed||1)*313+ti*1009+k*53+(L.length||0)*7))>>>0),M=(typeof myNames==='function'?myNames():new Set());
 let n,g=0;do n=NF[r()*NF.length|0]+' '+NL[r()*NL.length|0];while((M.has(n)||taken.has(n))&&g++<80);taken.add(n);
 const nums=new Set(L.filter(Boolean).map(x=>+x.num)),rg=(typeof NR!=='undefined'&&NR[pos])||[1,99];let num=rg[0]+(r()*(rg[1]-rg[0]+1)|0),q=0;while(nums.has(num)&&q++<60)num=rg[0]+(r()*(rg[1]-rg[0]+1)|0);
 if(nums.has(num)){num=0;while(nums.has(num)&&num<99)num++}
 const st=L.slice(0,23).filter(x=>x&&x.pos===pos).map(x=>x.ovr||0),top=st.length?Math.max(...st):((L[0]&&L[0].ovr)||70);
 const [lo,hi]=lv==='pro'?[55,82]:lv==='col'?[45,76]:[35,68];const ovr=Math.max(lo,Math.min(hi,Math.round(top-4-r()*12)));
 const age=lv==='pro'?22+(r()*10|0):lv==='col'?18+(r()*4|0):14+(r()*4|0);
 return {n,pos,num,ovr,age,pot:Math.min(99,ovr+(r()*12|0)),cls:lv==='pro'?0:1+(r()*4|0),qp:1,qn:1,ny:0,h:[],cs:{},tm:[],aw:{},dep:1,dn:1}};
window.depEnsure=function(s){try{s=s||S;if(!s||!s.ro||window.__depOff)return 0;const lv=lvOf(s);let n=0;let taken=null;
 for(const k in s.ro){if(!/^h\.\d+$/.test(k))continue;const L=s.ro[k];if(!Array.isArray(L)||L.length<23)continue;
  const ti=+k.slice(2),cnt={};L.forEach(x=>{if(x&&x.pos)cnt[x.pos]=(cnt[x.pos]||0)+1});
  const want=Object.assign({},NEED);if(lv==='hs'&&!(k==='h.0'&&s.q&&s.q.rb))want.QB=2;   // college keeps its QB room, the pros their QB backups; a back's own team: RB mode handles the QB
  if(!Object.keys(want).some(p=>(cnt[p]||0)<want[p])||L.filter(Boolean).length>=MAXR)continue;
  if(!taken){taken=new Set();try{const J=JSON.stringify(s),rx=/"n":"((?:[^"\\]|\\.)*)"/g;let m;while((m=rx.exec(J)))taken.add(m[1])}catch(e){}for(const kk in s.ro){const R_=s.ro[kk];if(Array.isArray(R_))R_.forEach(x=>{if(x&&x.n)taken.add(x.n)})}}   // every name anywhere in the world: rosters, free agents, draft classes, retired
  let j=0;for(const pos of Object.keys(want)){while((cnt[pos]||0)<want[pos]&&L.filter(Boolean).length<MAXR){
   const p=depMake(s,L,ti,lv,pos,taken,j++);p.pid='p'+(s.pidN=(s.pidN||0)+1);
   if(L.length<25)while(L.length<25)L.push(null);
   const prev=L[L.length-1];if(prev){['dn','qn','qp'].forEach(f=>{if(prev[f]!==undefined)p[f]=prev[f]});if(prev.pot!=null&&p.pot==null)p.pot=prev.pot}
   L.push(p);cnt[pos]=(cnt[pos]||0)+1;n++}}}
 if(n)s.depN=(s.depN||0)+n;return n}catch(e){return 0}};
(()=>{try{const _m=mig;mig=function(s){const r=_m.apply(this,arguments);try{if(r)depEnsure(r)}catch(e){}return r}}catch(e){}})();
// No two players on a team wear the same number (2026-12-05: on the Chills, Jarsh Fallon came in as the starter wearing his 17 and
// Makai Neal, who had 17, kept it on the bench). Who keeps it: you, then the cover athlete, then starters, then whoever had it first;
// the other one takes the nearest free number for his position.
window.numFix=function(s){try{s=s||S;if(!s||!s.ro)return 0;let n=0;const face=typeof FACE!=='undefined'?FACE:null;
 for(const k in s.ro){if(!/^h\.\d+$/.test(k))continue;const L=s.ro[k];if(!Array.isArray(L))continue;const me=k==='h.0';
  const rank=(x,i)=>(me&&i===0?0:x.n===face?1:i<23?2:3);const by={};L.forEach((x,i)=>{if(!x||x.num==null)return;(by[+x.num]=by[+x.num]||[]).push([x,i])});
  const used=new Set(Object.keys(by).map(Number));
  for(const num in by){const G=by[num];if(G.length<2)continue;G.sort((a,b)=>rank(a[0],a[1])-rank(b[0],b[1])||a[1]-b[1]);
   G.slice(1).forEach(([x])=>{const rg=(typeof NR!=='undefined'&&NR[x.pos])||[1,99],o=+num;let v=null;for(let d=1;d<100&&v==null;d++)for(const c of [o+d,o-d])if(v==null&&c>=rg[0]&&c<=rg[1]&&!used.has(c))v=c;
    if(v==null)for(let c=0;c<=99;c++)if(!used.has(c)){v=c;break}if(v!=null){x.num=v;used.add(v);n++}})}}
 return n}catch(e){return 0}};
(()=>{try{const _h=hub;hub=function(){try{if(S&&S.ro){depEnsure(S);numFix(S)}}catch(e){}return _h.apply(this,arguments)};window.hub=hub}catch(e){}})();
// the other wrappers (the Chills' starter swap etc.) run inside hub; check again after it, so the screen it draws is already right
(()=>{try{const _h=hub;hub=function(){const r=_h.apply(this,arguments);try{if(S&&S.ro&&numFix(S)>0){try{save()}catch(e){}}}catch(e){}return r};window.hub=hub}catch(e){}})();
})();
