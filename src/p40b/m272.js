// ===== 🔒 PRISON v3 (Tyler 2026-11-30) =====
// • 20 cells on both sides of a 12 m hallway (m269). 16 full at the start (you + 15), 4 open.
// • Every inmate serves a real sentence; when it is up he leaves and his cell opens. Every two weeks, on a random day, a new
//   inmate takes an open cell. "How long is your sentence?" in the talk menu. Notifications when someone is in his last week.
// • A moving clock (Hard Time style): 1 real second = 1 prison minute in the cell block. Schedule: 6 AM roll call, meals 7/12/5,
//   9 PM count, 10 PM lights out. ⏩ Sim 1 hour (stops for a roll call, a fight or lights out, and tells you).
// • A 10% chance each day of a fight between two other inmates: join in on a side or ignore it. Missed it? You are told.
// • Talking: 💬 Talk button (pick anyone; he walks over, or you walk to his cell bars); inmates stop and face you; inmates chat
//   with each other, sit at the hallway tables.
// • Friends you make inside: their numbers go to your phone when you get out. 🤝 Friends & Foes in the player menu.
const PZT={spm:1,fight:.10,arriveEvery:14,startN:15,ev:[[360,'roll','☀️ Wake-up roll call'],[420,'meal','🍳 Breakfast'],[720,'meal','🥪 Lunch'],[1020,'meal','🍲 Dinner'],[1260,'roll','🌙 Evening count'],[1320,'lights','💡 Lights out']]};window.PZT=PZT;
const pztNow=p=>(p.hr||6)*60+(p.mn||0);window.pztNow=pztNow;
const pztHM=t=>{const h=Math.floor(t/60),m=t%60;return ((h%12)||12)+':'+(m<10?'0':'')+m+(h<12?' AM':' PM')};window.pztHM=pztHM;
window.pzLeft=function(x){try{const p=S.cr.pr;return Math.max(0,(x.out==null?999:x.out)-pzDn(p))}catch(e){return 999}};
// ---------- sentences, releases, arrivals ----------
function pztSentence(x,dn,seed){const r=rng(seed),u=r();const tot=Math.max(14,Math.round(x.yrs*365));x.out=dn+Math.max(14,Math.round(14+(tot-14)*u*u))}
function ffUp(x,st,extra){try{const c=crEns();c.ff=c.ff||[];let e=c.ff.find(y=>y.n===x.n);if(!e){e={n:x.n};c.ff.push(e)}Object.assign(e,{rel:x.rel,per:x.per,cr:x.cr,yrs:x.yrs,st},extra||{})}catch(e){}}
window.ffUp=ffUp;
function pztFree(Z){const used=new Set([0,...Z.im.map(x=>x.cell)]);for(let c=1;c<20;c++)if(!used.has(c))return c;return -1}
function pztAdd(Z,dn,seed){const c=pztFree(Z);if(c<0)return null;let N=null;for(let k=0;k<8&&!N;k++){const n=pzGen(seed+k*131,null).im[0];if(!Z.im.some(y=>y.n===n.n)&&n.n!==S.name)N=n}if(!N)return null;N.cell=c;N.rel=0;N.out_=0;N.box={};if(Math.random()<.4)N.box.snack=1;pztSentence(N,dn,seed+7);const i=Z.im.length;Z.im.push(N);for(let j=0;j<i;j++)Z.rr[j+'_'+i]=Math.round((Math.random()-.5)*4);return N}
// remove inmate i, keeping every pair key pointing at the right people
function pztRemove(Z,i){const rr={};Object.keys(Z.rr).forEach(k=>{let [a,b]=k.split('_').map(Number);if(a===i||b===i)return;if(a>i)a--;if(b>i)b--;rr[(a<b?a+'_'+b:b+'_'+a)]=Z.rr[k]});Z.rr=rr;Z.im.splice(i,1)}
window.pztRemove=pztRemove;
function pztFix(p){const Z=p.pz,dn=pzDn(p);if(Z.v3)return;Z.v3=1;Z.im.forEach((x,i)=>{if(x.out==null||typeof x.out==='boolean'){x.out_=!!x.out}if(typeof x.out!=='number'||x.out<1e3&&x.out===true)0});
 // "out" was already used for "in the hallway today"; sentences live in x.rel_out
 Z.im.forEach((x,i)=>{if(x.ro==null)pztSentence2(x,dn,(S.seed||1)+hsh(x.n))});
 let k=0;while(Z.im.length<PZT.startN&&k++<20){const N=pztAdd(Z,dn,(S.seed||1)*31+hsh('top'+k));if(!N)break;N.ro=N.out;N.out=Math.random()<.45}
 Z.arrP=Math.floor(dn/PZT.arriveEvery)}
