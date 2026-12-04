// ===== 🔒 PRISON v2: POPULATION · RELATIONSHIPS · FIGHTS · STORAGE & CONTRABAND · INSPECTIONS · CORRUPT GUARDS · CAMERA ·
// ROLL CALL · WARDEN · SENTENCE EXTENSIONS · CELL BLOCK REDESIGN (Tyler 2026-11-30, his full spec + reference images) =====
// Everything lives in S.cr.pr.pz and is generated ONCE per stay (names from NF/NL, the game's own name pools), then saved.
// Rooms are data (PZROOMS) so the yard, cafeteria, weight room, guard area and a roll-call room can reuse all of this later.
// All odds are abstract game balance, kept in PZC.
const PZC={nPris:15,strAvg:86,strSd:6,corrupt:.09,shivN:3,knifeN:2,daggerN:1,kill:{shiv:.12,sknife:.20,dagger:.25},
 win:[[5,.95],[1,.80],[0,.50],[-4,.30],[-99,.10]],inspFind:{inv:.70,box:.45,other:.30},guardSee:.55,camSee:.75,bribe:{hs:50,col:200,pro:1000},bribeTake:.8,bribeReport:.7,awayMs:90000,
 ext:{minor:[30,30],serious:[90,180],repeat:[180,365],bribe:[90,180],contra:[30,90],weapon:[365,1095],attempt:[1095,2920],murder:[3650,7300]},
 extN:{minor:'Prison fight',serious:'Prison fight with injury',repeat:'Repeated prison fights',bribe:'Attempted bribery of a guard',contra:'Contraband in prison',weapon:'Assault with a prison weapon',attempt:'Attempted murder in prison',murder:'Murder of another prisoner'}};
window.PZC=PZC;
const PZITEM={shiv:{n:'Comb shiv',c:1},sknife:{n:'Small knife',c:1},dagger:{n:'Dagger',c:1},snack:{n:'Honey bun',c:0},book:{n:'Paperback book',c:0},soap:{n:'Bar of soap',c:0},cards:{n:'Deck of cards',c:0},stamps:{n:'Stamps',c:0}};
window.PZITEM=PZITEM;
// personalities: how they talk, whether they fight, whether they snitch, whether they help, whether they stay out of the camera
const PZP={friendly:{t:.35,fight:.05,rep:.15,help:.35,smart:.2},aggressive:{t:-.35,fight:.45,rep:.10,help:.05,smart:.1},quiet:{t:0,fight:.08,rep:.10,help:.15,smart:.4},intimidating:{t:-.2,fight:.30,rep:.05,help:.10,smart:.3},smart:{t:.05,fight:.08,rep:.30,help:.15,smart:.9},cautious:{t:0,fight:.02,rep:.25,help:.05,smart:.7},social:{t:.3,fight:.08,rep:.15,help:.25,smart:.3}};
window.PZP=PZP;
const PZPK=Object.keys(PZP);
function pzGen(seed,old){const r=rng(seed),nm=()=>NF[r()*NF.length|0]+' '+NL[r()*NL.length|0],used=new Set([S&&S.name]),uniq=()=>{let n=nm(),k=0;while(used.has(n)&&k++<20)n=nm();used.add(n);return n};
 const gs=()=>{let s=0;for(let i=0;i<6;i++)s+=r();return s-3};
 const im=[];for(let i=0;i<PZC.nPris;i++){const o=old&&old[i];const n=o?o.n:uniq();used.add(n);const per=PZPK[r()*PZPK.length|0];
  im.push({n,cell:i+1,str:cl(Math.round(PZC.strAvg+gs()*PZC.strSd*1.4),70,99),per,w:o?o.w:+(cl(PZP[per].t+(r()*1.2-.6),-1,1)).toFixed(2),rel:o?o.rel:0,cr:o?o.cr:PZCRIME[r()*PZCRIME.length|0],yrs:o?o.yrs:1+(r()*14|0),inv:{},box:{},bl:['#1a237e','#4e342e','#37474f','#33691e','#6a1b9a','#b71c1c','#004d40'][r()*7|0],bx:['#6d6d6d','#5d4037','#556b2f'][r()*3|0],books:1+(r()*4|0),poster:r()<.45,out:r()<.45})}
 // a few ordinary belongings everywhere; contraband only in some boxes: comb shivs, exactly two small knives, one dagger
 im.forEach(x=>{['snack','book','soap','cards','stamps'].forEach(k=>{if(r()<.35)x.box[k]=1+(r()*2|0)})});
 const idx=im.map((_,i)=>i).sort(()=>r()-.5);let p=0;for(let k=0;k<PZC.knifeN;k++)im[idx[p++]].box.sknife=1;for(let k=0;k<PZC.daggerN;k++)im[idx[p++]].box.dagger=1;for(let k=0;k<PZC.shivN;k++)im[idx[p++]].box.shiv=1;
 const gl=()=>NL[r()*NL.length|0];const gd=[0,1].map(i=>({n:(old&&old.gd&&old.gd[i]&&old.gd[i].n)||('Officer '+gl()),per:['strict','lazy','fair','mean'][r()*4|0],cor:r()<PZC.corrupt,away:0}));
 const rr={};for(let i=0;i<im.length;i++)for(let j=i+1;j<im.length;j++)rr[i+'_'+j]=Math.round((r()-.5)*4);
 return{v:2,im,gd,wd:{n:'Warden '+nm()},pinv:{},pbox:{},rr,inc:[],fights:0,ld:-1,insp:null,wv:null,dead:[],log:[]}}
window.pzGen=pzGen;
function pzDn(p){return (p.srv||0)*7+((p.day||1)-1)}
pzEns=function(){const c=crEns(),p=c.pr;if(!p)return null;if(!p.pz||p.pz.v!==2){const old=p.im?p.im.slice():null;p.pz=pzGen((S.seed||1)*977+hsh('pz2|'+(p.y||0)+'|'+(p.tot||0)),old?Object.assign(old,{gd:p.gd}):null);p.im=p.pz.im;p.gd=p.pz.gd}p.im=p.pz.im;p.gd=p.pz.gd;return p};
window.pzEns=pzEns;
// ---------- prison sentence extensions (added on top of what is left; never overwrites the sentence) ----------
function pzExtend(k,who){const c=crEns(),p=c.pr,z=p.pz,R_=PZC.ext[k];if(!R_)return 0;const prior=(z.inc||[]).filter(x=>x.ext).length,days=Math.round((R_[0]+Math.random()*(R_[1]-R_[0]))*Math.min(2,1+.2*prior)),wk=Math.max(1,Math.round(days/7));
 p.tot+=wk;z.inc.push({dn:pzDn(p),k,days,ext:1,who:who||''});c.rec.push({y:yrN(),o:PZC.extN[k]+(who?' ('+who+')':''),s:'+'+(days>=365?(days/365).toFixed(1)+' years':days+' days')+' in prison'});save();return days}
