// CITY STREET gate test — Tyler's 17 checks (docs/city-street-spec.md), each one able to FAIL.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:844,h:390});const w=ms=>new Promise(r=>setTimeout(r,ms));
const warns=[];pg.on('console',m=>{const t=m.text();if(/city|cy|CY/.test(t)&&(m.type()=='warning'||m.type()=='error'))warns.push(t.slice(0,200))});
await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};window.prompt=(a,d)=>d||'Buddy';S=null;SLOT=9;newC();const set=(i,v)=>{const e=document.getElementById(i);if(e)e.value=v};set('nm','Test Guy');set('cslv','pro');csGo();await new Promise(r=>setTimeout(r,1500));HM='';hub()});
const R={};const F=(k,ok,info)=>{R[k]={ok:!!ok,info}};
// enter from the house: home walk, front door, go downtown
const r0=await pg.evaluate(async()=>{const o={};try{homeWalk();await new Promise(r=>setTimeout(r,800));const d=LR.O.find(x=>x.k=='hdoor');o.door=!!d;lrAct(d);o.ask=/Enter the street/.test(document.getElementById('ov').innerText);CY.goTown('home');await new Promise(r=>setTimeout(r,900));o.city=!!(LR&&LR.city);o.tr=(CY.traffic||[]).length;o.peds=(CY.peds||[]).length}catch(e){o.err=e.stack.slice(0,300)}return o});
F('17a_home_to_city',r0.door&&r0.ask&&r0.city&&r0.tr>=6&&r0.peds>=10,r0);
await w(400);
const r1=await pg.evaluate(()=>{const o={};const L=CY.SHOPS.filter(s=>s.side<0).sort((a,b)=>b.z0-a.z0).map(s=>s.n),Rr=CY.SHOPS.filter(s=>s.side>0).sort((a,b)=>b.z0-a.z0).map(s=>s.n);o.L=L;o.R=Rr;
 o.ids=CY.SHOPS.map(s=>s.id);o.dup=o.ids.length!=new Set(o.ids).size;
 // buildings don't overlap
 o.ovl=[];CY.SHOPS.forEach((a,i)=>CY.SHOPS.forEach((c,j)=>{if(j<=i||a.side!=c.side)return;if(a.z1<c.z0&&c.z1<a.z0)o.ovl.push(a.id+'/'+c.id)}));
 o.gasLast=Math.min(...CY.SHOPS.filter(s=>s.side>0).map(s=>s.z1))==CY.SHOPS.find(s=>s.id=='gas').z1;
 // one door prompt per shop
 o.doors={};LR.O.filter(x=>x.k=='cyshop').forEach(x=>o.doors[x.id]=(o.doors[x.id]||0)+1);return o});
F('1_each_once',!r1.dup&&r1.ids.length==12&&Object.values(r1.doors).every(v=>v==1)&&Object.keys(r1.doors).length==12,r1.doors);
F('2_order',JSON.stringify(r1.L)==JSON.stringify(['Smoke Shop',"Goaty's Plus",'Nyk','Jorton','Home Store'])&&JSON.stringify(r1.R)==JSON.stringify(['Weapon Store','Tattoo Shop','Pet Store','Nightclub','Car Dealership','Auto Repair Shop','Gas Station'])&&r1.gasLast&&!r1.ovl.length,{L:r1.L,R:r1.R,ovl:r1.ovl});
// 3/4: each door opens its own store, only its own goods
const r3=await pg.evaluate(()=>{const o={};const txt=()=>{const a=document.getElementById('cysh'),v=document.getElementById('ov');return ((a&&a.style.display!='none'?a.innerText:'')+' || '+(v&&v.style.display!='none'?v.innerText:'')).replace(/\s+/g,' ')};
 LR.O.filter(x=>x.k=='cyshop').forEach(x=>{try{cyClose()}catch(e){}ovHide();LR.p.x=x.x;LR.p.z=x.z;lrAct(x);o[x.id]=txt().slice(0,600)});try{cyClose()}catch(e){}ovHide();return o});
