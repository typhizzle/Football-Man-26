// THE RODNEY STORY COSTS NOBODY HIS CAREER (PLM, 2027-01-02): after week 11 of 2026 Pittsburgh releases Eric Rodney and Mason Reindeer starts. Everybody
// who was on a roster before is still on one (or a free agent) afterwards, with the same id, and there is one Reindeer and one Rodney in the league.
const H=require('/home/claude/real/h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});
await pg.evaluate(()=>{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=5;newC();tkStart()});await new Promise(r=>setTimeout(r,1500));
const r=await pg.evaluate(()=>{const o={F:[],runs:[]};rd.render=()=>{};const e=tkList().find(x=>x.n!=='Eric Rodney')||tkList()[0];tkGo(e.i);ovHide();hub();S.T.forEach((t,i)=>rost('h.'+i));save();const base=JSON.stringify(S);
 const men=()=>{const L=[];for(const k in S.ro)if(/^h\.\d+$|^fa$/.test(k))(S.ro[k]||[]).forEach((x,j)=>x&&L.push({x,at:k+'#'+j}));return L};
 for(const mode of ['away','home','none']){S=JSON.parse(base);const T=rdTeam('PIT');if(!T){o.F.push('no PIT');break}const L=T.L;
  // every starting point: Reindeer on another team / already in Pittsburgh / not in this league
  let R=men().find(q=>q.x.n==='Mason Reindeer');if(mode==='away'){if(!R){const q=S.ro['h.3'][24]||S.ro['h.3'][23];q.n='Mason Reindeer'}else if(R.at.startsWith(T.key+'#')){const i=L.indexOf(R.x),M=S.ro[T.key==='h.3'?'h.4':'h.3'];[L[i],M[24]]=[M[24],L[i]]}}
  if(mode==='home'&&!L.some(x=>x&&x.n==='Mason Reindeer')){if(R)R.x.n='Oz Tester';L[24].n='Mason Reindeer'}if(mode==='none'&&R)R.x.n='Oz Tester';
  if(!L.some(x=>x&&x.n==='Eric Rodney')){L[0].n='Eric Rodney'}S.rd26=0;S.wk=12;save();const B=men().filter(q=>q.x.pid).map(q=>[q.x.pid,q.x.n,q.at]);rdGo();save();const A=new Map();men().forEach(q=>{if(q.x.pid){if(A.has(q.x.pid))o.F.push(mode+' twice '+q.x.n);A.set(q.x.pid,q)}});
  const gone=B.filter(q=>!A.has(q[0]));gone.slice(0,4).forEach(q=>o.F.push(mode+' gone '+q[1]+' '+q[2]));B.forEach(q=>{const z=A.get(q[0]);if(z&&z.x.n!==q[1])o.F.push(mode+' renamed '+q[1]+' -> '+z.x.n)});
  for(const n of ['Mason Reindeer','Eric Rodney']){const c=men().filter(q=>q.x.n===n).length;if(c!==1)o.F.push(mode+' '+c+' x '+n)}
  if(!(T.L[0]&&T.L[0].n==='Mason Reindeer'))o.F.push(mode+' starter is '+(T.L[0]&&T.L[0].n));o.runs.push([mode,B.length,A.size,gone.length,S.rd26])}return o});
const E=errs.filter(e=>!/ERR_FAILED/.test(e));E.slice(0,3).forEach(e=>r.F.push('page error '+e));console.log(JSON.stringify(r));console.log(r.F.length?'FAIL rodney1':'RODNEY OK');await b.close();process.exit(r.F.length?1:0)})();