window.pzExtend=pzExtend;
const pzDur=d=>d>=365?(d/365).toFixed(d%365?1:0)+' years':d>=60?Math.round(d/30)+' months':d+' days';
// ---------- who saw it: guards (unless bribed and looking away), the camera (if you are in its view), snitches ----------
function pzDetect(x,z){const p=pzEns(),Z=p.pz,now=Date.now(),L=LR&&LR.pz?LR:null,out={g:null,cam:false};
 Z.gd.forEach((g,i)=>{if(out.g)return;if(g.away>now)return;let near=true;if(L){const o=L.O.find(o=>o.k==='pzgrd'&&o.ix===i);if(o)near=Math.hypot(o.x-x,o.z-z)<16}const pS=PZC.guardSee*(g.per==='lazy'?.6:g.per==='strict'?1.3:1);if(near&&Math.random()<pS)out.g=g.n});
 out.cam=L?pzCamSees(x,z)&&Math.random()<PZC.camSee:Math.random()<.35;return out}
window.pzDetect=pzDetect;
// ---------- the security camera ----------
let PZCAM=null;
function pzCamAng(){return -Math.PI/2+Math.sin(performance.now()/1000*.16)*.9}
function pzCamSees(x,z){if(!PZCAM)return false;const dx=x-PZCAM.x,dz=z-PZCAM.z,d=Math.hypot(dx,dz);if(d>PZCAM.r)return false;let a=Math.atan2(dz,dx)-pzCamAng();a=Math.atan2(Math.sin(a),Math.cos(a));return Math.abs(a)<PZCAM.half}
window.pzCamSees=pzCamSees;
// ---------- daily life: roll call, warden's visit, the 7-day inspection, relationships between prisoners ----------
function pzDay(){const p=pzEns();if(!p)return;const Z=p.pz,dn=pzDn(p);if(Z.ld===dn)return;const first=Z.ld<0;Z.ld=dn;
 Z.wv={dn,hr:ri(8,20),done:0};const g=Z.gd[ri(0,1)];Z.rc={dn,by:g.n};if(!first)pzLog('☀️ Morning roll call by '+g.n+': all '+(Z.im.length+1)+' inmates accounted for.');
 const per=Math.floor(dn/7);if(!Z.insp||Z.insp.per!==per)Z.insp={per,day:per*7+ri(0,6),done:0};if(!Z.insp.done&&dn>=Z.insp.day)pzInspect();
 // people inside change too
 Object.keys(Z.rr).forEach(k=>{if(Math.random()<.15)Z.rr[k]=cl(Z.rr[k]+(Math.random()<.5?-1:1),-6,6)});
 Z.im.forEach(x=>{x.out=Math.random()<.45;if(x.rel<=-4&&PZP[x.per].rep>Math.random()*.9&&Math.random()<.12)pzLog('😠 '+x.n+' is talking to the guards about you.')});
 // a new inmate takes the empty cell of someone who died
 Z.im.forEach((x,i)=>{if(x.dead){const N=pzGen(hsh('new'+dn+i),null).im[0];N.cell=x.cell;Z.dead.push(x);Z.im[i]=N;pzLog('🚪 A new inmate arrived: '+N.n+'.')}});
 save()}
window.pzDay=pzDay;
function pzLog(t){const Z=pzEns().pz;Z.log.unshift({dn:pzDn(S.cr.pr),t});if(Z.log.length>30)Z.log.length=30;try{crToast(t)}catch(e){}}
function pzInspect(){const p=pzEns(),Z=p.pz;Z.insp.done=1;const g=Z.gd[ri(0,1)],F=PZC.inspFind,found=[];
 [['pinv',F.inv],['pbox',F.box]].forEach(([w,ch])=>{Object.keys(Z[w]).forEach(k=>{if(PZITEM[k]&&PZITEM[k].c&&Z[w][k]>0&&Math.random()<ch){found.push(PZITEM[k].n);delete Z[w][k]}})});
 const oth=[];Z.im.forEach(x=>{Object.keys(x.box).forEach(k=>{if(PZITEM[k]&&PZITEM[k].c&&Math.random()<F.other){oth.push(PZITEM[k].n+' in '+x.n.split(' ')[0]+"'s box");delete x.box[k]}})});
 let msg='🔦 Cell inspection by '+g.n+'.';if(found.length){const d=pzExtend('contra');msg+=' Found in YOUR cell: '+found.join(', ')+'. Confiscated. +'+pzDur(d)+'.'}else msg+=' Your cell was clean.';if(oth.length)msg+=' Also confiscated: '+oth.join('; ')+'.';Z.lastInsp=msg;pzLog(msg)}
window.pzInspect=pzInspect;
// ---------- relationship labels & talk ----------
const pzRT=x=>x.rel>=4?'🤝 Friend':x.rel<=-4?'😠 Enemy':x.rel>=2?'Friendly':x.rel<=-2?'Cold':'Stranger';
pzTalk=function(i,msg){const p=pzEns(),x=p.pz.im[i];if(!x)return ovHide();const fr=x.rel>=4;
 talk('mate',x.n,msg||crPick(x.rel<=-4?['What do you want?','Walk away.','You got some nerve coming over here.']:fr?['My guy! What is good?','You good in here? Anybody bothering you?','Yo, saved you a seat at chow.']:x.per==='quiet'?['…','Hm.']:x.per==='aggressive'?['You lost?','What you looking at?']:['You new?','Yeah?','What?']),x.rel<=-4?'angry':fr?'happy':'smug',
 [['💬 Talk',`pzTalkM(${i})`],['👊 Fight',`pzFightGo(${i})`],['🚨 Crime',`pzCrime(${i})`],...(fr?[['🙏 Ask for help',`pzAsk(${i})`]]:[]),['What are you in for?',`pzDo(${i},'why')`],['⏳ How long is your sentence?',`pzDo(${i},'sent')`],['Walk away','ovHide()']],pzRT(x)+' · '+x.per)};