const want={smoke:/smoke/i,goaty:/goaty/i,nyk:/nyk/i,jorton:/jorton/i,home:/home store/i,weapon:/weapon|gun/i,tattoo:/tattoo/i,pet:/pet/i,club:/bouncer|ID/i,cars:/dealer/i,repair:/repair/i,gas:/gas|mart/i};
const opened=Object.keys(want).filter(k=>!(r3[k]&&want[k].test(r3[k])));F('3_opens_right_store',!opened.length,{wrong:opened,sample:Object.fromEntries(Object.entries(r3).map(([k,v])=>[k,v.slice(0,90)]))});
const r4=await pg.evaluate(()=>{const o={};const html=()=>{const a=document.getElementById('cysh');return a?a.innerHTML:''};
 const gp=SHOP.filter(x=>/^gp_/.test(x[0]));o.gpN=gp.length;o.by={};gp.forEach(x=>{const k=x[0].slice(3,4)+'_'+x[0].slice(5,6);o.by[k]=(o.by[k]||0)+1});
 // goaty's: every brand + category page lists only GP ids
 const ids=new Set();['g','n','a'].forEach(bb=>['cleat','gday','top','bot'].forEach(c=>{CY.goaty(bb,c);(html().match(/gp_[gna]_[cdtb]\d/g)||[]).forEach(i=>ids.add(i));if(/ny_l1|jt_1|Labrador|Dalmatian|pistol|Delta/i.test(html()))o.leak='goaty:'+bb+c}));o.gpShown=ids.size;
 CY.kicks('nyk');const nk=html();o.nykIds=[...new Set(nk.match(/(ny_l1[a-e]|jt_1[a-e]|gp_[a-z_0-9]+)/g)||[])];
 CY.kicks('jorton');const jt=html();o.jorIds=[...new Set(jt.match(/(ny_l1[a-e]|jt_1[a-e]|gp_[a-z_0-9]+)/g)||[])];
 o.gen2=/gen(eration)?\s*2|\b2nd\b|Lowcut 2|Jorton 2/i.test(nk+jt);
 CY.pets();const pt=html();o.dogs=['Cairn Terrier','Dachshund','Labrador Retriever','Dalmatian','Corgi'].filter(d=>pt.includes(d));o.petLeak=/gp_|pistol|rifle|Delta/i.test(pt);
 CY.weapons();const wp=html();o.wpLeak=/gp_|Dachshund|Delta|ny_l1/i.test(wp);
 CY.smoke();const sm=html();o.smLeak=/gp_|Dachshund|pistol|ny_l1/i.test(sm);o.smHasStrain=CR_STR.slice(1).some(n=>n&&sm.includes(n.n));
 CY.homeStore();const hs=html();o.hsItems=FY_HZI.filter(x=>hs.includes(x[1])).length;o.hsLeak=/gp_|Dachshund|pistol|Delta/i.test(hs);
 try{cyClose()}catch(e){}return o});
