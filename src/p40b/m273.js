// ===== 🏈 OVERTIME v3: ONE SET OF RULES, ALL THREE LEVELS (Tyler 2026-11-30 / 12-01) =====
// This module owns overtime. Everything that ends a possession in OT comes here and the rules below decide what happens next.
// PRO (regular season and playoffs alike):
//   coin toss → kickoff. Both teams get the ball once, even after a first-possession TD. After the first team's possession the
//   second team must match (tie → keep going) or beat it (win). Once both have had it, the next score wins.
//   A defensive score (pick-six, fumble return, safety, punt return TD) ends it.
//   Regular season: one 10:00 period; when it runs out the leader wins, tied = tie.
//   Playoffs: 15:00 periods until somebody wins. A drive still going when a period ends carries into the next period; if the
//   period ends between drives, the next period starts with a kickoff.
// COLLEGE: coin toss; each team gets one possession from the opponent 25 (no clock, no punts). Leader after both = winner,
//   otherwise another round (who goes first alternates). 2nd OT: a TD must go for 2. 3rd OT on: one 2-point try each.
// HIGH SCHOOL: coin toss; trade possessions from the opponent 10 (no clock, no punts), no forced 2-point rule. Leader after the
//   same number of possessions wins.
// ALL LEVELS: a defensive touchdown ends the game. Every possession is played or watchable (both teams), extra points included.
(()=>{
const OTV=3;
const lvOf=()=>g.lv==='pro'?'pro':g.lv==='col'?'col':'hs';
const OTYS={pro:25,col:75,hs:90};
const pIx=()=>(g.otH||[]).length;                 // possessions completed so far
const rdOf=n=>Math.floor(n/2);                     // college/HS round of possession n
function firstOfRound(rd){return rd%2===0?g.otf:1-g.otf}   // who goes first alternates each round
function whoNext(){const lv=lvOf(),n=pIx();if(lv==='pro')return n===0?g.otf:1-g.otH[n-1].t;const rd=rdOf(n),f=firstOfRound(rd);return n%2===0?f:1-f}
window.otWhoNext=whoNext;
function otEndNow(note){g.otOver=1;if(note)g.note=note;try{if(typeof tossClear==='function')tossClear()}catch(e){}ovHide();endGame();return 1}
window.otEndNow=otEndNow;
// ---------- start ----------
function otInit(){g.ot=1;g.otv=OTV;g.otH=[];g.otPos=null;g.otS=[g.s[0],g.s[1]];g.otOver=0;g.otn=0;g.two=false;g.otp=1;
 if(lvOf()==='pro'){const len=otLen();g.otT=1;g.clk=3600-len;g.tw2=0;g.cr=false;g.to=otPlayoff()?[3,3]:[2,2]}else{g.otT=0;g.clk=3600;g.to=[1,1];g.tw1=g.tw2=1}otHud()}
window.otInit=otInit;
// the scoreboard: pro shows the OT clock (and the period after the first); college/HS show which overtime it is
function otLabel(){try{if(lvOf()==='pro'){const r=Math.max(0,Math.ceil(3600-g.clk)),t=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');return (g.otp>1?g.otp+' · ':'')+t}return String(rdOf(pIx())+1)}catch(e){return ''}}
function otHud(){try{Object.defineProperty(g,'otr',{get:otLabel,set(){},configurable:true})}catch(e){}}
window.otHud=otHud;
// pro keeps its coin toss scene (otStart/otToss) and then presses "Kickoff" → otPoss(); college/HS get their own toss here
(()=>{const _s=otStart;otStart=function(){if(lvOf()==='pro'){const r=_s.apply(this,arguments);otInit();return r}
 otInit();ovShow(`<h2>🪙 Overtime coin toss</h2><p>${lvOf()==='col'?'College overtime: each team gets the ball at the opponent 25.':'High school overtime: teams trade possessions from the opponent 10.'} Call it.</p><button onclick="otTossCH(0)">Heads</button><button onclick="otTossCH(1)">Tails</button>`)};window.otStart=otStart})();
window.otTossCH=function(c){const r=Math.random()<.5?0:1,win=c===r,nm=['Heads','Tails'][r];
 if(win)ovShow(`<h2>🪙 ${nm}!</h2><p>You win the toss.</p><button onclick="otPick(1)">Defense first (know what you need)</button><button class=g onclick="otPick(0)">Offense first</button>`);
 else{const oFirst=Math.random()<.8?0:1;ovShow(`<h2>🪙 ${nm}.</h2><p>${g.o.n} win the toss and choose ${oFirst===0?'defense first: you have the ball first':'to go first'}.</p><button onclick="otPick(${oFirst})">Start overtime</button>`)}};
window.otPick=function(first){ovHide();g.otf=first;otNext()};
// the pro toss ends with a "Kickoff" button that calls otPoss(): the first possession starts with a kickoff
otPoss=function(){if(g.otv!==OTV)otInit();if(pIx()===0&&g.otPos==null&&lvOf()==='pro')return otKick(g.otf,'Overtime kickoff');return otNext()};window.otPoss=otPoss;
// a kickoff to team t (0 = you). OT kickoffs are never returned for a TD (keeps the possession rules clean).
function otKick(t,lab){const k=koPos('pro',1);try{if(typeof tossClear==='function')tossClear()}catch(e){}
 if(t===0){g.y=k.y;ovShow(`<h2>🏈 ${lab}</h2><p>${g.o.n} kick off. The kick is ${k.t}.</p><button onclick="ovHide();otGo(0,1)">Take the field</button>`)}
 else{g.nx=k.y;g.otKN='🏈 '+lab+': '+k.t;otGo(1,1)}}
window.otKick=otKick;
// ---------- the next possession ----------
function otNext(){const t=whoNext(),lv=lvOf();if(lv==='pro'){const last=g.otH[pIx()-1];
  if(!last)return otKick(t,'Overtime kickoff');
  if(last.sc){return otKick(t,'Kickoff')}   // after a score: kickoff
  // otherwise the ball changes hands where the drive ended
  if(t===0){g.y=cl(last.nx||25,1,99)}else g.nx=cl(last.nx||25,1,99);return otGo(t,1)}
 return otGo(t,0)}
window.otNext=otNext;
function otGo(t,spotSet){if(g.otOver)return;g.otPos=t;g.otS=[g.s[0],g.s[1]];const lv=lvOf(),n=pIx(),rd=rdOf(n);g.two=false;g.dn=1;g.cr=false;
 const lab=lv==='pro'?(n===0?'Overtime':n===1?'Overtime · 2nd possession':'Overtime · next score wins'):('Overtime '+(rd+1)+(n%2?' · 2nd possession':' · 1st possession'));
 if(t===0){
  if(lv!=='pro'){g.y=OTYS[lv]}
  if(lv==='col'&&rd>=2){g.two=true;g.y=97;g.tg=3;g.note=lab+': 2-point try from the 3';return pre()}
  g.tg=Math.min(10,100-g.y);g.note=lab+(lv==='col'&&rd===1?' · a touchdown must go for 2':'')+(lv==='pro'?'':' · ball at the '+(lv==='col'?'25':'10'));return pre()}
 // their possession: built here, then shown with the normal Watch drive / Simulate drive screen
 window._otR=otOppDrive();g.note=(g.otKN?g.otKN+' · ':'')+lab;g.otKN='';
 if(lv!=='pro')g.nx=OTYS[lv];return oppBall()}
window.otGo=otGo;
// their drive (pro: real clock in the period; college/HS: no clock, no punts; college 3rd OT+: a single 2-point try)
function otOppDrive(){const lv=lvOf(),n=pIx(),rd=rdOf(n),kk=(typeof KKt==='function')?KKt(g.oi):undefined;
 if(lv==='col'&&rd>=2){const ok=Math.random()<.45,k=Math.random()<.5?'run':'pass';return{pts:ok?2:0,next:25,sec:0,res:ok?'Two-point try good':'Two-point try failed',log:[],pl:[ok?{k,gn:3,y0:97,dn:1,tg:3,td:true,s:0}:{k:'inc',gn:0,y0:97,dn:1,tg:3,s:0}],ot2:1}}
 const y0=lv==='pro'?g.nx:OTYS[lv];let r=null;
 if(lv==='pro'){const left=Math.max(1,3600-g.clk),play=otPlayoff()?99999:left;r=_sd(g.o.ovr,g.m.ovr,y0,play,g.s[1]-g.s[0],1,kk);
  if(otPlayoff()){const used=play-r.sec;r.used=used;r.sec=Math.max(0,left-used)}}
 else{for(let k=0;k<30;k++){r=_sd(g.o.ovr,g.m.ovr,y0,99999,g.s[1]-g.s[0],1,kk);if(r.res!=='Punt'&&r.res!=='Time expired')break}r.sec=0}
 if(r.res==='Punt'&&lv!=='pro'){r.res='Turnover on downs';r.pts=0}
 if(r.res==='Touchdown')otOppTD(r,lv,n,rd);
 return r}
window.otOppDrive=otOppDrive;
// their touchdown in OT: a walk-off needs no extra point; otherwise kick (or go for 2 when that wins it, or when college forces it)
function otOppTD(r,lv,n,rd){const me=g.s[0],them=g.s[1]+6;const sd=lv==='pro'?n>=2:false;
 const walk=sd||(n%2===1&&lv!=='pro'&&them>me)||(lv==='pro'&&n===1&&them>me);
 if(walk){r.pts=6;r.res='Touchdown';r.walk=1;return}
 const xpP={pro:.94,col:.92,hs:.88}[lv],twoP=.45;let go2=lv==='col'&&rd===1;if(!go2&&them-me===-1&&Math.random()<.3)go2=true;
 if(go2){const ok=Math.random()<twoP;r.pts=6+(ok?2:0);r.res='Touchdown · 2-point try '+(ok?'good':'failed')}else{const ok=Math.random()<xpP;r.pts=6+(ok?1:0);r.res='Touchdown · extra point '+(ok?'good':'no good')}}
// the original drive simulator (kept, so our own OT drives never go through other wrappers twice)
let _sd=null;(()=>{const _s=simDrive;_sd=function(){return _s.apply(this,arguments)};simDrive=function(){if(window._otR&&g&&g.ot){const r=window._otR;window._otR=null;return r}return _s.apply(this,arguments)};window.simDrive=simDrive})();
// ---------- a possession is over ----------
function otDone(t,o){if(g.otOver)return 1;const lv=lvOf(),pts=[g.s[0]-g.otS[0],g.s[1]-g.otS[1]],sc=pts[t]>0;
 g.otH.push({t,p:pts[t],sc,nx:o&&o.nx});g.otn=pIx();const n=pIx(),d=g.s[0]-g.s[1];
 // a defensive score during the possession (the team without the ball scored) ends it
 if(pts[1-t]>0&&d!==0)return otEndNow((t===0?g.o.n:'Your team')+' score on defense. Game over.');
 if(lv==='pro'){
  if(n>=2&&d!==0)return otEndNow();
  if(otClockOut())return 1;
  return otNext()}
 if(n%2===0&&d!==0)return otEndNow();
 if(n>=60){g.s[Math.random()<.5?0:1]+=2;return otEndNow()}
 return otNext()}
window.otDone3=otDone;
// pro clock: regular season one period (tie when it runs out), playoffs a new period. Between drives: the new period starts with a kickoff.
function otClockOut(){if(lvOf()!=='pro'||g.clk<3600)return 0;const d=g.s[0]-g.s[1];
 if(!otPlayoff()){g.note=d===0?'Overtime ends in a tie':'Time runs out in overtime';return otEndNow()}
 if(d!==0)return otEndNow();
 g.otp=(g.otp||1)+1;g.clk=3600-otLen();g.cr=false;g.tw2=0;if(g.otp%2)g.to=[3,3];
 const t=whoNext();ovShow(`<h2>End of overtime period ${g.otp-1}</h2><p>${g.s[0]}–${g.s[1]}. Still tied. Next score wins.</p><button onclick="ovHide();otKick(${t},'Overtime period ${g.otp} kickoff')">Kickoff</button>`);return 1}
window.otClockOut=otClockOut;
// ---------- hooks: every way a possession ends ----------
// your drive ended (punt, turnover, field goal, extra point, 2-point try, safety…)
otAfter=function(t,p){if(g.otv!==OTV)return;return otDone(0,{nx:g.nx})};window.otAfter=otAfter;
// your touchdown: walk-off, forced 2, or the normal extra point / go for 2 choice (never an automatic 7)
(()=>{const _a=after;after=function(){try{if(g&&g.ot&&g.otv===OTV&&!g.otOver){const o=g.out;
 if(!g.two&&o&&o.k==='td'){g.ph='pre';g.tk=0;g.msg='';g.s[0]+=6;spChk('Touchdown');const lv=lvOf(),n=pIx(),rd=rdOf(n),d=g.s[0]-g.s[1];
   const walk=(lv==='pro'&&(n>=2||(n===1&&d>0)))||(lv!=='pro'&&n%2===1&&d>0);if(walk)return otDone(0,{nx:25});
   if(lv==='col'&&rd===1){ovShow(`<h2>Touchdown!</h2><p>${g.s[0]}–${g.s[1]}. Second overtime: you must go for 2.</p><button onclick="ovHide();two()">Go for two</button>`);return}
   return pat()}
 if(o&&o.k==='p6'){g.ph='pre';g.tk=0;g.msg='';g.s[1]+=6;spChk('Pick six');return otDone(0,{nx:25})}
 if(o&&o.k==='safe'&&!g.two){g.ph='pre';g.tk=0;g.msg='';g.s[1]+=2;return otDone(0,{nx:25})}}}catch(e){console.warn('ot after',e)}return _a.apply(this,arguments)};window.after=after})();
// their drive (watched or simulated) is applied here
(()=>{const _a=applyO;applyO=function(){if(!(g&&g.ot&&g.otv===OTV))return _a.apply(this,arguments);try{clearInterval(g.tm)}catch(e){}if(g.otOver)return;const r=g.r||{pts:0,res:'',next:25,sec:0};
 g.s[1]+=r.pts||0;try{spChk(g.o.n+': '+r.res)}catch(e){}
 if(lvOf()==='pro'){const used=r.used!=null?r.used:Math.max(0,(3600-g.clk)-(r.sec||0));let c=g.clk+used;
  // playoffs: a drive that ran past the end of a period simply carried into the next period (like a new quarter)
  if(otPlayoff()){while(c>3600){c-=otLen();g.otp=(g.otp||1)+1;if(g.otp%2)g.to=[3,3]}}
  g.clk=Math.min(c,3600)}else g.clk=3600;
 g.y=r.next;g.dn=1;g.tg=10;g.cr=false;g.note='Their drive: '+r.res+(r.pts?' (+'+r.pts+')':'');
 return otDone(1,{nx:r.next})};window.applyO=applyO})();
// the clock and defensive scores during your drive: pro periods; college/HS no clock
(()=>{const _c=chk;chk=function(w){if(!(g&&g.ot&&g.otv===OTV))return _c.apply(this,arguments);if(g.otOver)return 1;
 // a return touchdown by them while you had the ball (punt return…) is a defensive score: no extra point, game over
 if(g.otPos===0&&g.s[1]>g.otS[1]){if(g.s[1]-g.otS[1]===7)g.s[1]--;return otDone(0,{nx:25})}
 if(lvOf()!=='pro'){g.clk=3600;return 0}
 if(g.clk<3600)return 0;
 const d=g.s[0]-g.s[1];if(!otPlayoff()){g.note=d===0?'Overtime ends in a tie':'Time runs out in overtime';return otEndNow()}
 // playoffs: your drive carries into the next period
 g.otp=(g.otp||1)+1;g.clk=3600-otLen();g.cr=false;g.tw2=0;if(g.otp%2)g.to=[3,3];g.flash='⏱ OT period '+g.otp;g.ft=1.6;return 0};window.chk=chk})();
// no automatic kickoffs from the regulation code in OT (this module kicks); no regulation "their score → kick to you" either
(()=>{const _k=kSc;kSc=function(){if(g&&g.ot)return 0;return _k.apply(this,arguments)};window.kSc=kSc})();
// college / high school overtime: no punting (go for it or kick)
(()=>{const _p=punt;punt=function(){if(g&&g.ot&&g.otv===OTV&&lvOf()!=='pro'){const d=117-g.y;ovShow(`<h2>No punts in overtime</h2><p>${lvOf()==='col'?'College':'High school'} overtime: go for it or kick a field goal.</p><button onclick="ovHide();go4()">Go for it</button><button class=g onclick="fg()">Field goal · ${d} yds</button>`);return}return _p.apply(this,arguments)};window.punt=punt})();
(()=>{const _o=ovShow;ovShow=function(h){try{if(g&&g.ot&&g.otv===OTV&&lvOf()!=='pro'&&typeof h==='string')h=h.replace(/<button[^>]*onclick="?punt\(\)"?[^>]*>[^<]*<\/button>/g,'')}catch(e){}return _o.call(this,h,...[].slice.call(arguments,1))};window.ovShow=ovShow})();
(()=>{const _u=pui;pui=function(){const r=_u.apply(this,arguments);try{if(g&&g.ot&&g.otv===OTV&&lvOf()!=='pro')document.querySelectorAll('button[onclick="punt()"]').forEach(b=>b.remove())}catch(e){}return r};window.pui=pui})();
// old OT helpers do nothing once v3 runs
(()=>{try{const _t=window.otTime;window.otTime=function(){if(g&&g.otv===OTV)return 0;return _t?_t.apply(this,arguments):0}}catch(e){}
 try{const _d=window.otDone;window.otDone=function(){if(g&&g.otv===OTV)return 0;return _d?_d.apply(this,arguments):0}}catch(e){}})();
// ---------- save / resume in the middle of OT ----------
(()=>{const _g=gsnap;gsnap=function(){const r=_g.apply(this,arguments);try{if(S&&S.gsave&&g&&g.ot&&g.otv===OTV)S.gsave.ot3={otH:g.otH,otPos:g.otPos,otS:g.otS,otf:g.otf,otp:g.otp,otT:g.otT,clk:g.clk,lv:lvOf()}}catch(e){}return r};window.gsnap=gsnap})();
// a game saved in overtime resumes under these rules: the possession in progress carries on; an old-style OT save starts OT over
(()=>{const _r=resumeG;resumeG=function(){const s=S&&S.gsave;if(!(s&&s.ot))return _r.apply(this,arguments);
 startGame(s.oi,s.kind);Object.assign(g,{s:s.s,clk:s.clk,y:s.y,dn:s.dn,tg:s.tg,half:1,to:s.to,st:s.st,tw1:s.tw1,tw2:s.tw2,kr:s.kr,_ku:s._ku,tossD:1,cr:s.cr,nx:s.nx,note:'Game resumed · overtime',qn:3});
 try{if(S.inj&&S.inj.nw)g.injW=1;else if(injOut()){g.injW=1;g.iwF=1}}catch(e){}
 const o3=s.ot3;if(o3){g.ot=1;Object.assign(g,{otv:OTV,otH:o3.otH||[],otPos:o3.otPos,otS:o3.otS||[g.s[0],g.s[1]],otf:o3.otf,otp:o3.otp||1,otT:o3.otT,otOver:0,clk:o3.clk!=null?o3.clk:g.clk,otn:(o3.otH||[]).length});
  otHud();if(lvOf()!=='pro')g.tw1=g.tw2=1;if(s.opp)return otGo(1,1);return pre()}
 // saved under the old overtime code
 if(g.s[0]===g.s[1]){g.ot=0;g.clk=3600;return otStart()}
 g.ot=1;otInit();const lead=g.s[0]>g.s[1]?0:1;g.otf=lead;g.otH=[{t:lead,p:Math.abs(g.s[0]-g.s[1]),sc:true,nx:25}];g.otn=1;return otNext()};window.resumeG=resumeG})();
})();