window.pzTalk=pzTalk;
// Tyler 2026-12-04: friendly / enemies live inside Talk
window.pzTalkM=function(i){const x=pzEns().pz.im[i];if(!x)return ovHide();talk('mate',x.n,'What do you want to say?','smug',[['🗣 Chat',`pzDo(${i},'talk')`],['🤝 Be friendly',`pzDo(${i},'friend')`],['😤 Become enemies',`pzDo(${i},'enemy')`],['Back',`pzTalk(${i})`]],pzRT(x))};
pzDo=function(i,a){const p=pzEns(),x=p.pz.im[i],P=PZP[x.per],w=x.w;let say='',d=0;
 if(a==='why'){say='I got '+x.yrs+' year'+(x.yrs>1?'s':'')+' for '+x.cr+'. '+(w>.2?'Long story.':'Mind your business.')}
 else if(a==='sent'){const left=pzLeft(x);say=w<-.5&&x.rel<2?'Why you need to know?':'They gave me '+x.yrs+' year'+(x.yrs>1?'s':'')+'. '+(left<=7?'This is my last week. '+left+' day'+(left===1?'':'s')+' left.':'I got '+pzDur(left)+' left.')+(left<=7&&x.rel>=4?' I will hit you up when you get out.':'')}
 else if(a==='talk'){if(w>-.3){d=1;say=crPick(['The food in here is a crime by itself.','You play ball, right? I seen you on TV.','Day by day, man. Day by day.','Watch out for the camera at the end. It turns slow.'])}else say=crPick(['I did not ask.','Uh huh.'])}
 else if(a==='friend'){if(w+x.rel*.12+Math.random()*.6>.55){d=2;say=crPick(['Aight. You cool with me.','We good. Somebody comes at you, they come at me.','Bet. I got you in here.'])}else{d=-1;say=crPick(['I do not need friends in here.','Nah. I do not know you like that.','Back up.'])}}
 else if(a==='enemy'){d=-4;say=x.per==='cautious'||x.per==='smart'?'Fine. I am not catching more time over you.':crPick(['Say that again. I dare you.','You want problems? You found them.','You just made the worst mistake of your bid.'])}
 const was=pzRT(x);x.rel=cl(x.rel+d,-6,6);const now=pzRT(x);save();pzTalk(i,say+(now!==was&&/Friend|Enemy/.test(now)?(now==='🤝 Friend'?' (You are friends now.)':' (You are enemies now.)'):''))};
window.pzDo=pzDo;
// friends help: information or an item (if their personality lets them and the risk is not too high)
window.pzAsk=function(i){const x=pzEns().pz.im[i];talk('mate',x.n,'What you need?','happy',[['🗣 Any information?',`pzHelp(${i},'info')`],['🎁 Got anything for me?',`pzHelp(${i},'item')`],['🥊 Got my back in a fight?',`pzHelp(${i},'back')`],['Never mind','ovHide()']],pzRT(x))};
window.pzHelp=function(i,a){const Z=pzEns().pz,x=Z.im[i],P=PZP[x.per],will=P.help+x.rel*.08+Math.random()*.4;let say='';
 if(a==='info'){const cor=Z.gd.find(g=>g.cor),kn=Z.im.find(y=>y!==x&&(y.box.sknife||y.box.dagger));say=will<.45?'I do not know nothing.':crPick([cor?'Between us… '+cor.n+' can be paid.':'Both these guards are straight. Do not try to pay them.',kn?(kn.n.split(' ')[0]+' keeps something sharp in his box.'):'Nobody in here has anything real. Just shivs.','Inspections come once a week. Never the same day.','The camera at the end turns slow. Count it.'])}
 else if(a==='item'){const ks=Object.keys(x.box).filter(k=>x.box[k]>0&&(!PZITEM[k].c||will>.75));if(will<.5||!ks.length)say='Nah. I need mine.';else{const k=crPick(ks);x.box[k]--;if(!x.box[k])delete x.box[k];Z.pinv[k]=(Z.pinv[k]||0)+1;say='Here. Do not say where you got it. ('+PZITEM[k].n+')'}}
 else if(a==='back'){x.back=will>.5&&x.per!=='cautious'?1:0;say=x.back?'Anybody touches you, I am jumping in.':'I can not risk more time. Sorry.'}
 save();talk('mate',x.n,say,'smug',[['OK',`pzTalk(${i})`]],pzRT(x))};
// ---------- storage: your box (and what you carry) ----------
window.pzStore=function(){const Z=pzEns().pz,row=(w,k)=>`<div class=cl><span><b>${PZITEM[k].n}</b> × ${Z[w][k]}${PZITEM[k].c?' <small style="color:#ef9a9a">contraband</small>':''}</span><button onclick="pzMove('${w}','${k}')">${w==='pinv'?'Put in box':'Take'}</button></div>`,ks=w=>Object.keys(Z[w]).filter(k=>Z[w][k]>0&&PZITEM[k]);
 crR(`<div class=glx>${CR_CSS}${CR_CSS2}<div class=glh><span class=gll style="background:linear-gradient(135deg,#78909c,#455a64 55%,#263238)">STORAGE</span></div><div class=glc><small>Inspections search your cell about once a week. Things in the box are harder to find than things on you.</small></div>
 <div class=cart><b>🎒 On you</b>${ks('pinv').map(k=>row('pinv',k)).join('')||'<p class=stat>Nothing.</p>'}</div><div class=cart><b>📦 Your storage box</b>${ks('pbox').map(k=>row('pbox',k)).join('')||'<p class=stat>Empty.</p>'}</div><div class=nav><button class=g onclick="ovHide()">⬅ Done</button></div></div>`,'pzst')};
window.pzMove=function(w,k){const Z=pzEns().pz,to=w==='pinv'?'pbox':'pinv';if(!(Z[w][k]>0))return pzStore();Z[w][k]--;if(!Z[w][k])delete Z[w][k];Z[to][k]=(Z[to][k]||0)+1;save();pzStore()};
// ---------- the crime bar (separate from talking; only what makes sense) ----------
window.pzCrime=function(i){const Z=pzEns().pz,x=Z.im[i],W=Object.keys(PZC.kill).filter(k=>Z.pinv[k]>0);
 talk('mate','Crime · '+x.n,'What are you doing?','smug',[['🫳 Go through his storage box',`pzSteal(${i})`],...W.map(k=>['🔪 Attack him with the '+PZITEM[k].n.toLowerCase(),`pzAttack(${i},'${k}')`]),['Back',`pzTalk(${i})`]],W.length?'':'You are not carrying a weapon.')};
