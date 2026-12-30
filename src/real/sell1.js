// STREET SELLING gate test (Tyler 2026-12-12). Every check can FAIL.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:844,h:390});
await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};window.prompt=(a,d)=>d||'Buddy';S=null;SLOT=9;newC();const set=(i,v)=>{const e=document.getElementById(i);if(e)e.value=v};set('nm','Sell Tester');set('cslv','pro');csGo();await new Promise(r=>setTimeout(r,1500));HM='';hub()});
const R={};const F=(k,ok,info)=>{R[k]={ok:!!ok,info}};
const r=await pg.evaluate(async()=>{const o={};const w=ms=>new Promise(r=>setTimeout(r,ms));const ov=()=>{const v=document.getElementById('ov');return v&&v.style.display!='none'?v.innerText.replace(/\s+/g,' '):''};
 const sh=()=>{const a=document.getElementById('cysh');return a&&a.style.display!='none'?a.innerText:''};
 try{
 // A residents: fixed, unique, named
 const P1=CY.res().map(x=>x.n),P2=(CY._res=null,CY.res().map(x=>x.n));o.resN=P1.length;o.resUnique=new Set(P1).size==P1.length;o.resSame=P1.join()==P2.join();
 hub();cityWalk();await w(800);const unSheriff=()=>CY.peds.forEach(x=>{if(x.n=='Sheriff Buford T. Justice')x.n='Zed Plainclothes'});
 const street=CY.peds.filter(q=>!q.club),all=CY.peds;o.peds=street.length;o.club=all.filter(o=>o.club&&!o.shopIn).length;o.shop=all.filter(o=>o.shopIn).length;
 o.allResidents=all.every(q=>P1.includes(q.n));o.namesUnique=new Set(all.map(q=>q.n)).size==all.length;
 // B rates (whole population + 5,000 extra names)
 const fn0=S.fanN;S.fanN=0;let wN=0,sN=0,T=0;const names=P1.concat(Array.from({length:5000},(_,i)=>'Zed Test'+i));names.forEach(n=>{const t=CY.trait(n);T++;if(t.weed)wN++;if(t.snitch)sN++});o.weedRate=wN/T;o.snitchRate=sN/T;S.fanN=fn0;
 // C same face every visit
 const seen={};const look=()=>CY.peds.forEach(q=>{const k=JSON.stringify([q.ap.sk,q.ap.hr,q.ap.hcl,q.fem]);if(seen[q.n]&&seen[q.n]!=k)o.faceChanged=(o.faceChanged||0)+1;if(seen[q.n])o.overlap=(o.overlap||0)+1;seen[q.n]=k});
 look();S.cyFr=S.cyFr||{};CY.peds.forEach(q=>S.cyFr[q.n]={n:q.n,lv:3});
 for(let v=0;v<3;v++){hub();cityWalk();await w(600);look()}
 unSheriff();
 // D sell button in a conversation
 const q=CY.peds.find(x=>!x.club);LR.cur=q;CY.ped(q);o.sellBtn=/Sell something/.test(ov());ovHide();
 // set-up: cash + weed + money
 const c=crEns();crAddG(3,30,0);crAddG(5,10,0);S.cash=1000;
 const tr=n=>CY.trait(n),pickN=f=>P1.find(n=>f(tr(n),n));const as=(n)=>{q.n=n;q.walked=0;q.tries=0;LR.cur=q};
 // E honest weed buyer at his price
 const hn=pickN(t=>t.weed&&!t.snitch&&CY.weedTop(t,3)>=8&&t.gMax>=3.5&&!t.gMin&&t.askNum);as(hn);CY.sellMenu();const menu=sh();o.weedFirst=/🌿 Weed/.test(menu)&&menu.indexOf('🌿 Weed')<Math.max(1,menu.search(/🫧|🎯|👕|💍|🚗/)>=0?menu.search(/🫧|🎯|👕|💍|🚗/):1e9);
 const top=CY.weedTop(tr(hn),3),px=Math.floor(top);CY.sellPick('w3');CY.sg=3.5;CY.sellPick('w3');document.getElementById('cyprc').value=px;const cash0=S.cash,g0=c.wd[3];CY.sellOffer();
 o.sold={cash:S.cash-cash0,want:Math.round(3.5*px),g:+(g0-c.wd[3]).toFixed(2),rec:S.cyWB&&S.cyWB[hn]&&S.cyWB[hn].n,inv2:!!c.inv2,txt:ov().slice(0,80)};
 o.askedNum=/your number/.test(ov())&&/Give my number/.test(ov());CY.giveNum(hn);ovHide();const ct=phEns().c.find(x=>x.id=='p:'+hn);o.inPhone=!!(ct&&ct.cyB&&S.cyWB[hn].ph);
 // he texts for more (forced 100% for the test) and you sell from the phone
 const tx0=CY.SELLZ.txt;CY.SELLZ.txt=1;S.cyTx=null;CY.txtWeek();CY.SELLZ.txt=tx0;o.texted=!!(ct&&ct.cyOrd&&ct.un);
 if(ct&&ct.cyOrd){const i=S.ph.c.indexOf(ct);phThread(i);o.orderCard=/wants/.test(document.getElementById('ui').innerText);const og=ct.cyOrd.g;if(c.wd[3]<og)crAddG(3,og,0);const c5=S.cash,g5=c.wd[3];
  CY.ordStrain(i,3);document.getElementById('asktx').value=String(Math.floor(CY.weedTop(tr(hn),3)));[...document.querySelectorAll('#ov button')].find(b=>/^Save/.test(b.innerText)).click();o.phoneSale=S.cash-c5==Math.round(og*Math.floor(CY.weedTop(tr(hn),3)))&&Math.abs(g5-c.wd[3]-og)<1e-6&&!ct.cyOrd;window.prompt=(a,d)=>d||'Buddy';ovHide();hub();cityWalk();await w(500)}
 // buyer types + number-ask rate over the population
 const ty={};let askN=0,buyN=0;P1.concat(Array.from({length:5000},(_,i)=>'Ty Test'+i)).forEach(n=>{const t=tr(n);ty[t.type]=(ty[t.type]||0)+1;if(t.weed){buyN++;if(t.askNum)askN++}});o.types=ty;o.askRate=askN/buyN;
 const sx=P1.map(tr);const avg=a=>a.reduce((x,y)=>x+y,0)/Math.max(1,a.length);
 o.strongNoQ3=sx.filter(t=>t.type=='strong'&&t.weed).every(t=>CY.weedTop(t,3)==0&&CY.weedTop(t,5)>0);
 o.cheapMax=Math.max(...sx.filter(t=>t.type=='cheap'&&t.weed).map(t=>CY.weedTop(t,5)));
 o.despAvg=avg(sx.filter(t=>t.type=='desp'&&t.weed).map(t=>CY.weedTop(t,3)));o.regAvg=avg(sx.filter(t=>t.type=='reg'&&t.weed&&CY.weedTop(t,3)).map(t=>CY.weedTop(t,3)));
 o.bulkMin=sx.filter(t=>t.type=='bulk').every(t=>t.gMin==7&&t.gMax>=14);
 const cu=CY.CUSTOM;CY.CUSTOM=[{n:'Tyler Made',fem:0,weed:false,snitch:false}];CY._res=null;o.custom=CY.res()[0].n=='Tyler Made'&&CY.trait('Tyler Made').weed===false&&CY.res().length==320;CY.CUSTOM=cu;CY._res=null;
 // F ask too much -> counter at his real price, take it
 as(hn);CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=3.5;CY.sellOffer(Math.ceil(top*1.3));o.counterTxt=ov();o.counterOk=new RegExp("I'd do \\$"+Math.floor(top)).test(o.counterTxt);
 const c1=S.cash;CY.sellOffer(Math.floor(top));o.counterSale=S.cash-c1==Math.round(3.5*Math.floor(top));ovHide();
 // G someone who doesn't smoke
 const nn=pickN(t=>!t.weed&&!t.snitch&&!t.rich&&!t.cop&&!t.no);as(nn);CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;const c2=S.cash;CY.sellOffer(1);o.noSmoke=/don't smoke|Not my thing|I'm good/.test(ov())&&S.cash==c2;ovHide();
 // H snitch calls 911: an officer runs at you; honest buyers never; sheriff
 const rep0=CRZ.snitchRep;const sheriffAway=()=>{CY.peds.forEach(o=>{if(CY.isSheriff(o)&&!o.club){const pz=LR.p.z,z=pz>-86?pz-90:pz+90;o.z=Math.max(-190,Math.min(20,z));o.x=CY.cx?CY.cx(o.z)-11:-11}})};const pl=()=>LR.p;
 const sn=pickN(t=>t.snitch&&!t.cop&&CY.weedTop(t,3)>=1&&t.gMax>=1&&!t.gMin);o.snitchFound=!!sn;
 if(sn){c.inv2=null;if(c.d8g)c.d8g[3]=0;CY.copClear&&CY.copClear();sheriffAway();as(sn);CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;const snSx=CY.sx&&CY.sx.k,snTr=CY.trait(sn),snB=JSON.stringify(CY.buyerOf(sn)||null),snG=JSON.stringify(c.wd);CY.sellOffer(1);o.snDbg={sn,snSx,snitch:snTr.snitch,att:snTr.att,weed:snTr.weed,top:CY.weedTop(snTr,3),B:snB,wd:snG,ov:ov().slice(0,200)};o.copCalled=!!(CY.cop&&CY.cop.m)&&!c.inv2;
  const d0=CY.cop?Math.hypot(CY.cop.x-pl().x,CY.cop.z-pl().z):0;o.copFarStart=d0>40;ovHide();CY.untalk();
  for(let i=0;i<45;i++)lrTick(1/30);await w(100);const d1=CY.cop?Math.hypot(CY.cop.x-pl().x,CY.cop.z-pl().z):0;o.copRunsAtYou=d1<d0-3;
  if(!CY.cop){o.copLost={sale:CY.lastSale,inv2:c.inv2,sh:(CY.peds.filter(CY.isSheriff).map(x=>Math.round(Math.hypot(x.x-pl().x,x.z-pl().z)))),ov:ov().slice(0,160),city:!!(LR&&LR.city),d0,d1,dbg:o.snDbg};throw new Error('cop vanished '+JSON.stringify(o.copLost))}
  CY.cop.x=pl().x+3;CY.cop.z=pl().z;for(let i=0;i<30&&!/Let them arrest you/.test(ov());i++)lrTick(1/30);await w(100);o.copStops=/Let them arrest you/.test(ov())&&/Run for it/.test(ov());
  CY.copRun();await w(300);o.wanted=!!(crEns().want)&&!(LR&&LR.city);ovHide();
  const g0=typeof g!='undefined'?g:null;try{startGame(1,'reg')}catch(e){}o.cantPlay=/WANTED/.test(ov())&&(typeof g=='undefined'?null:g)===g0;ovHide();
  hub();o.hubCard=/WANTED/.test(document.getElementById('ui').innerText);CY.turnIn();o.turnIn=/under arrest/i.test(ov())&&/fleeing/i.test(ov())&&!crEns().want;o.turnTxt=ov().slice(0,200);ovHide();
  // leaving while he's coming = wanted too
  hub();cityWalk();await w(600);sheriffAway();crAddG(3,5,0);as(sn);CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;CY.sellOffer(1);ovHide();CY.untalk();o.cop2=!!CY.cop;cyLeave();await w(300);o.leftWanted=!!crEns().want&&crEns().want.how=='left';ovHide();crEns().want=null;
  hub();cityWalk();await w(600)}
 const q0=CY.peds.find(x=>!x.club&&x.n!='Sheriff Buford T. Justice');
 c.inv2=null;let honestCop=0;sheriffAway();for(let i=0;i<30;i++){q.n=hn;as(hn);CY.sx=CY.sellable().find(x=>x.k=='w3');if(!CY.sx){crAddG(3,30,0);CY.sx=CY.sellable().find(x=>x.k=='w3')}CY.sg=1;CY.sellOffer(1);if(CY.cop||c.inv2)honestCop++;ovHide()}o.honestRep=honestCop;
 // I past honest buyer never turns, even if his roll said snitch
 if(sn){const x=sn;const keep=S.cyWB[x];S.cyWB[x]={g:1,d:10,n:1};o.pastBuyerNotSnitch=CY.trait(x).snitch===false;S.cyWB[x]=keep;o.snitchStays=CY.trait(x).snitch===true}
 // J Delta 8 (all grams Delta 8 in a non-legal state) is never reported
 if(sn){c.inv2=null;CY.copClear();cyD8();c.d8g[5]=c.wd[5];as(sn);CY.sx=CY.sellable().find(x=>x.k=='w5');CY.sg=1;CY.sellOffer(1);o.d8NotReported=!c.inv2&&!CY.cop;o.d8Down=c.d8g[5]<c.wd[5]+1e-9;ovHide();CY.copClear()}
 // Sheriff Buford T. Justice: close = busted (no sale), far = the deal goes through; selling to him = busted
 o.sheriffRes=CY.res().some(r=>r.n=='Sheriff Buford T. Justice'&&r.cu&&r.cu.cop);
 let shf=CY.peds.find(o2=>o2.n=='Sheriff Buford T. Justice');if(!shf){shf=CY.peds.find(o2=>!o2.club&&o2!==q);shf.n='Sheriff Buford T. Justice'}
 crAddG(3,10,0);shf.x=pl().x+2;shf.z=pl().z+3;as(hn);CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;const c8=S.cash;CY.sellOffer(1);o.sheriffClose=/under arrest/.test(ov())&&S.cash==c8;ovHide();CY.copClear();
 shf.x=pl().x;shf.z=pl().z-40;as(hn);CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;const c9=S.cash;CY.sellOffer(1);o.sheriffFar=S.cash>c9&&!CY.cop;ovHide();
 as('Sheriff Buford T. Justice');CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;CY.sellOffer(1);o.sellToSheriff=/under arrest/.test(ov());ovHide();CY.copClear();shf.z=-150;
 // rotation: someone whose time is up walks off at the end and somebody new walks in; still 35
 const rq=CY.peds.find(o2=>!o2.club&&o2!==q&&o2!==sh);rq.stay=1;rq.age=5;rq.z=19.6;rq.dir=1;rq.wait=0;rq.talking=0;await w(1500);
 o.rotated=!CY.peds.includes(rq)&&CY.peds.filter(o2=>!o2.club).length==35&&(CY.swaps||0)>=1;
 const cnt={};for(let i=0;i<3000;i++)CY.pickRes(47).forEach(r=>cnt[r.n]=(cnt[r.n]||0)+1);const vals=CY.res().map(r=>cnt[r.n]||0);o.uniform={min:Math.min(...vals),max:Math.max(...vals),exp:3000*47/320};
 // K items: a shirt you're wearing
 const it=SHOP.find(x=>/^gp_g_t/.test(x[0]));S.inv=S.inv||[];S.inv.push(it[0]);S.top=it[0];
 const k='i_'+it[0];const bn=pickN(n0=>false)||P1.find(n=>CY.itemVal(n,k,it[3],'cl')>=20);const val=CY.itemVal(bn,k,it[3],'cl');as(bn);
 CY.sx=CY.sellable().find(x=>x.k==k);o.shirtListed=!!CY.sx;CY.sellOffer(val*2);o.itemCounter=new RegExp("I'd give you \\$"+val.toLocaleString()).test(ov())||/budget/.test(ov());const c3=S.cash;
 CY.sellOffer(val);o.itemSold={cash:S.cash-c3,val,gone:!S.inv.includes(it[0]),unworn:S.top==null};ovHide();
 // some people pay above store price for something
 let above=0,below=0,tot=0;P1.forEach(n=>{const v=CY.itemVal(n,'i_test',1000,'cl');if(v){tot++;if(v>1000)above++;if(v<1000)below++}});o.itemSpread={tot,above,below};
 // L three bad offers -> walks off
 const wn=P1.find(n=>CY.itemVal(n,'g_b1',65,'gear')>=10&&!tr(n).snitch);c.gear=c.gear||{own:{}};c.gear.own=c.gear.own||{};c.gear.own.b1=1;as(wn);for(let i=0;i<3;i++){CY.sx=CY.sellable().find(x=>x.k=='g_b1');CY.sellOffer(99999);ovHide()}
 o.walked=q.walked==1;LR.cur=q;CY.sellMenu();o.walkedTxt=/Find somebody else/.test(ov());ovHide();q.walked=0;q.tries=0;
 // M car at home
 CY.carsEns().push({id:'ctest',m:CY.CARS[0][0],fuel:100,cond:100,odo:0});S.car='ctest';S.carAt='home';const cn=P1.find(n=>CY.itemVal(n,'c_ctest',3600,'car')>=500);o.carBuyer=!!cn;
 if(cn){as(cn);CY.sx=CY.sellable().find(x=>x.k=='c_ctest');const v=CY.itemVal(cn,'c_ctest',CY.sx.mk,'car');const c4=S.cash;CY.sellOffer(v);o.carSold=S.cash-c4==v&&!CY.carsEns().some(x=>x.id=='ctest')&&S.car!=='ctest';ovHide()}
 // P fans / haters by fame
 const pool=P1.concat(Array.from({length:5000},(_,i)=>'Fan Test'+i));const rate=F0=>{const k=S.fanN;S.fanN=F0;let f=0,h=0;pool.forEach(n=>{const a=CY.att(n);if(a=='fan')f++;if(a=='hater')h++});S.fanN=k;return {fan:f/pool.length,hater:h/pool.length}};
 o.big=rate(1e9);o.small=rate(3000);o.mid=rate(1e6);
 const fan0=S.fanN;S.fanN=1e9;
 const fn=P1.find(n=>CY.att(n)=='fan'&&!CY.trait(n).rich&&!CY.resBy(n).cu),hn2=P1.find(n=>CY.att(n)=='hater'&&!CY.resBy(n).cu);
 as(fn);q.said=null;q.fd=0;CY.ped(q);o.fanHi=/huge fan|jersey|Huge fan/i.test(ov())&&/· fan/.test(ov());const fr0=CY.fr(fn);CY.friendly();o.friendlyUp=CY.fr(fn)-fr0;o.friendlyOnce=!/Be friendly/.test(ov());ovHide();
 as(hn2);q.said=null;CY.ped(q);o.haterHi=/hater|Not a fan|fantasy/i.test(ov());ovHide();o.haterSnitch=CY.trait(hn2).snitch===true;
 let lost=0,tries=0,fanDrop=0;for(let i=0;i<400;i++){S.cyLost={};const n0=S.fanN;as(fn);CY.rude();ovHide();tries++;if(CY.lastRude.lost){lost++;fanDrop+=n0-S.fanN}}o.rudeRate=lost/tries;o.fanDropOk=fanDrop==lost;S.cyLost={};
 const nf=P1.find(n=>CY.att(n)=='none');let nl=0;for(let i=0;i<50;i++){const n0=S.fanN;as(nf);CY.rude();ovHide();if(S.fanN!=n0)nl++}o.rudeNonFanNoLoss=nl==0;S.fanN=fan0;S.cyLost={};
 // U Crit Morton
 o.critRes=CY.res().some(r=>r.n=='Crit Morton');
 const it2=SHOP.filter(x=>/^gp_g_d/.test(x[0])).find(x=>CY.itemVal('Crit Morton','i_'+x[0],x[3],'cl',x[3])>0);S.inv.push(it2[0]);as('Crit Morton');CY.sx=CY.sellable().find(x=>x.k=='i_'+it2[0]);const cval=CY.itemVal('Crit Morton','i_'+it2[0],it2[3],'cl',it2[3]);
 o.critPays={val:cval,paid:it2[3],ratio:cval/it2[3]};let crAll=0;['cl','jw','gear','wp','car'].forEach(cat=>{for(let i=0;i<20;i++){if(CY.itemVal('Crit Morton','k'+cat+i,1000,cat,1000)>=1150)crAll++}});o.critAll=crAll;
 const c6=S.cash;CY.sellOffer(cval);o.critSold=S.cash-c6==cval;ovHide();
 c.inv2=null;CY.copClear();sheriffAway();as('Crit Morton');CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;const c7=S.cash;CY.sellOffer(1);o.critNoWeed=S.cash==c7&&!c.inv2&&!CY.cop&&/don't touch/.test(ov());ovHide();
 const fnC=S.fanN;S.fanN=0;S.cyFr['Crit Morton']={n:'Crit Morton',lv:9,fr:59};as('Crit Morton');CY.num();o.critNo59=/get to know/.test(ov())&&!phEns().c.some(x=>x.id=='p:Crit Morton');ovHide();
 S.cyFr['Crit Morton'].fr=60;as('Crit Morton');CY.num();o.critYes60=phEns().c.some(x=>x.id=='p:Crit Morton');ovHide();S.fanN=fnC;
 // W TyPhizzle & Wesscoastt
 {const R1=CY.res().map(x=>x.n);const ty=CY.trait('TyPhizzle');const mk=q=>CRZ.psale[q]/CRZ.pG;
  o.tyW={inPool:R1.includes('TyPhizzle')&&R1.includes('Wesscoastt'),weed:ty.weed,snitch:ty.snitch,q3:CY.weedTop(ty,3),q4:CY.weedTop(ty,4),q4cap:Math.round(mk(4)*1.1*100)/100,q5:CY.weedTop(ty,5),q5cap:Math.round(mk(5)*1.1*100)/100};
  const u={};let N=0;for(let i=0;i<40;i++){CY.pickRes(35).forEach(r=>{u[r.n]=(u[r.n]||0)+1});N++}o.tyW.seen=(u['TyPhizzle']||0)+(u['Wesscoastt']||0)+(u['Tommy Chew Toy']||0);
  const ws=CY.trait('Wesscoastt');let yes=0;const M=2000;for(let i=0;i<M;i++){CY._bpL=null;if(CY.weedTop(ws,1)>0)yes++}CY._bpL=null;let top1=0;while(!(top1=CY.weedTop(ws,1)))CY._bpL=null;
  o.ws={inPool:R1.includes('Wesscoastt'),snitch:ws.snitch,rate:yes/M,q1:top1,q1cap:Math.round(mk(1)*1.15*100)/100,q5:CY.weedTop(ws,5),q5cap:Math.round(mk(5)*1.15*100)/100,steady:CY.weedTop(ws,1)===top1};
  const tc=CY.trait('Tommy Chew Toy');o.tc={inPool:R1.includes('Tommy Chew Toy'),weed:CY.weedTop(tc,5),snitch:tc.snitch,wealth:tc.wealth,no:CY.weedNo(tc)};
  const tq=CY.peds.find(o=>!o.club&&o!==q);const n0=tq.n;tq.n='Tommy Chew Toy';tq.said=null;CY.ped(tq);o.tc.hi=ov().slice(0,140);ovHide();CY.untalk&&CY.untalk();tq.n=n0;tq.said=null;
  // a hater can't make him a snitch
  const fn1=S.fanN;S.fanN=1e9;let sn=0;['Tommy Chew Toy','TyPhizzle','Wesscoastt'].forEach(n=>{if(CY.trait(n).snitch)sn++});S.fanN=fn1;o.tc.celebSnitch=sn}
 // W5 Sharquille O'Beall + Snoop Hogg
 {const R1=CY.res().map(x=>x.n),mk=q=>CRZ.psale[q]/CRZ.pG,sq=CY.trait("Sharquille O'Beall"),sn=CY.trait('Snoop Hogg');
  o.cel={inPool:R1.includes("Sharquille O'Beall")&&R1.includes('Snoop Hogg'),sqWeed:CY.weedTop(sq,5),sqSnitch:sq.snitch,sqNo:CY.weedNo(sq),
   snQ4:CY.weedTop(sn,4),snQ5:CY.weedTop(sn,5),snCap:Math.round(mk(5)*2.5*100)/100,snSnitch:sn.snitch,snNo:CY.weedNo(sn)};
  let a=0;const M=3000;for(let i=0;i<M;i++){if(sn.askNum&&(!sn.askP||Math.random()<sn.askP))a++}o.cel.ask=a/M;
  // phone: give him your number, then count orders over 60 weeks
  crAddG(5,200,0);try{CY.giveNum('Snoop Hogg')}catch(e){o.cel.gerr=String(e)}ovHide();
  const ct=phEns().c.find(x=>x.id=='p:Snoop Hogg');let ords=0,gaps=[],last=null;const _k=window.wkKey;let wk=0;window.wkKey=()=>'tw'+wk;
  for(wk=1;wk<=60;wk++){CY.txtWeek();if(ct&&ct.cyOrd){ords++;if(last!=null)gaps.push(wk-last);last=wk;ct.cyOrd=null}}window.wkKey=_k;
  o.cel.phone=!!ct;o.cel.ords=ords;o.cel.gaps=gaps}
 // V street crimes
 {const R0=Math.random,seq=a=>{let i=0;Math.random=()=>i<a.length?a[i++]:R0()};const far=()=>CY.peds.forEach(o=>{if(o!==q){o.z=pl().z-120;o.x=-11}});const at=(o,d)=>{o.x=pl().x+d;o.z=pl().z};
  const vic=pickN(t=>!t.cop&&!t.rich&&t.att!='fan');CY.copClear();c.inv2=null;delete c.want;
  as(vic);far();at(q,1);CY.ped(q);o.crimeBtn=/Crime/.test(ov());ovHide();
  o.radii={catch:CY.SHERIFF_D,witness:CY.WITNESS_D};
  // pickpocket: unnoticed
  as(vic);q.robbed=0;far();at(q,1);const L=CY.loot(vic),c9=S.cash;seq([.01]);CY.pick(0);Math.random=R0;o.pickOk=S.cash-c9==L.cash&&!CY.cop&&q.robbed==1;ovHide();
  // caught + reported -> 911 for theft
  as(vic);q.robbed=0;far();at(q,1);seq([.99,.1]);CY.pick(1);Math.random=R0;o.pickCaught=!!CY.cop&&CY.cop.o==(L.iv>=5000?'gtheft':'theft');ovHide();CY.copClear();
  // assault -> 911 with assault charge
  as(vic);far();at(q,1);CY.assault();o.assault911=!!CY.cop&&CY.cop.o=='assault';ovHide();CY.copClear();
  // court: assault beaten ~35%, murder never
  const _a=window.crArrest,_t=window.talk,_s=window.save;let beat=0,mb=0,N=1500;window.crArrest=()=>{};window.talk=()=>{};window.save=()=>{};
  for(let i=0;i<N;i++){CY.court('assault','x');if(CY.lastCourt=='beat')beat++;CY.court('murder','x');if(CY.lastCourt=='beat')mb++}
  window.crArrest=_a;window.talk=_t;window.save=_s;o.beatRate=beat/N;o.murderBeat=mb;
  seq([.01]);CY.court('assaultF','x');Math.random=R0;o.beatButFled=/NOT GUILTY/.test(ov())&&/running from the police/.test(ov());ovHide();
  // kill: needs a weapon
  c.wp=[];as(vic);far();at(q,1);CY.crime();o.noWeaponNoKill=!/Kill with/.test(ov())&&/needs a weapon/.test(ov());ovHide();
  c.wp=['dag'];
  // witness 10 away (inside 14, outside the sheriff's 7) -> 911 for murder
  const wit=CY.peds.find(o=>o!==q&&!o.club&&!CY.isSheriff(o));as(vic);far();at(q,1);at(wit,CY.WITNESS_D*.7);o.witDbg={d:Math.hypot(wit.x-pl().x,wit.z-pl().z),near:CY.near(CY.WITNESS_D,q).length,cop:!!CY.cop,cur:LR.cur===q,city:!!LR.city};seq([.01]);CY.kill('dag');Math.random=R0;o.witDbg.lk=CY.lastKill;o.witDbg.cop2=CY.cop&&CY.cop.o;o.witnessed=!!CY.cop&&CY.cop.o=='murder'&&!!(S.cyDead||{})[vic];ovHide();CY.copClear();
  // alone (nearest person 20 away) -> nobody calls
  const vic2=pickN((t,n)=>!t.cop&&!t.rich&&!(S.cyDead||{})[n]&&n!=vic);const q2=CY.peds.find(o=>o!==wit&&!o.club&&!CY.isSheriff(o)&&o!==q);q2.n=vic2;LR.cur=q2;CY.peds.forEach(o=>{if(o!==q2){o.z=pl().z-120;o.x=-11}});at(q2,1);at(wit,CY.WITNESS_D+5);c.inv2=null;
  seq([.01,.99]);CY.kill('dag');Math.random=R0;o.aloneDbg={cop:CY.cop&&CY.cop.o,dead:!!(S.cyDead||{})[vic2],inPeds:CY.peds.includes(q2),inv2:!!c.inv2,lk:CY.lastKill};o.alone=!CY.cop&&!!(S.cyDead||{})[vic2]&&!CY.peds.includes(q2);o.deadGone=!CY.pickRes(300).some(r=>r.n==vic2);ovHide();
  // sheriff 10 away sees a kill -> busted on the spot
  const sh2=CY.peds.find(o=>!o.club&&CY.isSheriff(o))||(()=>{const o=CY.peds.find(o=>!o.club&&o!==wit&&o!==q);o.n='Sheriff Buford T. Justice';return o})();const q3=CY.peds.find(o=>!o.club&&!CY.isSheriff(o)&&o!==wit);if(sh2&&q3){LR.cur=q3;CY.peds.forEach(o=>{if(o!==q3){o.z=pl().z-120;o.x=-11}});at(q3,1);at(sh2,CY.WITNESS_D*.8);seq([.01]);CY.kill('dag');Math.random=R0;o.sheriffSawKill=/Sheriff/.test(ov())&&/murder|attempt/i.test(ov())}else o.sheriffSawKill='nosheriff';ovHide();CY.copClear();c.inv2=null;
  // failed kill -> attempted murder, victim calls
  const q4=CY.peds.find(o=>!o.club&&!CY.isSheriff(o)&&o!==wit&&o!==q3);LR.cur=q4;CY.peds.forEach(o=>{if(o!==q4){o.z=pl().z-120;o.x=-11}});at(q4,1);seq([.99]);CY.kill('dag');Math.random=R0;o.failedKill=!!CY.cop&&CY.cop.o=='attempt';ovHide();CY.copClear();
  Math.random=R0}
 // N saved
 save();const s2=mig(JSON.parse(JSON.stringify(S)));o.saved=!!(s2.cyWB&&s2.cyWB[hn]&&s2.cyWB[hn].n>=2)&&s2.cyFr&&s2.cyFr['Crit Morton']&&s2.cyFr['Crit Morton'].fr==60;
 }catch(e){o.err=e.stack.slice(0,400)}return o});