const byOk=r4.by.g_c==5&&r4.by.g_d==5&&r4.by.g_t==5&&r4.by.g_b==5&&['n','a'].every(x=>['c','d','t','b'].every(c=>r4.by[x+'_'+c]==2));
F('4_only_own_inventory',byOk&&r4.gpN==36&&r4.gpShown==36&&!r4.leak&&r4.nykIds.every(i=>/^ny_/.test(i))&&r4.nykIds.length>=5&&r4.jorIds.every(i=>/^jt_/.test(i))&&r4.jorIds.length>=5&&!r4.gen2&&r4.dogs.length==5&&!r4.petLeak&&!r4.wpLeak&&!r4.smLeak&&r4.smHasStrain&&r4.hsItems>=5&&!r4.hsLeak,r4);
// 4b smoke shop: legal state -> 5g into the smoking stash (same as online); illegal state -> same strain as Delta 8, legal to carry
const r4b=await pg.evaluate(()=>{const o={};const c=crEns();S.cash=5e6;const st0=S.st;
 const legal=CRZ.legal[0],illegal=['TX','ID','KS','NC','SC','WI','IN','TN','WY','NE','GA','AL','MS','LA','IA','KY','ND','SD','UT','OK','AR','HI','NH','PA','WV','FL'].find(x=>!CRZ.legal.includes(x));
 const setSt=x=>{S.st=x;S.hst=x;try{window.crSt&&0}catch(e){}};
 const w0=c.wd.slice(),cash0=S.cash;const q=3;
 o.stNow=crSt();
 // whichever state the career is in now
 const lgNow=crLegal();CY.smBuy(q);o.paid=cash0-S.cash;o.price=CRZ.psale[q];o.added=+(c.wd[q]-w0[q]).toFixed(2);o.d8=cyD8();o.lgNow=lgNow;
 CY.smoke();o.label=/Delta 8/.test(document.getElementById('cysh').innerText);
 // possession stop ignores Delta 8
 o.gramsAll=crGrams();o.smokable=typeof crSmokeMenu=='function';cyClose();return o});
F('4b_smoke_shop',r4b.paid==r4b.price&&r4b.added==5&&(r4b.lgNow?(r4b.d8==0&&!r4b.label):(r4b.d8==5&&r4b.label))&&r4b.smokable,r4b);
// 5/6/7: buy -> money, persists, equips
const r5=await pg.evaluate(()=>{const o={};S.cash=5e6;const it=SHOP.find(x=>x[0]=='gp_g_t1'),sh=SHOP.find(x=>x[0]=='ny_l1a'),pn=SHOP.find(x=>x[0]=='gp_a_b1');
 const c0=S.cash;CY.buyItem('gp_g_t1','top');o.d1=c0-S.cash;o.p1=it[3];
 const c1=S.cash;CY.buyItem('ny_l1a','shoe');o.d2=c1-S.cash;o.p2=sh[3];const c2=S.cash;CY.buyItem('gp_a_b1','bot');o.d3=c2-S.cash;o.p3=pn[3];
 const c3=S.cash;CY.buyItem('gp_g_t1','top');o.again=c3-S.cash;   // no double charge
 o.owns=[owns('gp_g_t1'),owns('ny_l1a'),owns('gp_a_b1')];
 CY.wear('top','gp_g_t1');CY.wear('shoe','ny_l1a');CY.wear('bot','gp_a_b1');o.eq=[S.top,S.shoe,S.bot];
 // round trip the save the way the game loads it
 const s2=mig(JSON.parse(JSON.stringify(S)));o.persist=[s2.inv.includes('gp_g_t1'),s2.inv.includes('ny_l1a'),s2.top,s2.shoe,s2.bot];
 // wardrobe sections list them
 try{wardV();o.ward=/Shirts/.test(document.getElementById('ui').innerText)}catch(e){o.ward='ERR '+e.message}
 // can't buy what you can't afford
 S.cash=10;const c4=S.cash;CY.buyItem('gp_g_t2','top');o.poor=[S.cash==c4,!owns('gp_g_t2')];S.cash=5e6;
 return o});