window.pzSteal=function(i){const Z=pzEns().pz,x=Z.im[i],P=PZP[x.per],ks=Object.keys(x.box).filter(k=>x.box[k]>0);const caught=Math.random()<.25+P.smart*.35;
 if(caught){x.rel=cl(x.rel-4,-6,6);const pl=LR&&LR.p?LR.p:{x:0,z:0},D=pzDetect(pl.x,pl.z),rep=Math.random()<P.rep+.2;let ext='';if(rep||D.g||D.cam){const d=pzExtend('minor',x.n);ext=' You got written up: +'+pzDur(d)+'.'}save();return talk('mate',x.n,'Get your hands OUT of my box!','angry',[['…','ovHide()']],'He caught you.'+ext+' He is your enemy now.')}
 if(!ks.length)return talk('mate','His box','Empty. Nothing worth taking.','sad',[['OK','ovHide()']]);
 talk('mate','His box','You find: '+ks.map(k=>PZITEM[k].n+(x.box[k]>1?' ×'+x.box[k]:'')).join(', ')+'.','smug',[...ks.map(k=>['Take the '+PZITEM[k].n.toLowerCase(),`pzTake(${i},'${k}')`]),['Leave it','ovHide()']])};
window.pzTake=function(i,k){const Z=pzEns().pz,x=Z.im[i];if(!(x.box[k]>0))return ovHide();x.box[k]--;if(!x.box[k])delete x.box[k];Z.pinv[k]=(Z.pinv[k]||0)+1;save();talk('mate','Taken',PZITEM[k].n+' is on you now. Store it in your box before the next inspection.','smug',[['OK','ovHide()']])};
window.pzAttack=function(i,k){const p=pzEns(),Z=p.pz,x=Z.im[i];Z.pinv[k]--;if(!Z.pinv[k])delete Z.pinv[k];const ok=Math.random()<PZC.kill[k],pl=LR&&LR.p?LR.p:{x:0,z:0},D=pzDetect(pl.x,pl.z),lines=[];
 if(ok){x.dead=1;(S.cr.vic=S.cr.vic||[]).push({n:x.n,pos:'Inmate',tm:'',y:yrN(),nw:1});if(D.g||D.cam){const d=pzExtend('murder',x.n);lines.push((D.cam?'The camera caught it.':D.g+' saw it.')+' Murder of another prisoner: +'+pzDur(d)+'.')}else lines.push('Nobody saw it. Not yet.');try{const o=LR&&LR.O.find(o=>o.k==='pzinm'&&o.ix===i);if(o&&o.m){o.m.rotation.x=-Math.PI/2;o.m.position.y=.3;o.dead=1}}catch(e){}}
 else{x.rel=-6;const rep=Math.random()<.8;if(D.g||D.cam||rep){const d=pzExtend(k==='shiv'?'weapon':'attempt',x.n);lines.push((D.cam?'The camera caught it. ':D.g?D.g+' saw it. ':x.n.split(' ')[0]+' reported you. ')+(k==='shiv'?'Assault with a prison weapon':'Attempted murder')+': +'+pzDur(d)+'.')}else lines.push('He survived, and he is keeping quiet. For now.')}
 Z.pinv[k]===undefined;save();talk('mate',ok?'It is done':'He survived',lines.join(' '),'sad',[['OK','ovHide();if(LR&&LR.pz)pzRebuild()']])};
// ---------- bribery ----------
window.pzBribe=function(i){const Z=pzEns().pz,g=Z.gd[i],amt=PZC.bribe[crStg()];if((S.cash||0)<amt)return talk('staff',g.n,'You do not have anything I want.','smug',[['OK','ovHide()']]);
 S.cash-=amt;if(g.cor&&Math.random()<PZC.bribeTake){g.away=Date.now()+PZC.awayMs;save();return talk('staff',g.n,'…I did not see anything. For a minute and a half, I do not see anything.','smug',[['OK','ovHide()']],'He took $'+amt.toLocaleString()+' and turns his back.')}
 if(!g.cor&&Math.random()<PZC.bribeReport){const d=pzExtend('bribe',g.n);save();return talk('staff',g.n,'You just tried to bribe an officer. The warden is going to hear about this.','angry',[['…','ovHide()']],'Attempted bribery: +'+pzDur(d)+'. He kept the money as evidence.')}
 S.cash+=g.cor?0:amt;save();talk('staff',g.n,g.cor?'Not today. Too many eyes.':'Put that away before I write you up.','smug',[['OK','ovHide()']],g.cor?'He kept the money.':'')};
// ---------- fights: pick someone, walk over, tap PUNCH ----------
window.pzFightGo=function(i){ovHide();const Z=pzEns().pz;if(i==null){const L=Z.im.map((x,k)=>({x,k})).filter(o=>!o.x.dead);return talk('mate','Fight','Who?','angry',[...L.map(o=>[o.x.n+' · '+pzRT(o.x),`pzFightGo(${o.k})`]),['Never mind','ovHide()']])}
 if(LR&&LR.pz){const o=LR.O.find(o=>o.k==='pzinm'&&o.ix===i);if(o){LR.tg={x:o.x,z:o.z+.9};LR.pend={k:'pzfight',ix:i,x:o.x,z:o.z};return}}pzFight(i)};
let PZF=null;
function pzWinP(diff){for(const [d,p] of PZC.win)if(diff>=d)return p;return .1}
window.pzWinP=pzWinP;
window.pzFight=function(i,opts){const Z=pzEns().pz,x=Z.im[i],me=(S.q&&S.q.pow)||70,diff=me-x.str;const help=Z.im.some(y=>y!==x&&y.back&&y.rel>=4&&!y.dead);
 PZF={i,t0:performance.now(),dur:5200,taps:0,lt:0,me:100,op:100,base:pzWinP(diff),help,diff,end:0};if(LR&&LR.pz)LR.fight={ix:i};
 ovShow(`<div style="text-align:center"><b style="font-size:20px">👊 ${x.n}</b><br><small>Your strength (throw power) ${me} · his ${x.str}${help?' · a friend is ready to jump in':''}</small>
  <div style="margin:10px 0;text-align:left"><small>You</small><div style="height:14px;background:#333;border:2px solid #000"><div id=pzhm style="height:100%;width:100%;background:#4caf50"></div></div><small>${x.n.split(' ')[0]}</small><div style="height:14px;background:#333;border:2px solid #000"><div id=pzho style="height:100%;width:100%;background:#e53935"></div></div></div>
  <button id=pzpb style="width:100%!important;padding:28px!important;font-size:26px!important;background:#c62828" onpointerdown="pzPunch(event)">PUNCH!</button><p><small>Tap as fast as you can.</small></p></div>`);
 const tick=()=>{if(!PZF||PZF.end)return;const e=performance.now()-PZF.t0;PZF.me=Math.max(5,PZF.me-(.5+(1-PZF.base)*.9));const a=document.getElementById('pzhm');if(a)a.style.width=PZF.me+'%';if(e>=PZF.dur)return pzFightEnd();requestAnimationFrame(tick)};requestAnimationFrame(tick)};