function pztSentence2(x,dn,seed){const r=rng(seed),u=r();const tot=Math.max(14,Math.round((x.yrs||3)*365));x.ro=dn+Math.max(14,Math.round(14+(tot-14)*u*u))}
// x.ro = the day number he gets out (x.out stays "is he out of his cell today")
window.pzLeft=function(x){try{return Math.max(0,(x.ro==null?999:x.ro)-pzDn(S.cr.pr))}catch(e){return 999}};
(()=>{const _e=pzEns;pzEns=function(){const p=_e.apply(this,arguments);try{if(p&&p.pz)pztFix(p)}catch(e){console.warn('pzt fix',e)}return p};window.pzEns=pzEns})();
// new arrivals use x.ro too
const _pztAdd=pztAdd;
function pztArrive(Z,dn,seed){const N=_pztAdd(Z,dn,seed);if(N){N.ro=N.out;N.out=Math.random()<.45}return N}
(()=>{const _d=pzDay;pzDay=function(){const p=pzEns();if(!p)return _d.apply(this,arguments);const Z=p.pz,before=Z.ld,dn=pzDn(p);
 // yesterday's fight that never happened while you watched: it happened without you
 if(before!==dn&&Z.df&&!Z.df.done)pztFightOff('missed',1);
 const r=_d.apply(this,arguments);try{if(Z.ld===before)return r;
  // releases
  for(let i=Z.im.length-1;i>=0;i--){const x=Z.im[i];if(x.dead||x.ro==null||x.ro>dn)continue;if(Math.abs(x.rel)>=4)ffUp(x,'out',{rel_day:dn});pzLog('🔓 '+x.n+' finished his sentence and went home. His cell is open.'+(x.rel>=4?' He left you his number for when you get out.':''));pztRemove(Z,i)}
  // arrivals: one every two weeks, on a random day of the two weeks, if a cell is open
  const P=Math.floor(dn/PZT.arriveEvery);if(Z.arrP==null)Z.arrP=P;for(let q=Z.arrP;q<=P;q++){const day=q*PZT.arriveEvery+(Math.abs(hsh('arr'+q+(S.seed||1)))%PZT.arriveEvery);if((Z.arrDone||-1)>=q)continue;if(dn>=day){Z.arrDone=q;const N=pztArrive(Z,dn,(S.seed||1)*17+q*977);if(N)pzLog('🚪 New inmate: '+N.n+' ('+N.cr+', '+N.yrs+' yr'+(N.yrs>1?'s':'')+'). He took cell '+(N.cell+1)+'.')}}Z.arrP=P;
  // today's fight: 10%
  Z.df=null;if(Math.random()<PZT.fight){const L=Z.im.map((x,i)=>i).filter(i=>!Z.im[i].dead);if(L.length>=2){let pr=pzzPair(Z);if(!pr){const a=L[Math.random()*L.length|0];let b=a;while(b===a)b=L[Math.random()*L.length|0];pr=[a,b]}Z.df={dn,t:540+Math.floor(Math.random()*660),a:Z.im[pr[0]].n,b:Z.im[pr[1]].n,done:0}}}
  save()}catch(e){console.warn('pzt day',e)}return r}})();