if(r.err)console.log('ERR',r.err);
F('A_residents_fixed_unique',r.resN==320&&r.resUnique&&r.resSame&&r.allResidents&&r.namesUnique,r);
F("A_how_many",r.peds==35&&r.club==12&&r.shop==10,{street:r.peds,club:r.club,inStores:r.shop});
F('B_rates_55_and_2',Math.abs(r.weedRate-.55)<.03&&Math.abs(r.snitchRate-.02)<.007,{weed:r.weedRate,snitch:r.snitchRate});
F('C_same_face_every_visit',(r.overlap||0)>=3&&!r.faceChanged,{overlap:r.overlap,changed:r.faceChanged});
F('D_sell_button',r.sellBtn,null);
F('E_weed_sale',r.weedFirst&&r.sold&&r.sold.cash==r.sold.want&&r.sold.g==3.5&&r.sold.rec==1&&!r.sold.inv2,{first:r.weedFirst,sold:r.sold});
F('E2_asks_number_phone_texts',r.askedNum&&r.inPhone&&r.texted&&r.orderCard&&r.phoneSale,{asked:r.askedNum,phone:r.inPhone,texted:r.texted,card:r.orderCard,sale:r.phoneSale});
F('E3_buyer_types',r.types&&['strong','cheap','reg','desp','bulk'].every(k=>r.types[k]>0)&&Math.abs(r.types.reg/Object.values(r.types).reduce((a,b)=>a+b,0)-.35)<.03&&r.strongNoQ3&&r.cheapMax<=26&&r.despAvg>r.regAvg*1.2&&r.bulkMin,{types:r.types,cheapMax:r.cheapMax,desp:r.despAvg,reg:r.regAvg,strong:r.strongNoQ3,bulk:r.bulkMin});
F('E4_75pct_ask_number',Math.abs(r.askRate-.75)<.03,r.askRate);
F('E5_custom_residents',r.custom,null);
F('F_counteroffer',r.counterOk&&r.counterSale,r.counterTxt);
F('G_non_smoker_refuses',r.noSmoke,null);
F('H_snitch_calls_911_officer_comes',r.snitchFound&&r.copCalled&&r.copFarStart&&r.copRunsAtYou&&r.copStops&&r.honestRep===0,{called:r.copCalled,far:r.copFarStart,runs:r.copRunsAtYou,stops:r.copStops,honest:r.honestRep});
F('H2_run_wanted_no_play_turn_in',r.wanted&&r.cantPlay&&r.hubCard&&r.turnIn&&r.cop2&&r.leftWanted,{wanted:r.wanted,cantPlay:r.cantPlay,card:r.hubCard,turnIn:r.turnIn,txt:r.turnTxt,left:r.leftWanted});
F('H3_sheriff_close_busts_far_ok',r.sheriffRes&&r.sheriffClose&&r.sheriffFar&&r.sellToSheriff,{res:r.sheriffRes,close:r.sheriffClose,far:r.sheriffFar,toHim:r.sellToSheriff});
F('H4_people_rotate_equal_chance',r.rotated&&r.uniform&&r.uniform.min>r.uniform.exp*.7&&r.uniform.max<r.uniform.exp*1.3,{rotated:r.rotated,u:r.uniform});
F('I_past_buyer_never_turns',r.pastBuyerNotSnitch&&r.snitchStays,null);
F('J_delta8_never_reported',r.d8NotReported&&r.d8Down,null);
F('K_sell_item_you_set_price',r.shirtListed&&r.itemCounter&&r.itemSold&&r.itemSold.cash==r.itemSold.val&&r.itemSold.gone&&r.itemSold.unworn,r.itemSold);
F('K_some_pay_more_most_less',r.itemSpread&&r.itemSpread.above>0&&r.itemSpread.below>r.itemSpread.above*2,r.itemSpread);
F('L_three_bad_offers_walks',r.walked&&r.walkedTxt,null);
F('M_car',r.carBuyer&&r.carSold,null);
F('P_fans_haters_bigtime',Math.abs(r.big.fan-.65)<.03&&Math.abs(r.big.hater-.08)<.015&&r.small.fan<.1&&r.mid.fan<r.big.fan&&r.mid.fan>r.small.fan,{big:r.big,mid:r.mid,small:r.small});
F('Q_opening_lines',r.fanHi&&r.haterHi,{fan:r.fanHi,hater:r.haterHi});
F('R_be_friendly_1_to_5',r.friendlyUp>=1&&r.friendlyUp<=5&&r.friendlyOnce,{up:r.friendlyUp,once:r.friendlyOnce});
F('S_rude_fan_75pct',Math.abs(r.rudeRate-.75)<.07&&r.fanDropOk&&r.rudeNonFanNoLoss,{rate:r.rudeRate,drop:r.fanDropOk,nonFan:r.rudeNonFanNoLoss});
F('T_haters_snitch',r.haterSnitch,null);
F('U_crit_morton',r.critRes&&r.critPays.ratio>=1.15&&r.critAll>=85&&r.critSold&&r.critNoWeed&&r.critNo59&&r.critYes60,{often:r.critOften,pays:r.critPays,all:r.critAll,sold:r.critSold,weed:r.critNoWeed,n59:r.critNo59,n60:r.critYes60});
F('V1_crime_option',r.crimeBtn&&r.radii.witness>r.radii.catch,{btn:r.crimeBtn,radii:r.radii});
F('V2_pickpocket',r.pickOk&&r.pickCaught,{ok:r.pickOk,caught:r.pickCaught});
F('V3_assault_35pct_beat',r.assault911&&Math.abs(r.beatRate-.35)<.04&&r.murderBeat===0&&r.beatButFled,{a911:r.assault911,beat:r.beatRate,murder:r.murderBeat,fled:r.beatButFled});
F('V4_kill_only_alone',r.noWeaponNoKill&&r.witnessed&&r.alone&&r.deadGone&&r.sheriffSawKill===true&&r.failedKill,{adbg:r.aloneDbg,dbg:r.witDbg,noWpn:r.noWeaponNoKill,wit:r.witnessed,alone:r.alone,gone:r.deadGone,sheriff:r.sheriffSawKill,fail:r.failedKill});
F('W_typhizzle_wesscoastt',r.tyW.inPool&&r.tyW.weed&&!r.tyW.snitch&&r.tyW.q3===0&&r.tyW.q4>0&&r.tyW.q4<=r.tyW.q4cap&&r.tyW.q4>=r.tyW.q4cap*.98&&r.tyW.q5<=r.tyW.q5cap,r.tyW);
F('W2_wesscoastt',r.ws.inPool&&!r.ws.snitch&&Math.abs(r.ws.rate-.6)<.04&&r.ws.q1>0&&r.ws.q1<=r.ws.q1cap&&r.ws.q5<=r.ws.q5cap&&r.ws.steady,r.ws);
F('W3_tommy_chew_toy',r.tc.inPool&&r.tc.weed===0&&!r.tc.snitch&&r.tc.wealth>=1e12&&/chew|boat|stock/i.test(r.tc.no)&&/Tommy|Goaty|rich|lawyer|service/i.test(r.tc.hi)&&r.tc.celebSnitch===0,r.tc);
F('W4_celebs_show_up',r.tyW.seen>0,r.tyW.seen);
F('W5_sharq_snoop',r.cel.inPool&&r.cel.sqWeed===0&&!r.cel.sqSnitch&&/smoke|touched/.test(r.cel.sqNo)&&r.cel.snQ4===0&&Math.abs(r.cel.snQ5-r.cel.snCap)<.02&&!r.cel.snSnitch&&Math.abs(r.cel.ask-.17)<.03&&r.cel.phone&&r.cel.ords>=4&&r.cel.ords<=7&&r.cel.gaps.every(g=>g>=8&&g<=13),r.cel);
F('N_saved',r.saved,null);
F('no_err',!r.err,r.err);
const ers=errs.filter(x=>!/ERR_FAILED|favicon|Failed to load/.test(x));F('no_js_errors',!ers.length,ers.slice(0,5));
let pass=0;for(const k in R){console.log((R[k].ok?'PASS ':'FAIL ')+k+'  '+String(JSON.stringify(R[k].info)).slice(0,500));if(R[k].ok)pass++}
console.log(pass==Object.keys(R).length?'SELL OK':'SELL FAIL',pass+'/'+Object.keys(R).length);await b.close()})();
