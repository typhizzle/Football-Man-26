// ONE NAME, ONE PLAYER (2026-12-06, the old rare "same name twice", aud5): about 1 in 30 brand-new leagues held a name twice (a random
// player given the name of a named prospect QB, e.g. Archer Manny, Jameis Dubston, Marshawn Redd). 250 new careers (QB and RB, HS):
// no name twice anywhere, every named prospect keeps his exact name, you keep yours. An EXISTING save that already holds a repeat is
// never touched (nobody who has played is renamed).
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const r=await pg.evaluate(()=>{const bad=[],lostNamed=[];let fixed=0,runs=0;
 for(let k=0;k<250;k++){localStorage.clear();S=null;SLOT=1;newC();try{posPick(k%2?'RB':'QB')}catch(e){}csGo();try{if(LR)lrExit()}catch(e){}try{hub()}catch(e){}runs++;fixed+=S.nmChk||0;
  const c={};for(const t in S.ro)(S.ro[t]||[]).forEach(p=>{if(p&&p.n)(c[p.n]=c[p.n]||[]).push(t)});(S.fa||[]).forEach(p=>{if(p&&p.n)(c[p.n]=c[p.n]||[]).push('fa')});
  const d=Object.keys(c).filter(n=>c[n].length>1);if(d.length)bad.push(k+':'+d.map(n=>n+'@'+c[n].join(',')).join(';'));
  const nps=[];for(const t in S.ro)(S.ro[t]||[]).forEach(p=>{if(p&&p.npx!=null)nps.push(p.n)});(S.npx||[]).forEach(p=>{if(p&&p.n&&/Manny|Dubston|Redd/.test(p.n)&&!p.pro&&!c[p.n]&&nps.length&&!(S.npx||[]).some(q=>q===p))lostNamed.push(p.n)});
  if(!c[S.name])lostNamed.push('ME '+S.name)}
 localStorage.clear();S=null;SLOT=2;newC();posPick('QB');csGo();try{if(LR)lrExit()}catch(e){}hub();const tt=Object.keys(S.ro).filter(t=>t!=='h.0'&&t!=='fa'&&Array.isArray(S.ro[t])&&S.ro[t].length>6);const victim=S.ro[tt[0]][2].n;S.ro[tt[1]][5].n=victim;save();try{zFlush()}catch(e){}
 return {runs,fixed,bad:bad.slice(0,5),nb:bad.length,lostNamed:lostNamed.slice(0,5),victim}});
ok(r.runs===250,'ran '+r.runs);ok(r.nb===0,'a new league held a name twice '+JSON.stringify(r.bad));ok(!r.lostNamed.length,'a named player lost his name '+JSON.stringify(r.lostNamed));
// existing save: reload from storage, open it, the repeat stays
const ex=await pg.evaluate(v=>{S=null;window.__nmPend=0;try{S=load(2)}catch(e){}if(!S)return {err:'no save'};try{hub()}catch(e){}const n=Object.values(S.ro).reduce((a,L)=>a+(Array.isArray(L)?L.filter(p=>p&&p.n===v).length:0),0);return {n,nmNew:!!S.nmNew}},r.victim);
ok(ex.n===2,'an existing save had a player renamed '+JSON.stringify(ex));
// the rare case, forced: a teammate, an opponent and a free man all rolled YOUR name (2026-12-28: a teammate was skipped)
const same=await pg.evaluate(()=>{const o=[];for(const P of ['QB','RB']){localStorage.clear();S=null;SLOT=1;newC();posPick(P);csGo();try{if(LR)lrExit()}catch(e){}hub();const L=rost('h.0'),me=L.findIndex(p=>p&&p.n===S.name),mine=JSON.stringify(L[me]),t2=Object.keys(S.ro).find(t=>t!=='h.0'&&t!=='fa'&&Array.isArray(S.ro[t])&&S.ro[t].length>6);
  const js=[3,7].filter(i=>i!==me&&L[i]&&L[i].npx==null);js.forEach(i=>{L[i].n=S.name;L[i].ovr=99});S.ro[t2][4].n=S.name;delete S.ro[t2][4].npx;nameDedupe();const left=Object.values(S.ro).reduce((a,l)=>a+(Array.isArray(l)?l.filter(p=>p&&p.n===S.name).length:0),0);o.push({P,forced:js.length+1,left,meSame:JSON.stringify(L[me])===mine})}return o});
same.forEach(q=>ok(q.left===1&&q.meSame,'someone else kept your name '+JSON.stringify(q)));
const pe=errs.filter(e=>!/ERR_FAILED/.test(e));ok(!pe.length,'page errors '+pe.slice(0,2));console.log(JSON.stringify({r,same,ex,F}));console.log(F.length?'FAIL uniq1':'PASS uniq1');await b.close();process.exit(F.length?1:0)})();