// ---------- the fight of the day ----------
const pztIx=(Z,n)=>Z.im.findIndex(x=>x.n===n&&!x.dead);
function pztFightOff(how,quiet){try{const Z=pzEns().pz,F=Z.df;if(!F||F.done)return '';F.done=1;const a=pztIx(Z,F.a),b=pztIx(Z,F.b);if(a<0||b<0)return '';const w=Z.im[a].str+Math.random()*12>=Z.im[b].str+Math.random()*12?a:b,l=w===a?b:a;const k=a<b?a+'_'+b:b+'_'+a;Z.rr[k]=Math.max(-6,(Z.rr[k]||0)-1);
 const m='🥊 '+Z.im[a].n.split(' ')[0]+' and '+Z.im[b].n.split(' ')[0]+' fought'+(how==='missed'?' while you were away':'')+'. '+Z.im[w].n.split(' ')[0]+' won before the guards broke it up.';pzLog(m);save();if(!quiet&&how==='missed')crToast('⚠️ You missed a fight. '+m);return m}catch(e){return ''}}
window.pztFightOff=pztFightOff;
function pztFightNow(live){const p=pzEns(),Z=p.pz,F=Z.df;if(!F||F.done)return;const a=pztIx(Z,F.a),b=pztIx(Z,F.b);if(a<0||b<0){F.done=1;return}
 const na=Z.im[a].n.split(' ')[0],nb=Z.im[b].n.split(' ')[0];
 if(live&&LR&&LR.pz){const A=LR.O.find(o=>o.k==='pzinm'&&o.ix===a),B=LR.O.find(o=>o.k==='pzinm'&&o.ix===b);if(A&&B&&A.m&&B.m){LR.roll=null;LR.brawl={A,B,t:0,ph:0,hold:1,day:1};
  return talk('mate','🥊 FIGHT!',na+' and '+nb+' are going at it in the hallway. Everybody is watching.','angry',[['👊 Jump in for '+na+' (hit '+nb+')',`pztJoin(${a},${b})`],['👊 Jump in for '+nb+' (hit '+na+')',`pztJoin(${b},${a})`],['👀 Ignore it','pztIgnore()']],na+' · '+pzRT(Z.im[a])+'  vs  '+nb+' · '+pzRT(Z.im[b]))}}
 // not in the cell block: tell him
 talk('mate','⚠️ Fight in the cell block','A fight is breaking out in the cell block right now: '+na+' vs '+nb+'.','angry',[['🏃 Go see',"ovHide();PZGO=1;pzWalk('cell')"],['Ignore it',"ovHide();pztFightOff('ignored');crPrisonV(pzEns().pz.log[0].t)"]])}
let PZGO=0;window.pztFightNow=pztFightNow;
window.pztJoin=function(ally,opp){ovHide();const Z=pzEns().pz;if(LR)LR.brawl=null;if(Z.df)Z.df.done=1;Z.im[ally].rel=cl(Z.im[ally].rel+2,-6,6);Z.im[opp].rel=cl(Z.im[opp].rel-3,-6,6);pzLog('👊 You jumped into the fight on '+Z.im[ally].n.split(' ')[0]+"'s side.");save();setTimeout(()=>pzFightGo(opp),200)};
window.pztIgnore=function(){ovHide();const Z=pzEns().pz;if(Z.df)Z.df.done=1;if(LR&&LR.brawl)LR.brawl.hold=0};
// ---------- the clock ----------
function pztFire(p,t,live){const Z=p.pz,dn=pzDn(p);if(!Z.evd||Z.evd.dn!==dn)Z.evd={dn,d:{}};let stop=null;
 PZT.ev.forEach(([et,k,lab])=>{if(et!==t||Z.evd.d[et])return;Z.evd.d[et]=1;
  if(k==='meal'){if(live)crToast('🍽 '+lab+' ('+pztHM(et)+')')}
  else if(k==='roll'){if(live&&LR&&LR.pz&&!LR.roll&&!LR.fight&&!LR.brawl){pzzRoll();stop='roll'}else pzLog('📋 '+lab+': you were counted.')}
  else if(k==='lights'){stop='lights';pztLights(live)}});
 if(Z.df&&Z.df.dn===dn&&!Z.df.done&&t>=Z.df.t&&!stop){stop='fight';pztFightNow(live)}
 return stop}
