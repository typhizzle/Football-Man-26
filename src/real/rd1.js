// ERIC RODNEY STORYLINE + NOV 30 RATINGS (Tyler 2026-11-30). Fails loudly.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});
const r=await pg.evaluate(async()=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};try{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=6;
 const take=async n=>{newC();tkStart();await new Promise(r=>setTimeout(r,1500));const L=tkList(),e=L.find(x=>x.n===n);tkGo(e.i);ovHide();await new Promise(r=>setTimeout(r,200));save=()=>{}};
 const ro=code=>{const T=lgTeams().find(t=>t.code===code);return T?T.L:null};
 await take('Bacon Maple');o.year=yrN();o.stage=S.stage;F(S.stage==='pro'&&yrN()===2026,'not a 2026 pro career');
 S.wk=10;hub();F(!S.rd26&&ro('PIT')[0].n==='Eric Rodney','released before week 11');
 S.wk=11;hub();o.pit0=ro('PIT')[0].n;F(S.rd26===1,'storyline did not fire');F(ro('PIT')[0].n==='Mason Reindeer','Mason Reindeer not the starter: '+o.pit0);F(!ro('PIT').some(x=>x&&x.n==='Eric Rodney'),'Rodney still on Pittsburgh');
 F(lgFA().some(p=>p&&p.n==='Eric Rodney'&&p.rel26),'Rodney not a free agent');F(ro('ATL').some(x=>x&&x.n==='DJ Scones')&&!lgFA().some(p=>p&&p.n==='DJ Scones'),'DJ Scones not on the Falcons');F(!ro('IND').some(x=>x&&x.n==='DJ Scones'),'DJ Scones still on Indianapolis');F(lgFA().some(p=>p&&p.n==='Tooth Nah')&&!ro('ATL').some(x=>x&&x.n==='Tooth Nah'),'Tooth Nah not released');
 F(lgMkt(lgFA().find(p=>p.n==='Eric Rodney'))===1,'Rodney market not $1M');
 const G=gpS(),txt=()=>JSON.stringify(G);F((G.wn||[]).some(h=>/releases Eric Rodney/.test(h.h))&&!G.hl.some(h=>/releases Eric Rodney/.test(h.h)),'no breaking headline');F(/Pot McGee/.test(txt())&&/asleep|snoring/i.test(txt())&&/ice cream sandwich/.test(txt()),'McGee show topics missing');
 for(let w=12;w<=16;w++){S.wk=w;hub()}const T=txt();o.topics={tomlin:/Tomlin/.test(T),packers:/PACKERS/.test(T),teammate:/from a teammate/.test(T),split:/unprofessional/.test(T)&&/Somebody had to say it/.test(T),future:/Is Eric Rodney done/.test(T)};F(Object.values(o.topics).every(Boolean),'GSPN topics '+JSON.stringify(o.topics));
 const nRel=(G.wn||[]).filter(h=>/releases Eric Rodney/.test(h.h)).length;S.wk=17;hub();F((G.wn||[]).filter(h=>/releases Eric Rodney/.test(h.h)).length===nRel&&nRel===1,'storyline repeated');
 // never when YOU are Eric Rodney
 localStorage.clear();await take('Eric Rodney');S.wk=11;hub();S.wk=12;hub();F(!S.rd26,'fired on your own Eric Rodney career');F(S.name==='Eric Rodney'&&S.stage==='pro','not playing as Rodney');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}o.ok=!o.err&&!o.f.length;return o});r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
