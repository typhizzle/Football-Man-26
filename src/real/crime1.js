// CRIME / DRUGS / PRISON (Tyler 2026-11-29, V 0.0.2.0000). Every number checked against the spec. Fails loudly.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};try{window.confirm=()=>true;window.alert=()=>{};S=mig(JSON.parse(j));save=()=>{};HM='';hub();ovHide();
 const c=crEns();
 // 1. traits: generated players only, rates near spec
 const P=crPool();o.pool=P.length;const rate=b=>P.filter(p=>crHas(p.n,b)).length/P.length;o.rates={dealer:rate(1),jolty:rate(4),buyer:rate(8),snitch:rate(32),urine:rate(64)};
 F(P.length>500,'pool small');F(Math.abs(o.rates.buyer-.315)<.04,'buyer rate');F(Math.abs(o.rates.snitch-.075)<.02,'snitch rate');F(o.rates.jolty<.03,'jolty rate');F(o.rates.urine>.13&&o.rates.urine<.22,'urine rate');
 const real=Object.values(S.ro).flat().find(x=>x&&x.n&&!isGen(x.n));F(real&&crTr(real.n)===0,'real player has traits');F(crTr(S.name)===0,'user has traits');
 const n0=P[0].n,t0=crTr(n0);F(crTr(n0)===t0,'traits not fixed');
 const B=P.filter(p=>crHas(p.n,8));const q1=B.filter(p=>crBuyerEval(p.n,1,10)!=='q').length/B.length,p50=B.filter(p=>crBuyerEval(p.n,5,50)==='yes').length/B.length,p20no=B.filter(p=>crBuyerEval(p.n,5,20)==='px').length/B.length,p40no=B.filter(p=>crBuyerEval(p.n,5,40)==='px').length/B.length;
 o.buy={q1,p50,p20no,p40no};F(Math.abs(q1-.15)<.05,'1-star 15%');F(Math.abs(p50-.55)<.06,'5-star $50 55%');F(Math.abs(p20no-.075)<.04,'$20 too much 7.5%');F(Math.abs(p40no-.333)<.06,'$40 too much ~1/3');
 // 2. Jolty
 const ov0=qo(S.q),a0=S.q.acc;c.wn=100;S.cash=1e7;crJBuy(P[0].n);ovHide();CRMOD=0;F(crJAct()&&crJDet(),'jolty not active');crJOn();F(S.q.acc===a0+3,'no +3');F(qo(S.q)===ov0,'overall changed '+qo(S.q)+' vs '+ov0);crJOff();F(S.q.acc===a0,'boost not removed');
 crJStop();let actEnd=null,detEnd=null;for(let i=1;i<20;i++){crAdv(1,0);if(actEnd==null&&!crJAct())actEnd=i;if(detEnd==null&&!crJDet())detEnd=i}o.jolty={actEnd,detEnd};F(actEnd&&detEnd&&detEnd>actEnd,'jolty timers');F(!crJDet(),'never clean');
 // 3. drug test cumulative 21.5 / 43.75 / 57.8 (the game's own formula)
 let hit=[0,0,0],N=20000;for(let t=0;t<N;t++){c.tn=0;for(let k=0;k<3;k++){const n=Math.min(c.tn,2),prev=n?CRZ.cum[n-1]:0,p=(CRZ.cum[n]-prev)/(1-prev);c.tn++;if(Math.random()<p){hit[k]++;break}}}
 const cum=[hit[0]/N,(hit[0]+hit[1])/N,(hit[0]+hit[1]+hit[2])/N];o.cum=cum.map(x=>+x.toFixed(3));F(Math.abs(cum[0]-.215)<.012&&Math.abs(cum[1]-.4375)<.012&&Math.abs(cum[2]-.578)<.012,'cumulative test odds');
 // the real crTestGo with a dirty player: first-test catch rate ~21.5%
 let caught=0;const NT=3000;for(let t=0;t<NT;t++){c.tn=0;c.susp=0;c.pv=0;c.j.det=c.wn+5;c.dt={sk:(S.stage||'hs')+yrN(),wk:0,st:'s'};crTestGo(0);ovHide();CRMOD=0;if(c.susp>0)caught++}c.rec=[];o.firstCatch=+(caught/NT).toFixed(3);F(Math.abs(caught/NT-.215)<.025,'first test rate');c.j.det=-99;c.susp=0;
 // test blocks the week; clean player passes
 c.tn=0;c.dt={sk:(S.stage||'hs')+yrN(),wk:0,st:'s'};F(crTestDue(),'test not due');const wk0=S.wk;play();F(S.wk===wk0&&/Testing room/.test(ui.innerHTML),'play not blocked');simUser();F(S.wk===wk0,'sim not blocked');crTestGo(0);ovHide();CRMOD=0;F(!crTestDue()&&!c.susp,'clean failed');
 let yes=0,ask=0;for(const p of P.slice(0,3000)){ask++;if(crHas(p.n,64))yes++}o.sub=yes/ask;F(o.sub>.13&&o.sub<.22,'sub rate');
 // substitute's sample decides: a clean substitute passes a dirty player
 c.j.det=c.wn+5;c.dt={sk:(S.stage||'hs')+yrN(),wk:0,st:'s',sub:P.find(p=>crHas(p.n,64)&&!crHas(p.n,4)).n};let sc=0;for(let t=0;t<200;t++){c.dt.st='s';c.susp=0;c.tn=0;crTestGo(1);ovHide();CRMOD=0;if(c.susp)sc++}F(sc===0,'clean sub still caught');c.j.det=-99;c.susp=0;c.rec=[];
 // 4. cannabis legality by state
 F(crLegal('California')&&crLegal('New Jersey')&&!crLegal('Texas')&&!crLegal('Florida')&&!crLegal('Georgia'),'state law');
 S.cash=1e6;CRCART.length=0;CRCART.push({k:'c5',b:true,n:2},{k:'c3',b:false,n:3},{k:'c1',b:true,n:1});crCheckout();F(c.wd[5]===0&&c.ord.length===1,'order not pending');F(S.cash===1e6-(4000+195+250),'checkout total');crDlvTick(1);F(c.pkg.length===1&&c.ord.length===0,'not delivered');crCollect();ovHide();CRMOD=0;CRQ.length=0;
 o.inv=JSON.stringify(c.wd);F(c.wd[5]===168&&c.wd[3]===15&&c.wd[1]===84,'inventory');F(Math.abs(c.wcb[5]-2000/84)<.01,'cost basis');
 const goodB=B.find(p=>crBuyerEval(p.n,5,40)==='yes');const L0={...c.led};CRS2.q=5;CRS2.g=28;c.px[5]=40;const mm=crMate;crMate=()=>({n:goodB.n,k:'h.0'});crSell();crMate=mm;ovHide();CRMOD=0;CRQ.length=0;c.inv2=null;
 F(c.led.rev-L0.rev===1120&&Math.abs((c.led.cogs-L0.cogs)-28*2000/84)<.01&&c.wd[5]===140,'sale books');
 // 5. sentencing
 c.rec=[];c.prob=0;let fp=0;for(let i=0;i<400;i++){const x=crSent('poss');if(!x.mo)fp++;F(x.mo<=6,'poss >6mo')}o.possFineShare=fp/400;F(fp/400>.75,'poss mostly fines');
 for(let i=0;i<300;i++){const x=crSent('murder');F(x.mo>=240&&x.mo<=480,'murder range '+x.mo)}
 const sm=[];for(let i=0;i<300;i++)sm.push(crSent('deal').mo);o.dealMax=Math.max(...sm);o.dealMin=Math.min(...sm);F(o.dealMin>=12&&o.dealMax<=36&&sm.some(x=>x<36),'deal range');
 c.rec=[{y:1,o:'x',s:'y'},{y:1,o:'x',s:'y'}];const rp=[];for(let i=0;i<300;i++)rp.push(crSent('deal').mo);o.dealRepeatAvg=Math.round(rp.reduce((a,b)=>a+b)/300);o.dealFirstAvg=Math.round(sm.reduce((a,b)=>a+b)/300);F(o.dealRepeatAvg>o.dealFirstAvg,'repeat not harsher');c.rec=[];
 // 6. prison
 ovHide();CRMOD=0;const yrs0=S.ct&&S.ct.yrs,wkA=S.wk;crJail(3,0);hub();F(/State prison/.test(ui.innerHTML),'no prison screen');
 crAct('rest',2);crGo('yard');crAct('drill',2);crSleepWk();o.afterWk={wk:S.wk,srv:c.pr&&c.pr.srv};F(S.wk===wkA+1,'week did not advance');F(c.pr&&c.pr.srv===1,'time not served');
 crServeAll();o.released=!c.pr;F(!c.pr,'not released');F(S.ct&&S.ct.yrs===yrs0,'contract changed');F(S.wk===wkA+3,'weeks '+S.wk);F(!S.inj||!S.inj.cr,'fake injury left');
 // 7. escape: +3 then +7 years; playing while escaped = caught
 crJail(20,0);c.escN=0;const t0_=c.pr.tot;crCaught();F(c.pr.tot-t0_===156,'+3y');crCaught();F(c.pr.tot-t0_===156+364,'+7y');c.esc=1;play();F(/live TV/.test(ov.innerHTML),'play while escaped not caught');ovHide();CRMOD=0;c.pr=null;c.esc=0;
 F(Math.abs(Math.min(CRZ.betMax,CRZ.betBase)-.001)<1e-9&&Math.abs(Math.min(CRZ.betMax,CRZ.betBase+CRZ.betStep*66)-.067)<1e-9&&Math.min(CRZ.betMax,CRZ.betBase+CRZ.betStep*200)===.067,'bet odds');
 // 8. normal hub and phone still work
 HM='';hub();F(/Training points/.test(ui.innerHTML),'hub broken');phoneV();F(/Green Leaf/.test(ui.innerHTML)&&/Gun dealer/.test(ui.innerHTML),"phone apps");
 S.noCrime=1;phoneV();F(!/Green Leaf/.test(ui.innerHTML),'switch off ignored');S.noCrime=0;
 // 9. live on to 100
 S.ret=1;S.age=99;legacy();F(/Live another year/.test(ui.innerHTML),'no live-on');crYear();F(/Thanks for Playing/.test(ui.innerHTML),'no thanks');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}o.ok=!o.err&&!o.f.length;return o},j);console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
