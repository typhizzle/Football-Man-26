// ===== 🚨 CRIME, DRUGS, GAMBLING, WEAPONS, DRUG TESTING & PRISON (Tyler 2026-11-29, V 0.0.2.0000) =====
// Spec: specs word-for-word + docs/crime-prison-design.md. Prison football league NOT built (future update).
// Everything lives in S.cr. Every probability is in CRZ (configurable). Nothing here touches stats, rosters' history, contracts' terms.
window.CRZ={
 dealer:.0055, pedDealer:.004, jolty:.01, buyer:.315, q1:.15, snitch:.075, urine:.175, garyYes:.02,
 // buyer price tiers (max $/g they'd pay for 5-star): 7.5% think $20 is too much, about a third think $40 is too much, 55% pay $50 for 5-star
 pxTier:[[.075,15],[.333,30],[.45,40],[1,50]],
 qAcc:[0,.15,.45,.70,.90,1],      // chance a buyer accepts quality 1..5 (1-star = 15% fixed; 2-4 PLACEHOLDERS, configurable)
 qPx:[0,.40,.55,.70,.85,1],       // a buyer's top price for quality q = his 5-star price x this (PLACEHOLDERS, configurable)
 wsale:[0,250,550,750,1200,2000], psale:[0,35,50,65,80,130], wG:84, pG:5, sellPx:[10,15,20,30,40,50], sellG:[1,3.5,7,14,28],
 legal:['Alaska','Arizona','California','Colorado','Connecticut','Delaware','Illinois','Maine','Maryland','Massachusetts','Michigan','Minnesota','Missouri','Montana','Nevada','New Jersey','New Mexico','New York','Ohio','Oregon','Rhode Island','Vermont','Virginia','Washington'],
 encWk:.09, encGap:4, encMax:3,   // dealer/PED approaches: chance a week, weeks apart, per season
 jAct:2, jDet:6, jPack:4, jPrice:{hs:60,col:250,pro:2500}, jBoost:3,
 test:.215, cum:[.215,.4375,.578], subAsks:3, susp:{hs:2,col:4,pro:4},
 snitchRep:.6, saleCop:.02, possWk:.01, possBig:.02,
 shaveLo:.15, shaveHi:.40, shaveUp:.05, shavePay:{hs:500,col:5000,pro:250000}, spread:7,
 betBase:.001, betStep:.001, betMax:.067,
 taxAudit:.05, taxFind:.40, taxGain:.08,
 fightWk:.03, fightGap:6, fightDet:.20,
 wp:{rev:{n:'Clue-style Revolver',p:1500,ok:.72,det:-.05,tier:'Premium'},knife:{n:'Kitchen Knife',p:500,ok:.65,det:0,tier:'Standard'},dag:{n:'Dagger',p:150,ok:.65,det:.05,tier:'Cheaper'},pipe:{n:'Lead Pipe',p:40,ok:.65,det:.15,tier:'Cheapest'}},
 escOk:.20, escAdd:[3,7,15,40,55],
 // sentences in months [lo,hi]; minor = first offense usually a fine/probation
 off:{poss:{n:'Illegal cannabis possession',lo:0,hi:6,minor:1},deal:{n:'Unlicensed cannabis dealing',lo:12,hi:36},ped:{n:'PED distribution',lo:12,hi:36},bet:{n:'Illegal betting on your own games',lo:6,hi:24,minor:1},shave:{n:'Point shaving',lo:24,hi:60},tax:{n:'Tax fraud',lo:12,hi:48,minor:1},assault:{n:'Assault',lo:6,hi:36,minor:1},attempt:{n:'Attempted murder',lo:96,hi:240},murder:{n:'Murder',lo:240,hi:480}},
 fine:{hs:300,col:1500,pro:40000}
};
const CR_PRO_ST=['New Jersey','New York','Florida','Massachusetts','Maryland','Pennsylvania','Ohio','Ohio','Texas','Indiana','Tennessee','Florida','Missouri','Colorado','Nevada','California','Pennsylvania','Texas','Maryland','New Jersey','Illinois','Michigan','Wisconsin','Minnesota','Georgia','Louisiana','Florida','North Carolina','California','Washington','Arizona','California'];
const CR_COL_ST={USC:'California',UCLA:'California',Stanford:'California',Cal:'California',LSU:'Louisiana',Tulane:'Louisiana','Ole Miss':'Mississippi','Notre Dame':'Indiana',Purdue:'Indiana',Clemson:'South Carolina',Miami:'Florida',Auburn:'Alabama',Baylor:'Texas',TCU:'Texas',SMU:'Texas',Rice:'Texas',Duke:'North Carolina',BYU:'Utah',Vanderbilt:'Tennessee',Rutgers:'New Jersey',Northwestern:'Illinois','Wake Forest':'North Carolina',Syracuse:'New York',Pitt:'Pennsylvania','Penn State':'Pennsylvania','Boston College':'Massachusetts','Georgia Tech':'Georgia',Oregon:'Oregon'};
let CRQ=[],CRMOD=0;
function crOn(){return !!(S&&!S.noCrime)}
function crSt(){try{if(S.stage=='pro'){const i=pIdx(S.T[0]);if(i>=0)return CR_PRO_ST[i]}if(S.stage=='col'&&S.T&&S.T[0]){const n=S.T[0].n||'';for(const k in CR_COL_ST)if(n.startsWith(k+' '))return CR_COL_ST[k];for(const st of STS.slice().sort((a,b)=>b.length-a.length))if(n.startsWith(st+' '))return st}}catch(e){}return S.hst||'Texas'}
function crLegal(st){return CRZ.legal.includes(st||crSt())}
function crStg(){return S.stage=='pro'?'pro':S.stage=='col'||S.stage=='draft'?'col':'hs'}
function crEns(){if(!S)return null;const c=S.cr=S.cr||{};delete c.tr;c.inv=c.inv||{p:[0,0,0,0,0,0],w:[0,0,0,0,0,0]};c.cb=c.cb||{p:[0,0,0,0,0,0],w:[0,0,0,0,0,0]};c.led=c.led||{cost:0,rev:0,cogs:0,g:0,n:0};c.j=c.j||{on:0,st:0,ld:-99,act:-99,det:-99,run:0};c.ga=c.ga||{met:{},app:0,num:0,blk:0,tx:[],sh:0,bets:0};c.rec=c.rec||[];c.wp=c.wp||[];c.vic=c.vic||[];c.ev=c.ev||{};if(c.wn==null)c.wn=0;if(c.esc0==null)c.esc0=Math.random()<.5?.25:.30;if(c.hsG==null)c.hsG=4+(Math.random()<.5?1:0);return c}
// ---------- who counts: generated (made-up) characters only, never real players, never the user's own people ----------
function crOwn(){const s=new Set([S.name]);try{JSON.stringify(S.fam||{},(k,v)=>{if(k=='n'&&typeof v=='string')s.add(v);return v})}catch(e){}try{if(S.gf&&S.gf.n)s.add(S.gf.n)}catch(e){}return s}
function crElig(n){return !!n&&isGen(n)&&!crOwn().has(n)}
const CRTR={};function crTr(n){if(!crElig(n))return 0;const ck=(S.seed||1)+'|'+n;let v=CRTR[ck];if(v!=null)return v;const r=rng((S.seed||1)*977+hsh('cr|'+n));const b=(r()<CRZ.dealer?1:0)|(r()<CRZ.pedDealer?2:0)|(r()<CRZ.jolty?4:0)|(r()<CRZ.buyer?8:0)|(r()<CRZ.q1?16:0)|(r()<CRZ.snitch?32:0)|(r()<CRZ.urine?64:0)|(r()<CRZ.garyYes?128:0);const u=r();let t=0;while(t<CRZ.pxTier.length-1&&u>=CRZ.pxTier[t][0])t++;v=CRTR[ck]=b+t*256;return v}
const crHas=(n,bit)=>!!(crTr(n)&bit),crPx5=n=>CRZ.pxTier[crTr(n)>>8][1];
function crPool(team){const out=[];try{for(const k in (S.ro||{})){if(team!=null&&k!=='h.'+team)continue;const L=S.ro[k];if(Array.isArray(L))L.forEach(x=>{if(x&&x.n&&x.n!=S.name&&crElig(x.n))out.push({n:x.n,pos:x.pos,k})})}}catch(e){}return out}
function crInit(){const c=crEns();if(c.init)return;crPool().forEach(p=>crTr(p.n));c.init=1}
const crPick=L=>L[Math.random()*L.length|0];
function crMate(bit){let L=crPool(0);if(bit)L=L.filter(p=>crHas(p.n,bit));if(!L.length){L=crPool();if(bit)L=L.filter(p=>crHas(p.n,bit))}return L.length?crPick(L):null}
// ---------- modal queue ----------
function crQ(f){CRQ.push(f);setTimeout(crNext,30)}
function crNext(){if(CRMOD||!CRQ.length)return;try{if(typeof OV_open=='function'&&OV_open())return setTimeout(crNext,600)}catch(e){}if(ui.style.display=='none')return setTimeout(crNext,800);CRMOD=1;const f=CRQ.shift();try{f()}catch(e){CRMOD=0;console.log('cr',e)}}
function crDone(){CRMOD=0;ovHide();save();setTimeout(crNext,50)}
window.crDone=crDone;
function crSay(w,nm,line,mood,btns,ex){talk(w,nm,line,mood,btns.map(b=>[b[0],b[1]]),ex)}
// ---------- the calendar: every new week, and the offseason when a year turns ----------
function crWeekKey(){try{return (S.stage||'hs')+'|'+yrN()+'|'+wkKey()}catch(e){return ''}}
function crTick(){const c=crEns();if(!c||!S.T)return;const k=crWeekKey(),y=yrN();if(c.lk==null){c.lk=k;c.ly=y;c.yw=0;c.gp=crGP();return}
 if(c.ly!==y){const add=Math.max(4,52-(c.yw||0));c.ly=y;c.yw=0;crAdv(add,1);c.lk=k;c.gp=crGP();crSeason();return}
 if(c.lk===k)return;c.lk=k;c.yw=(c.yw||0)+1;const gp=crGP(),played=gp>(c.gp||0);c.gp=gp;crAdv(1,0);if(!crOn())return;crSeason();crWeekly(played)}
function crGP(){const t=S.T&&S.T[0];return t?(t.w||0)+(t.l||0)+(t.t||0):0}
function crPost(){return !!(S.po||S.cb||S.ccu||S.pb)}
function crAdv(n,off){const c=crEns();c.wn+=n;// Jolty: one dose a week while you're taking it
 const J=c.j;for(let i=0;i<n;i++){if(J.on&&J.st>0&&!c.pr){J.st--;crDose(c.wn-n+i+1)}else if(J.on&&J.st<=0&&!J.out){J.out=1;HM=(HM?HM+' ':'')+'💉 You are out of Jolty.'}}
 if(J.run&&J.ld<c.wn-1)J.run=0;
 if(c.prob>0){c.prob=Math.max(0,c.prob-n)}
 if(c.pr&&!c.esc){c.pr.srv+=n;if(c.pr.srv>=c.pr.tot)crRelease()}
 if(c.susp>0&&!off&&c._sat){c.susp--;c._sat=0}}
