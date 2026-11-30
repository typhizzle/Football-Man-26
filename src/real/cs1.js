// START IN COLLEGE OR THE PROS (Tyler 2026-11-30). Fails loudly.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});
const r=await pg.evaluate(async()=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};try{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=7;
 const HS_AW=/^Year [1-4]: (State Champions|State Player of the Year|National HS Player of the Year)$/,COL_AW=/^College yr [1-4]: (Heisman Trophy|National Champions)$/;
 newC();F(!!document.getElementById('cslv'),'no start-level choice');CSOPT.lv='col';csOpts();const opts=[...document.querySelectorAll('#cscol option')];o.colChoices=opts.length;F(opts.length>60&&opts[0].value==='rand','college list / Random missing');
 F(!/2[0-9]\.?5?%|27%|20%|14%/.test(ui.innerHTML),'hidden odds shown on screen');
 // college start, every star level → exact overall
 const sec=csPreview().find(c=>c.conf==='South Country Conference').n;
 for(const st of [5,4,3,2,1]){newC();document.getElementById('st').value=st;CSOPT.lv='col';CSOPT.col=st===5?sec:'rand';csGo();
  F(S.stage==='col'&&S.cy===1,'college start stage '+st);F(qo(S.q)===CS_TGT[st],'college start overall '+st+' = '+qo(S.q));F(S.hist.length===4&&S.hist.map(h=>h.y).join()==='1,2,3,4','HS seasons '+st);
  F(S.aw.every(a=>HS_AW.test(a)),'unexpected HS award '+S.aw.join('|'));F(yrN()===2026,'college start year '+yrN());F(S.cst.hs.reg.g>=40&&S.cs.yds>0,'HS stats missing');if(st===5)F(S.T[0].n===sec,'picked college not used')}
 // pro start: 3 college years, 4★
 newC();document.getElementById('st').value=4;CSOPT.lv='pro';CSOPT.col='rand';CSOPT.yrs='3';csGo();o.pro={stage:S.stage,hist:S.hist.map(h=>h.y).join(),ovr:qo(S.q),yr:yrN(),aw:S.aw};
 F(S.stage==='draft','pro start not at the draft: '+S.stage);F(S.hist.length===7&&S.hist[6].y==='C3','college seasons');F(qo(S.q)===71,'pro start overall '+qo(S.q));F(S.aw.every(a=>HS_AW.test(a)||COL_AW.test(a)),'unexpected award');F(S.cst.col.reg.g>=36,'college stats missing');
 F(Array.isArray(S.npx)&&S.npx.length>0&&new Set(S.npx.map(p=>p.n)).size===S.npx.length,'draft class damaged');
 newC();document.getElementById('st').value=5;CSOPT.lv='pro';CSOPT.yrs='4';CSOPT.col='rand';csGo();F(S.stage==='draft'&&S.hist.length===8&&qo(S.q)===79,'5★ 4-year pro start');
 // the hidden rolls hit Tyler's numbers
 const N=40000,rate=f=>{let n=0;for(let i=0;i<N;i++)if(f())n++;return n/N},near=(a,b)=>Math.abs(a-b)<.012;
 const rt={heis5:rate(()=>csColRolls(5,'x').heis),sec:rate(()=>csColRolls(3,'South Country Conference').nc),b10:rate(()=>csColRolls(3,'Large 10 Conference').nc),acc:rate(()=>csColRolls(3,'Atlantic Country Conference').nc),b12:rate(()=>csColRolls(3,'Large 12 Conference').nc),oth:rate(()=>csColRolls(5,'Harbor Conference').nc),
  ch5:rate(()=>csHSRolls(5).ch),poy5:rate(()=>csHSRolls(5).poy),nat5:rate(()=>csHSRolls(5).nat),ch1:rate(()=>csHSRolls(1).ch),heis1:rate(()=>csColRolls(1,'x').heis)};o.rates=rt;
 F(near(rt.heis5,.295)&&near(rt.sec,.20)&&near(rt.b10,.14)&&near(rt.acc,.07)&&near(rt.b12,.03)&&rt.oth===0,'college odds');F(near(rt.ch5,.27)&&near(rt.poy5,.30)&&near(rt.nat5,.08)&&near(rt.ch1,.054),'HS odds');F(rt.heis1<rt.heis5,'stars do not scale');
 // the normal high-school start is unchanged
 newC();CSOPT.lv='hs';csGo();F(S.stage!=='col'&&S.stage!=='draft'&&S.hist.length===0&&S.yr===1,'high school start changed');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}o.ok=!o.err&&!o.f.length;return o});r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
