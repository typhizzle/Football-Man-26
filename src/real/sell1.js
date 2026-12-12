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
 hub();cityWalk();await w(800);
 const street=CY.peds.filter(q=>!q.club),all=CY.peds;o.peds=street.length;o.club=all.length-street.length;
 o.allResidents=all.every(q=>P1.includes(q.n));o.namesUnique=new Set(all.map(q=>q.n)).size==all.length;
 // B rates (whole population + 5,000 extra names)
 let wN=0,sN=0,T=0;const names=P1.concat(Array.from({length:5000},(_,i)=>'Zed Test'+i));names.forEach(n=>{const t=CY.trait(n);T++;if(t.weed)wN++;if(t.snitch)sN++});o.weedRate=wN/T;o.snitchRate=sN/T;
 // C same face every visit
 const seen={};const look=()=>CY.peds.forEach(q=>{const k=JSON.stringify([q.ap.sk,q.ap.hr,q.ap.hcl,q.fem]);if(seen[q.n]&&seen[q.n]!=k)o.faceChanged=(o.faceChanged||0)+1;if(seen[q.n])o.overlap=(o.overlap||0)+1;seen[q.n]=k});
 look();S.cyFr=S.cyFr||{};CY.peds.forEach(q=>S.cyFr[q.n]={n:q.n,lv:3});
 for(let v=0;v<3;v++){hub();cityWalk();await w(600);look()}
 // D sell button in a conversation
 const q=CY.peds.find(x=>!x.club);LR.cur=q;CY.ped(q);o.sellBtn=/Sell something/.test(ov());ovHide();
 // set-up: cash + weed + money
 const c=crEns();crAddG(3,30,0);crAddG(5,10,0);S.cash=1000;
 const tr=n=>CY.trait(n),pickN=f=>P1.find(n=>f(tr(n),n));const as=(n)=>{q.n=n;q.walked=0;q.tries=0;LR.cur=q};
 // E honest weed buyer at his price
 const hn=pickN(t=>t.weed&&!t.snitch&&CY.weedTop(t,3)>=8&&t.gMax>=3.5&&!t.gMin&&t.askNum);as(hn);CY.sellMenu();const menu=sh();o.weedFirst=/🌿 Weed/.test(menu)&&menu.indexOf('🌿 Weed')<Math.max(1,menu.search(/🫧|🎯|👕|💍|🚗/)>=0?menu.search(/🫧|🎯|👕|💍|🚗/):1e9);
 const top=CY.weedTop(tr(hn),3),px=Math.floor(top);CY.sellPick('w3');CY.sg=3.5;CY.sellPick('w3');document.getElementById('cysp').value=px;const cash0=S.cash,g0=c.wd[3];CY.sellOffer();
 o.sold={cash:S.cash-cash0,want:Math.round(3.5*px),g:+(g0-c.wd[3]).toFixed(2),rec:S.cyWB&&S.cyWB[hn]&&S.cyWB[hn].n,inv2:!!c.inv2,txt:ov().slice(0,80)};
 o.askedNum=/your number/.test(ov())&&/Give my number/.test(ov());CY.giveNum(hn);ovHide();const ct=phEns().c.find(x=>x.id=='p:'+hn);o.inPhone=!!(ct&&ct.cyB&&S.cyWB[hn].ph);
 // he texts for more (forced 100% for the test) and you sell from the phone
 const tx0=CY.SELLZ.txt;CY.SELLZ.txt=1;S.cyTx=null;CY.txtWeek();CY.SELLZ.txt=tx0;o.texted=!!(ct&&ct.cyOrd&&ct.un);
 if(ct&&ct.cyOrd){const i=S.ph.c.indexOf(ct);phThread(i);o.orderCard=/wants/.test(document.getElementById('ui').innerText);const og=ct.cyOrd.g;if(c.wd[3]<og)crAddG(3,og,0);const c5=S.cash,g5=c.wd[3];
  window.prompt=()=>String(Math.floor(CY.weedTop(tr(hn),3)));CY.ordStrain(i,3);o.phoneSale=S.cash-c5==Math.round(og*Math.floor(CY.weedTop(tr(hn),3)))&&Math.abs(g5-c.wd[3]-og)<1e-6&&!ct.cyOrd;window.prompt=(a,d)=>d||'Buddy';ovHide();hub();cityWalk();await w(500)}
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
 const nn=pickN(t=>!t.weed&&!t.snitch);as(nn);CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;const c2=S.cash;CY.sellOffer(1);o.noSmoke=/don't smoke|Not my thing|I'm good/.test(ov())&&S.cash==c2;ovHide();
 // H snitch reports (forced 100% for the test), honest buyer never does
 const rep0=CRZ.snitchRep;CRZ.snitchRep=1;S.st='Texas';
 const sn=pickN(t=>t.snitch&&CY.weedTop(t,3)>=1&&t.gMax>=1);o.snitchFound=!!sn;
 if(sn){c.inv2=null;if(c.d8g)c.d8g[3]=0;as(sn);CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;CY.sellOffer(1);o.snitchReported=!!c.inv2&&/police/.test(c.inv2.t||'');ovHide()}
 c.inv2=null;let honestRep=0;for(let i=0;i<30;i++){as(hn);CY.sx=CY.sellable().find(x=>x.k=='w3');if(!CY.sx){crAddG(3,30,0);CY.sx=CY.sellable().find(x=>x.k=='w3')}CY.sg=1;CY.sellOffer(1);if(c.inv2)honestRep++;ovHide()}o.honestRep=honestRep;
 // I past honest buyer never turns, even if his roll said snitch
 if(sn){const x=sn;const keep=S.cyWB[x];S.cyWB[x]={g:1,d:10,n:1};o.pastBuyerNotSnitch=CY.trait(x).snitch===false;S.cyWB[x]=keep;o.snitchStays=CY.trait(x).snitch===true}
 // J Delta 8 (all grams Delta 8 in a non-legal state) is never reported
 if(sn){c.inv2=null;cyD8();c.d8g[5]=c.wd[5];as(sn);CY.sx=CY.sellable().find(x=>x.k=='w5');CY.sg=1;CY.sellOffer(1);o.d8NotReported=!c.inv2;o.d8Down=c.d8g[5]<c.wd[5]+1e-9;ovHide()}
 CRZ.snitchRep=rep0;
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
 carsEns().push({id:'ctest',m:CY.CARS[0][0],fuel:100,cond:100,odo:0});S.car='ctest';S.carAt='home';const cn=P1.find(n=>CY.itemVal(n,'c_ctest',3600,'car')>=500);o.carBuyer=!!cn;
 if(cn){as(cn);CY.sx=CY.sellable().find(x=>x.k=='c_ctest');const v=CY.itemVal(cn,'c_ctest',CY.sx.mk,'car');const c4=S.cash;CY.sellOffer(v);o.carSold=S.cash-c4==v&&!carsEns().some(x=>x.id=='ctest')&&S.car!=='ctest';ovHide()}
 // P fans / haters by fame
 const pool=P1.concat(Array.from({length:5000},(_,i)=>'Fan Test'+i));const rate=F0=>{const k=S.fanN;S.fanN=F0;let f=0,h=0;pool.forEach(n=>{const a=CY.att(n);if(a=='fan')f++;if(a=='hater')h++});S.fanN=k;return {fan:f/pool.length,hater:h/pool.length}};
 o.big=rate(1e9);o.small=rate(3000);o.mid=rate(1e6);
 const fan0=S.fanN;S.fanN=1e9;
 const fn=P1.find(n=>CY.att(n)=='fan'&&!CY.trait(n).rich),hn2=P1.find(n=>CY.att(n)=='hater');
 as(fn);q.said=null;q.fd=0;CY.ped(q);o.fanHi=/huge fan|jersey|Huge fan/i.test(ov())&&/· fan/.test(ov());const fr0=CY.fr(fn);CY.friendly();o.friendlyUp=CY.fr(fn)-fr0;o.friendlyOnce=!/Be friendly/.test(ov());ovHide();
 as(hn2);q.said=null;CY.ped(q);o.haterHi=/hater|Not a fan|fantasy/i.test(ov());ovHide();o.haterSnitch=CY.trait(hn2).snitch===true;
 let lost=0,tries=0,fanDrop=0;for(let i=0;i<400;i++){S.cyLost={};const n0=S.fanN;as(fn);CY.rude();ovHide();tries++;if(CY.lastRude.lost){lost++;fanDrop+=n0-S.fanN}}o.rudeRate=lost/tries;o.fanDropOk=fanDrop==lost;S.cyLost={};
 const nf=P1.find(n=>CY.att(n)=='none');let nl=0;for(let i=0;i<50;i++){const n0=S.fanN;as(nf);CY.rude();ovHide();if(S.fanN!=n0)nl++}o.rudeNonFanNoLoss=nl==0;S.fanN=fan0;S.cyLost={};
 // U Crit Morton
 o.critRes=CY.res()[0].n=='Crit Morton';let cv=0;for(let i=0;i<40;i++)if(CY.pickRes(47).some(r=>r.n=='Crit Morton'))cv++;o.critOften=cv;
 const it2=SHOP.find(x=>/^gp_g_d/.test(x[0]));S.inv.push(it2[0]);as('Crit Morton');CY.sx=CY.sellable().find(x=>x.k=='i_'+it2[0]);const cval=CY.itemVal('Crit Morton','i_'+it2[0],it2[3],'cl',it2[3]);
 o.critPays={val:cval,paid:it2[3],ratio:cval/it2[3]};let crAll=0;['cl','jw','gear','wp','car'].forEach(cat=>{for(let i=0;i<20;i++){if(CY.itemVal('Crit Morton','k'+cat+i,1000,cat,1000)>=1150)crAll++}});o.critAll=crAll;
 const c6=S.cash;CY.sellOffer(cval);o.critSold=S.cash-c6==cval;ovHide();
 CRZ.snitchRep=1;c.inv2=null;as('Crit Morton');CY.sx=CY.sellable().find(x=>x.k=='w3');CY.sg=1;const c7=S.cash;CY.sellOffer(1);o.critNoWeed=S.cash==c7&&!c.inv2&&/don't touch/.test(ov());ovHide();CRZ.snitchRep=rep0;
 S.cyFr['Crit Morton']={n:'Crit Morton',lv:9,fr:59};as('Crit Morton');CY.num();o.critNo59=/get to know/.test(ov())&&!phEns().c.some(x=>x.id=='p:Crit Morton');ovHide();
 S.cyFr['Crit Morton'].fr=60;as('Crit Morton');CY.num();o.critYes60=phEns().c.some(x=>x.id=='p:Crit Morton');ovHide();
 // N saved
 save();const s2=mig(JSON.parse(JSON.stringify(S)));o.saved=!!(s2.cyWB&&s2.cyWB[hn]&&s2.cyWB[hn].n>=2)&&s2.cyFr&&s2.cyFr['Crit Morton']&&s2.cyFr['Crit Morton'].fr==60;
 }catch(e){o.err=e.stack.slice(0,400)}return o});