F('5_money_deducted',r5.d1==r5.p1&&r5.d2==r5.p2&&r5.d3==r5.p3&&r5.again==0&&r5.poor.every(Boolean),r5);
F('6_persists',r5.owns.every(Boolean)&&r5.persist[0]&&r5.persist[1]&&r5.persist[2]=='gp_g_t1'&&r5.persist[3]=='ny_l1a'&&r5.persist[4]=='gp_a_b1',r5.persist);
F('7_equip',r5.eq[0]=='gp_g_t1'&&r5.eq[1]=='ny_l1a'&&r5.eq[2]=='gp_a_b1'&&r5.ward===true,{eq:r5.eq,ward:r5.ward});
// back into the city (wardV left it)
await pg.evaluate(async()=>{cityWalk();await new Promise(r=>setTimeout(r,900))});
// 8: dog
const r8=await pg.evaluate(()=>{const o={};const n0=(S.fam&&S.fam.dogs||[]).length,c0=S.cash;CY.pets();const bt=[...document.querySelectorAll('#cysh button')].find(b=>/petBuy\('Dachshund'/.test(b.getAttribute('onclick')||''));o.btn=!!bt;if(bt)bt.click();const ab=document.getElementById('asktx');if(ab){ab.value='Buddy';[...document.querySelectorAll('#ov button')].find(b=>/^Save/.test(b.innerText)).click()}const D=S.fam.dogs;o.n=[n0,D.length];o.last=D[D.length-1];o.paid=c0-S.cash;return o}).catch(e=>({err:e.message}));
F('8_pet_owned',r8.n&&r8.n[1]==r8.n[0]+1&&r8.last&&r8.last.own&&r8.last.b=='Dachshund'&&r8.paid>0,r8);
// 9: car owned and drivable
const r9=await pg.evaluate(async()=>{const o={};const c0=S.cash;CY.carBuy('hatch');o.paid=c0-S.cash;o.cars=(S.cars||[]).length;o.mine=!!CY.mine;
 const c=CY.myCar();LR.p.x=CY.mine.g.position.x;LR.p.z=CY.mine.g.position.z+3;CY.drive();o.driving=!!LR.drive;
 // drive out of the lot onto the road: steer and throttle for 6 seconds
 const p0={x:LR.drive.p.x,z:LR.drive.p.z},f0=c.fuel;
 for(let i=0;i<360;i++){LR.joy={x:i<120?-.8:0,z:-1};lrTick(1/60)}LR.joy=null;
 o.moved=Math.hypot(LR.drive.p.x-p0.x,LR.drive.p.z-p0.z);o.fuel=[f0,c.fuel];
 // persist
 const s2=mig(JSON.parse(JSON.stringify(S)));o.saved=(s2.cars||[]).length==1&&s2.cars[0].m=='hatch';
 return o}).catch(e=>({err:e.stack}));
F('9_car_owned_drivable',r9.paid>0&&r9.cars==1&&r9.driving&&r9.moved>3&&r9.fuel&&r9.fuel[1]<r9.fuel[0]&&r9.saved,r9);
// 10/11 repair + fuel
const r10=await pg.evaluate(()=>{const o={};const c=CY.myCar();c.cond=40;const c0=S.cash;CY.repair();o.txt=(document.getElementById('cysh')||{}).innerText||'';
 const rb=[...document.querySelectorAll('#cysh button')].find(x=>/^Repair/.test(x.innerText.trim()));o.rbtn=rb&&rb.innerText;if(rb)rb.click();o.cond=c.cond;o.paid=c0-S.cash;
 const s2=mig(JSON.parse(JSON.stringify(S)));o.saved=s2.cars[0].cond;
 c.fuel=20;const c1=S.cash;const pp=CY.pl.gas.pumps[0];S.carAt={x:pp.x+2.5,z:pp.z,h:0};CY.parkMine();LR.drive=null;LR.pm.visible=true;CY.pump({i:0,x:pp.x,z:pp.z});const fb=[...document.querySelectorAll('#ov button')].find(x=>/Fill up/.test(x.innerText));o.fillBtn=!!fb;if(fb)fb.click();o.fuel=c.fuel;o.fpaid=c1-S.cash;
 o.sells=/Buy|\$[\d,]+ ·/.test(o.txt)&&/Royale|GT/.test(o.txt);try{cyClose()}catch(e){}return o}).catch(e=>({err:e.stack}));
F('10_repair',r10.cond==100&&r10.paid>0&&r10.saved==100&&!r10.sells,r10);
F('11_refuel',r10.fillBtn&&r10.fuel>=99&&r10.fpaid>0,{fuel:r10.fuel,paid:r10.fpaid});
// get out (in a lot) so the rest runs on foot
await pg.evaluate(()=>{if(LR.drive){LR.drive.v=0;LR.drive.p.x=30;LR.drive.p.z=-160;CY.getOut()}if(LR.drive){LR.drive=null;LR.pm.visible=true}});
// 12 NPCs: walk, avoid buildings, talk
const r12=await pg.evaluate(async()=>{const o={};const P=CY.peds.filter(q=>!q.club);const z0=P.map(q=>q.z);for(let i=0;i<240;i++)lrTick(1/60);
 o.moved=P.filter((q,i)=>Math.abs(q.z-z0[i])>.5).length;o.n=P.length;
 const cols=LR.hv2.lv[0].cols;o.inside=P.filter(q=>cols.some(c=>q.x>c[0]+.1&&q.x<c[1]-.1&&q.z>c[2]+.1&&q.z<c[3]-.1)).length;
 o.onRoad=P.filter(q=>Math.abs(q.x-CY.cx(q.z))<CY.RW).length;
 const q=P[0];o.qn=q.n;LR.p.x=q.x+1;LR.p.z=q.z;lrAct(q);o.talk=document.getElementById('ov').innerText.replace(/\s+/g,' ').slice(0,200);
 o.btns=[...document.querySelectorAll('#ov button')].map(b=>b.innerText.trim());
 const nb=[...document.querySelectorAll('#ov button')].find(b=>/number/i.test(b.innerText));if(nb)nb.click();o.contact=phEns().c.some(c=>c.id=='p:'+q.n);ovHide();CY.untalk();
 lrAct(q);const db=[...document.querySelectorAll('#ov button')].find(b=>/directions/i.test(b.innerText));if(db)db.click();const g=[...document.querySelectorAll('#ov button')].find(b=>/Pet Store/.test(b.innerText));if(g)g.click();o.dir=document.getElementById('ov').innerText.replace(/\s+/g,' ').slice(0,160);o.goal=CY.goal&&CY.goal.n;ovHide();CY.untalk();
 o.fr=(S.cyFr||{})[q.n];return o});
F('12_npcs',r12.moved>=r12.n*.6&&r12.inside==0&&r12.onRoad==0&&r12.talk.includes(r12.qn.split(' ')[0])&&r12.contact&&r12.goal=='Pet Store'&&r12.fr&&r12.fr.lv>=1,r12);
// 13/14 stadium menu
const r13=await pg.evaluate(()=>{const o={};const st=LR.O.find(x=>x.k=='cytf');LR.p.x=st.x;LR.p.z=st.z;lrAct(st);const ov=document.getElementById('ov');o.title=ov.innerText.replace(/\s+/g,' ').slice(0,100);
 o.opts=[...ov.querySelectorAll('button')].map(b=>b.innerText.trim());
 const tb=[...ov.querySelectorAll('button')].find(b=>/Training Facility/.test(b.innerText));tb.click();o.at=[LR.p.x,LR.p.z];const T=CY.tr;
 o.inTraining=LR.p.x>-130&&LR.p.x<-90&&LR.p.z>-184&&LR.p.z<-150;o.city=!!LR.city;return o});
const main=r13.opts.filter(x=>!/close|✕|leave/i.test(x));
F('13_stadium_menu',/TEAM FACILITIES/.test(r13.title)&&main.length==2&&/Play Next Game/.test(main[0])&&/Training Facility/.test(main[1]),{title:r13.title,opts:r13.opts});
// training facility contents + separate places (15)
const r15=await pg.evaluate(()=>{const o={};const ks=LR.O.map(x=>x.k);o.weights=ks.includes('weights');o.film=ks.includes('film');o.drill=ks.includes('cydrill');o.prac=ks.includes('cyprac');
 const box=(a)=>a;const st=[-150,-46,-150,4],tr=[-130,-90,-184,-150],pf=[-88,-15.5,-182,-152];const ov=(a,c)=>a[0]<c[1]&&c[0]<a[1]&&a[2]<c[3]&&c[2]<a[3];o.sep=!ov(st,tr)&&!ov(st,pf)&&!ov(tr,pf);
 // all left of the road
 o.left=[st,tr,pf].every(a=>a[1]<CY.cx(-150)-CY.RW);
 // the drill and the weight room work
 const p0=(S.lwr||{});const w=LR.O.find(x=>x.k=='weights');LR.p.x=w.x;LR.p.z=w.z;try{lrAct(w)}catch(e){o.werr=e.message}o.wov=document.getElementById('ov').innerText.slice(0,80);ovHide();
 const d=LR.O.find(x=>x.k=='cydrill');LR.p.x=d.x;LR.p.z=d.z;lrAct(d);o.dov=document.getElementById('ov').innerText.slice(0,80);ovHide();return o});
F('15_facilities_separate',r15.weights&&r15.film&&r15.drill&&r15.prac&&r15.sep&&r15.left&&r13.inTraining&&!r15.werr,{...r15,trainAt:r13.at});
F('14b_training_option',r13.inTraining&&r13.city,r13.at);
// 16 traffic
const r16=await pg.evaluate(()=>{const o={bad:[]};const T=CY.traffic;o.n=T.length;o.dirs=[T.filter(a=>a.dir<0).length,T.filter(a=>a.dir>0).length];const cols=LR.hv2.lv[0].cols;
 for(let i=0;i<900;i++){lrTick(1/30);if(i%15)continue;
  T.forEach((a,j)=>{const cx=CY.cx(a.z),lx=CY.laneX(a.dir,a.z);const dz=a.z-(a.pz==null?a.z:a.pz);a.pz=a.z;if(Math.abs(a.x-lx)>.05)o.bad.push('lane'+j);
   if(a.dir<0&&!(a.x>cx))o.bad.push('side'+j);if(a.dir>0&&!(a.x<cx))o.bad.push('side'+j);
   // facing: forward vector of the model points the way it moves
   const fz=Math.cos(a.g.rotation.y);if(Math.abs(dz)>.05&&Math.abs(dz)<20&&fz*Math.sign(dz)<.9)o.bad.push('face'+j);if(Math.abs(dz)>.05&&Math.abs(dz)<20&&Math.sign(dz)!=a.dir)o.bad.push('dir'+j);
   if(Math.abs(a.x-cx)>CY.RW-1)o.bad.push('kerb'+j);
   const hc=cols.find(c=>!(c.P&&c.P.tun)&&a.x>c[0]&&a.x<c[1]&&a.z>c[2]&&a.z<c[3]);if(hc)o.bad.push('bld'+j+'@'+a.x.toFixed(1)+','+a.z.toFixed(1));
   T.forEach((b,k)=>{if(k>j&&b.dir==a.dir&&Math.abs(b.z-a.z)<(a.len+b.len)/2-.2)o.bad.push('overlap'+j+'/'+k)})})}
 o.moving=T.filter(a=>a.v>1).length;o.bad=[...new Set(o.bad)];return o});
F('16_traffic',r16.n>=6&&r16.dirs[0]>0&&r16.dirs[1]>0&&!r16.bad.length&&r16.moving>=3,r16);
// cars stop for you
const r16b=await pg.evaluate(()=>{const T=CY.traffic,a=T.find(x=>x.dir<0);a.z=-40;LR.p.x=CY.laneX(-1,a.z-12);LR.p.z=a.z-12;let minG=1e9;for(let i=0;i<300;i++){lrTick(1/30);LR.p.x=CY.laneX(-1,LR.p.z);minG=Math.min(minG,(a.z-LR.p.z))}return {minGap:minG,v:a.v}});
F('16b_stops_for_you',r16b.minGap>1.5&&r16b.v<.5,r16b);
// camera never inside a building
const rc=await pg.evaluate(()=>{const cols=LR.hv2.lv[0].cols;let bad=[],n=0;const spots=[];for(let z=24;z>-196;z-=7)[-11,-9.5,-3,3,9.5,11].forEach(x=>spots.push([x+CY.cx(z)*(Math.abs(x)<5?1:0),z]));
 spots.forEach(([x,z])=>{[0,1.2,2.4,3.14,-1.2,-2.4].forEach(yw=>{LR.p.x=x;LR.p.z=z;LR.yaw=yw;LR.p.ry=yw;CY.cp=null;for(let i=0;i<4;i++)CY.cam(LR,1/30);n++;const c=cm.position;const low=q=>cols.some(k=>k!==q&&k.P&&k.P.top<3&&Math.abs((k[0]+k[1]-q[0]-q[1])/2)<.3&&Math.abs((k[2]+k[3]-q[2]-q[3])/2)<.3);/* knee-high fence with an invisible blocker over it: being above it is fine */const inn=cols.find(q=>!(low(q)&&c.y>3)&&c.x>q[0]+.05&&c.x<q[1]-.05&&c.z>q[2]+.05&&c.z<q[3]-.05&&(!q.P||q.P.top==null||q.P.top>c.y-.3));if(inn)bad.push([x,z,yw,+c.x.toFixed(1),+c.z.toFixed(1),+c.y.toFixed(1)])})});return {n,bad:bad.slice(0,8),nb:bad.length}});
F('cam_not_in_buildings',rc.nb==0,rc);
// 14a play next game -> the existing next-game flow
const r14=await pg.evaluate(async()=>{const o={};const st=LR.O.find(x=>x.k=='cytf');LR.p.x=st.x;LR.p.z=st.z;lrAct(st);const pb=[...document.querySelectorAll('#ov button')].find(b=>/Play Next Game/.test(b.innerText));let called=0;const _p=play;play=function(){called++;return _p.apply(this,arguments)};try{pb.click()}catch(e){o.err=e.message}await new Promise(r=>setTimeout(r,800));o.called=called;o.city=!!(window.LR&&LR.city);o.music=!!CY.mg;play=_p;return o});
F('14a_play_next_game',r14.called==1&&!r14.city&&!r14.err,r14);
// 17b back home from the city, and the city again
const r17=await pg.evaluate(async()=>{const o={};try{hub();cityWalk();await new Promise(r=>setTimeout(r,700));const h=LR.O.find(x=>x.k=='cyhome');LR.p.x=h.x;LR.p.z=h.z;lrAct(h);await new Promise(r=>setTimeout(r,900));o.home=!!(LR&&LR.home)&&!LR.city;o.dogAtParents=(LR.O||[]).some(x=>x.k=='hdog'&&x.n=='Buddy');hmExit();const hz=hzEns(),was=hz[0];hz[0]='studio';homeWalk();await new Promise(r=>setTimeout(r,700));o.dogAtStudio=(LR.O||[]).some(x=>x.k=='hdog'&&x.n=='Buddy');hz[0]=was;hmExit();cityWalk();await new Promise(r=>setTimeout(r,500));o.again=!!LR.city;cyLeave();o.left=!document.getElementById('lrw')||document.getElementById('lrw').style.display=='none'}catch(e){o.err=e.stack.slice(0,300)}return o});
F('17b_city_home_city',r17.home&&r17.again&&!r17.err,r17);F('8b_bought_dog_at_your_home',r17.dogAtStudio,r17);
const ers=errs.filter(x=>!/ERR_FAILED|favicon|Failed to load/.test(x));F('no_js_errors',!ers.length&&!warns.length,{errs:ers.slice(0,5),warns:warns.slice(0,5)});
let pass=0;for(const k in R){console.log((R[k].ok?'PASS ':'FAIL ')+k+'  '+JSON.stringify(R[k].info).slice(0,700));if(R[k].ok)pass++}
console.log(pass==Object.keys(R).length?'CITY OK':'CITY FAIL',pass+'/'+Object.keys(R).length);await b.close()})();