window.pzPunch=function(ev){try{ev&&ev.preventDefault&&ev.preventDefault()}catch(e){}if(!PZF||PZF.end)return;const n=performance.now();if(n-PZF.lt<55)return;PZF.lt=n;PZF.taps++;PZF.op=Math.max(5,PZF.op-(2.2+PZF.base*3));const b=document.getElementById('pzho');if(b)b.style.width=PZF.op+'%';try{if(LR&&LR.fight)LR.fight.hit=n}catch(e){}};
function pzFightEnd(){const F=PZF;F.end=1;const p=pzEns(),Z=p.pz,x=Z.im[F.i],tapF=cl(F.taps/14,.25,1),pv=cl(F.base*(.35+.65*tapF)+(F.help?.15:0)+(x.per==='intimidating'?-.04:x.per==='cautious'?.04:0),.02,.98),win=Math.random()<pv;F.win=win;F.pv=pv;
 const a=document.getElementById(win?'pzho':'pzhm');if(a)a.style.width='0%';if(LR)LR.fight=null;x.rel=cl(x.rel-(win?2:1),-6,6);
 const pl=LR&&LR.p?LR.p:{x:0,z:0},D=pzDetect(pl.x,pl.z),serious=win&&F.taps>=20;let ext='';Z.fights=(Z.fights||0)+1;
 if(D.g||D.cam||(!win&&Math.random()<PZP[x.per].rep)){const k=(Z.inc||[]).filter(y=>/minor|serious|repeat/.test(y.k)).length>=2?'repeat':serious?'serious':'minor';const d=pzExtend(k,x.n);ext=(D.cam?'📹 The camera caught it. ':D.g?D.g+' saw it. ':x.n.split(' ')[0]+' told the guards. ')+PZC.extN[k]+': +'+pzDur(d)+'.'}else ext='Nobody reported it.';
 Z.im.forEach(y=>{if(y!==x&&y.per==='aggressive')y.rel=cl(y.rel+(win?1:-1),-6,6)});save();
 setTimeout(()=>talk('mate',win?'You won':'You lost',win?(serious?'You put '+x.n.split(' ')[0]+' on the floor. He needs the infirmary.':x.n.split(' ')[0]+' backs off.'):x.n.split(' ')[0]+' got the better of you.',win?'smug':'sad',[['OK','ovHide()']],ext),350)}
window.pzFightEnd=pzFightEnd;
// ---------- the room: concrete, real cells, bars, bunks, toilets, sinks, shelves, boxes, fluorescent light ----------
const PZTX={};function pzTex(kind,c1){const k=kind+c1;if(PZTX[k])return PZTX[k];const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');x.fillStyle=c1;x.fillRect(0,0,256,256);const im=x.getImageData(0,0,256,256);for(let i=0;i<im.data.length;i+=4){const n=(Math.random()-.5)*22;im.data[i]+=n;im.data[i+1]+=n;im.data[i+2]+=n}x.putImageData(im,0,0);
 if(kind==='block'){x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=3;for(let r=0;r<8;r++){x.beginPath();x.moveTo(0,r*32);x.lineTo(256,r*32);x.stroke();for(let cI=0;cI<4;cI++){const ox=(r%2)*32+cI*64;x.beginPath();x.moveTo(ox,r*32);x.lineTo(ox,r*32+32);x.stroke()}}}
 if(kind==='floor'){for(let i=0;i<40;i++){x.fillStyle=`rgba(0,0,0,${Math.random()*.08})`;x.beginPath();x.arc(Math.random()*256,Math.random()*256,4+Math.random()*30,0,7);x.fill()}x.strokeStyle='rgba(0,0,0,.15)';x.lineWidth=2;for(let i=0;i<=256;i+=128){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(256,i);x.stroke()}}
 const t=new T3.CanvasTexture(cv);t.wrapS=t.wrapT=T3.RepeatWrapping;return PZTX[k]=t}
