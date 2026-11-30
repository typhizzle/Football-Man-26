// ===== 🔒 PRISON v2.1: THE PRISON HAS ITS OWN LIFE (Tyler 2026-11-30, rest of his prison spec) =====
// 1. Prisoners fight EACH OTHER: pairs who hate each other (or aggressive types) square off in the hallway while you are there;
//    the stronger one usually wins; a guard runs over and breaks it up. When you are not in the room it happens in the log.
// 2. Enemies plot: now and then a smart enemy plants contraband in your box (the next inspection may find it) or a snitch gets
//    your cell searched; a friend sometimes warns you first. Cautious/quiet enemies just keep their distance.
// 3. Roll call is an event: each morning prisoners line up at their cell doors and an officer walks the line. Stand at your door.
//    First miss: a warning. After that: a write-up and +30 days.
const PZZ={offDaily:0,brawlMin:40,brawlMax:90,brawlChance:0,plantDaily:.10,snitchDaily:.10,warn:.5,rollSecs:25};window.PZZ=PZZ;
const pzzR=(Z,i,j)=>{const k=i<j?i+'_'+j:j+'_'+i;return Z.rr[k]||0};
// ---------- daily: off-screen fights and enemy plots ----------
(()=>{const _d=pzDay;pzDay=function(){const p=pzEns();if(!p)return _d.apply(this,arguments);const Z=p.pz,before=Z.ld;const r=_d.apply(this,arguments);try{if(Z.ld===before)return r;
 // a prisoner fight somewhere in the block today
 if(Math.random()<PZZ.offDaily){const pr=pzzPair(Z);if(pr){const [a,b]=pr,w=Z.im[a].str+Math.random()*12>=Z.im[b].str+Math.random()*12?a:b;pzLog('🥊 '+Z.im[a].n.split(' ')[0]+' and '+Z.im[b].n.split(' ')[0]+' got into it. '+Z.im[w].n.split(' ')[0]+' won before the guards broke it up.');const k=a<b?a+'_'+b:b+'_'+a;Z.rr[k]=Math.max(-6,(Z.rr[k]||0)-1)}}
 // enemy plots
 Z.im.forEach((x,i)=>{if(x.dead||x.rel>-4)return;const P=PZP[x.per];
  if((x.per==='smart'||x.per==='intimidating')&&Math.random()<PZZ.plantDaily){Z.pbox.shiv=(Z.pbox.shiv||0)+1;Z.planted=(Z.planted||0)+1;const fr=Z.im.find(y=>y.rel>=4&&!y.dead&&y!==x);if(fr&&Math.random()<PZZ.warn)pzLog('🤫 '+fr.n.split(' ')[0]+' warns you: "'+x.n.split(' ')[0]+' put something in your box. Get rid of it."')}
  else if(P.rep>.12&&Math.random()<PZZ.snitchDaily){pzLog('📣 '+x.n.split(' ')[0]+' told the guards you have contraband. They search your cell.');pzzShake()}});
 save()}catch(e){console.warn('pzz day',e)}return r}})();
function pzzPair(Z){const L=[];for(let i=0;i<Z.im.length;i++)for(let j=i+1;j<Z.im.length;j++){const a=Z.im[i],b=Z.im[j];if(a.dead||b.dead)continue;const h=pzzR(Z,i,j),ag=(a.per==='aggressive'||b.per==='aggressive'||a.per==='intimidating'||b.per==='intimidating');if(h<=-3||(ag&&h<=-1))L.push([i,j,h])}if(!L.length)return null;L.sort((x,y)=>x[2]-y[2]);const k=L[Math.floor(Math.random()*Math.min(3,L.length))];return [k[0],k[1]]}
window.pzzPair=pzzPair;
// an immediate search of your cell (snitched on): same odds as an inspection, only your things
function pzzShake(){const Z=pzEns().pz,F=PZC.inspFind,found=[];[['pinv',F.inv],['pbox',F.box]].forEach(([w,ch])=>{Object.keys(Z[w]).forEach(k=>{if(PZITEM[k]&&PZITEM[k].c&&Z[w][k]>0&&Math.random()<ch){found.push(PZITEM[k].n);delete Z[w][k]}})});
 if(found.length){const d=pzExtend('contra');pzLog('🔦 They found '+found.join(', ')+'. Confiscated. +'+pzDur(d)+'.')}else pzLog('🔦 They searched your cell and found nothing.');save()}
