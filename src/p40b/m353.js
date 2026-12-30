// ===== 🗓️ A FINISHED GAME BELONGS TO WHO PLAYED IT (player lives, 2026-12-30) =====
// Box scores of CPU games are rebuilt from the roster whenever they are needed. They used TODAY'S roster, so a man who was cut, signed,
// benched or moved mid-season lost the games he had already played: Eric Rodney's 9 games (1,785 yards) went to Mason Reindeer, and a
// backup who had filled in lost his yards to a quarterback signed weeks later. Now every mid-season roster change of the season is
// remembered (S.mvw: week, team, slot, who was there) and a game is always built with the roster of ITS week.
(()=>{
let BASE=null,BS=null,BK='';const on=()=>!!(S&&S.stage==='pro'&&S.T&&S.ro&&typeof grK==='function'),wk=()=>(S.wk||0);
const slim=x=>{const o={};for(const k in x)if(!['h','cs','tm','aw','gsH','tx','ap','inj'].includes(k))o[k]=x[k];return JSON.parse(JSON.stringify(o))};
const log=()=>{const k=grK();if(!S.mvw||S.mvw.k!==k)S.mvw={k,r:[],s:{}};return S.mvw};
const snap=()=>{BASE=[];for(let t=0;t<S.T.length;t++){const L=S.ro['h.'+t];BASE[t]=Array.isArray(L)?L.map(x=>x?[x,x.n]:null):null}BS=S;BK=grK()};
window.mvCheck=function(){try{if(!on()){BASE=null;return}if(!BASE||BS!==S||BK!==grK()||wk()<1)return snap();let ch=0;
 for(let t=0;t<S.T.length;t++){const L=S.ro['h.'+t],B=BASE[t];if(!Array.isArray(L)||!B)continue;const m=Math.max(L.length,B.length);
  for(let i=0;i<m;i++){const o=B[i],x=L[i];if(o?(x&&(x===o[0]||x.n===o[1])):!x)continue;if(o&&x&&x.on0===o[1])continue;if(t===0&&i===0)continue;
   ch=1;const M=log();M.r.push([wk(),t,i,o?o[1]:0]);if(o&&!L.some(y=>y&&(y===o[0]||y.n===o[1]))){M.s[t+'|'+o[1]]=slim(o[0]);M.s[t+'|'+o[1]].n=o[1]}}}
 if(ch)snap()}catch(e){console.warn('mvCheck',e)}};
// the roster of team ti as it was in week w (null = nothing changed since)
window.mvView=function(ti,w){try{const M=S&&S.mvw;if(!M||w==null||!on()||M.k!==grK())return null;const R=M.r.filter(r=>r[1]===ti&&r[0]>w);if(!R.length)return null;const L=S.ro['h.'+ti];if(!Array.isArray(L))return null;
 const V=L.slice();for(let j=R.length-1;j>=0;j--){const [,,i,n]=R[j];V[i]=n?(L.find(y=>y&&y.n===n)||M.s[ti+'|'+n]||null):null}while(V.length&&!V[V.length-1])V.pop();return V}catch(e){return null}};
let VW=null;const _r=rost;rost=function(a){if(VW&&a===VW.a)return VW.L;return _r.apply(this,arguments)};window.rost=rost;
const _b=bxSide;bxSide=function(ti){const L=typeof BXW!=='undefined'&&BXW!=null&&!(VW&&VW.a==='h.'+ti)?mvView(ti,BXW):null;if(!L)return _b.apply(this,arguments);const o=VW;VW={a:'h.'+ti,L};try{return _b.apply(this,arguments)}finally{VW=o}};window.bxSide=bxSide;
// check before and after every week, on every hub and before every save
const wrap=(n,f)=>{const w=function(){mvCheck();try{return f.apply(this,arguments)}finally{mvCheck()}};window[n]=w;return w};
pWeek=wrap('pWeek',pWeek);hub=wrap('hub',hub);seasonEnd=wrap('seasonEnd',seasonEnd);
{const _s=save;save=function(){mvCheck();return _s.apply(this,arguments)};window.save=save}
// his season line adds up his games from every team he played for
{const _a=szArchiveV;szArchiveV=function(ti,x,g){try{const M=S&&S.mvw;if(x&&M&&M.k===grK()&&M.r.some(r=>r[3]===x.n)&&S.T){const z={};let any=0;for(let j=0;j<S.T.length;j++){const o=szOne(j,x.n);if(!o)continue;any=1;for(const k in o)if(typeof o[k]==='number')z[k]=(z[k]||0)+o[k]}
 const K={q:['py','ptd','pint','pc','ry','rtd'],r:['ry','rtd','recy','rectd'],w:['recy','rectd'],d:['sck'],b:['intc','tkl']}[g];if(any&&K)return K.map(k=>z[k]||0)}}catch(e){}return _a.apply(this,arguments)};window.szArchiveV=szArchiveV}
// a man without a team when the season ends still played it: his line goes on his card too (the game only wrote lines for the 32 rosters)
{const _e=seasonEnd;seasonEnd=function(){const d0=S&&S.sled,r=_e.apply(this,arguments);try{const M=S&&S.mvw;if(on()&&S.sled===S.py&&d0!==S.py&&M&&M.k===grK()){const Y=yrN(),onT=new Set();S.T.forEach((t,i)=>(S.ro['h.'+i]||[]).forEach(x=>x&&onT.add(x.n)));
 for(let j=M.r.length-1;j>=0;j--){const n=M.r[j][3],t=M.r[j][1];if(!n||onT.has(n)||!M.s[t+'|'+n])continue;onT.add(n);const x=(S.ro.fa||[]).find(y=>y&&y.n===n);if(!x||(x.h||[]).some(h=>h[0]===Y))continue;const g=SG(x.pos);if(!g||!S.T.some((q,k)=>{const o=szOne(k,n);return o&&o.g>0}))continue;
  const v=szArchiveV(t,x,g);if(!v)continue;const pi=pIdx(S.T[t]);x.h=x.h||[];x.h.push([Y,pi,...v]);csAdd(x,g,v);tmAdd(x,pi);x.ny=Math.max(x.ny||0,x.h.length)}}}catch(e){console.warn('faLine',e)}return r};window.seasonEnd=seasonEnd}
})();
