// Walk-in stores (Tyler 2026-12-13): walk from the sidewalk through each door to the counter with the real walk code, the cashier prompt
// opens THAT store, one shopper inside you can talk to, a cashier model behind the counter, pet store kennels hold every breed for sale,
// the dealership showroom has cars and a salesman, still exactly one store prompt per store, and the street's other doors are unchanged.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const r=await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};S=null;SLOT=9;newC();document.getElementById('nm').value='Walk Tester';csGo();await new Promise(r=>setTimeout(r,1500));S.cash=500000;S.age=25;cityWalk();await new Promise(r=>setTimeout(r,2500));if(!LR)return {noLR:1,M};
 const L=LR,out={};const tick=n=>{for(let i=0;i<n;i++)lrTick(1/30)};
 const ids=['smoke','goaty','nyk','jorton','home','weapon','tattoo','pet','cars','repair','gas'];
 for(const id of ids){const s=CY.byId(id),sp=CY.shopSpots[id],d=id=='gas'?CY.pl.gas.door:CY.door(s),o={},FX=id=='gas'?CY.ROOMS.gas.F:s.side*CY.SWO;
  try{ovHide()}catch(e){}try{cyClose&&cyClose()}catch(e){}
  // stand on the sidewalk outside the door, walk to the counter: first to the doorway, then to the prompt spot
  L.p.x=d.x-s.side*1.5;L.p.z=d.z;L.tg=null;L.pend=null;L.joy=null;
  const tx=FX+s.side*1.2;L.tg={x:tx,z:d.z};tick(120);o.inDoor=Math.abs(L.p.x-tx)<.6&&Math.abs(L.p.z-d.z)<.6;
  L.tg={x:sp.talk.x,z:sp.talk.z};tick(240);L.tg=null;o.atCounter=Math.hypot(L.p.x-sp.talk.x,L.p.z-sp.talk.z)<.7;o.pos=[+L.p.x.toFixed(1),+L.p.z.toFixed(1)];
  tick(3);o.prompt=L.near&&L.near.k=='cyshop'?L.near.id:(L.near?L.near.k+':'+(L.near.id||L.near.n):null);o.btn=(document.getElementById('lrab')||{}).textContent||'';
  if(L.near&&L.near.k=='cyshop'){lraGo();for(let w=0;w<30;w++){await new Promise(r=>setTimeout(r,150));const a=document.getElementById("cysh"),v=document.getElementById("ov");if((a&&a.style.display!="none"&&a.innerText.trim())||(v&&v.style.display!="none"&&v.innerText.trim()))break}const ov=document.getElementById('ov'),sh=document.getElementById('cysh');o.opened=((ov&&ov.style.display!='none'?ov.innerText:'')+' '+(sh?sh.innerText:'')).replace(/\s+/g,' ').slice(0,90)}
  o.shopper=(CY.peds||[]).filter(q=>q.shopIn==id).map(q=>q.n).join(',');o.cashier=(CY.cash||[]).filter(c=>c.id==id).length;
  out[id]=o}
 try{cyClose&&cyClose()}catch(e){}try{ovHide()}catch(e){}
 const doors={};L.O.filter(x=>x.k=='cyshop').forEach(x=>doors[x.id]=(doors[x.id]||0)+1);
 const dogs=(CY.dogs||[]).filter(g=>g.parent).map(g=>g.userData.cyDog);
 return {out,doors,dogs,breeds:Object.keys(CY.DOGP||{}),kennels:CY.kennelN,peds:CY.peds.length}});
console.log(JSON.stringify(r,null,1).slice(0,4000));
const F=[];const name={smoke:/smoke/i,goaty:/goaty/i,nyk:/nyk/i,jorton:/jorton/i,home:/home/i,weapon:/weapon/i,tattoo:/tattoo/i,pet:/pet|dog/i,cars:/dealer|car/i,repair:/auto repair/i,gas:/gas station/i};
for(const id in r.out){const o=r.out[id];if(!o.inDoor)F.push(id+' could not walk in the door');if(!o.atCounter)F.push(id+' could not reach the counter '+o.pos);if(o.prompt!==id)F.push(id+' prompt at counter = '+o.prompt);
 if(!name[id].test(o.opened||''))F.push(id+' cashier opened: '+o.opened);if(id!='cars'&&!o.shopper)F.push(id+' no shopper');if(o.cashier!==1)F.push(id+' cashier models '+o.cashier)}
for(const id of ['smoke','goaty','nyk','jorton','home','weapon','tattoo','pet','cars','repair','gas'])if(r.doors[id]!==1)F.push('prompts for '+id+' = '+r.doors[id]);
const miss=r.breeds.filter(x=>!r.dogs.includes(x));if(miss.length)F.push('dogs not in a kennel: '+miss.join(','));
if(errs.length)F.push('errors '+errs.filter(e=>!/Failed to load resource/.test(e)).slice(0,3).join(' | '));
const F2=F.filter(x=>!/^errors $/.test(x));console.log(F2.length?'FAIL '+F2.join('; '):'WALKIN OK');await b.close()})();
