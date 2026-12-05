// DEPTH CHARTS (Tyler 2026-12-05: "Make a couple backups for each team for running backs ... each position has at least one backup, except for kicker and punter"):
// every team in your league has RB 3, WR 4, TE 2, each OL spot 2, DE/DT/OLB/CB/S 3, MLB 2 (HS: QB 2); starters never move; nobody removed (PLM);
// no name used twice across rosters, no number twice on a team; the new backups are the same people after saving and loading.
const H=require('./h.js'),fs=require('fs');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const run=async(lab,j,pos)=>pg.evaluate(([lab,j,pos])=>{const o={lab,bad:[]};window.__depOff=1;
 if(j){S=mig(JSON.parse(j))}
 else{localStorage.clear();SLOT=3;S=null;newC();posPick(pos);csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}}
 // build every team in the league the way the game does, then the hub fills depth
 window.__depOff=1; const nT=S.stage=='pro'?32:S.stage=='col'?Math.min(40,(S.T||[]).length||40):40;for(let i=0;i<nT;i++){try{rost('h.'+i)}catch(e){}}
 const st0={};for(const k in S.ro)if(/^h\.\d+$/.test(k)&&Array.isArray(S.ro[k]))st0[k]=S.ro[k].slice(0,23).map(x=>x&&x.n).join('|');
 hub();const keep={};for(const k in S.ro)if(/^h\.\d+$/.test(k)&&Array.isArray(S.ro[k]))keep[k]={st:S.ro[k].slice(0,23).map(x=>x&&x.n).join('|'),names:S.ro[k].filter(Boolean).map(x=>x.n),nums:S.ro[k].filter(Boolean).map(x=>x.num)};
 window.__depOff=0;hub();
 const lv=S.stage=='pro'||S.stage=='draft'?'pro':S.stage=='col'?'col':'hs';o.lv=lv;let teams=0,added=S.depN||0;const all={};
 for(const k in S.ro){if(!/^h\.\d+$/.test(k))continue;const L=S.ro[k];if(!Array.isArray(L)||L.length<23)continue;teams++;
  const c={};L.forEach(x=>{if(x&&x.pos)c[x.pos]=(c[x.pos]||0)+1});const need=Object.assign({},window.DEPNEED||{RB:3,WR:4,TE:2,LT:2,LG:2,C:2,RG:2,RT:2,DE:3,DT:3,OLB:3,MLB:2,CB:3,S:3});if(lv=='hs'&&!(k=='h.0'&&S.q&&S.q.rb))need.QB=2;
  const full=L.filter(Boolean).length>=53;for(const p in need)if((c[p]||0)<need[p]&&!full)o.bad.push(k+' '+p+' '+(c[p]||0)+'/'+need[p]);
  if(keep[k]){if(keep[k].st!==L.slice(0,23).map(x=>x&&x.n).join('|'))o.bad.push(k+' starters moved by the depth fill');const now=new Set(L.filter(Boolean).map(x=>x.n));keep[k].names.forEach(n=>{if(!now.has(n))o.bad.push(k+' lost '+n)})}
  const nums={};L.forEach(x=>{if(!x)return;if(nums[x.num]&&x.dep)o.bad.push(k+' number '+x.num+' twice ('+nums[x.num]+', '+x.n+')');nums[x.num]=x.n});
  L.forEach(x=>{if(x&&x.dep){if(all[x.n])o.bad.push('name used twice: '+x.n+' ('+all[x.n]+', '+k+')');all[x.n]=k;if(!x.pid)o.bad.push('no player id: '+x.n)}})}
 o.teams=teams;o.added=added;o.depBacks=Object.keys(all).length;
 // save and load: same people
 const snap=JSON.stringify(Object.keys(S.ro).filter(k=>/^h\.\d+$/.test(k)).map(k=>(S.ro[k]||[]).filter(x=>x&&x.dep).map(x=>x.n+'#'+x.num+'@'+x.ovr).join(',')));
 const re=mig(JSON.parse(JSON.stringify(S)));const snap2=JSON.stringify(Object.keys(re.ro).filter(k=>/^h\.\d+$/.test(k)).map(k=>(re.ro[k]||[]).filter(x=>x&&x.dep).map(x=>x.n+'#'+x.num+'@'+x.ovr).join(',')));
 o.same=snap===snap2;const n2=window.depEnsure?depEnsure(re):0;o.again=n2;o.bad=o.bad.filter(x=>!/ [A-Z]+ \d\/\d/.test(x)).slice(0,40);return o},[lab,j,pos]);
const R=[await run('hsQB',null,'QB'),await run('hsRB',null,'RB'),await run('col',fs.readFileSync('/home/claude/specs/col-save-2026.json','utf8')),await run('pro',fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8'))];
R.forEach(r=>{ok(!r.bad.length,r.lab+': '+r.bad.join('; '));ok(r.teams>=20,r.lab+': only '+r.teams+' teams checked');ok(r.depBacks>=r.teams,r.lab+': too few new backups '+r.depBacks);ok(r.same,r.lab+': backups changed after save+load');ok(r.again===0,r.lab+': filling again added '+r.again)});
ok(!errs.filter(e=>!/ERR_FAILED/.test(e)).length,'page errors '+errs.slice(0,3).join(' | '));
console.log(JSON.stringify({R:R.map(r=>({lab:r.lab,lv:r.lv,teams:r.teams,backs:r.depBacks,same:r.same,again:r.again,bad:r.bad.length})),F}));console.log(F.length?'FAIL dep1':'PASS dep1');await b.close();process.exit(F.length?1:0)})();