window.pzzShake=pzzShake;
// ---------- live in the room: brawls between prisoners, roll call line-up ----------
(()=>{const _t=lrTick;lrTick=function(dt){const r=_t.apply(this,arguments);try{const L=LR;if(!L||!L.pz)return r;const p=pzEns(),Z=p.pz,B=LR_B,t=performance.now()/1000;
 // roll call: first visit of the day before 9 AM
 /* roll call now comes from the prison clock (m272) */
 if(L.roll)pzzRollTick(dt,t);
 // a brawl between two prisoners now and then
 if(!L.brawl&&!L.roll&&!L.fight){if(L.nb==null)L.nb=t+PZZ.brawlMin+Math.random()*(PZZ.brawlMax-PZZ.brawlMin);if(t>L.nb){L.nb=t+PZZ.brawlMin+Math.random()*(PZZ.brawlMax-PZZ.brawlMin);if(Math.random()<PZZ.brawlChance){const pr=pzzPair(Z);if(pr){const A=L.O.find(o=>o.k==='pzinm'&&o.ix===pr[0]),Bo=L.O.find(o=>o.k==='pzinm'&&o.ix===pr[1]);if(A&&Bo&&A.m&&Bo.m&&!A.dead&&!Bo.dead){L.brawl={A,B:Bo,t:0,ph:0};crToast('🥊 '+Z.im[pr[0]].n.split(' ')[0]+' and '+Z.im[pr[1]].n.split(' ')[0]+' are fighting!')}}}}}
 if(L.brawl)pzzBrawlTick(dt,t);
 }catch(e){console.warn('pzz tick',e)}return r}})();
function pzzBrawlTick(dt,t){const L=LR,b=L.brawl,Z=pzEns().pz,A=b.A,Bo=b.B;if(b.hold)return;b.t+=dt;
 // walk to each other in the hallway
 if(b.ph===0){[A,Bo].forEach(o=>{if(o.pzw)o.pzw.g=null});const mx=(A.x+Bo.x)/2,mz=Math.min(LR_B.zh-2,Math.max(LR_B.zc+2,(A.z+Bo.z)/2));[[A,-1],[Bo,1]].forEach(([o,s])=>{const tx=mx+s*.9,dx=tx-o.x,dz=mz-o.z,d=Math.hypot(dx,dz);if(d>.15){const v=2.2*dt;o.x+=dx/d*Math.min(v,d);o.z+=dz/d*Math.min(v,d);o.m.position.set(o.x,0,o.z)}});if(Math.hypot(A.x-Bo.x,A.z-Bo.z)<2.1||b.t>6){b.ph=1;b.t=0}}
 if(b.ph===1){const a=Math.atan2(-(Bo.x-A.x),-(Bo.z-A.z));A.m.rotation.y=a;Bo.m.rotation.y=a+Math.PI;const s=Math.sin(t*15);A.m.A[0].rotation.x=-1.4+s*.8;A.m.A[1].rotation.x=-1.4-s*.8;Bo.m.A[0].rotation.x=-1.4-s*.7;Bo.m.A[1].rotation.x=-1.4+s*.7;
  // the nearest guard runs over (unless he was paid to look away)
  const g=L.O.filter(o=>o.k==='pzgrd'&&Z.gd[o.ix].away<Date.now()).sort((x,y)=>Math.abs(x.x-A.x)-Math.abs(y.x-A.x))[0];if(g){const dx=A.x-g.x,dz=(A.z+1.5)-g.z,d=Math.hypot(dx,dz);if(d>1.4){g.x+=dx/d*3*dt;g.z+=dz/d*3*dt;g.m.position.set(g.x,0,g.z);g.m.rotation.y=Math.atan2(-dx,-dz);b.gArr=0}else b.gArr=(b.gArr||0)+dt}
  if(b.t>4.5&&(!g||b.gArr>.6||b.t>8)){const ia=A.ix,ib=Bo.ix,w=Z.im[ia].str+Math.random()*12>=Z.im[ib].str+Math.random()*12?A:Bo,lo=w===A?Bo:A;[A,Bo].forEach(o=>o.m.A.forEach(x=>x.rotation.x=0));lo.m.rotation.x=-.25;setTimeout(()=>{try{lo.m.rotation.x=0}catch(e){}},2500);
   const k=ia<ib?ia+'_'+ib:ib+'_'+ia;Z.rr[k]=Math.max(-6,(Z.rr[k]||0)-1);pzLog('🥊 '+Z.im[w.ix].n.split(' ')[0]+' beat '+Z.im[lo.ix].n.split(' ')[0]+(g?'. '+Z.gd[g.ix].n+' broke it up.':'. No guard came.'));if(g){g.pat.dir=g.x>0?-1:1;g.z=LR_B.zm}L.brawl=null;save()}}}
