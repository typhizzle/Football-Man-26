// CANNABIS v2 + GEAR + DELIVERY + HOUSE TABLE + SMOKING/HIGH + CRIME MENU + CONTROLLER (Tyler 2026-11-29, V 0.0.2.0000). Fails loudly.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});await pg.setViewport({width:1280,height:800});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};const W=ms=>new Promise(r=>setTimeout(r,ms));try{window.confirm=()=>true;window.alert=()=>{};S=mig(JSON.parse(j));save=()=>{};HM='';hub();ovHide();
 const c=crEns();S.cash=1e7;const q0={...S.q},ov0=qo(S.q),lab=e=>e?(e.textContent||'').trim():'';
 // 1. controller: Add keeps your place; down reaches Checkout; every strain chip and Find a buyer reachable
 CTL.mode='pad';CRTAB='c';CRCART.length=0;crShopV();const adds=()=>[...ui.querySelectorAll('button')].filter(x=>/Add to cart/.test(x.textContent));ctlSet(adds()[4]);ctlPress();F(CTL.sel&&CTL.sel.isConnected&&/Add to cart/.test(lab(CTL.sel)),'Add lost the controller spot');F(CRCART.length===1,'not added');
 let hitCk=false;for(let i=0;i<40&&!hitCk;i++){ctlNav(0,1);if(/Checkout/.test(lab(CTL.sel)))hitCk=true}F(hitCk,'controller cannot reach Checkout');
 ctlSet(ui.querySelector('button'));const seen=new Set();for(let i=0;i<120;i++){ctlNav(i%9<8?1:0,i%9<8?0:1);seen.add(lab(CTL.sel))}F([...seen].some(x=>/Gear/.test(x))&&[...seen].some(x=>/Bulk/.test(x)),'shop not fully reachable: '+[...seen].slice(0,12).join('|'));
 // 2. buy cannabis (grams + bulk) and gear; it is DELIVERED, collected, put on the table
 CRCART.length=0;crAdd2('c4');CRSZ.c5='b';crAdd2('c5');CRTAB='g';['b5','pipe'].forEach(k=>crAdd2(k));CRQT.gjt=3;crAdd2('jt');CRQT.grl=2;crAdd2('rl');crAdd2('b5');F(CRCART.filter(x=>x.k=='b5').length===1,'bong added twice');
 const cash0=S.cash;crCheckout();F(cash0-S.cash===80+2000+15000+30+3*5+2*10,'checkout total '+(cash0-S.cash));F(!c.gear.own.b5&&c.ord.length===1,'gear not waiting for delivery');
 c.ord[0].eta=Date.now()-1;await W(2300);F(c.pkg.length===1,'delivery did not arrive on time');F(/delivered/.test((document.getElementById('crtoast')||{}).textContent||''),'no delivery notification');
 // the package and the table are in the 3D house
 homeWalk();F(LR&&LR.O.some(x=>x.k=='hpkg'),'no package at the door');hmAct(LR.O.find(x=>x.k=='hpkg'));await W(150);F(c.gear.own.b5&&c.gear.own.pipe&&c.gear.jt===15&&c.gear.rl===10&&c.wd[5]===84&&c.wd[4]===5,'collect wrong '+JSON.stringify([c.gear,c.wd]));ovHide();CRMOD=0;
 F(LR.O.some(x=>x.k=='hweed')&&!LR.O.some(x=>x.k=='hpkg'),'table missing or package still there');F((LR.props||[]).some(p=>p.cr),'table has no collision');
 // 3. smoke at home in 3D with the ultimate bong: gear in hand, inventory down, high builds; ratings untouched
 hmAct(LR.O.find(x=>x.k=='hweed'));F(/Your table/.test(ov.innerHTML),'table menu');CRSMK.q=5;CRSMK.e='b5';crSmokeMenu();F(/Light it up/.test(ov.innerHTML),'smoke menu not in the popup layer');crSmoke();F(LR.smk&&LR.smk.e==='b5','no smoking animation');F(c.wd[5]===83.75,'grams not deducted '+c.wd[5]);
 let puffs=0;for(let i=0;i<100&&LR.smk;i++){lrTick(.1);puffs=Math.max(puffs,(LR.smk&&LR.smk.puffs.length)||0)}F(!LR.smk&&puffs>0,'animation did not finish / no smoke');F(c.high&&c.high.n===1&&c.high.pot>=85&&c.high.pot<=100&&Math.abs(c.high.lv-c.high.pot*.6)<.01,'5-star potency/level wrong '+JSON.stringify(c.high));F(c.high.dur===30*60000,'1 smoke should be 30 min');
 c.high.cur=c.high.lv;await W(650);F(/HIGH LEVEL: \d+%/.test((document.getElementById('crhud')||{}).textContent||''),'no HIGH LEVEL HUD');const flt=(document.getElementById('c3').style.filter||'');F(/saturate/.test(flt)&&!/sepia/.test(flt),'no high visuals: '+flt);const lvA=crHighLevel();c.high.act=c.high.dur-60000;F(crHighLevel()<lvA,'no fade near the end');c.high.act=c.high.dur+1;c.high.last=Date.now()-1000;crHiTick();F(!c.high&&crHighLevel()===0,'high never ends');await W(600);F(!document.getElementById('crhud')||document.getElementById('crhud').style.display==='none','HUD stays after sober');
 F(JSON.stringify(q0)===JSON.stringify(S.q)&&qo(S.q)===ov0,'ratings changed');
 // a joint in 2D: joint used, 0.5g
 hmExit(1);c.high=null;CRSMK.q=4;CRSMK.e='jt';crSmokeMenu();crSmoke();F(c.gear.jt===14&&c.wd[4]===4.5,'joint use wrong');await W(7800);F(crHigh()>0,'no high after joint');
 // potency rolls inside each star band and varies; more smokes = higher level (max 100) and longer high; skipping time clears it
 for(let q=1;q<=5;q++){const R_=new Set();for(let i=0;i<60;i++){const p=crRollPot(q);R_.add(p);F(p>=CRZ.potBand[q][0]&&p<=CRZ.potBand[q][1],'potency out of band q'+q+' '+p)}F(R_.size>3,'potency never varies q'+q)}
 c.high=null;crHighAdd(5);crHighAdd(5);F(c.high.n===2&&c.high.dur===45*60000,'2 smokes should be 45 min');crHighAdd(5);crHighAdd(5);F(c.high.dur===60*60000&&c.high.lv===100,'3+ smokes 60 min, level capped at 100');
 c.liveG=0;crAdv(1,0);F(!c.high,'simmed week did not clear the high');c.high=null;crHighAdd(3);c.liveG=1;crAdv(1,0);F(!!c.high,'a live-played week should not clear the high');c.high=null;crHighAdd(3);const a0=c.high.act;c.high.last=Date.now()-3600000;crHiTick();F(c.high.act===a0,'high ran while the game was closed');c.high=null;
 // 4. selling: your own price; a non-snitch never gets you caught
 const P=crPool(),B=P.filter(p=>crHas(p.n,8)&&!crHas(p.n,32)&&crBuyerEval(p.n,5,30)==='yes').slice(0,30);c.inv2=null;for(const p of B){crSellTo(p.n,5,1,30);ovHide();CRMOD=0;CRQ.length=0}F(!c.inv2,'non-snitch sale got you caught');
 let a10=0,a60=0;const BB=P.filter(p=>crHas(p.n,8));BB.forEach(p=>{if(crBuyerEval(p.n,5,10)==='yes')a10++;if(crBuyerEval(p.n,5,60)==='yes')a60++});F(a10>a60&&a60>0,'cheaper price should sell to more people');
 // 5. Crime menu: career menu button, real players off limits, steal shows what he has, murder in the locker room = arrest
 HM='';hub();await W(150);F(!!document.getElementById('crbtn'),'no Crime button in the career menu');crCrimeV();F(/Your teammates/.test(ui.innerHTML),'crime menu');
 const real=Object.values(S.ro).flat().find(x=>x&&x.n&&!isGen(x.n));const before=ui.innerHTML;crWho(real.n);F(ui.innerHTML===before,'real player targetable');
 const v=crPool(0)[0].n;crWho(v);F(/carrying about \$/.test(ui.innerHTML),'steal does not show loot');c.wp=['knife','rev'];crWho(v);crHitPick2(v,'lock');F(/Kills 65% of the time/.test(ui.innerHTML)&&/Kills 72% of the time/.test(ui.innerHTML),'weapon odds not shown');
 crHit(v,'knife','lock');await W(400);F(/under arrest/.test(ov.innerHTML),'locker-room murder did not get you arrested');ovHide();CRMOD=0;CRQ.length=0;
 crPawnV();F(/Kills 65% of the time/.test(ui.innerHTML),'pawn shop odds');
 S.noCrime=1;HM='';hub();await W(150);F(!document.getElementById('crbtn'),'Crime tab still there with crime off');phoneV();F(!/Green Leaf/.test(ui.innerHTML),'crime apps with crime off');S.noCrime=0;HM='';hub();await W(150);F(!!document.getElementById('crbtn'),'Crime tab missing with crime on');
 const keepS=S;newC();F(!!document.getElementById('crnew')&&document.getElementById('crnew').value==='on','no crime choice on the create screen (default on)');CRNEWV='off';CRPEND=1;S={...keepS};crEns();F(S.noCrime===1,'create-screen Off not applied');CRNEWV='on';CRPEND=1;crEns();F(S.noCrime===0,'create-screen On not applied');S=keepS;
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}o.ok=!o.err&&!o.f.length;return o},j);r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
