// PLM 2026-12-19: a brand-new career must come back from its first reload with every player's name unchanged.
// (nmMig, a one-time pass for very old saves, used to rename a few generated players the first time a new career was reopened.)
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg}=await H.open({file:process.env.F});
const out=await pg.evaluate(async(N)=>{const o={hs:[],ex:[]};const T_=(f)=>{try{return f()}catch(e){return null}};
 const names=s=>{const m={};for(const k in (s&&s.ro)||{})if(Array.isArray(s.ro[k]))s.ro[k].forEach((x,i)=>{if(x&&x.n)m[k+'#'+i]=x.n+'|'+(x.pos||'')+'|'+x.ovr});return m};
 const cmp=(a,b)=>{const d=[];for(const k in a)if(b[k]!==undefined&&b[k]!==a[k])d.push(k+' '+a[k]+' -> '+b[k]);return d};
 const lost=(a,b)=>{const B=new Set(Object.values(b));const where={};for(const k in b)where[b[k]]=k;return Object.keys(a).filter(k=>!B.has(a[k])).map(k=>k+' '+a[k]+' GONE')};
 const moved=(a,b)=>{const where={};for(const k in b)where[b[k]]=k;return Object.keys(a).filter(k=>b[k]!==a[k]&&where[a[k]]).map(k=>a[k]+' '+k+'->'+where[a[k]])};
 const reload=()=>{save();zFlush();LASTJ='';return load(SLOT)};
 const set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=v};
 const fresh=(n)=>{T_(()=>newC());set('nm',n);set('nu','8');set('ht','Dallas');T_(()=>start());for(let i=0;i<((S&&S.T)||[]).length;i++)T_(()=>rost('h.'+i))};
 // HS: N brand-new careers, each saved and reopened once
 for(let r=0;r<N;r++){fresh('Name Keeper '+r);if(!S||!S.seed){o.hs.push(-1);continue}
  const A=names(S),L=reload(),NB=names(L),d=cmp(A,NB);o.hs.push(d.length);o.ex.push(...d.slice(0,2));(o.gone=o.gone||[]).push(...lost(A,NB).slice(0,3));(o.mv=o.mv||[]).push(...moved(A,NB).slice(0,3));o.hsPlayers=Object.keys(A).length;S=L}
 // college: the last career goes to college, saved and reopened
 T_(()=>jumpCol());T_(()=>{const P=colPick();enroll(P&&P.length?P[0].n:undefined)});
 for(let i=0;i<(S.T||[]).length;i++)T_(()=>rost('h.'+i));
 let A=names(S),L=reload();o.colStage=L&&L.stage;o.colPlayers=Object.keys(A).length;const dc=cmp(A,names(L));o.col=dc.length;o.ex.push(...dc.slice(0,2));
 S=L;A=names(S);L=reload();o.again=cmp(A,names(L)).length;
 o.A_hsKept=o.hsPlayers>500&&o.hs.every(n=>n===0);
 o.B_colKept=o.colStage==='col'&&o.colPlayers>1000&&o.col===0;
 o.C_stable=o.again===0;o.ex=o.ex.slice(0,6);return o},+(process.env.REPS||8));
console.log(JSON.stringify(out,null,1));console.log(out.A_hsKept&&out.B_colKept&&out.C_stable?'NMV OK':'NMV FAIL');await b.close()})();