F('A_residents_fixed_unique',r.resN==320&&r.resUnique&&r.resSame&&r.allResidents&&r.namesUnique,r);
F('A_how_many',r.peds==35&&r.club==12,{street:r.peds,club:r.club});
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
F('H_snitch_reports_honest_never',r.snitchFound&&r.snitchReported&&r.honestRep===0,{rep:r.snitchReported,honest:r.honestRep});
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
F('U_crit_morton',r.critRes&&r.critOften>=18&&r.critPays.ratio>=1.15&&r.critAll>=85&&r.critSold&&r.critNoWeed&&r.critNo59&&r.critYes60,{often:r.critOften,pays:r.critPays,all:r.critAll,sold:r.critSold,weed:r.critNoWeed,n59:r.critNo59,n60:r.critYes60});
F('N_saved',r.saved,null);
F('no_err',!r.err,r.err);
const ers=errs.filter(x=>!/ERR_FAILED|favicon|Failed to load/.test(x));F('no_js_errors',!ers.length,ers.slice(0,5));
let pass=0;for(const k in R){console.log((R[k].ok?'PASS ':'FAIL ')+k+'  '+JSON.stringify(R[k].info).slice(0,500));if(R[k].ok)pass++}
console.log(pass==Object.keys(R).length?'SELL OK':'SELL FAIL',pass+'/'+Object.keys(R).length);await b.close()})();