window.pztFire=pztFire;
function pztLights(live){const p=S.cr.pr,Z=p.pz,g=Z.gd[0];talk('staff',g?g.n:'Officer','💡 Lights out! Everybody in your cells.','smug',[['😴 Go to sleep',live?'ovHide();pzExit();crSleep()':'ovHide();crSleep()']],'The day is over.')}
function pztHud(){try{const p=S.cr.pr,t=pztNow(p);let el=document.getElementById('pzclk');const w=document.getElementById('lrw');if(!w)return;if(!el){el=document.createElement('div');el.id='pzclk';el.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:118px;z-index:6;background:#000c;color:#fff;border:1px solid #ffd54f;border-radius:10px;padding:4px 10px;font:600 14px system-ui;text-align:center;pointer-events:none;white-space:nowrap';w.appendChild(el)}
 const nx=PZT.ev.find(e=>e[0]>t);try{const h=$('#lrh');if(h&&/Cell block/.test(h.textContent))h.textContent='🔒 Cell block · Day '+p.day+' · '+pztHM(t)+'. Tap 💬 Talk to talk to anyone.'}catch(e){}el.style.left='auto';el.style.right='8px';el.style.transform='none';el.innerHTML='🕐 '+pztHM(t)+' · Day '+p.day+(nx?'<br><small style="font-weight:400;opacity:.85">Next: '+nx[2]+' at '+pztHM(nx[0])+'</small>':'')}catch(e){}}
window.pztHud=pztHud;
const pztPaused=()=>{try{const ov=document.getElementById('ov');return !!(ov&&ov.style.display!=='none'&&ov.innerHTML)||!!document.getElementById('slotErr')}catch(e){return false}};
// sim one hour: in the cell block or from the prison screen
window.pztSim=function(){const p=pzEns();if(!p)return;const live=!!(LR&&LR.pz);if(live&&(LR.roll||LR.brawl||LR.fight))return crToast('Not now.');let t=pztNow(p);if(t>=1320)return pztLights(live);let stop=null,n=0;
 while(n<60&&!stop){t++;n++;p.hr=Math.floor(t/60);p.mn=t%60;stop=pztFire(p,t,live)}
 if(!live){if(!crOpen[p.loc](p.hr)&&p.loc!='cell'&&p.loc!='guard')p.loc='cell'}save();pztHud();
 const why=stop==='roll'?'📢 Roll call! Get to your cell door.':stop==='fight'?'⚠️ A fight broke out.':stop==='lights'?'💡 Lights out.':'⏩ An hour passed. It is '+pztHM(t)+'.';
 if(live){crToast(why);const h=$('#lrh');if(h)h.textContent='🔒 Cell block · Day '+p.day+' · '+pztHM(t)+'.'}else if(!stop||stop==='roll')crPrisonV(why)};
(()=>{const _a=window.crAct;window.crAct=function(a,hrs){const p=crEns().pr;const t0=p?pztNow(p):0;const r=_a.apply(this,arguments);try{const p2=crEns().pr;if(p2&&p2.pz){const t1=pztNow(p2),Z=p2.pz;if(Z.df&&!Z.df.done&&Z.df.dn===pzDn(p2)&&Z.df.t>t0&&Z.df.t<=t1)pztFightOff('missed')}}catch(e){}return r}})();
(()=>{const _s=window.crSleep;window.crSleep=function(){try{const p=crEns().pr;if(p)p.mn=0}catch(e){}return _s.apply(this,arguments)}})();
(()=>{const _s=window.crSleepWk;window.crSleepWk=function(){try{const p=crEns().pr;if(p)p.mn=0}catch(e){}return _s.apply(this,arguments)}})();
// ---------- the room: tables, talk button, sim button, clock, people who talk to each other ----------
(()=>{const _b=PZROOMS.cell.build;PZROOMS.cell.build=function(p){const B=_b.apply(this,arguments);try{const W=B.x2-B.x1,zm=B.zm;B.tables=[];[.3,.7].forEach(f=>{const x=B.x1+W*f;bx(2.6,.08,1.3,0xcfd8dc,x,.97,zm,PL);bx(2.7,.08,1.4,0x78909c,x,.9,zm,PL);bx(.25,.85,.25,0x546e7a,x,.45,zm,PL);bx(1.4,.06,.9,0x546e7a,x,.03,zm,PL);[[-.6,.1,0xeceff1],[.5,-.2,0xeceff1]].forEach(([dx,dz,c])=>{bx(.45,.04,.32,0xb0bec5,x+dx,1.03,zm+dz,PL);bx(.12,.05,.12,0x8d6e63,x+dx-.08,1.06,zm+dz,PL)});[-1.2,1.2].forEach(dz=>{bx(2.6,.1,.45,0x90a4ae,x,.55,zm+dz,PL);bx(.2,.5,.2,0x546e7a,x,.27,zm+dz,PL)});B.props.push([x-1.35,x+1.35,zm-1.45,zm+1.45]);B.tables.push({x,z:zm})});
  // pacing guards walk beside the tables, never through them
  B.O.forEach(o=>{if(o.k==='pzgrd'){o.z=zm+(o.ix?2.4:-2.4);o.m.position.z=o.z}})}catch(e){console.warn('pzt build',e)}return B}})();
(()=>{const _w=window.pzWalk;window.pzWalk=function(room){const r=_w.apply(this,arguments);try{if(!LR||!LR.pz)return r;const lw=document.getElementById('lrw');if(lw&&!document.getElementById('pztbar')){const bar=document.createElement('div');bar.id='pztbar';bar.style.cssText='position:absolute;left:8px;top:172px;z-index:7;display:flex;flex-direction:column;gap:6px';[['💬 Talk','pztTalkList()'],['⏩ Sim 1 hr','pztSim()']].forEach(([t,f])=>{const b=document.createElement('button');b.className='pztb';b.textContent=t;b.style.cssText='margin:0;padding:8px 10px;font-size:14px;width:auto';b.setAttribute('onclick',f);bar.appendChild(b)});lw.appendChild(bar)}
 const p=S.cr.pr;LR.pzt={acc:0};pztHud();const h=$('#lrh');if(h)h.textContent='🔒 Cell block · Day '+p.day+' · '+pztHM(pztNow(p))+'. Tap 💬 Talk to talk to anyone.';
 // whatever is happening right now (a roll call at 6:00, a fight you came to see)
 setTimeout(()=>{try{if(PZGO){PZGO=0;pztFightNow(true)}else pztFire(p,pztNow(p),true)}catch(e){}},400)}catch(e){console.warn('pzt walk',e)}return r}})();
window.pztTalkList=function(){const Z=pzEns().pz;const L=Z.im.map((x,i)=>({x,i})).filter(o=>!o.x.dead);talk('mate','💬 Talk to…','Who do you want to talk to?','smug',[...L.map(o=>[o.x.n+' · '+pzRT(o.x)+(o.x.out?' · hallway':' · in his cell'),`pztCall(${o.i})`]),['Never mind','ovHide()']])};
window.pztCall=function(i){ovHide();if(!LR||!LR.pz)return pzTalk(i);const o=LR.O.find(o=>o.k==='pzinm'&&o.ix===i);if(!o)return pzTalk(i);
 if(o.pzw){o.come=1;o.pzw.g=null;o.pzw.chat=null;crToast('💬 You call '+o.n.split(' ')[0]+' over.');return}
 const x=pzEns().pz.im[i],cp=pzCellPos(LR_B,x.cell);LR.tg={x:cp.cx-.4,z:cp.doorZ};LR.pend=o;crToast('🚶 Walking to '+o.n.split(' ')[0]+"'s cell.")};
function pztSitPose(o,on){try{o.m.position.y=on?-.42:0;o.m.L[0].rotation.x=o.m.L[1].rotation.x=on?-1.45:0}catch(e){}}
(()=>{const _t=lrTick;lrTick=function(dt){const r=_t.apply(this,arguments);try{const L=LR;if(!L||!L.pz||!LR_B)return r;const p=S.cr.pr;if(!p||!p.pz)return r;const Z=p.pz,B=LR_B,me=L.p,t=performance.now()/1000;
 // the clock
 if(!pztPaused()&&!L.fight){L.pzt=L.pzt||{acc:0};L.pzt.acc+=dt/PZT.spm;while(L.pzt.acc>=1){L.pzt.acc-=1;let tm=pztNow(p);if(tm>=1320)break;tm++;p.hr=Math.floor(tm/60);p.mn=tm%60;pztHud();const st=pztFire(p,tm,true);if(tm%15===0)save();if(st){L.pzt.acc=0;break}}}
 const ins=L.O.filter(o=>o.k==='pzinm'&&o.m&&!o.dead&&o.pzw),busy=o=>(L.brawl&&(L.brawl.A===o||L.brawl.B===o))||(L.fight&&L.fight.ix===o.ix)||o.rollT;
 ins.forEach(o=>{const w=o.pzw,d=Math.hypot(me.x-o.x,me.z-o.z);if(busy(o)){if(o.sit){o.sit=0;pztSitPose(o,0)}return}
  // called over: walk up to you, then talk
  if(o.come){w.g=null;w.wait=99;const dx=me.x-o.x,dz=me.z-o.z;if(d>2.0){const s=Math.min(d-1.85,2.2*dt);o.x+=dx/d*s;o.z+=dz/d*s;o.m.position.x=o.x;o.m.position.z=o.z;o.m.rotation.y=Math.atan2(-dx,-dz);const sw=Math.sin(t*9);o.m.L[0].rotation.x=sw*.7;o.m.L[1].rotation.x=-sw*.7}else{o.come=0;w.wait=6;o.m.rotation.y=Math.atan2(-dx,-dz);if(!pztPaused())pzTalk(o.ix)}return}
  // you walk up: he stops and looks at you
  const xi=Z.im[o.ix]||{};if(d<3&&!w.chat&&!(o.lkCd>t)&&xi.rel>=0){if(!o.lkT)o.lkT=t+3;if(t<o.lkT){w.g=null;w.wait=Math.max(w.wait,.3);o.m.rotation.y=Math.atan2(-(me.x-o.x),-(me.z-o.z));o.m.L[0].rotation.x=o.m.L[1].rotation.x=0;return}o.lkT=0;o.lkCd=t+25;w.wait=0}
  if(w.g&&!w.chat&&Math.hypot(w.g[0]-me.x,w.g[1]-me.z)<3)w.g=[cl(w.g[0]+(w.g[0]>me.x?4:-4),B.x1+2,B.x2-2),w.g[1]];
  // wandering goals never inside a table
  if(w.g&&!w.chat&&B.tables)B.tables.forEach(tb=>{if(Math.abs(w.g[0]-tb.x)<1.6&&Math.abs(w.g[1]-tb.z)<1.6)w.g[1]=tb.z+(w.g[1]<tb.z?-2:2)})});
 // inmates find each other and talk (sometimes sitting at a table)
 L.pzc=L.pzc||{nx:t+3,list:[]};
 if(t>L.pzc.nx&&L.pzc.list.length<3&&!L.roll){L.pzc.nx=t+4+Math.random()*5;const free=ins.filter(o=>!o.pzw.chat&&!o.come&&!busy(o)&&Math.hypot(me.x-o.x,me.z-o.z)>3);if(free.length>=2){const a=free[Math.random()*free.length|0];const c=free.filter(o=>o!==a&&pzzR(Z,a.ix,o.ix)>-3).sort((x,y)=>Math.hypot(x.x-a.x,x.z-a.z)-Math.hypot(y.x-a.x,y.z-a.z))[0];if(c){
  const tb=B.tables&&Math.random()<.45?B.tables[Math.random()*B.tables.length|0]:null,used=tb&&L.pzc.list.some(q=>q.tb===tb);const sit=tb&&!used;const mx=(a.x+c.x)/2,mz=cl((a.z+c.z)/2,B.zc+2,B.zh-2);
  const ga=sit?[tb.x-.5,tb.z-1.15]:[mx-.8,mz],gc=sit?[tb.x+.5,tb.z+1.15]:[mx+.8,mz];const q={a,c,ga,gc,tb:sit?tb:null,ph:0,t:0,dur:9+Math.random()*9};a.pzw.chat=q;c.pzw.chat=q;a.pzw.g=ga;c.pzw.g=gc;L.pzc.list.push(q)}}}
 L.pzc.list=L.pzc.list.filter(q=>{const A=q.a,C=q.c;if(A.come||C.come||busy(A)||busy(C)||A.pzw.chat!==q||C.pzw.chat!==q){[A,C].forEach(o=>{if(o.pzw.chat===q){o.pzw.chat=null;o.pzw.wait=1}if(o.sit){o.sit=0;pztSitPose(o,0)}});return false}
  if(q.ph===0){[[A,q.ga],[C,q.gc]].forEach(([o,g])=>{if(Math.hypot(o.x-g[0],o.z-g[1])>.35)o.pzw.g=g;else{o.pzw.g=null;o.pzw.wait=999}});q.t+=dt;if((!A.pzw.g&&!C.pzw.g)||q.t>15){q.ph=1;q.t=0;[[A,q.ga],[C,q.gc]].forEach(([o,g])=>{o.x=g[0];o.z=g[1];o.m.position.x=o.x;o.m.position.z=o.z;o.pzw.g=null;o.pzw.wait=999;if(q.tb){o.sit=1}})}return true}
  q.t+=dt;const s=Math.sin(t*4),ang=Math.atan2(-(C.x-A.x),-(C.z-A.z));A.m.rotation.y=ang;C.m.rotation.y=ang+Math.PI;
  [A,C].forEach((o,k)=>{if(o.sit)pztSitPose(o,1);const talking=(Math.floor(q.t/2.2)%2)===k;o.m.A[0].rotation.x=talking?-.5+s*.45:0;o.m.A[1].rotation.x=talking&&!o.sit?-.2-s*.3:0});
  if(q.t>q.dur){[A,C].forEach(o=>{o.pzw.chat=null;o.pzw.wait=1+Math.random()*2;if(o.sit){o.sit=0;pztSitPose(o,0)};o.m.A.forEach(x=>x.rotation.x=0)});const k=A.ix<C.ix?A.ix+'_'+C.ix:C.ix+'_'+A.ix;if(Math.random()<.3)Z.rr[k]=cl((Z.rr[k]||0)+1,-6,6);return false}return true});
 }catch(e){console.warn('pzt tick',e)}return r}})();
// ---------- prison screen: notifications (last week), sim an hour, friends & foes ----------
(()=>{const _v=window.crPrisonV;window.crPrisonV=function(msg){const r=_v.apply(this,arguments);try{const p=S.cr.pr;if(!p||!p.pz)return r;const Z=p.pz,host=ui.firstElementChild||ui,c0=host.querySelector('.card');
 const last=Z.im.filter(x=>!x.dead&&pzLeft(x)<=7).sort((a,b)=>pzLeft(a)-pzLeft(b));
 const nt=document.createElement('div');nt.className='card';nt.id='pztnote';nt.innerHTML='<b>🔔 Notifications</b>'+(last.length?last.map(x=>'<p style="font-size:14px;margin:4px 0">📣 '+(pzLeft(x)<=0?x.n+' gets out today.':'It is '+x.n+"'s last week in prison: "+pzLeft(x)+' day'+(pzLeft(x)===1?'':'s')+' left.')+(x.rel>=4?' 🤝':x.rel<=-4?' 😠':'')+'</p>').join(''):'<p style="font-size:14px;margin:4px 0;opacity:.7">Nothing new.</p>')+'<small>🕐 '+pztHM(pztNow(p))+' · '+(20-1-Z.im.length)+' open cell'+(19-Z.im.length===1?'':'s')+'</small>';
 if(c0)c0.parentNode.insertBefore(nt,c0.nextSibling);
 const bar=document.createElement('div');bar.className='card';bar.innerHTML='<button class=g onclick="pztSim()">⏩ Sim 1 hour</button><button class=g onclick="ffV()">🤝 Friends &amp; Foes</button>';nt.parentNode.insertBefore(bar,nt.nextSibling)}catch(e){console.warn('pzt prison screen',e)}return r}})();
window.ffV=function(){const c=crEns(),p=c.pr,Z=p&&p.pz;const cur=Z?Z.im.filter(x=>!x.dead&&Math.abs(x.rel)>=4):[];const ff=(c.ff||[]).filter(e=>!cur.some(x=>x.n===e.n));
 const row=(n,sub,fr)=>`<div class=card style="padding:10px"><b>${fr?'🤝':'😠'} ${esc(n)}</b><br><small>${sub}</small></div>`;
 const where=e=>e.st==='in'?(e.left!=null?(e.left<=7?'Last week in prison ('+Math.max(0,e.left)+' days left)':'Still in prison · about '+pzDur(Math.max(0,e.left))+' left'):'Still in prison'):'Out of prison'+(p?'':' · in your phone');
 const F=[...cur.filter(x=>x.rel>=4).map(x=>row(x.n,'In the cell block with you · '+pzDur(pzLeft(x))+' left · '+x.cr,1)),...ff.filter(e=>e.rel>=4).map(e=>row(e.n,where(e)+(e.cr?' · '+e.cr:''),1))];
 const E=[...cur.filter(x=>x.rel<=-4).map(x=>row(x.n,'In the cell block with you · '+pzDur(pzLeft(x))+' left',0)),...ff.filter(e=>e.rel<=-4).map(e=>row(e.n,where(e),0))];
 ui.style.display='block';ui.innerHTML=`<div><div class=sp></div><h2>🤝 Friends &amp; Foes</h2><p><small>People you got close to, and people who have it out for you. Prison friends give you their number for when you get out; you can only talk to people who leave if you were friends.</small></p><h3>Friends</h3>${F.join('')||'<p><small>No friends yet. Be friendly in the cell block.</small></p>'}<h3>Foes</h3>${E.join('')||'<p><small>No foes.</small></p>'}<button onclick="${p?'crPrisonV()':'hub()'}">Back</button></div>`;ui.scrollTop=0};
// player menu button (outside prison too)
(()=>{const _c=crHubCards;crHubCards=function(){const r=_c.apply(this,arguments);try{if(!S||S.ret||ui.style.display=='none')return r;const host=ui.firstElementChild||ui;if(host.querySelector('#ffbtn'))return r;const tb=[...host.querySelectorAll('button')].find(x=>/Trophy case/.test(x.textContent));if(!tb)return r;const b=document.createElement('button');b.id='ffbtn';b.className='g';b.textContent='🤝 Friends & Foes';b.setAttribute('onclick','ffV()');tb.parentNode.insertBefore(b,tb)}catch(e){}return r}})();
// getting out: everyone you were close to is remembered; friends' numbers go to your phone
(()=>{const _r=crRelease;crRelease=function(){try{const c=crEns(),p=c.pr;if(p&&p.pz){const dn=pzDn(p);p.pz.im.forEach(x=>{if(!x.dead&&Math.abs(x.rel)>=4)ffUp(x,'in',{left:(x.ro||dn)-dn,wkKey:yrN()+'|'+(S.wk||0)})})}}catch(e){}
 const r=_r.apply(this,arguments);try{const c=crEns(),P=phEns(),add=[];(c.ff||[]).forEach(e=>{if(e.rel>=4&&!P.c.some(x=>x.id==='pz:'+e.n)){P.c.push({id:'pz:'+e.n,n:e.n,role:'Prison friend',pers:MATEP[Math.abs(hsh(e.n))%MATEP.length],team:'',th:[]});add.push(e.n)}});c.ffW=yrN()+'|'+(S.wk||0);if(add.length){HM=(HM?HM+' ':'')+'📱 Your prison friends are in your phone now: '+add.join(', ')+'.';save()}}catch(e){}return r};window.crRelease=crRelease})();
// outside: friends and foes still inside count down by the week; last week and release show in the player menu
(()=>{const _h=hub;hub=function(){try{const c=S&&S.cr;if(c&&!c.pr&&c.ff&&c.ff.length){const k=yrN()+'|'+(S.wk||0);c.ffW=c.ffW||k;if(c.ffW!==k){c.ffW=k;const P=phEns();c.ff.forEach(e=>{if(e.st!=='in'||e.left==null)return;const was=e.left;e.left-=7;
  if(e.left<=0){e.st='out';HM=(HM?HM+' ':'')+'🔓 '+e.n+' got out of prison.'+(e.rel>=4?' He is in your phone.':'');if(e.rel>=4&&!P.c.some(x=>x.id==='pz:'+e.n))P.c.push({id:'pz:'+e.n,n:e.n,role:'Prison friend',pers:MATEP[Math.abs(hsh(e.n))%MATEP.length],team:'',th:[]})}
  else if(e.left<=7&&was>7)HM=(HM?HM+' ':'')+'📣 It is '+e.n+"'s last week in prison ("+e.left+' days left).'});save()}}}catch(e){}return _h.apply(this,arguments)}})();