const PZMAT={};function pzMat(kind,c1,rx,ry){const k=kind+c1+rx+'_'+ry;if(PZMAT[k])return PZMAT[k];const t=pzTex(kind,c1).clone();t.needsUpdate=true;t.repeat.set(rx,ry);return PZMAT[k]=new T3.MeshLambertMaterial({map:t})}
function pzBlock(w,h,d,mat,x,y,z,par){const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=h>.4;m.receiveShadow=true;(par||PL).add(m);return m}
const PZCW=5.6,PZCD=6.5,PZN=10,PZHW=14;
// 20 cells: 10 along the back wall, 10 facing them across a 12 m hallway. Cell numbers are spread over both sides so the block looks lived in.
const PZSPOT=[[0,0],[1,0],[0,2],[1,1],[0,4],[1,3],[0,6],[1,5],[0,8],[1,7],[1,9],[0,1],[0,3],[0,5],[0,7],[0,9],[1,2],[1,4],[1,6],[1,8]];window.PZSPOT=PZSPOT;
// where a cell is: x of its middle, z inside it, z of its door on the hallway side
function pzCellPos(B,c){const sp=PZSPOT[c]||[0,c%PZN],cx=B.x1+.5+PZCW*(sp[1]+.5),fr=sp[0]===1;return{cx,fr,inZ:fr?B.zh+(B.zc-B.zb)-5.4:B.zb+5.4,doorZ:fr?B.zh-1.1:B.zc+1.1}}window.pzCellPos=pzCellPos;
function pzCellBlock(p){const Z=p.pz,z0=-48,W=PZCW*PZN+1,x1=-W/2,x2=W/2,zb=z0-7,zc=zb+PZCD,zh=zc+PZHW,zf=zh+PZCD,zm=(zc+zh)/2,H=6.2,O=[],hw=[],props=[],bar=0x23272b,metal=0x5f6b73;
 scn.background=new T3.Color(0x1d2023);
 pzBlock(W,.08,zf-zb,pzMat('floor','#5d5f61',W/4,(zf-zb)/4),0,.0,(zb+zf)/2);
 bx(W,.02,.12,0xd6b000,0,.06,zc+1.1,PL);bx(W,.02,.12,0xd6b000,0,.06,zh-1.1,PL);
 const wall=(w,d,x,z,ax,v,sg,mat,par)=>{const m=pzBlock(w,H,d,mat||pzMat('block','#6f6c66',Math.max(1,w/2.5),2),x,H/2,z,par);if(ax)hw.push({m,ax,v,sg,h:H});return m};
 wall(W,.4,0,zb-.2);wall(.4,zf-zb,x1-.2,(zb+zf)/2,'x',x1,-1);wall(.4,zf-zb,x2+.2,(zb+zf)/2,'x',x2,1);wall(W,.4,0,zf+.2,'z',zf,1);
 // fluorescent fixtures + real light
 for(let i=0;i<5;i++){const lx=x1+W*(i+.5)/5;bx(2.6,.12,.5,0x444444,lx,H-.1,zm,PL);const tube=new T3.Mesh(new T3.BoxGeometry(2.3,.06,.3),new T3.MeshBasicMaterial({color:0xfdfbf2}));tube.position.set(lx,H-.19,zm);PL.add(tube);if(i%2===0){const L_=new T3.PointLight(0xfff4e0,.55,22,1.6);L_.position.set(lx,H-.6,zm);PL.add(L_)}}
 for(let c=0;c<PZSPOT.length;c++){const col=PZSPOT[c][1],front=PZSPOT[c][0]===1,cx=x1+.5+PZCW*(col+.5),cl_=cx-PZCW/2,cr=cx+PZCW/2,mine=c===0,occ=mine?null:Z.im.find(y=>y.cell===c&&!y.dead);
  // the front row is the back row mirrored across the hallway: build in a group flipped in z, and flip its collision boxes and spots
  const G=new T3.Group();if(front){G.scale.z=-1;G.position.z=zc+zh}PL.add(G);const mz_=z=>front?zc+zh-z:z,pp=r=>props.push(front?[r[0],r[1],zc+zh-r[3],zc+zh-r[2]]:r),op=o=>{o.z=mz_(o.z);O.push(o)};
  // concrete pillar/divider between cells (visible thickness)
  wall(.5,PZCD,cl_,zb+PZCD/2,null,null,null,pzMat('block','#64615b',2,2),G);if(col===PZN-1)wall(.5,PZCD,cr,zb+PZCD/2,null,null,null,pzMat('block','#64615b',2,2),G);pp([cl_-.3,cl_+.3,zb,zc+.1]);if(col===PZN-1)pp([cr-.3,cr+.3,zb,zc+.1]);
  const lamp=new T3.Mesh(new T3.BoxGeometry(1,.05,.3),new T3.MeshBasicMaterial({color:0xfff7e6}));lamp.position.set(cx,H-.12,zb+2);G.add(lamp);
  // front: frame, thick bars, crossbars, lock; door opening on the left (open in the day)
  bx(PZCW-.5,.22,.22,bar,cx,H-.35,zc,G);bx(PZCW-.5,.14,.14,bar,cx,.08,zc,G);const dl=cl_+.3,dr=dl+1.7;
  for(let b=dr+.2;b<cr-.35;b+=.36)bx(.11,H-.45,.11,bar,b,(H-.45)/2,zc,G);[1.2,3.4].forEach(y=>bx(cr-.35-dr,.12,.12,bar,(dr+cr-.35)/2,y,zc,G));bx(.18,H-.45,.18,bar,dr,(H-.45)/2,zc,G);bx(.22,.32,.22,0x4a4f55,dr+.05,1.3,zc+.12,G);
  const dg=new T3.Group();dg.position.set(dl,0,zc+.08);dg.rotation.y=-1.35;G.add(dg);for(let b=.15;b<1.65;b+=.36)bx(.1,H-.6,.1,bar,b,(H-.6)/2,0,dg);[1.2,3.4].forEach(y=>bx(1.65,.1,.1,bar,.82,y,0,dg));
  pp([dr-.1,cr,zc-.15,zc+.15]);
  // furniture: metal bunk + mattresses + pillow + blanket, toilet, sink, shelf + books, storage box, maybe a poster
  const bxp=cr-.85;[0.55,1.75].forEach((y,k)=>{bx(.95,.06,2.1,metal,bxp,y,zb+1.2,G);bx(.9,.14,2.0,0x283593,bxp,y+.1,zb+1.2,G);bx(.7,.12,.35,0xf5f5f5,bxp,y+.23,zb+.4+(k?(c%2?0:1.4):0),G)});[[-.43,.2],[.43,.2],[-.43,2.2],[.43,2.2]].forEach(([dx,dz])=>bx(.06,2.1,.06,metal,bxp+dx,1.05,zb+dz,G));
  bx(.92,.06,1.2,parseInt(((occ&&occ.bl)||'#37474f').slice(1),16),bxp,.73,zb+1.55,G);pp([bxp-.55,bxp+.55,zb,zb+2.3]);
  bx(.5,.38,.55,0xeeeeee,cl_+.65,.19,zb+.45,G);bx(.42,.06,.45,0xffffff,cl_+.65,.41,zb+.5,G);bx(.5,.45,.18,0xe0e0e0,cl_+.65,.62,zb+.22,G);pp([cl_+.3,cl_+1,zb,zb+.8]);
  bx(.55,.12,.4,0xf2f2f2,cl_+1.5,1.0,zb+.25,G);bx(.12,.35,.12,0xcfd8dc,cl_+1.5,.78,zb+.15,G);
  bx(1.1,.06,.3,0x6d4c41,cx-.1,2.55,zb+.18,G);for(let k=0;k<((occ&&occ.books)||2);k++)bx(.1,.28,.22,[0xc62828,0x1565c0,0x2e7d32,0xf9a825][k%4],cx-.5+k*.15,2.72,zb+.18,G);
  bx(.7,.45,.45,parseInt(((occ&&occ.bx)||'#6d6d6d').slice(1),16),cl_+.85,.23,zb+2.6,G);pp([cl_+.45,cl_+1.25,zb+2.35,zb+2.85]);
  if((occ&&occ.poster)||mine){const pc=document.createElement('canvas');pc.width=64;pc.height=96;const g2=pc.getContext('2d');g2.fillStyle=mine?'#1b5e20':['#b71c1c','#0d47a1','#4a148c'][c%3];g2.fillRect(0,0,64,96);g2.fillStyle='#fff';g2.font='bold 14px sans-serif';g2.fillText(mine?'🏈':'★',22,52);const pm=new T3.Mesh(new T3.PlaneGeometry(.6,.9),new T3.MeshBasicMaterial({map:new T3.CanvasTexture(pc)}));pm.position.set(cx+.6,2.2,zb+.02);G.add(pm)}
  if(mine){op({k:'pzbox',n:'Your storage box',x:cl_+.85,z:zb+3.5});op({k:'pzbunk',n:'Your bunk',x:bxp-.9,z:zb+1.6});const s=lbl('YOUR CELL','#ffe082');s.position.set(cx,H-.05,zc+.25);s.scale.set(1.8,.45,1);G.add(s);bx(PZCW-.6,.02,.18,0xffd600,cx,.07,zc+.45,G)}
 }
 // the way out: a steel door in the left wall
 bx(.22,3.6,.22,0x263238,x1+.14,1.8,zm-1.3,PL);bx(.22,3.6,.22,0x263238,x1+.14,1.8,zm+1.3,PL);bx(.22,.22,2.82,0x263238,x1+.14,3.6,zm,PL);bx(.12,3.4,2.4,0x607d8b,x1+.1,1.7,zm,PL);bx(.14,.7,.5,0x90caf9,x1+.17,2.5,zm,PL);bx(.16,.08,.35,0xcfd8dc,x1+.22,1.4,zm+.85,PL);
 {const c=document.createElement('canvas');c.width=128;c.height=48;const g=c.getContext('2d');g.fillStyle='#1b5e20';g.fillRect(0,0,128,48);g.fillStyle='#b9f6ca';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('EXIT',64,37);const m=new T3.Mesh(new T3.PlaneGeometry(1.2,.45),new T3.MeshBasicMaterial({map:new T3.CanvasTexture(c)}));m.rotation.y=Math.PI/2;m.position.set(x1+.26,4.1,zm);PL.add(m)}
 // the camera: mounted high at the right end, sweeping the hallway, cone shown on the floor
 const camX=x2-1,camZ=zm;bx(.5,.35,.6,0xdddddd,camX,H-.4,camZ,PL);bx(.25,.25,.3,0x222222,camX-.15,H-.45,camZ-.35,PL);const cone=new T3.Group(),cm_=new T3.Mesh(new T3.CircleGeometry(15,24,-.38,.76),new T3.MeshBasicMaterial({color:0xff1744,transparent:true,opacity:.13,depthWrite:false,side:T3.DoubleSide}));cm_.rotation.x=-Math.PI/2;cone.add(cm_);cone.position.set(camX,.09,camZ);PL.add(cone);PZCAM={x:camX,z:camZ,r:15,half:.38,cone};
 return{O,hw,props,bd:[x1+.4,x2-.4,zb+.35,zf-.35],start:[x1+.5+PZCW*.5-.4,zb+4.2],x1,x2,zb,zc,zh,zm,zf}}