window.pzzBrawlTick=pzzBrawlTick;
// roll call: everyone to their cell door; an officer walks the line; you must be at yours
function pzzRoll(){const L=LR,Z=pzEns().pz,B=LR_B,g=L.O.filter(o=>o.k==='pzgrd')[0],cx=c=>B.x1+.5+PZCW*(c+.5);
 L.roll={t:0,g,gx:B.x1+2,spots:{},done:0};L.O.forEach(o=>{if(o.k==='pzinm'&&!o.dead){const x=Z.im[o.ix];const cp=pzCellPos(B,x.cell);o.rollT=[cp.cx+.6,cp.doorZ];if(o.pzw)o.pzw.g=null}});L.roll.me=[pzCellPos(B,0).cx+.6,pzCellPos(B,0).doorZ];
 crToast('📢 ROLL CALL! '+(g?Z.gd[g.ix].n:'An officer')+': "Everybody at your doors!" Stand at your cell door.')}
function pzzRollTick(dt,t){const L=LR,R_=L.roll,Z=pzEns().pz,B=LR_B;R_.t+=dt;
 L.O.forEach(o=>{if(o.rollT&&o.m){const dx=o.rollT[0]-o.x,dz=o.rollT[1]-o.z,d=Math.hypot(dx,dz);if(d>.1){const v=2*dt;o.x+=dx/d*Math.min(v,d);o.z+=dz/d*Math.min(v,d);o.m.position.set(o.x,0,o.z);o.m.rotation.y=Math.atan2(-dx,-dz)}else o.m.rotation.y=o.rollT[1]>LR_B.zm?0:Math.PI}});
 if(R_.g&&R_.g.m){R_.gx=Math.min(B.x2-2,B.x1+2+R_.t*(B.x2-B.x1-4)/PZZ.rollSecs);R_.g.x=R_.gx;R_.g.z=B.zm;R_.g.m.position.set(R_.g.x,0,R_.g.z);R_.g.m.rotation.y=-Math.PI/2}
 const me=L.p,atDoor=Math.hypot(me.x-R_.me[0],me.z-R_.me[1])<2.2;if(R_.g&&!R_.checked&&R_.gx>=R_.me[0]){R_.checked=1;R_.present=atDoor}
 if(R_.t>=PZZ.rollSecs&&!R_.done){R_.done=1;L.O.forEach(o=>{o.rollT=null});const gn=R_.g?Z.gd[R_.g.ix].n:'The officer';
  if(R_.present===false){Z.rcMiss=(Z.rcMiss||0)+1;if(Z.rcMiss===1)pzLog('⚠️ '+gn+': "You were not at your door for roll call. That is your one warning."');else{const d=pzExtend('minor','missed roll call');pzLog('📝 '+gn+' wrote you up for missing roll call. +'+pzDur(d)+'.')}}
  else pzLog('✅ Roll call: '+gn+' checked you off at your door.');L.roll=null;crToast('✅ Roll call is over. '+(R_.present===false?(Z.rcMiss===1?'You were not at your door: warning.':'You were not at your door: written up.'):'You were checked off.')+' You can move around.');save()}}
window.pzzRoll=pzzRoll;window.pzzRollTick=pzzRollTick;