function crDose(w){const J=crEns().j;J.run=(J.ld===w-1?J.run+1:1);J.ld=w;J.act=Math.max(J.act,w+CRZ.jAct);J.det=Math.max(J.det,w+CRZ.jDet+Math.min(4,Math.floor(J.run/4)));J.out=0}
const crJAct=()=>{const c=crEns();return c.j.act>=c.wn},crJDet=()=>{const c=crEns();return c.j.det>=c.wn};
function crSeason(){const c=crEns(),sk=(S.stage||'hs')+yrN();if(c.sk===sk)return;c.sk=sk;c.enc=0;c.encL=-99;c.taxd=0;
 // routine drug test: 21.5% of seasons, a random regular-season week, never announced ahead
 const len=S.stage=='pro'?18:S.stage=='col'?((Array.isArray(S.csch)?S.csch.length:12)):((typeof mkSched=='function'&&mkSched().length)||10);
 if(crOn()&&S.stage!='draft'&&!S.ret&&Math.random()<CRZ.test){const lo=Math.min(len-1,(S.wk||0)+1);c.dt={sk,wk:lo+Math.floor(Math.random()*Math.max(1,len-1-lo)),st:'s'}}else c.dt=null;
 // Gary texts about once a season, a random week
 c.ga.tw=ri(1,Math.max(2,len-2));c.ga.tsk=sk}
function crWeekly(played){const c=crEns();if(S.ret)return;const st=crStg(),inS=!crPost();
 // possession where it's illegal
 const g_=typeof crGrams=='function'?crGrams():0;if(g_>0&&!crLegal()&&!c.pr&&Math.random()<(g_>28?CRZ.possBig:CRZ.possWk)){crConfiscate();crQ(()=>crArrest('poss','Police searched your car after a traffic stop in '+crSt()+', where cannabis is illegal, and found your stash ('+Math.round(g_)+'g).'))}
 // pending results of point shaving and bets on your own games
 if(played&&g&&g.s){if(c.shave)crShaveRes();if(c.bet)crBetRes()}
 if(c.inv2&&c.wn>=c.inv2.w){const x=c.inv2;c.inv2=null;if(x.fine)c.inv2f=x.fine;crQ(()=>crArrest(x.o,x.t))}
 if(c.fun&&c.wn>=c.fun.w){const v=c.fun;c.fun=null;crQ(()=>crFuneral(v))}
 if(c.pr||c.esc)return;
 // dealers: rare, spaced out
 if(inS&&(c.enc||0)<CRZ.encMax&&c.wn-(c.encL||-99)>=CRZ.encGap&&Math.random()<CRZ.encWk){const ped=Math.random()<.5,m=crMate(ped?(Math.random()<.5?2:4):1);if(m&&!(c.ev.seen||{})[m.n+(ped?'p':'d')]){c.enc=(c.enc||0)+1;c.encL=c.wn;(c.ev.seen=c.ev.seen||{})[m.n+(ped?'p':'d')]=1;crQ(()=>ped?crPedOffer(m):crWeedOffer(m))}}
 // Gary: scheduled meetings after regular-season games, texts once a season
 if(played&&inS)crGaryChk();
 if(c.ga.num&&!c.ga.blk&&c.ga.tsk==c.sk&&S.wk==c.ga.tw&&!c.ga['t'+c.sk]){c.ga['t'+c.sk]=1;crGaryText()}
 // Gary works on other made-up players too (rarely works)
 if(Math.random()<.01){const m=crMate();if(m&&m.k!='h.0'&&crHas(m.n,128))HM=(HM?HM+' ':'')+'📰 Rumor: '+m.n+' is under investigation for point shaving.'}
 // locker-room argument
 if(inS&&played&&c.wn-(c.fiL||-99)>=CRZ.fightGap&&Math.random()<CRZ.fightWk){const m=crMate();if(m&&m.k=='h.0'){c.fiL=c.wn;crQ(()=>crFight(m))}}}