window.pzCellBlock=pzCellBlock;
// people in the room
function pzPeople(B,p){const Z=p.pz,O=B.O,mk=(j,ap,x,z,ry,lb,col)=>{const m=mk3(j,1.2,0,null,ap,1);m.position.set(x,0,z);m.rotation.y=ry||0;PL.add(m);if(lb){const s=lbl(lb,col);s.position.set(0,3.3,0);s.scale.set(2.6,.65,1);m.add(s)}return m},cx=c=>B.x1+.5+PZCW*(c+.5);
 Z.im.forEach((x,i)=>{if(x.dead)return;const out=x.out,cp=pzCellPos(B,x.cell),px=out?B.x1+3+((i*7.3)%(B.x2-B.x1-6)):cp.cx-.4,pz_=out?B.zc+2.4+(i%5)*((B.zh-B.zc-4.8)/4):cp.inZ,m=mk({c1:'#ff8c1a',c2:'#ff8c1a',d:0,pc:'#ff8c1a'},pzLook(x.n),px,pz_,out?Math.PI*((i%4)/2):(cp.fr?Math.PI:0),x.n.split(' ')[0]);O.push({k:'pzinm',n:x.n,ix:i,x:px,z:pz_,m,pzw:out?{wait:Math.random()*4}:null})});
 Z.gd.forEach((g,i)=>{const gx=B.x1+8+i*22,gz=B.zm+(i?1.5:-1.5),m=mk({c1:'#3d5a80',c2:'#cfd8dc',d:0,pc:'#1b263b'},pzLook(g.n),gx,gz,Math.PI,g.n);bx(.62,.14,.62,0x0d1b2a,0,2.72,0,m);O.push({k:'pzgrd',n:g.n,ix:i,x:gx,z:gz,m,pat:{dir:i?-1:1}})});
 O.push({k:'pzexit',n:'Cell block door',x:B.x1+1,z:B.zm})}
PZROOMS.cell.build=function(p){const B=pzCellBlock(p);pzPeople(B,p);LR_B=B;return B};
let LR_B=null;
window.pzRebuild=function(){if(LR&&LR.pz){const keep={x:LR.p.x,z:LR.p.z,ry:LR.p.ry};pzWalk(LR.pz);LR.p.x=keep.x;LR.p.z=keep.z;LR.p.ry=keep.ry}};
(()=>{const _w=window.pzWalk;window.pzWalk=function(room){try{pzEns();pzDay()}catch(e){}const r=_w.apply(this,arguments);try{const h=$('#lrh');if(h)h.textContent='🔒 Cell block · Day '+S.cr.pr.day+' · '+crHr(S.cr.pr.hr)+'. Walk up to someone. Tap Fight to fight anyone.';const top=document.querySelector('#lrw .top');if(top&&!top.querySelector('.pzfb')){const b=document.createElement('button');b.className='pzfb';b.textContent='👊 Fight';b.setAttribute('onclick','pzFightGo()');top.appendChild(b)}
 const st=document.getElementById('lrs');if(st)st.innerHTML='🔒 '+crLeft()+' left · release '+crRelDate()}catch(e){}return r}})();
// talking / acting in the room
pzAct=function(o){const p=pzEns();if(!p)return;if(o.k==='pzexit')return pzExit();if(o.k==='pzfight')return pzFight(o.ix);
 if(o.k==='pzbunk')return talk('mate','Your bunk','A thin mattress and a scratchy blanket. Home for now.','sad',[['😴 Sleep (end the day)','ovHide();pzExit();crSleep()'],['Get up','ovHide()']]);
 if(o.k==='pzbox')return pzStore();
 if(o.k==='pzgrd'){const g_=p.pz.gd[o.ix],away=g_.away>Date.now();return talk('staff',g_.n,away?'(He is looking the other way.)':crPick(['Keep it moving, inmate.','Lights out at ten.','Stay out of trouble and your time goes faster.','You got a problem? Then you do not have a problem.']),'smug',[['When do I get out?',`pzGuardQ(${o.ix})`],['💵 Slip him some cash ($'+PZC.bribe[crStg()].toLocaleString()+')',`pzBribe(${o.ix})`],['Nothing, officer','ovHide()']])}
 if(o.k==='pzinm'){if(o.dead)return talk('mate',o.n,'He is not moving.','sad',[['Walk away','ovHide()']]);return pzTalk(o.ix)}};
window.pzAct=pzAct;
(()=>{const _a=lrAct;lrAct=function(o){if(LR&&LR.pz&&o&&o.k==='pzfight')return pzFight(o.ix);if(LR&&LR.pz)return pzAct(o);return _a.apply(this,arguments)}})();
(()=>{const _l=lrLabel;lrLabel=function(o){if(o&&o.k==='pzinm'){const x=(pzEns()||{pz:{im:[]}}).pz.im[o.ix];return '💬 '+o.n+(x?' · '+pzRT(x):'')}if(o&&o.k==='pzbox')return '📦 Your storage box';if(o&&o.k==='pzgrd'){const g_=(pzEns()||{pz:{gd:[]}}).pz.gd[o.ix];return '👮 '+o.n+(g_&&g_.away>Date.now()?' · looking away':'')}return _l.apply(this,arguments)}})();
// the living room: prisoners wander and come up to you, guards patrol (or look away), the camera sweeps, the warden walks through, fights animate
(()=>{const _t=lrTick;lrTick=function(dt){const L=LR;if(!L||!L.pz)return _t.apply(this,arguments);const r=_t.apply(this,arguments);try{const t=performance.now()/1000,p=pzEns(),Z=p.pz,B=LR_B,me=L.p;
 if(PZCAM&&PZCAM.cone)PZCAM.cone.rotation.y=-pzCamAng();
 L.O.forEach(o=>{if(!o.m||o.dead)return;
  if(o.k==='pzinm'&&o.pzw&&!(L.fight&&L.fight.ix===o.ix)){const w=o.pzw;if(!w.g){w.wait-=dt;if(w.wait<=0){w.g=[B.x1+2+Math.random()*(B.x2-B.x1-4),B.zc+1.8+Math.random()*(B.zh-B.zc-3.6)]}}else{const dx=w.g[0]-o.x,dz=w.g[1]-o.z,d=Math.hypot(dx,dz);if(d<.3){w.g=null;w.wait=2+Math.random()*5}else{const s=1.3*dt;o.x+=dx/d*s;o.z+=dz/d*s;o.m.rotation.y=Math.atan2(-dx,-dz);const sw=Math.sin(t*9+o.ix);o.m.L[0].rotation.x=sw*.7;o.m.L[1].rotation.x=-sw*.7}}o.m.position.x=o.x;o.m.position.z=o.z;
   const x=Z.im[o.ix],d=Math.hypot(me.x-o.x,me.z-o.z);if(d<2.6&&!L.cd){if(x.rel>=2||(x.per==='friendly'&&x.rel>-2)){L.cd=t+35;crToast('💬 '+x.n.split(' ')[0]+': '+crPick(['Yo! What is good?','You good?','Saw you on TV, man.']))}else if(x.rel<=-4&&x.per!=='cautious'){L.cd=t+40;if(PZP[x.per].fight>Math.random()*.9&&!L.fought){L.fought=1;crToast('⚠️ '+x.n.split(' ')[0]+' swings at you!');setTimeout(()=>pzFight(o.ix),600)}else crToast('😠 '+x.n.split(' ')[0]+': '+crPick(['Watch your back.','You are done in here.','Keep walking.']))}}if(L.cd&&t>L.cd)L.cd=0}
  if(o.k==='pzgrd'){const g_=Z.gd[o.ix];if(g_.away>Date.now()){o.m.rotation.y=0;return}const P_=o.pat,sp=1.1*dt;o.x+=P_.dir*sp;if(o.x>B.x2-3)P_.dir=-1;if(o.x<B.x1+3)P_.dir=1;o.m.rotation.y=P_.dir>0?-Math.PI/2:Math.PI/2;o.m.position.x=o.x;const sw=Math.sin(t*7+o.ix);o.m.L[0].rotation.x=sw*.6;o.m.L[1].rotation.x=-sw*.6}});
 // fight animation
 if(L.fight){const o=L.O.find(o=>o.k==='pzinm'&&o.ix===L.fight.ix);if(o&&o.m){const a=Math.atan2(-(o.x-me.x),-(o.z-me.z));L.pm.rotation.y=a;o.m.rotation.y=a+Math.PI;const s=Math.sin(t*16);L.pm.A[0].rotation.x=-1.4+s*.8;L.pm.A[1].rotation.x=-1.4-s*.8;o.m.A[0].rotation.x=-1.4-s*.7;o.m.A[1].rotation.x=-1.4+s*.7}}
 // the warden's daily walk-through (once a day, at his hour)
 if(Z.wv&&!Z.wv.done&&p.hr>=Z.wv.hr&&!L.wdn){Z.wv.done=1;const m=mk3({c1:'#212121',c2:'#ffffff',d:0,pc:'#212121'},1.2,0,null,pzLook(Z.wd.n),1);const s=lbl(Z.wd.n,'#ffd54f');s.position.set(0,3.3,0);s.scale.set(2.8,.7,1);m.add(s);m.position.set(B.x1+2,0,B.zm);PL.add(m);L.wdn={m,t:0};crToast('🎖 '+Z.wd.n+' walks into the cell block.')}
 if(L.wdn){const w=L.wdn;w.t+=dt;const x=B.x1+2+w.t*1.5;w.m.position.x=x;w.m.position.z=B.zm+.8;w.m.rotation.y=-Math.PI/2;const sw=Math.sin(t*7);w.m.L[0].rotation.x=sw*.6;w.m.L[1].rotation.x=-sw*.6;if(x>B.x2-2){PL.remove(w.m);L.wdn=null}}
 }catch(e){}return r}})();
// the prison screen shows the latest prison news
(()=>{const _v=window.crPrisonV;window.crPrisonV=function(msg){try{pzEns();pzDay()}catch(e){}const r=_v.apply(this,arguments);try{const Z=S.cr.pr&&S.cr.pr.pz;if(Z&&Z.log.length){const host=ui.firstElementChild||ui,c0=host.querySelector('.card');if(c0){const d=document.createElement('div');d.className='card';d.innerHTML='<b>📋 Cell block</b>'+Z.log.slice(0,4).map(l=>'<p style="font-size:14px;margin:4px 0">'+l.t+'</p>').join('');c0.parentNode.insertBefore(d,c0.nextSibling)}}}catch(e){}return r}})();