// ---------- Jolty ----------
function crJPrice(){return CRZ.jPrice[crStg()]}
function crPedOffer(m){const p=crJPrice();crSay('mate',m.n,`Hey… you look like you could use an edge. I got <b>Jolty</b>. One a week. Arm, legs, hands, eyes, all of it a little sharper. ${CRZ.jPack} weeks for $${p.toLocaleString()}.`,'smug',[['Buy ('+CRZ.jPack+' weeks, $'+p.toLocaleString()+')',`crJBuy('${crE_(m.n)}')`],['No thanks','crSay(\'mate\',\''+crE_(m.n)+'\',\'Your loss. You know where to find me.\',\'smug\',[[\'OK\',\'crDone()\']])']],'Using a PED is a league violation (suspension). Selling one is a crime.')}
window.crPedOffer=crPedOffer;
function crE_(s){return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'&quot;')}
window.crJBuy=function(n){const c=crEns(),p=crJPrice();if((S.cash||0)<p){crSay('mate',n,"You don't have the money. Come back when you do.",'sad',[['OK','crDone()']]);return}S.cash-=p;c.j.st+=CRZ.jPack;c.j.on=1;c.j.dl=n;if(c.j.ld<c.wn)crDose(c.wn);c.j.st--;crSay('mate',n,'Pleasure doing business. Text me when you need more.','smug',[['OK','crDone()']],'💉 Jolty: +'+CRZ.jBoost+' Accuracy, Throw power, Awareness, Speed and Carrying in games while it is active. Your overall rating does not change.')};
window.crJStop=function(){const c=crEns();c.j.on=0;save();crRecV()};window.crJStart=function(){const c=crEns();if(c.j.st<=0)return crRecV();c.j.on=1;if(c.j.ld<c.wn){crDose(c.wn);c.j.st--}save();crRecV()};
window.crJText=function(){const c=crEns(),n=c.j.dl;if(!n)return;crQ(()=>crPedOffer({n}))};
const CR_JK=['acc','pow','awr','mob','sec'];
function crJOn(){const c=crEns();if(!c||c.jb||!crJAct())return;c.jb={};((window.rbCareer&&rbCareer())?['spd','acl','agi','str','car','vis']:CR_JK).forEach(k=>{if(S.q[k]!=null){S.q[k]+=CRZ.jBoost;c.jb[k]=CRZ.jBoost}})}
function crJOff(){const c=S&&S.cr;if(!c||!c.jb)return;for(const k in c.jb)S.q[k]-=c.jb[k];c.jb=null}
window.crJOff=crJOff;
function crJCard(){const c=crEns();if(!c)return '';const a=crJAct(),d=crJDet();if(!a&&!d&&!c.j.on&&!c.j.st)return '';const wa=Math.max(0,c.j.act-c.wn+1),wd=Math.max(0,c.j.det-c.wn+1);return `<div class=card style="border:2px solid #b388ff"><b>💉 Jolty${a?' · ACTIVE':''}</b><br><small>${a?`+${CRZ.jBoost} Accuracy, Throw power, Awareness, Speed, Carrying in your games (your overall stays ${qo(S.q)}). Effects: ${wa} more week${wa==1?'':'s'}.`:'No active effect right now.'}<br>${d?`⚠️ Still in your system: detectable for about ${wd} more week${wd==1?'':'s'}.`:'✅ Clean: a test would not find Jolty.'}<br>${c.j.on?(c.j.st>0?'Taking it: '+c.j.st+' week'+(c.j.st==1?'':'s')+' left in your supply.':'Out of supply.'):'Not taking it.'}</small></div>`}
// ---------- drug test ----------
function crTestDue(){const c=S&&S.cr;if(!c||!c.dt||c.dt.st=='d'||c.pr||c.esc)return false;const sk=(S.stage||'hs')+yrN();if(c.dt.sk!==sk){c.dt=null;return false}return (S.wk||0)>=c.dt.wk}
window.crTestDue=crTestDue;
function crTestCard(){return crTestDue()?`<div class=card style="border:3px solid #ff5252;background:#2a0b0b"><b style="font-size:20px">🧪 DRUG TEST TODAY</b><br>“Make sure you’re clean before taking your drug test.”<br><small>The testing official is waiting in the testing room. You can't play or advance the week until you've taken it.</small><br><button onclick=crTestV()>Go to the testing room</button></div>`:''}
window.crTestV=function(){const c=crEns();if(!c.dt||c.dt.st=='d'){ovHide();return hub()}/* the test is over: an old button must not run it again */c.dt.asked=c.dt.asked||[];ovHide();ui.style.display='block';ui.innerHTML=`<div><div class=sp></div><h2>🧪 Testing room</h2><div class=card style="text-align:center">${crOfficialSvg()}<p><b>Testing official:</b> “Routine test. Fill the cup, seal it, hand it back. I'll watch the seal.”</p></div><div class=card><button onclick="crTestGo(0)">Take the urine test</button>${c.dt.sub?`<p>✅ <b>${c.dt.sub}</b> agreed to give you his sample.</p><button onclick="crTestGo(1)">Hand in ${c.dt.sub.split(' ')[0]}'s sample</button>`:(c.dt.asked.length<CRZ.subAsks?`<button class=g onclick=crSubAsk()>Ask another player for a sample (${CRZ.subAsks-c.dt.asked.length} left)</button>`:'<p><small>Nobody else is going to help you.</small></p>')}${c.dt.log?'<p><small>'+c.dt.log+'</small></p>':''}</div></div>`;ui.scrollTop=0};
function crOfficialSvg(){return `<svg viewBox="0 0 220 130" width="240" height="140"><rect x="0" y="95" width="220" height="35" fill="#8d6e63"/><rect x="20" y="70" width="180" height="28" fill="#cfd8dc" stroke="#000" stroke-width="2"/>${[40,58,76].map(x=>`<rect x="${x}" y="52" width="13" height="18" fill="#fffde7" stroke="#000"/><rect x="${x-1}" y="49" width="15" height="4" fill="#ffca28" stroke="#000"/>`).join('')}<rect x="150" y="55" width="34" height="15" fill="#455a64" stroke="#000"/><circle cx="156" cy="62" r="3" fill="#76ff03"/><rect x="95" y="20" width="36" height="52" rx="8" fill="#1565c0" stroke="#000" stroke-width="2"/><circle cx="113" cy="14" r="12" fill="#d7a77a" stroke="#000" stroke-width="2"/><rect x="104" y="30" width="18" height="10" fill="#fff" stroke="#000"/><text x="113" y="38" font-size="6" text-anchor="middle">TEST</text></svg>`}
window.crSubAsk=function(){const c=crEns(),D=c.dt;if(!D||D.st=='d'){ovHide();return hub()}const L=crPool().filter(p=>!D.asked.includes(p.n));if(!L.length){D.asked.push('x');return crTestV()}const m=crPick(L);D.asked.push(m.n);const tm=(m.k||'').startsWith('h.')?tn(S.T[+m.k.slice(2)]):'';
 if(crHas(m.n,64)){D.sub=m.n;crSay('mate',m.n,['…Fine. Just this once. You owe me.','Say less. I got you. Don\'t ever bring it up.','Bro. Okay. But if this comes back on me…'][ri(0,2)],'smug',[['Thanks','ovHide();crTestV()']],tm)}
 else{D.log=(D.log?D.log+' ':'')+m.n+' said no.';crSay('mate',m.n,['Absolutely not.','Are you serious right now? No.','Ha. No. Good luck with that.','I\'m not catching a case for you.','Nah. And I didn\'t hear that.'][ri(0,4)],'angry',[['OK','ovHide();crTestV()']],tm)}};
window.crTestGo=function(sub){const c=crEns(),D=c.dt;if(!D||D.st=='d'){ovHide();return hub()}D.st='d';let dirty,who='your';if(sub&&D.sub){dirty=crHas(D.sub,4);who=D.sub.split(' ')[0]+"'s"}else dirty=crJDet();let caught=false;
 if(dirty){const n=Math.min(c.tn||0,CRZ.cum.length-1),prev=n?CRZ.cum[n-1]:0,p=(CRZ.cum[n]-prev)/(1-prev);caught=Math.random()<p;c.tn=(c.tn||0)+1}else c.tn=0;
 if(caught){c.tn=0;const wk=CRZ.susp[crStg()]*((c.pv||0)+1);c.pv=(c.pv||0)+1;c.susp=(c.susp||0)+wk;S.pop=cl((S.pop||40)-8,0,100);S.trust=cl((S.trust||50)-10,0,100);(c.rec).push({y:yrN(),o:'PED violation (Jolty)',s:'Suspended '+wk+' games',lg:1});save();
  crSay('staff','Testing official',`${who=='your'?'Your':who.charAt(0).toUpperCase()+who.slice(1)} sample came back <b>positive for Jolty</b>.`,'sad',[['OK','crDone();hub()']],`League violation: suspended ${wk} game${wk==1?'':'s'}. Popularity -8, coach trust -10. Using a PED is not a crime.`)}
 else{save();crSay('staff','Testing official','Sample is clean. You\'re free to go.','happy',[['OK','crDone();hub()']])}};
// ---------- cannabis ----------
let CRCART=[];
function crStars(q){return '★'.repeat(q)+'☆'.repeat(5-q)}
const CR_STR=[null,{n:'Practice Squad',d:"Stems and shake. It's… something.",c:'#8d9b6a'},{n:'Backup Mids',d:"Gets the job done. Nobody's bragging.",c:'#7cb342'},{n:'Blitz Haze',d:'Solid everyday smoke.',c:'#43a047'},{n:'Hail Mary Kush',d:'Heavy hitter. Smells like a win.',c:'#00897b'},{n:'Ultra Bowl OG',d:'Top shelf. Championship quality.',c:'#8e24aa'}];
const crName=q=>CR_STR[q].n;window.crName=crName;
let CRTAB='p';
const CR_CSS=`<style>:is(#ui,#ov) .glx{font-family:system-ui,-apple-system,'Segoe UI',sans-serif}
:is(#ui,#ov) .glx .glh{display:flex;align-items:center;gap:10px;margin:4px 0 2px}
:is(#ui,#ov) .glx .gll{font:900 italic 26px Impact,'Arial Black',sans-serif;color:#fff;background:linear-gradient(135deg,#66bb6a,#2e7d32 55%,#1b5e20);padding:2px 12px;border:3px solid #000;border-radius:10px;box-shadow:3px 3px 0 #000;transform:skewX(-8deg);letter-spacing:1px}
:is(#ui,#ov) .glx .glc{font-size:14px;color:#eceff1;margin:6px 0 10px;line-height:1.4;background:#000000b0;border-radius:12px;padding:8px 12px}
:is(#ui,#ov) .glx .chip{display:inline-block;padding:2px 8px;border-radius:999px;font:700 12px system-ui,sans-serif;border:2px solid #000;vertical-align:middle}
:is(#ui,#ov) .glx .tabs{display:flex;gap:6px;margin:8px 0}
:is(#ui,#ov) .glx .tabs button{flex:1 1 0!important;min-width:0!important;border-radius:10px;font:700 14px system-ui,sans-serif!important;padding:10px 6px!important;text-shadow:none;background:#263238;box-shadow:none;color:#cfd8dc}
:is(#ui,#ov) .glx .tabs button.on{background:#2e7d32;color:#fff;box-shadow:inset 0 -4px #1b5e20}
:is(#ui,#ov) .glx .pc{display:grid;grid-template-columns:52px 1fr;gap:4px 12px;background:#0f1a14ee;border:2px solid #000;border-radius:14px;padding:12px;margin:10px 0;box-shadow:inset 0 0 0 2px #ffffff12}
:is(#ui,#ov) .glx .lf{width:52px;height:52px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:28px;border:2px solid #000;grid-row:span 2}
:is(#ui,#ov) .glx .pn{font:800 17px system-ui,sans-serif;color:#fff;line-height:1.2}
:is(#ui,#ov) .glx .st{color:#ffd54f;font-size:14px;letter-spacing:1px}
:is(#ui,#ov) .glx .pd{font-size:13px;color:#b0bec5;margin-top:2px}
:is(#ui,#ov) .glx .pb{grid-column:1 / -1;display:flex;align-items:center;gap:10px;margin-top:10px}
:is(#ui,#ov) .glx .pr{font:800 18px system-ui,sans-serif;color:#a5d6a7}
:is(#ui,#ov) .glx .pr small{font-weight:500;font-size:12px;color:#90a4ae}
:is(#ui,#ov) .glx .stp{flex:none;display:inline-flex;align-items:center;background:#000;border-radius:999px;border:2px solid #37474f;overflow:hidden}
:is(#ui,#ov) .glx .stp button{flex:none!important;min-width:38px!important;width:38px!important;height:36px;padding:0!important;border:0!important;border-radius:0;background:#263238;box-shadow:none;font:700 20px system-ui,sans-serif!important;text-shadow:none;color:#fff}
:is(#ui,#ov) .glx .stp b{flex:none;min-width:34px;text-align:center;font:700 16px system-ui,sans-serif;color:#fff}
:is(#ui,#ov) .glx .add{flex:1 1 auto!important;min-width:0!important;border-radius:999px;font:700 14px system-ui,sans-serif!important;padding:9px 16px!important;text-shadow:none;background:#43a047;box-shadow:inset 0 -3px #1b5e20}
:is(#ui,#ov) .glx .cart{background:#10212bee;border:2px solid #000;border-radius:14px;padding:12px;margin:12px 0}
:is(#ui,#ov) .glx .cl small{font:500 12px system-ui,sans-serif!important}:is(#ui,#ov) .glx .cl{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #ffffff1a;font-size:14px}
:is(#ui,#ov) .glx .cl button{min-width:0!important;padding:4px 9px!important;border-radius:999px;font:700 13px system-ui,sans-serif!important;text-shadow:none;background:#546e7a;box-shadow:none}
:is(#ui,#ov) .glx .tot{display:flex;justify-content:space-between;font:800 18px system-ui,sans-serif;margin:10px 0 8px}
:is(#ui,#ov) .glx .big{width:100%!important;display:block;border-radius:12px;font:800 15px system-ui,sans-serif!important;padding:13px!important;text-shadow:none;margin-top:8px!important}
:is(#ui,#ov) .glx .nav{display:flex;gap:6px;margin-top:6px}:is(#ui,#ov) .glx .nav button{flex:1 1 0!important;min-width:0!important;border-radius:10px;font:700 13px system-ui,sans-serif!important;text-shadow:none;padding:11px 6px!important}
</style>`;
window.crTab=function(t){CRTAB=t;crShopV()};
window.crShopV=function(){crEns();const st=crSt(),lg=crLegal(st),T=CRTAB,W=T=='w';
 const card=q=>{const k=T+q,n=CRQT[k]||1,pr=W?CRZ.wsale[q]:CRZ.psale[q],S_=CR_STR[q];return `<div class=pc><div class=lf style="background:${S_.c}">🌿</div><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><div class=pn>${S_.n}</div><div class=st>${crStars(q)}</div></div><span class=pr style="text-align:right;white-space:nowrap">$${pr.toLocaleString()}<br><small>${W?'3 oz (84g)':'5 grams'}</small></span></div><div class=pd>${S_.d}</div><div class=pb><span class=stp><button onclick="crQty('${T}',${q},-1)">−</button><b id="cq${k}">${n}</b><button onclick="crQty('${T}',${q},1)">+</button></span><button class=add onclick="crAdd('${T}',${q})">Add to cart</button></div></div>`};
 const items=CRCART.reduce((a,x)=>a+x.n,0),tot=CRCART.reduce((a,x)=>a+x.n*(x.t=='w'?CRZ.wsale[x.q]:CRZ.psale[x.q]),0);
 ui.style.display='block';ui.innerHTML=`<div class=glx>${CR_CSS}<div class=glh><span class=gll>GREEN LEAF</span></div>
 <div class=glc>💵 $${(S.cash||0).toLocaleString()} &nbsp; <span class=chip style="background:${lg?'#2e7d32':'#c62828'};color:#fff">${lg?'Legal':'Illegal'} in ${st}</span><br><small>${lg?'Personal possession is legal here.':'Possession can get you charged here.'} Reselling without a license is illegal everywhere. Orders are delivered to your house.</small></div>
 <div class=tabs><button class="${T=='p'?'on':''}" onclick="crTab('p')">Personal · 5g</button><button class="${W?'on':''}" onclick="crTab('w')">Wholesale · 3 oz</button></div>
 ${[1,2,3,4,5].map(card).join('')}
 <div class=cart><b style="font:800 16px system-ui,sans-serif">🛒 Cart${items?' · '+items+' item'+(items==1?'':'s'):''}</b>${CRCART.length?CRCART.map((x,i)=>{const pr=x.t=='w'?CRZ.wsale[x.q]:CRZ.psale[x.q];return `<div class=cl><span><b>${crName(x.q)}</b><br><small style="color:#90a4ae">${x.n} × ${x.t=='w'?'wholesale 3 oz (84g)':'personal 5g'} · ${x.n*(x.t=='w'?CRZ.wG:CRZ.pG)}g</small></span><span style="display:flex;align-items:center;gap:8px;white-space:nowrap">$${(x.n*pr).toLocaleString()}<button onclick="CRCART.splice(${i},1);crShopV()">✕</button></span></div>`}).join('')+`<div class=tot><span>Total</span><span>$${tot.toLocaleString()}</span></div><button class=big onclick=crCheckout()>Checkout · deliver to my house</button>`:'<p style="color:#90a4ae;font-size:14px;margin:6px 0 0">Your cart is empty.</p>'}</div>
 <div class=nav><button class=g onclick=crStashV()>📦 My stash</button><button class=g onclick=phoneV()>⬅ Phone</button></div></div>`;ui.scrollTop=0};
window.CRCART=CRCART;
const CRQT={};window.crQty=function(t,q,d){const k=t+q;CRQT[k]=cl((CRQT[k]||1)+d,1,50);const e=document.getElementById('cq'+k);if(e)e.textContent=CRQT[k]};
window.crAdd=function(t,q){const n=CRQT[t+q]||1,x=CRCART.find(y=>y.t==t&&y.q==q);if(x)x.n+=n;else CRCART.push({t,q,n});CRQT[t+q]=1;crShopV()};
window.crCheckout=function(){const c=crEns(),tot=CRCART.reduce((a,x)=>a+x.n*(x.t=='w'?CRZ.wsale[x.q]:CRZ.psale[x.q]),0);if(!tot)return crShopV();if((S.cash||0)<tot){HM='Not enough cash for that order.';return crShopV()}S.cash-=tot;c.led.cost+=tot;CRCART.forEach(x=>{const g_=x.n*(x.t=='w'?CRZ.wG:CRZ.pG),cost=x.n*(x.t=='w'?CRZ.wsale[x.q]:CRZ.psale[x.q]),have=c.inv[x.t][x.q];c.cb[x.t][x.q]=(have*c.cb[x.t][x.q]+cost)/(have+g_);c.inv[x.t][x.q]+=g_});CRCART.length=0;save();ui.innerHTML=`<div><h2>🌿 Green Leaf</h2><div class=card><b>📦 Delivered to your house.</b><p>Order total $${tot.toLocaleString()}.</p></div><button onclick=crStashV()>📦 My stash</button><button class=g onclick=crShopV()>Keep shopping</button><button class=g onclick=phoneV()>Back to phone</button></div>`};
let CRSELL={src:'w',q:3,g:7,px:20};
const CR_CSS2=`<style>:is(#ui,#ov) .glx .chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}
:is(#ui,#ov) .glx .chips button{flex:none!important;width:auto!important;display:inline-block!important;min-width:0!important;border-radius:999px;font:700 13px system-ui,sans-serif!important;padding:8px 12px!important;background:#263238;box-shadow:none;text-shadow:none;color:#cfd8dc;border:2px solid #000}
:is(#ui,#ov) .glx .chips button.on{background:#2e7d32;color:#fff}:is(#ui,#ov) .glx .chips button:disabled{opacity:.35}
:is(#ui,#ov) .glx .lbl{font:700 12px system-ui,sans-serif;color:#90a4ae;text-transform:uppercase;letter-spacing:1px}
:is(#ui,#ov) .glx .iv{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid #ffffff1a;font-size:14px}
:is(#ui,#ov) .glx .sw{width:14px;height:14px;border-radius:4px;border:2px solid #000;flex:none}
:is(#ui,#ov) .glx .tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
:is(#ui,#ov) .glx .tile{background:#0008;border:2px solid #000;border-radius:10px;padding:8px 10px}
:is(#ui,#ov) .glx .tile b{display:block;font:800 17px system-ui,sans-serif}:is(#ui,#ov) .glx .tile small{color:#90a4ae;font:600 12px system-ui,sans-serif}
</style>`;
window.crSS=function(k,v){CRSELL[k]=v;const y=ui.scrollTop;crStashV();ui.scrollTop=y};
window.crStashV=function(){const c=crEns(),I=c.inv,L=c.led,s=CRSELL,lg=crLegal();
 const rows=[1,2,3,4,5].filter(q=>I.p[q]>0||I.w[q]>0).map(q=>`<div class=iv><span class=sw style="background:${CR_STR[q].c}"></span><span style="flex:1"><b>${crName(q)}</b> <span style="color:#ffd54f;font-size:12px">${crStars(q)}</span></span><span style="text-align:right;color:#cfd8dc">${I.p[q]>0?+I.p[q].toFixed(1)+'g personal':''}${I.p[q]>0&&I.w[q]>0?'<br>':''}${I.w[q]>0?+I.w[q].toFixed(1)+'g wholesale':''}</span></div>`).join('');
 const prof=Math.round(L.rev-L.cogs),have=q=>I[s.src][q]>=Math.min(...CRZ.sellG);if(!have(s.q)){const q0=[5,4,3,2,1].find(have);if(q0)s.q=q0}
 ui.style.display='block';ui.innerHTML=`<div class=glx>${CR_CSS}${CR_CSS2}<div class=glh><span class=gll style="background:linear-gradient(135deg,#8d6e63,#5d4037 55%,#3e2723)">MY STASH</span></div>
 <div class=glc>💵 $${(S.cash||0).toLocaleString()} &nbsp; <span class=chip style="background:${lg?'#2e7d32':'#c62828'};color:#fff">${lg?'Legal':'Illegal'} in ${crSt()}</span><br><small>Kept at your house. Selling without a license is a crime everywhere.</small></div>
 <div class=cart><b style="font:800 16px system-ui,sans-serif">📦 On hand</b>${rows||'<p style="color:#90a4ae;font-size:14px;margin:6px 0 0">Nothing. Order from Green Leaf.</p>'}${I.p.some(x=>x>=1)?'<button class="big g" onclick=crUse()>Use 1g (personal)</button>':''}</div>
 <div class=cart><b style="font:800 16px system-ui,sans-serif">📒 Books</b><div class=tiles><div class=tile><small>Spent</small><b>$${L.cost.toLocaleString()}</b></div><div class=tile><small>Revenue</small><b>$${Math.round(L.rev).toLocaleString()}</b></div><div class=tile><small>Cost of what you sold</small><b>$${Math.round(L.cogs).toLocaleString()}</b></div><div class=tile><small>Profit</small><b style="color:${prof>=0?'#a5d6a7':'#ef9a9a'}">${prof<0?'−':''}$${Math.abs(prof).toLocaleString()}</b></div></div><small style="display:block;margin-top:8px;color:#90a4ae;font:500 12px system-ui,sans-serif">${+L.g.toFixed(1)}g sold in ${L.n} sale${L.n==1?'':'s'}</small></div>
 <div class=cart><b style="font:800 16px system-ui,sans-serif">🤝 Sell</b>
  <div class=lbl style="margin-top:8px">From</div><div class=tabs style="margin:6px 0 10px"><button class="${s.src=='w'?'on':''}" onclick="crSS('src','w')">Wholesale stock</button><button class="${s.src=='p'?'on':''}" onclick="crSS('src','p')">Personal stock</button></div>
  <div class=lbl>Strain</div><div class=chips>${[1,2,3,4,5].map(q=>`<button class="${s.q==q?'on':''}" ${have(q)?'':'disabled'} onclick="crSS('q',${q})">${crName(q)} · ${+I[s.src][q].toFixed(1)}g</button>`).join('')}</div>
  <div class=lbl>Amount</div><div class=chips>${CRZ.sellG.map(x=>`<button class="${s.g==x?'on':''}" onclick="crSS('g',${x})">${x}g</button>`).join('')}</div>
  <div class=lbl>Price per gram</div><div class=chips>${CRZ.sellPx.map(x=>`<button class="${s.px==x?'on':''}" onclick="crSS('px',${x})">$${x}</button>`).join('')}</div>
  <div class=tot style="font-size:15px"><span>${s.g}g of ${crName(s.q)}</span><span>$${(s.g*s.px).toLocaleString()}</span></div>
  <button class=big onclick=crSell()>Find a buyer</button>${c.j.st>0?`<button class="big g" onclick=crSellJ()>💉 Sell a week of Jolty ($${Math.round(crJPrice()/CRZ.jPack*1.5).toLocaleString()})</button>`:''}</div>
 <div class=nav><button class=g onclick=crShopV()>🌿 Green Leaf</button><button class=g onclick=phoneV()>⬅ Phone</button></div></div>`;ui.scrollTop=0};
window.CRSELL=CRSELL;
window.crUse=function(){const c=crEns();const q=[5,4,3,2,1].find(q=>c.inv.p[q]>=1);if(!q)return crStashV();c.inv.p[q]-=1;HM='';save();crQ(()=>crSay('mate',S.name,['You kick back at home and relax.','Quiet night in. You sleep like a baby.','You put on a movie and zone out.'][ri(0,2)],'happy',[['OK','crDone();crStashV()']]))};
function crBuyerEval(n,q,px){if(!crHas(n,8))return 'no';if(q==1&&!crHas(n,16))return 'q';if(q>1&&q<5){const u=rng((S.seed||1)*31+hsh(n+'|q'+q))();if(u>=CRZ.qAcc[q])return 'q'}const top=crPx5(n)*CRZ.qPx[q];return px<=top+1e-9?'yes':'px'}
window.crBuyerEval=crBuyerEval;
window.crSell=function(){const c=crEns(),s=CRSELL,have=c.inv[s.src][s.q];if(have<s.g){HM='';crQ(()=>crSay('mate',S.name,`You only have ${+have.toFixed(1)}g of that.`,'sad',[['OK','crDone();crStashV()']]));return}
 const m=crMate();if(!m)return;const r=crBuyerEval(m.n,s.q,s.px);
 const L={no:["Nah, I don't smoke.","Not my thing, man.","I'm good. Don't ask me that again."],q:["That's mid. Pass.","I'm not smoking that.","Nah, that quality's not for me."],px:[`$${s.px} a gram? You're crazy.`,'Way too expensive.','For that price? No.']};
 if(r!='yes'){crQ(()=>crSay('mate',m.n,crPick(L[r]),r=='px'?'angry':'sad',[['OK','crDone();crStashV()']]));return}
 const rev=s.g*s.px,cg=s.g*c.cb[s.src][s.q];c.inv[s.src][s.q]-=s.g;S.cash=(S.cash||0)+rev;Object.assign(c.led,{rev:c.led.rev+rev,cogs:c.led.cogs+cg,g:c.led.g+s.g,n:c.led.n+1});
 const rep=crHas(m.n,32)&&Math.random()<CRZ.snitchRep,cop=!rep&&Math.random()<CRZ.saleCop;if(rep||cop)c.inv2={w:c.wn+ri(1,2),o:'deal',t:rep?'Someone you sold to reported you to the police. Detectives built a case for selling cannabis without a license.':'An undercover officer watched the deal go down.'};save();
 crQ(()=>crSay('mate',m.n,['Bet. Pleasure.','Appreciate you. Hit me up again.','Say less.'][ri(0,2)],'happy',[['OK','crDone();crStashV()']],`Sold ${s.g}g for $${rev.toLocaleString()}.`))};
window.crSellJ=function(){const c=crEns();if(c.j.st<=0)return crStashV();const m=crMate();if(!m)return;const px=Math.round(crJPrice()/CRZ.jPack*1.5);if(!crHas(m.n,4)&&Math.random()>.1){crQ(()=>crSay('mate',m.n,"PEDs? No way. I'm clean.",'angry',[['OK','crDone();crStashV()']]));return}c.j.st--;S.cash+=px;const rep=crHas(m.n,32)&&Math.random()<CRZ.snitchRep;if(rep)c.inv2={w:c.wn+ri(1,3),o:'ped',t:'A player you sold Jolty to told investigators where he got it.'};save();crQ(()=>crSay('mate',m.n,'Good looking out.','smug',[['OK','crDone();crStashV()']],'Sold one week of Jolty for $'+px.toLocaleString()+'.'))};
function crWeedOffer(m){crSay('mate',m.n,`Yo, you smoke? I got some good stuff. Eighth (3.5g) for $45.`,'smug',[['Buy ($45)',`crWeedBuy('${crE_(m.n)}')`],['Nah',"crSay('mate','"+crE_(m.n)+"','All good. Offer stands.','happy',[['OK','crDone()']])"]],crLegal()?'Cannabis is legal in '+crSt()+'; buying off the street is still unlicensed.':'Cannabis is illegal in '+crSt()+'.')}
window.crWeedBuy=function(n){const c=crEns();if((S.cash||0)<45){crSay('mate',n,'Come back with the money.','sad',[['OK','crDone()']]);return}S.cash-=45;const q=ri(2,4),h=c.inv.p[q];c.cb.p[q]=(h*c.cb.p[q]+45)/(h+3.5);c.inv.p[q]+=3.5;c.led.cost+=45;crSay('mate',n,'Enjoy.','happy',[['OK','crDone()']],'+3.5g of '+crName(q)+' '+crStars(q)+' in your personal stash.')};
// ---------- Gambling Gary ----------
const CR_APP=['Gridiron Bets','Touchdown Wagers','MoneyLine'];
function crGaryChk(){const c=crEns(),G=c.ga,gp=crGP(),st=S.stage||'hs',a=S.age||0;let key=null;if(G.blk)return;
 if(st=='hs'&&!G.met.hs&&gp==c.hsG)key='hs';else if(st=='col'&&(S.cy||0)==3&&!G.met.col&&gp==3)key='col';
 else if(st=='pro'&&S.py==4&&!G.met.pro&&gp==(G.pg||(G.pg=ri(2,3))))key='pro';else if(st=='pro'&&G.met.pro&&!G.met.p10&&S.py==G.fp+10&&gp==2)key='p10';
 else{for(const A of [45,48,49,50])if(a==A&&!G.met['a'+A]){const t=G['ag'+A]||(G['ag'+A]=ri(1,12));if(gp==t)key='a'+A}}
 if(!key)return;G.met[key]=1;if(key=='pro')G.fp=S.py;crQ(()=>crGary(key))}
function crGary(key){const G=crEns().ga,app=G.app?CR_APP[G.ai||0]:null;
 if(app||G.num&&Math.random()<.5){crSay('mate','Gambling Gary',`Look who it is! Great game out there. Listen, I got a little <i>job</i> for you. We'd both make lots of bread.`,'smug',[['What job?','crShaveOffer()'],['Not interested','crDone()'],[G.blk?'':'Block Gary','crGaryBlk(1)']].filter(b=>b[0]),'A short man in a too-big jacket.');return}
 const ai=ri(0,2);G.ai=ai;crSay('mate','Gambling Gary',`Hey! Hey, kid! Name's Gary. Gambling Gary. Great game. Ever heard of <b>${CR_APP[ai]}</b>? Download it, I'll put you onto some easy money. Here's my number.`,'smug',[['Download it','crGaryApp(1)'],['No thanks','crGaryApp(0)']],'A short man in a too-big jacket, grinning from ear to ear.')}
window.crGaryApp=function(y){const c=crEns(),G=c.ga;G.num=1;if(y){G.app=1;G.tx.push({t:'Gary: Good choice. Text me anytime. 😎'});crSay('mate','Gambling Gary','Atta kid. Talk soon.','happy',[['OK','crDone()']],'📱 '+CR_APP[G.ai]+' is on your phone, and Gary has your number.')}else{const m=crMate();G.tx.push({t:'Gary: Got your number from '+(m?m.n.split(' ')[0]:'a teammate')+' 😏 Offer stands.'});crSay('mate','Gambling Gary','Suit yourself. I\'ll be around.','smug',[['OK','crDone()']])}};
window.crGaryBlk=function(b){const G=crEns().ga;G.blk=b?1:0;save();if(CRMOD)return crDone();crGaryV()};
function crGaryText(){const G=crEns().ga,L=G.app?['Gary: Did you place a bet yet? 🎲','Gary: I have a really fun job if you\'re interested. We will both make lots of bread.']:['Gary: Did you download that app I told you to get?','Gary: I have a really fun job if you\'re interested. We will both make lots of bread.'];G.tx.push({t:crPick(L),job:1});G.unr=1;HM=(HM?HM+' ':'')+'📱 New text from Gambling Gary.'}
window.crGaryV=function(){const G=crEns().ga;G.unr=0;save();ui.style.display='block';ui.innerHTML=`<div><h2>📱 Gambling Gary</h2><div class=card>${G.tx.length?G.tx.slice(-12).map(x=>`<p style="font-size:16px">💬 ${x.t}</p>`).join(''):'<p><small>No texts.</small></p>'}</div>${G.blk?'<p><small>🚫 Blocked. You get no texts or offers from Gary.</small></p><button class=g onclick=crGaryBlk(0)>Unblock Gary</button>':`<button onclick=crShaveOffer()>Ask about the "job"</button><button class=g onclick=crGaryBlk(1)>Block Gary</button>`}<button class=g onclick=phoneV()>Back</button></div>`};
window.crShaveOffer=function(){const c=crEns();if(c.shave){return crSay('mate','Gambling Gary','We already got a deal on your next game. Don\'t forget.','smug',[['OK','crDone()']])}const pay=CRZ.shavePay[crStg()];ovHide();CRMOD=1;crSay('mate','Gambling Gary',`Simple. Next game, your team doesn't cover. Lose, or win by less than ${CRZ.spread}. Nobody gets hurt. You get <b>$${pay.toLocaleString()}</b>.`,'smug',[['Deal','crShaveYes()'],['No way','crDone()']],'Point shaving is a serious crime.')};
window.crShaveYes=function(){const c=crEns();c.shave={pay:CRZ.shavePay[crStg()],p:Math.min(.6,CRZ.shaveLo+Math.random()*(CRZ.shaveHi-CRZ.shaveLo)+CRZ.shaveUp*(c.ga.sh||0))};c.ga.sh=(c.ga.sh||0)+1;crSay('mate','Gambling Gary','Pleasure doing business. 🤝','happy',[['OK','crDone()']])};
function crShaveRes(){const c=crEns(),x=c.shave;c.shave=null;const d=g.s[0]-g.s[1],cov=d<CRZ.spread;if(cov){S.cash+=x.pay;HM=(HM?HM+' ':'')+'💸 Gary paid you $'+x.pay.toLocaleString()+'.'}else{HM=(HM?HM+' ':'')+'📱 Gary: "You covered. We\'re gonna have a problem."'}if(Math.random()<x.p)c.inv2={w:c.wn+ri(1,3),o:'shave',t:'League investigators flagged betting on your game and traced the money to you.'}}
// bets on your own games (illegal): 0.1% arrest on the 1st attempt, +0.1 point each, max 6.7%
window.crBetV=function(){const c=crEns(),G=c.ga;ui.style.display='block';const amt=crStg()=='pro'?[1000,10000,100000]:crStg()=='col'?[50,200,1000]:[10,25,50];ui.innerHTML=`<div><h2>🎲 ${CR_APP[G.ai||0]}</h2><p><small>💵 $${(S.cash||0).toLocaleString()} · Betting on your own games is illegal.</small></p><div class=card>${c.bet?`<p>Open bet: $${c.bet.a.toLocaleString()} that your team ${c.bet.w?'wins':'loses'} its next game.</p>`:`<b>Bet on your next game (even money)</b>${amt.map(a=>`<div class=row><span>$${a.toLocaleString()}</span><span><button class=g onclick="crBet(${a},1)">We win</button><button class=g onclick="crBet(${a},0)">We lose</button></span></div>`).join('')}`}</div><button class=g onclick=phoneV()>Back</button></div>`};
window.crBet=function(a,w){const c=crEns();if((S.cash||0)<a)return crBetV();S.cash-=a;c.bet={a,w};c.ga.bets=(c.ga.bets||0)+1;const p=Math.min(CRZ.betMax,CRZ.betBase+CRZ.betStep*(c.ga.bets-1));if(Math.random()<p)c.inv2={w:c.wn+1,o:'bet',t:'The app flagged a player betting on his own team. Investigators traced the account to you.'};save();crBetV()};
function crBetRes(){const c=crEns(),b=c.bet;c.bet=null;const won=g.s[0]>g.s[1];if(won==!!b.w){S.cash+=b.a*2;HM=(HM?HM+' ':'')+'🎲 Bet won: +$'+(b.a*2).toLocaleString()+'.'}else HM=(HM?HM+' ':'')+'🎲 Bet lost.'}
// ---------- tax fraud: Pro Bowl week, at your house ----------
function crTaxCard(){const c=crEns();if(!crOn()||S.stage!='pro'||c.pr||c.esc||c.taxd==(S.py||0))return '';let e;try{e=pevt()}catch(x){return ''}if(e.t!='pbw')return '';return `<div class=card style="border:2px solid #ffd54f"><b>🏠 Tax time (at your house)</b><br><small>Your accountant dropped off this year's return.</small><br><button class=g onclick=crTax(0)>File honestly</button><button class=g onclick=crTax(1)>Commit tax fraud</button></div>`}
window.crTax=function(f){const c=crEns();c.taxd=S.py||0;if(!f){HM='🧾 Taxes filed honestly.';save();return hub()}const gain=Math.round((S.ct&&S.ct.sal||1)*1e6*CRZ.taxGain);S.cash+=gain;HM='🧾 You hid income on your return and kept $'+gain.toLocaleString()+'.';if(Math.random()<CRZ.taxAudit){if(Math.random()<CRZ.taxFind){c.inv2={w:c.wn+ri(1,2),o:'tax',t:'The IRS audited your return and found the hidden income.',fine:gain*2}}else HM+=' (You were audited, but they didn\'t find it.)'}save();hub()};
// ---------- assault ----------
function crFight(m){crSay('mate',m.n,['You think you\'re better than everybody in here? Say something.','That was YOUR fault last game and everybody knows it.','Keep my name out your mouth.'][ri(0,2)],'angry',[['Walk away','crFightR(0)'],['Talk it out','crFightR(1)'],['Throw a punch',`crFightR(2,'${crE_(m.n)}')`]],'An argument in the locker room.')}
window.crFightR=function(k,n){const c=crEns();if(k==0){S.trust=cl((S.trust||50)+1,0,100);return crSay('coach',CNM(),'Saw you walk away from that. Good. That\'s a leader.','happy',[['OK','crDone()']])}if(k==1)return crSay('mate','Teammate','…Alright. We good.','happy',[['OK','crDone()']]);const det=Math.random()<CRZ.fightDet;S.trust=cl((S.trust||50)-3,0,100);if(det)c.inv2={w:c.wn+1,o:'assault',t:(Math.random()<.5?n+' pressed charges':'A teammate who saw it reported it')+' after the fight in the locker room.'};crSay('mate',n,'…You\'re gonna regret that.','angry',[['OK','crDone()']],'The fight is broken up.')};
// ---------- weapons & murder (abstract, fictional) ----------
window.crPawnV=function(){const c=crEns();ui.style.display='block';ui.innerHTML=`<div><h2>🔧 Shady Pawn & Hardware</h2><p><small>💵 $${(S.cash||0).toLocaleString()} · Everything here is fictional game stuff.</small></p><div class=card>${Object.keys(CRZ.wp).map(k=>{const w=CRZ.wp[k];return `<div class=row style="font-size:16px"><span>${w.n}<br><small>${w.tier?w.tier+" · ":""}$${w.p.toLocaleString()} · own ${c.wp.filter(x=>x==k).length}</small></span><button class=g onclick="crWpBuy('${k}')">Buy</button></div>`}).join('')}</div>${c.wp.length?'<button onclick=crHitV()>⚠️ Settle a score…</button>':''}<button class=g onclick=phoneV()>Back</button></div>`};
window.crWpBuy=function(k){const c=crEns(),w=CRZ.wp[k];if((S.cash||0)<w.p)return crPawnV();S.cash-=w.p;c.wp.push(k);save();crPawnV()};
window.crHitV=function(){const c=crEns(),L=crPool(0).slice(0,14);ui.innerHTML=`<div><h2>⚠️ Settle a score</h2><p><small>Only made-up people. Real players and your own family can't be targeted. This is murder: the most serious consequences in the game.</small></p><div class=card>${L.length?L.map(p=>`<div class=row style="font-size:16px"><span>${p.n} <small>${p.pos||''}</small></span><button class=g onclick="crHitPick('${crE_(p.n)}')">Choose</button></div>`).join(''):'<p>Nobody.</p>'}</div><button class=g onclick=crPawnV()>Back</button></div>`};
window.crHitPick=function(n){const c=crEns(),own=[...new Set(c.wp)];ui.innerHTML=`<div><h2>⚠️ ${n}</h2><div class=card><p>Which weapon?</p>${own.map(k=>`<button class=g onclick="crHit('${crE_(n)}','${k}')">${CRZ.wp[k].n}</button>`).join('')}</div><button class=g onclick=crPawnV()>Back out</button></div>`};
window.crHit=function(n,k){const c=crEns();if(!crElig(n))return crPawnV();const w=CRZ.wp[k],i=c.wp.indexOf(k);if(i>=0)c.wp.splice(i,1);const ok=Math.random()<w.ok,det=Math.random()<cl(1-c.esc0+w.det,0,1);
 if(!ok){c.inv2={w:c.wn+1,o:'attempt',t:n+' survived and told police exactly who attacked him.'};save();ui.innerHTML=`<div><h2>It went wrong</h2><div class=card><p>${n} got away.</p></div><button onclick=hub()>Continue</button></div>`;return}
 const v=crKill(n);if(det)c.inv2={w:c.wn+ri(1,3),o:'murder',t:'Detectives linked you to the death of '+n+'.'};c.fun={w:c.wn+1,n,tm:v&&v.tm};save();ui.innerHTML=`<div><h2>It's done</h2><div class=card><p>${n} is dead. His career is over; everything he did on the field stays in the record books.</p></div><button onclick=hub()>Continue</button></div>`};
function crKill(n){const c=crEns();let out=null;for(const k in (S.ro||{})){const L=S.ro[k];if(!Array.isArray(L))continue;const j=L.findIndex(x=>x&&x.n==n);if(j<0)continue;const x=L[j];const ti=k.startsWith('h.')?+k.slice(2):-1;out={n,pos:x.pos,ovr:x.ovr,num:x.num,tm:ti>=0&&S.T[ti]?tn(S.T[ti]):'',y:yrN()};c.vic.push(out);
  // his roster spot goes to a new made-up player (the same way retirements are filled); his name, stats and history are never deleted
  L[j]={...x,n:NF[ri(0,NF.length-1)]+' '+NL[ri(0,NL.length-1)],ovr:cl(x.ovr-ri(4,10),40,95),qn:1,npx:undefined,inj:undefined,pid:undefined,h:[],cs:{},tm:[],aw:{},ny:0};   /* PLM Dec 19: the newcomer gets his own id and an empty record, never the dead man's */(S.rets=S.rets||[]);break}return out}
function crFuneral(v){if(S.cr&&S.cr.pr)return crSay('staff','Chaplain','<b>'+v.n+'</b>'+(v.tm?' ('+v.tm+')':'')+' was buried today. You are locked up, so you hear about it on the radio.','sad',[['OK','crDone()']]);crSay('staff','Funeral home','You are invited to the funeral of <b>'+v.n+'</b>'+(v.tm?' ('+v.tm+')':'')+'. Family, teammates and fans will be there.','sad',[['Attend','crFunR(1)'],['Stay home','crFunR(0)']])}
window.crFunR=function(a){crSay('mate','You',a?'You stand in the back. His teammates are crying. Nobody looks at you.':'You stay home. The service is on GSPN.','sad',[['OK','crDone()']])};
// ---------- arrests, court, sentencing ----------
function crArrest(o,why,extra){const c=crEns(),O=CRZ.off[o];if(!O){CRMOD=0;return crNext()}if(c.esc){c.esc=0}
 crSay('staff','Police officer',`🚔 You're under arrest. Charge: <b>${O.n}</b>.`,'angry',[['Go to court',`crCourt('${o}')`]],why)}
window.crArrest=crArrest;
function crSent(o){const c=crEns(),O=CRZ.off[o],pri=c.rec.filter(r=>!r.lg).length,juv=(S.age||18)<18,F=CRZ.fine[crStg()];let mo=0,fine=0,prob=0;
 if(O.minor&&pri==0&&Math.random()<.85){if(Math.random()<.6)fine=Math.round(F*(O.lo?1.5:1)*(.6+Math.random()*.8)/10)*10;else{prob=ri(26,52);fine=Math.round(F*.5/10)*10}}
 else{const f=O.minor?Math.min(1,.25+.25*pri):Math.min(1,.45+.2*pri);mo=Math.max(1,Math.round(O.lo+(O.hi-O.lo)*f*(.55+Math.random()*.45)));if(O.lo==0)mo=Math.min(6,Math.max(1,mo));fine=Math.round(F*(O.minor?1:2)/10)*10}
 if(c.prob>0&&mo==0){mo=3;prob=0}if(juv&&mo)mo=Math.max(1,Math.round(mo/2));return{mo,fine,prob,juv}}
window.crSent=crSent;
window.crCourt=function(o){const c=crEns(),O=CRZ.off[o],x=crSent(o);if(c.inv2f){x.fine+=c.inv2f;c.inv2f=0}S.cash=Math.max(0,(S.cash||0)-x.fine);if(x.prob)c.prob=Math.max(c.prob||0,x.prob);c.rec.push({y:yrN(),o:O.n,s:x.mo?(x.mo>=12?(x.mo/12).toFixed(x.mo%12?1:0)+' years':x.mo+' months')+(x.juv?' (juvenile detention)':' in prison'):(x.prob?'Probation '+x.prob+' weeks':'Fine')+(x.fine?' · $'+x.fine.toLocaleString():'')});
 const serious=x.mo>=12||o=='murder'||o=='attempt';S.pop=cl((S.pop||40)-(o=='murder'?30:serious?12:x.mo?6:2),0,100);S.trust=cl((S.trust||50)-(serious?20:x.mo?10:3),0,100);let lost='';if(x.mo>=12&&Array.isArray(S.deals)&&S.deals.some(d=>d.t)){S.deals.forEach(d=>d.t=0);lost=' Your sponsors dropped you.'}
 const txt=x.mo?`Guilty. Sentenced to <b>${x.mo>=12?(x.mo/12).toFixed(x.mo%12?1:0)+' years':x.mo+' month'+(x.mo==1?'':'s')}</b>${x.juv?' in juvenile detention':' in prison'}${x.fine?' and a $'+x.fine.toLocaleString()+' fine':''}.`:x.prob?`Guilty. ${x.prob} weeks of probation and a $${x.fine.toLocaleString()} fine.`:`Guilty. You pay a $${x.fine.toLocaleString()} fine.`;
 if(x.mo){const wk=Math.round(x.mo*52/12);if(c.pr)c.pr.tot+=wk;else crJail(wk,x.juv)}save();crSay('staff','Judge',txt,'angry',[['OK','crDone();hub()']],(serious?'Popularity and coach trust took a big hit.':'')+lost+(x.mo&&S.stage=='pro'?' Your contract is not voided: it keeps running while you are inside.':''))};
function crJail(wk,juv){const c=crEns();crJOff();c.pr={tot:wk,srv:0,y:yrN(),day:1,hr:6,juv:juv?1:0,inm:crInmates(),cm:0,lift:0,dr:0,drq:0,pf:0,loc:'cell'};c.pr.pf=wk>=52?1:0;c.j.on=0}
function crInmates(){const r=rng(Date.now()%1e6),o=[];for(let i=0;i<8;i++)o.push(NF[r()*NF.length|0]+' '+NL[r()*NL.length|0]);return o}
function crRelease(){const c=crEns();const p=c.pr;c.pr=null;c.esc=0;let m='🔓 You were released from '+(p&&p.juv?'juvenile detention':'prison')+'.';if(S.stage=='pro'&&S.ct){m+=S.ct.yrs>0?' The '+tn(S.T[0])+' still hold your contract ('+S.ct.yrs+' yr'+(S.ct.yrs==1?'':'s')+' left). Welcome back.':''}HM=(HM?HM+' ':'')+m;c.relN=(c.relN||0)+1;c.relY=yrN()}
window.crRelease=crRelease;
// ---------- prison ----------
const CR_LOC={cell:'🛏 Cell',yard:'🌳 Yard',weights:'🏋️ Weight room',caf:'🍽 Cafeteria',guard:'👮 Guard area'};
const crOpen={cell:h=>true,yard:h=>h>=9&&h<16,weights:h=>h>=10&&h<16,caf:h=>(h>=7&&h<8)||(h>=12&&h<13)||(h>=17&&h<18),guard:h=>true};
function crLeft(){const p=crEns().pr;const w=Math.max(0,p.tot-p.srv);return w>=52?(w/52).toFixed(1)+' years':w+' week'+(w==1?'':'s')}
function crRelDate(){const c=crEns(),p=c.pr,w=Math.max(0,p.tot-p.srv),abs=(c.yw||0)+w,y=yrN()+Math.floor(abs/52),wk=abs%52;return (wk<20?'during the '+y+' season (week '+(wk+1)+')':'the '+y+' offseason')}
function crHr(h){const a=h%24;return (a%12||12)+(a<12?' AM':' PM')}
window.crPrisonV=function(msg){const c=crEns(),p=c.pr;if(!p)return hub();scene('lock');ovHide();ui.style.display='block';const h=p.hr,lo=p.loc,op=k=>crOpen[k](h);
 const acts={cell:[['Rest (2 hrs)','crAct("rest",2)'],['Sleep · end the day','crSleep()']],yard:[['Talk to inmates (2 hrs)','crAct("soc",2)'],['QB drills (2 hrs)','crAct("drill",2)'],['🚪 Try the yard gate…','crEscTry()']],weights:[['Lift weights (2 hrs)','crAct("lift",2)']],caf:[['Eat & talk (1 hr)','crAct("eat",1)']],guard:[['Talk to a guard (1 hr)','crAct("guard",1)'],['Work a shift (4 hrs, prison pay)','crAct("work",4)']]};
 ui.innerHTML=`<div><div class=sp></div><h2>🔒 ${p.juv?'Juvenile detention':'State prison'}</h2><div class=card style="background:#1b1b1b"><b>Day ${p.day} of the week · ${crHr(h)}</b><br><small>Served ${p.srv>=52?(p.srv/52).toFixed(1)+' yrs':p.srv+' wks'} · <b>${crLeft()} left</b> · release ${crRelDate()} · commissary $${p.cm}${p.pf?' · eligible for prison football (coming later)':''}</small>${msg?'<p>'+msg+'</p>':''}</div>
 <div class=card><b>Go to</b><br>${Object.keys(CR_LOC).map(k=>`<button class="${k==lo?'':'g'}" ${op(k)?'':'disabled'} onclick="crGo('${k}')">${CR_LOC[k]}${op(k)?'':' (closed)'}</button>`).join('')}<br><small>Yard 9 AM–4 PM · Weight room 10 AM–4 PM · Meals 7, 12 and 5 · Lights out 10 PM</small></div>
 <div class=card><b>${CR_LOC[lo]}</b><br>${(acts[lo]||[]).map(a=>`<button onclick='${a[1]}'>${a[0]}</button>`).join('')}</div>
 <div class=card><button class=g onclick=crSleepWk()>Sleep through to the end of the week</button>${p.tot-p.srv<=26?'<button class=g onclick=crServeAll()>Serve the rest of the sentence</button>':''}${p.tot-p.srv>104?'<button class=g onclick=crServeLong()>Serve the full sentence (your football career ends)</button>':''}</div>
 <button class=g onclick=phoneV()>📱 Phone</button><button class=g onclick=career()>Career stats</button><button class=g onclick=menu()>Save & exit</button></div>`;ui.scrollTop=0};
window.crGo=function(k){const p=crEns().pr;if(!crOpen[k](p.hr))return crPrisonV('That area is closed right now.');p.loc=k;save();crPrisonV()};
window.crAct=function(a,hrs){const c=crEns(),p=c.pr;if(p.hr+hrs>22)return crPrisonV('Not enough time before lights out.');if(!crOpen[p.loc](p.hr))return crPrisonV('That area is closed right now.');p.hr+=hrs;let m='';const who=crPick(p.inm);
 if(a=='rest')m='You lie on your bunk and stare at the ceiling.';
 else if(a=='soc')m=who+': "'+crPick(['What you in for?','I saw you play on TV. You were nice.','Keep your head down in here.','Yard\'s the only place you can breathe.','Guards on B-block are cool. The night shift ain\'t.'])+'"';
 else if(a=='eat')m=crPick(['Mystery meat again.','Powdered eggs and a stale roll.',who+' slides you his pudding cup.','Chili day. The best day.']);
 else if(a=='guard')m='Guard: "'+crPick(['Stay out of trouble and the time goes faster.','You\'re out '+crRelDate()+', if you behave.','No, I can\'t get you a football. …Maybe.','The yard gate is watched by a camera and two patrols. Don\'t get ideas.'])+'"';
 else if(a=='work'){const pay=ri(8,16);p.cm+=pay;m='You work a shift in the laundry. +$'+pay+' commissary.'}
 else if(a=='lift'){p.lift++;if(p.lift%5==0){const k=(window.rbCareer&&rbCareer())?(Math.random()<.5?'str':'trk'):(Math.random()<.5?'pow':'trk');if(S.q[k]<qCap(k)){S.q[k]++;m='💪 Your work in the weight room paid off: +1 '+AN[k]+'.'}else m='Good lift. You are at your max.'}else m='Good lift. ('+(5-p.lift%5)+' more to the next gain)'}
 else if(a=='drill'){p.dr++;p.drq++;if(p.dr%6==0){const RB_=window.rbCareer&&rbCareer(),k=RB_?['agi','vis','elu','cth'][Math.floor(Math.random()*4)]:(Math.random()<.5?'acc':'awr');if(S.q[k]<qCap(k)){S.q[k]++;m=(RB_?'🏃 Cone cuts, ball security and catching off the wall: +1 ':'🏈 Footwork, reads and throws at a fence post: +1 ')+AN[k]+'.'}else m='Sharp work. You are at your max.'}else m=((window.rbCareer&&rbCareer())?'You run RB drills in the yard: cone cuts, high knees, catching off the wall. (':'You run QB drills in the yard: drops, reads, throws at a chalk target. (')+(6-p.dr%6)+' more to the next gain)'}
 if(!crOpen[p.loc](p.hr)&&p.loc!='cell'&&p.loc!='guard'){p.loc='cell';m+=' The area closes; guards walk you back to your cell.'}save();crPrisonV(m)};
window.crSleep=function(){const p=crEns().pr;p.day++;p.hr=6;p.loc='cell';if(p.day>7){p.day=1;return crSitWeek()}save();crPrisonV('Lights out. A new day.')};
window.crSleepWk=function(){const p=crEns().pr;p.day=1;p.hr=6;p.loc='cell';crSitWeek()};
// a week served: your team plays without you (the same way an injury sits you), and skills rust a little without drills
function crSitWeek(lbl){const c=crEns();const p=c.pr;if(S.ret){crAdv(1,0);save();return hub()}if(p){if(p.srv>0&&p.srv%13==12){if(p.drq<3){const k=crPick((window.rbCareer&&rbCareer())?['spd','acl','agi','vis','cth']:['acc','pow','awr','mob']);if(S.q[k]>40){S.q[k]--;HM=(HM?HM+' ':'')+'Without football your '+AN[k]+' slipped by 1.'}}p.drq=0}}
 let e;try{e=S.stage=='pro'?pevt():S.stage=='col'?cevt():evt()}catch(x){e={t:'?'}}
 if(!crGameE(e)){save();return hub()}
 c.injSv=S.inj||null;S.inj={t:lbl||(p&&p.juv?'In juvenile detention':'In prison'),w:95,nw:0,cr:1};c._sat=1;window.CRSIT=1;try{(window._crPlay||play)()}catch(x){console.log(x)}finally{window.CRSIT=0;if(S.inj&&S.inj.cr){S.inj=c.injSv;c.injSv=null}}hub()}
window.crSitWeek=crSitWeek;
function crGameE(e){return ['pro','pp','reg','po','bench','col','cfp','cc','bye','ppbye','cfpbye','pbw'].includes(e&&e.t)}
window.crServeAll=function(){const c=crEns();let n=0;while(c.pr&&n++<60){let e;try{e=S.stage=='pro'?pevt():S.stage=='col'?cevt():evt()}catch(x){break}if(!crGameE(e))break;crSitWeek()}hub()};
window.crServeLong=function(){const c=crEns(),p=c.pr,yrs=Math.ceil((p.tot-p.srv)/52);if(!confirm('Serve all '+yrs+' years? Your football career ends here.'))return;if(S.stage=='pro'&&!S.ret){try{(S.htm=S.htm||[])[S.hist.length]=tn(S.T[0]);S.hist.push({y:'P'+S.py,...S.ss})}catch(e){}}S.ret=1;S.retMsg='Your football career ended in prison.';S.age=Math.min(100,(S.age||22)+yrs);c.pr=null;HM='🔓 After '+yrs+' years inside, you walk out at age '+S.age+'.';save();hub()};
// ---------- escape ----------
window.crEscTry=function(){const c=crEns(),p=c.pr;p.hr=Math.min(22,p.hr+1);if(Math.random()>=CRZ.escOk){save();return crPrisonV('You test the gate. It\'s locked tight, and a guard looks your way. Not today.')}save();crEscGame()};
function crCaught(why){const c=crEns();c.escN=(c.escN||0)+1;const add=CRZ.escAdd[Math.min(c.escN,CRZ.escAdd.length)-1]*52;c.esc=0;if(!c.pr)crJail(add,0);else{c.pr.tot+=add;c.pr.loc='cell';c.pr.hr=6;c.pr.day=1}c.rec.push({y:yrN(),o:'Escape from custody',s:'+'+add/52+' years'});save();return add/52}
window.crCaught=crCaught;
window.crPlayCaught=function(){const y=crCaught();crSay('staff','Correctional officer','“You really thought we wouldn’t catch you playing football again? On live TV? You, sir, are very funny. Come with me. You’re going to jail.”','smug',[['…','crDone();hub()']],'Escape recapture: +'+y+' years.')};
window.crSurrender=function(){const c=crEns();c.esc=0;HM='You turned yourself in. No time was added.';save();hub()};
window.crEscCard=function(){const c=S&&S.cr;return c&&c.esc?`<div class=card style="border:3px solid #ff9800"><b>🏃 You escaped from prison.</b><br><small>You can look around, use your phone and visit your house. If you play a game, they WILL catch you.</small><br><button class=g onclick=crSurrender()>Turn yourself in</button></div>`:''};
// stealth: get from the gate (bottom) to the fence gap (top) without walking into a guard's sight or the camera's beam
let ESC=null;
function crEscGame(){ovHide();ui.style.display='block';ui.innerHTML=`<div><h2>🚪 The gate is open</h2><p><small>Reach the gap in the fence at the top. Stay out of the guards' flashlights and the camera's red beam. Arrow keys, WASD, or the buttons.</small></p><canvas id=escv width=300 height=300 style="position:relative!important;inset:auto!important;z-index:1;display:block!important;margin:0 auto;width:min(78vw,300px,50vh);height:auto;background:#3e5a32;border:3px solid #000;touch-action:none"></canvas><div style="display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin-top:8px;touch-action:manipulation"><span></span><button style="width:64px;margin:0;padding:10px 0" onclick="escMv(0,-1)">▲</button><span></span><button style="width:64px;margin:0;padding:10px 0" onclick="escMv(-1,0)">◀</button><button style="width:64px;margin:0;padding:10px 0" onclick="escMv(0,1)">▼</button><button style="width:64px;margin:0;padding:10px 0" onclick="escMv(1,0)">▶</button></div></div>`;
 ui.scrollTop=0;ESC={x:150,y:285,t:0,G:[{x:60,y:200,v:1.1,a:0,lo:30,hi:270},{x:240,y:110,v:-1.4,a:0,lo:30,hi:270}],cam:{x:150,y:12,a:Math.PI/2,s:.018},done:0};
 const kd=e=>{if(!ESC||ESC.done)return;const k=e.key;if(k=='ArrowUp'||k=='w')escMv(0,-1);else if(k=='ArrowDown'||k=='s')escMv(0,1);else if(k=='ArrowLeft'||k=='a')escMv(-1,0);else if(k=='ArrowRight'||k=='d')escMv(1,0)};ESC.kd=kd;addEventListener('keydown',kd);
 const loop=()=>{if(!ESC||ESC.done)return;escStep();escDraw();requestAnimationFrame(loop)};loop()}
window.escMv=function(dx,dy){if(!ESC||ESC.done)return;ESC.x=cl(ESC.x+dx*9,8,292);ESC.y=cl(ESC.y+dy*9,8,292)};
function escSeen(){const E=ESC;for(const G of E.G){const dx=E.x-G.x,dy=E.y-G.y,d=Math.hypot(dx,dy);if(d<16)return 'guard';if(d<70){const fa=G.v>0?0:Math.PI,ang=Math.atan2(dy,dx);let df=Math.abs(((ang-fa+Math.PI*3)%(Math.PI*2))-Math.PI);if(df<.45)return 'guard'}}const C=E.cam,dx=E.x-C.x,dy=E.y-C.y,d=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);let df=Math.abs(((ang-C.a+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<230&&df<.10)return 'camera';return null}
window.escSeen=escSeen;
function escStep(){const E=ESC;E.t++;E.G.forEach(G=>{G.x+=G.v;if(G.x<G.lo||G.x>G.hi)G.v=-G.v});E.cam.a=Math.PI/2+Math.sin(E.t*E.cam.s)*1.1;const s=escSeen();if(s)return escEnd(0,s);if(E.y<=14&&Math.abs(E.x-150)<26)return escEnd(1)}
function escDraw(){const v=document.getElementById('escv');if(!v)return;const x=v.getContext('2d'),E=ESC;x.clearRect(0,0,300,300);x.fillStyle='#777';x.fillRect(0,0,300,8);x.fillStyle='#3e5a32';x.fillRect(124,0,52,8);x.fillStyle='#ffeb3b';x.font='10px sans-serif';x.fillText('GAP',140,20);
 E.G.forEach(G=>{const fa=G.v>0?0:Math.PI;x.fillStyle='rgba(255,255,150,.35)';x.beginPath();x.moveTo(G.x,G.y);x.arc(G.x,G.y,70,fa-.45,fa+.45);x.fill();x.fillStyle='#1565c0';x.beginPath();x.arc(G.x,G.y,8,0,7);x.fill()});
 const C=E.cam;x.strokeStyle='rgba(255,0,0,.6)';x.lineWidth=6;x.beginPath();x.moveTo(C.x,C.y);x.lineTo(C.x+Math.cos(C.a)*230,C.y+Math.sin(C.a)*230);x.stroke();x.fillStyle='#222';x.fillRect(C.x-6,C.y-6,12,12);
 x.fillStyle='#ff9800';x.beginPath();x.arc(E.x,E.y,7,0,7);x.fill();x.strokeStyle='#000';x.lineWidth=2;x.stroke()}
function escEnd(ok,why){const E=ESC;E.done=1;try{removeEventListener('keydown',E.kd)}catch(e){}ESC=null;const c=crEns();if(ok){c.esc=1;const p=c.pr;c.escP=p;save();ui.innerHTML=`<div><h2>🏃 You made it out!</h2><div class=card><p>You slip through the gap in the fence and disappear.</p></div><button onclick=hub()>Continue</button></div>`}else{const y=crCaught();ui.innerHTML=`<div><h2>🚨 Caught!</h2><div class=card><p>${why=='camera'?'The camera picked you up.':'A guard spotted you.'} Sirens. You're tackled before you get far.</p><p><b>Escape recapture: +${y} years.</b></p></div><button onclick=hub()>Continue</button></div>`}}
window.escEnd=escEnd;
// ---------- record & phone apps ----------
window.crRecV=function(){const c=crEns();ui.style.display='block';ui.innerHTML=`<div><h2>⚖️ Your record</h2>${crJCard()}${c.j.dl?`<button class=g onclick="crJText()">📱 Text ${c.j.dl.split(' ')[0]} for more Jolty</button>`:''}${c.j.on?'<button class=g onclick=crJStop()>Stop taking Jolty</button>':c.j.st>0?'<button class=g onclick=crJStart()>Start taking Jolty again</button>':''}
 <div class=card><b>Criminal & league record</b>${c.rec.length?c.rec.map(r=>`<p style="font-size:15px">${r.y}: <b>${r.o}</b> · ${r.s}</p>`).join(''):'<p><small>Clean.</small></p>'}${c.prob>0?'<p>On probation: '+c.prob+' more weeks.</p>':''}${c.susp>0?'<p>Suspended: '+c.susp+' more game'+(c.susp==1?'':'s')+'.</p>':''}</div>
 ${c.vic.length?`<div class=card><b>In memoriam</b>${c.vic.map(v=>`<p style="font-size:15px">${v.n} ${v.pos?'('+v.pos+(v.tm?', '+v.tm:'')+')':''} · ${v.y}</p>`).join('')}</div>`:''}
 <div class=card><small>You live in ${crSt()}: cannabis possession ${crLegal()?'legal':'illegal'}.</small></div><button class=g onclick=phoneV()>Back</button></div>`;ui.scrollTop=0};
window.crApps=function(){if(!crOn())return [];const c=crEns(),G=c.ga;if(c.pr&&!c.esc)return [['⚖️','Record','crRecV()']];const a=[['🌿','Green Leaf','crShopV()'],['📦','Stash','crStashV()'],['🔧','Pawn shop','crPawnV()'],['⚖️','Record','crRecV()']];if(G.app)a.push(['🎲',CR_APP[G.ai||0],'crBetV()']);if(G.num||G.tx.length)a.push(['📵',G.unr?'Gary (1)':'Gary','crGaryV()']);return a};
// ---------- hooks into the existing game ----------
(()=>{const _h=hub;hub=function(){try{if(S&&S.T){crEns();crInit();if(!S.gsave)crJOff();if(S.inj&&S.inj.cr&&!window.CRSIT){S.inj=S.cr.injSv||null;S.cr.injSv=null}crTick();if(typeof HM=='string')HM=HM.replace('🚑 You sat out hurt. ','🔒 You sat out. ').replace(/(Out for the season|Back in \d+ weeks?) \((In prison|In juvenile detention|Suspended[^)]*)\)\./g,'')}if(window.CRSIT)return}catch(e){console.log('crTick',e)}
 try{if(S&&S.cr&&S.cr.pr&&!S.cr.esc&&!window.CRSIT&&!S.gsave){let e;try{e=S.ret?{t:'bye'}:S.stage=='pro'?pevt():S.stage=='col'?cevt():evt()}catch(x){e={}}if(S.ret||crGameE(e)){if(typeof HM=='string'&&HM){const m=HM;HM='';return crPrisonV(m)}return crPrisonV()}HM=(HM?HM+' ':'')+'🔒 Still in prison: '+crLeft()+' left.'}}catch(e){console.log(e)}
 const r=_h.apply(this,arguments);try{crHubCards();setTimeout(crNext,80)}catch(e){}return r}})();
function crHubCards(){if(!S||!S.cr||ui.style.display=='none')return;const h=(crTestCard()+(window.crEscCard?crEscCard():'')+crTaxCard()+(S.cr.susp>0?`<div class=card style="border:2px solid #ff5252"><b>⛔ Suspended</b><br><small>${S.cr.susp} more game${S.cr.susp==1?'':'s'} (PED violation). Your team plays without you.</small></div>`:'')+crJCard());if(!h)return;const f=ui.querySelector('.card');if(f&&!ui.querySelector('#crcards')){const d=document.createElement('div');d.id='crcards';d.innerHTML=h;f.parentNode.insertBefore(d,f)}}
(()=>{const _p=play;window._crPlay=_p;play=function(){try{if(S&&S.cr&&!window.CRSIT&&!gsOk()){const c=S.cr;if(c.esc)return crPlayCaught();if(crTestDue())return crTestV();if(c.pr)return crPrisonV();if(c.susp>0){let e;try{e=S.stage=='pro'?pevt():S.stage=='col'?cevt():evt()}catch(x){e={}}if(['pro','pp','reg','po','bench','col','cfp','cc'].includes(e.t))return crSitWeek('Suspended (PED violation)')}}}catch(e){console.log(e)}return _p.apply(this,arguments)}})();
(()=>{const _s=simUser;simUser=function(){try{if(S&&S.cr){const c=S.cr;if(c.esc)return crPlayCaught();if(crTestDue())return crTestV();if(c.pr)return crPrisonV();if(c.susp>0)return play()}}catch(e){}return _s.apply(this,arguments)}})();
(()=>{const _sg=startGame;startGame=function(){try{if(S&&S.cr&&crOn())crJOn()}catch(e){}return _sg.apply(this,arguments)}})();
(()=>{const _r=revB;revB=function(){const r=_r.apply(this,arguments);try{crJOff()}catch(e){}return r}})();
(()=>{const _q=window.qoW;if(typeof _q!='function')return;window.qoW=function(q,v){try{if(S&&S.cr&&S.cr.jb&&q===S.q){const b=S.cr.jb;for(const k in b)q[k]-=b[k];try{const v2=[q.acc,q.pow,q.awr,q.mob,q.sec,q.trk==null?q.sec:q.trk];const r=_q.call(this,q,v2);return r!=null?r:Math.min(Math.round(v2.reduce((a,b)=>a+b,0)/6),99)}finally{for(const k in b)q[k]+=b[k]}}}catch(e){}return _q.apply(this,arguments)}})();
// the season rolls over: a convicted player whose contract ran out is let go if his coach grade was bad
(()=>{if(typeof pNext!='function')return;const _n=pNext;pNext=function(){let gr=null;try{gr=S.gs&&S.gs.length?avg(S.gs):null}catch(e){}const r=_n.apply(this,arguments);try{const c=S.cr;if(c&&c.rec.some(x=>!x.lg&&x.y>=yrN()-4)&&S.fa&&gr!=null&&gr<70){S.fa=S.fa.filter(o=>o.ti!==0);if(S.fa.length<2)S.fa.push(negOffer(ri(1,31),.85));c.cut=1;crQ(()=>crSay('coach',CNM(),"I'm not bringing you back. You keep getting in trouble, and you're not performing. We're moving on.",'angry',[['OK','crDone()']]))}}catch(e){}return r}})();
// settings switch
(()=>{const _st=settings;settings=function(){const r=_st.apply(this,arguments);try{const b=ui.querySelector('button[onclick="hub()"]:last-of-type')||null;const d=document.createElement('div');d.className='card';d.innerHTML=`<b>Crime & prison</b><br><small>Dealers, Jolty and drug tests, Gambling Gary, the weapon shop and prison.</small><div class=row style="gap:8px"><button class="${S.noCrime?'g':''}" onclick="S.noCrime=0;save();settings()">On</button><button class="${S.noCrime?'':'g'}" onclick="S.noCrime=1;save();settings()">Off</button></div>`;const host=ui.firstElementChild||ui;const bk=[...host.querySelectorAll('button')].find(x=>x.getAttribute('onclick')=='hub()');host.insertBefore(d,bk||null)}catch(e){}return r}})();
// after football: keep living to 100
(()=>{const _l=legacy;legacy=function(){const r=_l.apply(this,arguments);try{if((S.age||0)>=100){ui.innerHTML=`<div><div class=sp></div><h1 style="text-align:center;margin-top:30vh">Thanks for Playing.</h1><p style="text-align:center"><small>${S.name} · 100 years old</small></p><button class=g onclick=career()>Career stats</button><button class=g onclick=menu()>Main menu</button></div>`;return r}const host=ui.firstElementChild||ui,bk=[...host.querySelectorAll('button')].find(x=>x.getAttribute('onclick')=='menu()');const d=document.createElement('div');d.innerHTML=`<p><small>Age ${S.age}. Life goes on after football.</small></p><button onclick=crYear()>Live another year</button><button class=g onclick=phoneV()>📱 Phone</button>`;host.insertBefore(d,bk||null)}catch(e){}return r}})();
window.crYear=function(){const c=crEns();S.age=(S.age||40)+1;c.wn+=52;if(c.pr){c.pr.srv+=52;if(c.pr.srv>=c.pr.tot)crRelease()}const J=c.j;J.on=J.on&&J.st>0?J.on:0;if(c.prob>0)c.prob=Math.max(0,c.prob-52);
 if(crOn()&&!c.ga.blk){for(const A of [45,48,49,50])if(S.age==A&&!c.ga.met['a'+A]){c.ga.met['a'+A]=1;crQ(()=>crGary('a'+A))}}save();hub()};
