// ===== 👥 MULTIPLAYER CAREERS · PART 2: QB / RB DUO — ONE TEAM, ONE LIVE GAME (Tyler 2026-12-05) =====
// "Both players play for the SAME team ... The QB calls or selects the play. The QB executes the snap ... If the play is a handoff, control
// of the ball carrier transfers to the RB player ... If the running back runs a receiving route, the RB player can control their route ...
// Do not make the running back player a passive spectator ... Use an authoritative game-state system."
//
// THE QB's DEVICE IS THE GAME. It runs the play exactly as a normal QB career does; the RB on the field is marked human (rb.me) and is
// moved by the RB player's own stick, sprint and moves (juke, spin, stiff arm, truck, dive, hurdle, 🙋 OPEN), sent over the link, using
// the RB player's OWN ratings (speed, acceleration, agility, carrying...). The RB's device shows the same play (snapshots ~15 a second,
// smoothed) through its normal RB camera, target circle and "your route" card, and sends its controls back.
// One device decides every result, so the two screens can never disagree.
//
// ONE TEAM: when a Duo career starts, the RB's device takes the QB device's world (teams, rosters, schedules, league) and keeps its own
// player (ratings, money, house, contracts, everything personal). On both devices the two humans are on the roster: the QB in the QB spot,
// the RB in the RB spot; the AI running back who had that spot moves to the bench (nobody is ever deleted). After every game the QB device
// sends the updated world again, so both careers always have the same team, schedule, standings and results.
// STATS: the QB device counts the RB player's own carries, yards, catches, TDs, fumbles and drops play by play; at the end the RB device
// records that line through its normal end-of-game code (so his grades, awards and progression are his, never the QB's).
// Games are only played with both players connected: nobody's player is ever simulated as if the other person played him.
(()=>{
const WK=['T','col','pro','ro','npx','seal','allp','c10mv','seed','hrv','plSlot','depN','csch','cb','pb','po','psch','sch','bx',
 'wk','yr','cch','ccu','bwl','bwls','cfpE'];   // the shared world, and the shared calendar (week, season, playoffs, bowls): one team plays one schedule
window.MPWK=WK;
const isDuo=()=>!!(typeof S!=='undefined'&&S&&S.mp&&S.mp.mode==='duo'&&S.mp.started!==0);
const amQB=()=>isDuo()&&S.mp.pos==='QB',amRB=()=>isDuo()&&S.mp.pos==='RB';
window.mpDuo=isDuo;window.mpAmQB=amQB;window.mpAmRB=amRB;
const live=()=>MPN&&MPN.st==='on'&&MPN.sid===(S&&S.mp&&S.mp.sid);
const clone=o=>o==null?o:JSON.parse(JSON.stringify(o));
const ovrOf=q=>{try{return qo(q)}catch(e){return 60}};
const myInfo=()=>({name:S.name,num:S.num,pos:S.mp.pos,ovr:ovrOf(S.q),q:clone(S.q),ap:clone(S.ap),stage:S.stage||'hs',team:(S.T&&S.T[0]&&S.T[0].n)||''});
// ONE PLAYER, ONE PLACE (Player Lives Matter): a human who took over an existing college/pro player is on his duo team only. Anywhere else the
// world still lists him (his old team in the other device's league), his spot goes to a stand-in back, exactly like a single-player takeover.
// every name anywhere in this save (rosters, free agents, draft classes, recruits, retired...): a stand-in's new name is never one of them
const allNames=()=>{const u=new Set();const walk=(v,d)=>{if(!v||d>3)return;if(Array.isArray(v)){v.forEach(x=>{if(x&&typeof x==='object'){if(typeof x.n==='string')u.add(x.n);if(d<3)walk(x,d+1)}})}else if(typeof v==='object'){for(const k in v){const x=v[k];if(x&&typeof x==='object')walk(x,d+1)}}};try{for(const k in S){if(k==='mp')continue;walk(S[k],0)}}catch(e){}return u};
window.mpAllNames=allNames;
const newNm=used=>{let n,k=0;do n=uNm(Math.random);while(used.has(n)&&k++<80);used.add(n);return n};
function onlyOnce(name,keepL,keepI){if(!name||!S.ro)return 0;let n=0;const seen=new Set();const used=allNames();
 for(const k in S.ro){const L=S.ro[k];if(!Array.isArray(L)||seen.has(L))continue;seen.add(L);
  for(let i=L.length-1;i>=0;i--){const x=L[i];if(!x||x.n!==name||(L===keepL&&i===keepI))continue;n++;
   if(k==='fa'){L.splice(i,1);continue}
   L[i]={n:newNm(used),pos:x.pos||'RB',num:x.num,ovr:Math.max(45,Math.min(72,(x.ovr||65)-12)),cls:x.cls||1,age:x.age||22,pot:Math.max(50,Math.min(80,(x.ovr||65)-4)),qp:1,ny:0,h:[],cs:{},tm:[],aw:{}}}}
 return n}
window.mpOnlyOnce=onlyOnce;
// both careers must be at the same point (high school, college or pros; draft day is not a team yet) before they share one team
const linkable=pt=>{const a=S.stage||'hs',b=(pt&&pt.stage)||'hs';return a===b&&a!=='draft'};
window.mpLinkable=linkable;
// ---------------- one team: link the two careers ----------------
// the QB device puts the RB player in the RB spot (index 1); the back who had it goes to the end of the roster (the bench)
function qbSideRoster(pt){const L=S.ro&&S.ro['h.0'];if(!Array.isArray(L)||!pt)return;const at=L.findIndex(x=>x&&x.mpH==='RB');const me={n:pt.name,pos:'RB',num:pt.num,ovr:pt.ovr,mpH:'RB',cls:(L[1]&&L[1].cls)||0};
 if(at>=0){L[at]={...L[at],...me};onlyOnce(pt.name,L,at);return}const old=L[1];L[1]=me;if(old&&old.n&&old.n!==pt.name&&!L.slice(2).some(x=>x&&x.n===old.n))L.push(old);onlyOnce(pt.name,L,1)}
// the RB device's view of the same roster: you in slot 0 (that is how every RB career is laid out), the QB player as your team's QB
function rbSideRoster(W,pt){const L=clone(W.ro&&W.ro['h.0'])||[];const qb=L[0]||{},rbI=L.findIndex(x=>x&&x.mpH==='RB');const rb=rbI>=0?L[rbI]:null;
 const me={n:S.name,pos:'RB',num:S.num,ovr:ovrOf(S.q),qp:1,mpH:'RB'};const q={...qb,n:pt.name,pos:'QB',num:pt.num,ovr:pt.ovr,mpH:'QB'};delete q.qp;
 L[0]=me;if(rbI>=0)L[rbI]=q;else L[1]=q;return L}
window.mpWorldOf=()=>{const W={};WK.forEach(k=>{if(S[k]!==undefined)W[k]=clone(S[k])});return W};
function applyWorld(W,pt,wv){const was=(S.T&&S.T[0]&&S.T[0].n)||'';WK.forEach(k=>{if(W[k]!==undefined)S[k]=clone(W[k]);else delete S[k]});S.ro=S.ro||{};S.ro['h.0']=rbSideRoster(W,pt);onlyOnce(S.name,S.ro['h.0'],0);
 try{const now=S.T[0].n;if(S.ct&&S.stage==='pro')S.ct.team=now;if(was&&was!==now&&!S.mp.moved){S.mp.moved=1;HM='🤝 You joined the '+now+' to play with '+pt.name+' (your QB). It\'s one team now: same schedule, same locker room.'}}catch(e){}
 try{const t=S.T[0];if(S.jy&&t){S.jy.c1=t.c1;S.jy.c2=t.c2;if(t.pc)S.jy.pc=t.pc;if(t.d!=null)S.jy.d=t.d}}catch(e){}
 S.bu={n:pt.name,ovr:pt.ovr,num:pt.num};S.mp.wv=wv;S.mp.pt=pt;S.mp.linked=1;try{save()}catch(e){}}
// messages
const send=o=>mpSend(o);
mpOn('open',()=>{if(!isDuo())return;send({t:'d.info',info:myInfo(),wv:S.mp.wv||0})});
mpOn('hi',()=>{setTimeout(()=>{if(isDuo()&&live())send({t:'d.info',info:myInfo(),wv:S.mp.wv||0})},200)});
mpOn('go',()=>{setTimeout(()=>{if(isDuo()&&live())send({t:'d.info',info:myInfo(),wv:S.mp.wv||0})},300)});
mpOn('d.info',m=>{if(!isDuo()||!m.info)return;const pt=m.info;
 if(amQB()){S.mp.pt=pt;if(!linkable(pt)){try{save()}catch(e){}send({t:'d.info',info:myInfo(),wv:S.mp.wv||0});return}qbSideRoster(pt);S.mp.wv=S.mp.wv||1;S.mp.linked=1;try{save()}catch(e){}if((m.wv||0)<S.mp.wv||!m.wv)send({t:'d.world',W:mpWorldOf(),wv:S.mp.wv,qb:myInfo()});else send({t:'d.info',info:myInfo(),wv:S.mp.wv})}
 else if(amRB()){S.mp.pt=pt;try{save()}catch(e){}if(linkable(pt)&&(!S.mp.linked||(m.wv||0)>(S.mp.wv||0)))send({t:'d.info',info:myInfo(),wv:S.mp.linked?(S.mp.wv||0):0})}});
mpOn('d.world',m=>{if(!amRB()||!m.W||!m.qb)return;S.mp.pt=m.qb;if(!linkable(m.qb))return;if((m.wv||0)<(S.mp.wv||0))return;applyWorld(m.W,m.qb,m.wv);send({t:'d.ack',wv:m.wv});try{mpToast('🤝 Team synced with '+m.qb.name)}catch(e){}});
// why the two careers aren't one team yet (draft day comes first; then the RB joins the QB's team)
const notYet=()=>{const pt=S.mp.pt||{},me=S.stage||'hs',him=pt.stage||'hs',n=ptName();
 if(him==='draft'&&amRB())return n+' (your QB) has draft day first. Whichever team drafts him drafts you too, so you two are teammates. Open Football Man on both devices; you\'ll join his team as soon as his draft is done.';
 if(me==='draft')return amRB()?'Draft day: do your draft first. '+(pt.team?'The '+pt.team+' ('+n+'\'s team) will draft you.':''):'Draft day: do your draft first. '+n+' joins the team that drafts you.';
 if(him==='draft')return n+' (your RB) is on draft day. The '+((S.T&&S.T[0]&&S.T[0].n)||'team')+' draft him as soon as he does it, then you play together.';
 return 'You two are at different points of your careers ('+me+' / '+him+'). Duo games start once you are both at the same level.'};
// the RB's draft day: wait for the QB's draft; then the QB's team picks you with their first pick (nobody else can take you)
const qbTeamIdx=()=>{const pt=S.mp&&S.mp.pt;if(!pt||pt.stage!=='pro'||!pt.team)return -1;return (S.pro||[]).findIndex(t=>t&&(t.n===pt.team||(()=>{try{return tn(t)===pt.team}catch(e){return false}})()))};
window.mpQbTeamIdx=qbTeamIdx;
try{const _dh=dhub;dhub=function(){if(amRB()&&qbTeamIdx()<0){try{ovHide()}catch(e){}ui.style.display='block';ui.innerHTML=`<div class=mpv><h2>🏈 Draft day</h2><div class=card>${notYet()}</div><div class=card id=mpst2>${MPN.st==='on'?'🟢 Connected':'🔴 Not connected · '+(MPN.why||'reconnecting…')}</div><button onclick="hub()">Check again</button><button class=g onclick="menu()">Main menu</button></div>`;return}return _dh.apply(this,arguments)};window.dhub=dhub}catch(e){}
try{const _ds=dSel;dSel=function(){const tq=amRB()?qbTeamIdx():-1,D=S.dr;if(tq<0||!D||D.mine)return _ds.apply(this,arguments);const mi=D.P.findIndex(p=>p&&p.me);if(mi<0)return _ds.apply(this,arguments);
 const ti=D.swap&&D.swap[D.pk]!=null?D.swap[D.pk]:D.ord[D.pk%32];if(ti===tq)return {ti,i:mi};const P=D.P[mi],m0=P.me,t0=P.tk;P.me=0;P.tk=1;try{return _ds.apply(this,arguments)}finally{P.me=m0;P.tk=t0}};window.dSel=dSel}catch(e){}
// tell the other device every time your career moves on (draft done, new stage), so the link can happen
try{const _hb=hub;hub=function(){const r=_hb.apply(this,arguments);try{if(isDuo()&&live()){const k=(S.stage||'hs')+'|'+((S.T&&S.T[0]&&S.T[0].n)||'');if(S.mp.sentK!==k){S.mp.sentK=k;send({t:'d.info',info:myInfo(),wv:S.mp.linked?(S.mp.wv||0):0})}}}catch(e){}return r};window.hub=hub}catch(e){}
mpOn('status',()=>{try{if(MPN.st!=='on'&&S&&S.mp)S.mp.sentK=''}catch(e){}});
window.mpToast=t=>{try{crToast(t)}catch(e){}};
// ---------------- playing a week: together, or not at all ----------------
const ptName=()=>(S.mp&&S.mp.pt&&S.mp.pt.name)||'your teammate';
const waitScr=(h,b)=>{try{ovHide()}catch(e){}ui.style.display='block';ui.innerHTML=`<div class=mpv><h2>${h}</h2><div class=card>${b}</div><div class=card id=mpst2>${MPN.st==='on'?'🟢 Connected':'🔴 Not connected · '+(MPN.why||'reconnecting…')}</div><button class=g onclick="hub()">Back</button></div>`};
try{const _p=play;play=function(){if(!isDuo())return _p.apply(this,arguments);
 if(isDuo()&&S.mp.pt&&!linkable(S.mp.pt))return waitScr('🤝 Not on one team yet',notYet());
 if(amRB()&&!S.mp.linked)return waitScr('🤝 Joining your team','Waiting for '+ptName()+'\'s device to send the team, schedule and league. Both of you need Football Man open.');
 if(amRB()){window.__mpRBwait=1;return waitScr('🏈 Game day','The '+(S.T&&S.T[0]?S.T[0].n:'team')+' play together: '+ptName()+' (your QB) starts the game from their device. Stay on this screen; you\'ll be pulled onto the field the moment they do.')}
 if(!live()||!S.mp.pt)return waitScr('🏈 Waiting for your running back',ptName()+' isn\'t connected. Duo games are played together, so this game waits for them (nobody plays their running back for them). Ask them to open Football Man → 👥 Multiplayer → Continue.');
 window.__mpQBstart=1;try{return _p.apply(this,arguments)}finally{window.__mpQBstart=0}};window.play=play}catch(e){}
mpOn('status',()=>{try{if(g&&g.mpF&&cv.style.display==='block'){if(MPN.st!=='on'){g.flash='📶 Lost '+String(ptName()).split(' ')[0]+'\'s device · reconnecting…';g.ft=99}else if(g.ft>50){g.flash='📶 Back on';g.ft=1.2}}}catch(e){}const e=document.getElementById('mpst2');if(e)e.innerHTML=MPN.st==='on'?'🟢 Connected':'🔴 Not connected · '+(MPN.why||'reconnecting…')});
// ---------------- the game: QB device (authority) ----------------
let RI={x:0,y:0,spr:0,t:0},seq=0;window.MPRI=RI;
const AUTH=()=>amQB()&&g&&g.mpA;
try{const _sg=startGame0;startGame0=function(oi,kind){const r=_sg.apply(this,arguments);try{if(amQB()&&live()&&S.mp.pt){g.mpA=1;g.mpGid=(S.mp.gid=(S.mp.gid||0)+1);try{if(g.pl&&!g.pl.done)markRB()}catch(e){}send({t:'d.gs',oi,kind,gid:g.mpGid,wk:S.wk,stage:S.stage||'hs',title:g.title||''})}}catch(e){console.warn('mp gs',e)}return r};window.startGame0=startGame0}catch(e){}
// the RB on the field is the RB player: his ratings, his name, moved by his controls
function markRB(){const P=g.pl;if(!P||!P.rb||P.mpMk)return;const rb=P.rb,pt=S.mp.pt,q=pt.q||{};P.mpMk=1;P.pid=(g.mpPid=(g.mpPid||0)+1);
  rb.me=live()?1:0;rb.mpH=1;rb.fn=pt.name;rb.nm=String(pt.name).split(' ').lnPop().toUpperCase().slice(0,13);rb.num=pt.num;
  rb.sp=6.9+(q.spd||60)*.026;rb.acl=q.acl;rb.agi=q.agi;rb.elu=Math.round((q.elu||60)*.6+(q.str||60)*.25+(q.agi||60)*.15);rb.hands=q.cth||60;rb.sec=q.car||60;rb.str=q.str||60}
try{const _s=setup;setup=function(sw){const r=_s.apply(this,arguments);try{if(AUTH()&&!sw)markRB()}catch(e){console.warn('mp setup',e)}return r};window.setup=setup}catch(e){}
// run fn as the RB player: his stick, his sprint, his ratings
function asRB(fn){const P=g.pl,q0=S.q,i0=inp,R0=window.RBIN,o0=window.rbOn;try{S.q=(S.mp.pt&&S.mp.pt.q)||q0;inp={x:RI.x||0,y:RI.y||0};window.RBIN={spr:RI.spr?1:0,cfp:0};window.rbOn=()=>true;return fn()}finally{S.q=q0;inp=i0;window.RBIN=R0;window.rbOn=o0}}
window.mpAsRB=asRB;
try{const _u=upd;upd=function(dt){if(g&&g.mpF)return mpFTick(dt);const P=g&&g.pl;if(!AUTH()||!P||P.done||!P.rb||!P.rb.me)return _u.apply(this,arguments);const q=P.qb,rb=P.rb;
 if(!live()){rb.me=0;rb.uc=0;return _u.apply(this,arguments)}   // link dropped mid-play: the back finishes this play on his own
 const stick=Math.hypot(RI.x||0,RI.y||0);const carry=P.car===rb,after=!carry&&(P.passed||P.air||(P.car&&P.car!==q)),route=after||(!carry&&!P.passed&&P.car===q&&P.call.t!=='run'&&(rb.uc||stick>.3));   // after the throw he still has his back (go get it, or block)
 if(route)rb.uc=1;
 // count his carries
 if(P.handed&&!P.mpCC&&P.car===rb){P.mpCC=1;const D=g.mpRb=g.mpRb||{};D.rc=(D.rc||0)+1}
 if(carry||route){const end=asRB(()=>rbMove(rb,dt));if(end)return}
 return _u.apply(this,arguments)};window.upd=upd}catch(e){}
// his moves arrive as messages and run as him
const MOVES={juke:'rbJuke',spin:'rbSpin',stiff:'rbStiff',truck:'rbTruck',dive:'rbDive',hurdle:'rbHurdle',call:'rbCall'};
mpOn('d.i',m=>{if(!AUTH())return;RI.x=+m.x||0;RI.y=+m.y||0;RI.spr=m.s?1:0;RI.t=Date.now()});
mpOn('d.m',m=>{if(!AUTH()||!g.pl||!MOVES[m.k])return;const f=window[MOVES[m.k]];if(typeof f!=='function')return;try{asRB(()=>f(m.a))}catch(e){console.warn('mp move',e)}
 if(m.k==='call'){g.pl.mpCall=performance.now();try{g.flash='🙋 '+String(S.mp.pt.name).split(' ')[0]+' is OPEN!';g.ft=1.6}catch(e){}}});
// his stat line, play by play
try{const _e=endPlay;endPlay=function(ye,tx,o){const P=g&&g.pl;if(!AUTH()||!P||P.done)return _e.apply(this,arguments);o=o||{};const c=P.car,mine=!!(c&&c===P.rb&&c.me),passed=!!P.passed,wasInt=!!(o&&o.int)||!!P.ir,tgt=!!(P.air&&P.air.tgt===P.rb)||!!P.mpTgt;
 const r=_e.apply(this,arguments);try{const out=g.out||{},gn=Math.round(Math.min(ye,100)-g.los),D=g.mpRb=g.mpRb||{};D.rbm=1;
  if(mine&&!wasInt){if(o.fum)D.fum=(D.fum||0)+1;if(!passed){D.ry=(D.ry||0)+gn;if(out.k==='td')D.rtd=(D.rtd||0)+1;D.lng=Math.max(D.lng||0,gn)}else{D.rec=(D.rec||0)+1;D.recy=(D.recy||0)+gn;if(out.k==='td')D.rectd=(D.rectd||0)+1;D.lngr=Math.max(D.lngr||0,gn)}}
  if(tgt)D.tgt=(D.tgt||0)+1;if(tgt&&o.inc&&o.drp)D.drp=(D.drp||0)+1}catch(e){console.warn('mp stats',e)}return r};window.endPlay=endPlay}catch(e){}
// a pass to him counts as a target
try{const _l=land;land=function(){const P=g&&g.pl;try{if(AUTH()&&P&&P.air&&P.air.tgt===P.rb)P.mpTgt=1}catch(e){}return _l.apply(this,arguments)};window.land=land}catch(e){}
// ---------------- snapshots: what the RB device sees ----------------
const R2=v=>Math.round((v||0)*100)/100;
const ents=P=>[P.qb,...P.ol,...P.dl,...P.wr,...P.lb,...P.db];
function dSnap(){const P=g.pl;const o={t:'d.s',gid:g.mpGid,ph:g.ph,s:g.s,clk:Math.round(g.clk),dn:g.dn,tg:g.tg,y:R2(g.y),los:R2(g.los),fd:R2(g.fd),to:g.to,msg:g.msg||'',fl:g.ft>0?g.flash:'',ft:R2(g.ft),tk:g.tk,stage:g.stage,sel:g.sel,sw:g.sw,ok:g.out&&g.out.k,title:g.title||'',pc:R2(g.pc),tz:(typeof TST!=='undefined'&&TST)?1:0};
 if(P&&P.qb&&P.ol){const E=ents(P);o.pid=P.pid||0;o.n=[1,P.ol.length,P.dl.length,P.wr.length,P.lb.length,P.db.length];o.rb=E.indexOf(P.rb);
  o.st=E.map(e=>[e.pos||'',e.num==null?'':e.num,e.nm||'',e.fn||'']);o.e=E.map(e=>[R2(e.x),R2(e.y),R2(e.vx),R2(e.vy),e.kd?1:0,R2(e.stun),R2(e.mv),e.mt||'',R2(e.kdr)]);
  o.car=E.indexOf(P.car);o.pa=P.passed?1:0;o.hd=P.handed?1:0;o.dn_=P.done?1:0;o.call=P.call;o.fy=P.fy;o.spk=P.spk?performance.now()-P.spk:null;o.wb=P.wb||null;o.uc=P.rb&&P.rb.uc?1:0;
  const a=P.air;if(a)o.a={x0:R2(a.x0),y0:R2(a.y0),lx:R2(a.lx),ly:R2(a.ly),t:R2(a.t),T:R2(a.T),hz:a.hz||1,tg:E.indexOf(a.tgt),t0:R2(a.t0)}}
 return o}
let lastSnap=0;
setInterval(()=>{try{if(AUTH()&&live()&&cv.style.display==='block'&&g&&g.st&&!g.mpEnd){const t=performance.now();if(t-lastSnap>=62){lastSnap=t;send(dSnap())}}}catch(e){}},20);
// end of game: his line goes to his device, then the world after the week
try{const _f=fin;fin=function(){if(g&&g.mpF){LRNEXT=1;try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}g.ph='ovr';try{save()}catch(e){}return hub()}if(!(AUTH()&&g)){return _f.apply(this,arguments)}g.mpEnd=1;const pkt={t:'d.ge',gid:g.mpGid,s:g.s,w:g.w,kind:g.kind,oi:g.oi,rb:g.mpRb||{rbm:1},q:{att:g.st.att||0,cmp:g.st.cmp||0,yds:g.st.yds||0,td:g.st.td||0,int:g.st.int||0,sk:g.st.sk||0}};
 const r=_f.apply(this,arguments);try{S.mp.wv=(S.mp.wv||1)+1;save()}catch(e){}const keep={...pkt};S.mp.outq=S.mp.outq||{};S.mp.outq[pkt.gid]=keep;try{save()}catch(e){}   // kept until his device says it has it
 pkt.W=mpWorldOf();pkt.wv=S.mp.wv;pkt.qb=myInfo();send(pkt);return r};window.fin=fin}catch(e){}
// his device was offline at the final whistle: his line waits on this device and goes out (with today's world) when he's back
function resend(){try{if(!amQB()||!live()||!S.mp.outq)return;Object.keys(S.mp.outq).sort((a,b)=>a-b).forEach(k=>{const p={...S.mp.outq[k],W:mpWorldOf(),wv:S.mp.wv,qb:myInfo()};send(p)})}catch(e){}}
mpOn('d.ack',m=>{if(!amQB()||m.gid==null||!S.mp.outq)return;if(S.mp.outq[m.gid]){delete S.mp.outq[m.gid];try{save()}catch(e){}}});
mpOn('hi',()=>setTimeout(resend,1500));mpOn('open',()=>setTimeout(resend,1500));
// ---------------- the game: RB device (follower) ----------------
const F={t0:0,last:null,gid:0};window.MPF=F;
mpOn('d.gs',m=>{if(!amRB())return;if(S.mp.done&&S.mp.done[m.gid])return;if(m.rj&&typeof g!=='undefined'&&g&&g.mpF&&g.mpGid===m.gid&&cv.style.display==='block'){g.flash='📶 Back on';g.ft=1.2;return}try{if(LR)lrExit()}catch(e){}try{ovHide()}catch(e){}window.__mpRBwait=0;F.gid=m.gid;if(m.wk!=null)S.wk=m.wk;
 try{startGame0(m.oi,m.kind)}catch(e){console.warn('mp follow start',e)}g.mpF=1;g.mpGid=m.gid;g.title=m.title||g.title;g.ph='pre';g.tk=0;g.paused=0;g.pl=null;
 try{cv.style.display=hud.style.display='block';ui.style.display='none'}catch(e){}try{const b=document.getElementById('pb');if(b)b.style.display='none'}catch(e){}
 g.flash=m.rj?'📶 You\'re back in the game with '+ptName()+'. Next play is yours.':'🏈 '+ptName()+' has the coin toss. You\'re the running back: get ready.';g.ft=4;if(m.rj){try{const t='📶 You\'re back in the game with '+ptName()+'. Next play is yours.';window.__mpRjMsg=t;let d=document.getElementById('mprj');if(!d){d=document.createElement('div');d.id='mprj';d.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:9998;background:#000c;color:#fff;font:16px system-ui;padding:8px 14px;border-radius:12px;pointer-events:none;max-width:86%;text-align:center';document.body.appendChild(d)}d.textContent=t;d.style.display='block';clearTimeout(d._t);d._t=setTimeout(()=>{d.style.display='none'},4500)}catch(e){}}});
function buildP(m){try{newDyn()}catch(e){}const N=m.n,E=m.st.map((s,i)=>({pos:s[0],num:s[1],nm:s[2],fn:s[3],x:m.e[i][0],y:m.e[i][1],vx:0,vy:0,wp:[]}));let k=0;const take=n=>{const a=E.slice(k,k+n);k+=n;return a};
 const P={pid:m.pid,t:0,air:null,car:null,done:false,passed:false,run:false,call:m.call||{t:'pass'},mpF:1};P.qb=take(1)[0];P.ol=take(N[1]);P.dl=take(N[2]);P.wr=take(N[3]);P.lb=take(N[4]);P.db=take(N[5]);P.rb=E[m.rb]||P.wr[4];P.rb.me=1;P.rb.fn=S.name;P.rb.nm=String(S.name).split(' ').lnPop().toUpperCase().slice(0,13);P.rb.num=S.num;
 P.def=[...P.dl,...P.db,...P.lb];P.E=E;return P}
mpOn('d.s',m=>{if(!amRB()||!g||!g.mpF||m.gid!==g.mpGid)return;F.last=m;F.t0=performance.now();
 ['ph','s','clk','dn','tg','y','los','fd','to','msg','tk','stage','sel','sw','title','pc'].forEach(k=>{if(m[k]!==undefined)g[k]=m[k]});if(m.fl&&m.fl!==g.flash){g.flash=m.fl;g.ft=Math.max(g.ft||0,m.ft||1.5)}else if(!m.fl&&m.ph==='pre'&&m.stage==='call'){g.flash=m.tz?'🪙 Coin toss…':'🏈 '+String(ptName()).split(' ')[0]+' is calling the play…';g.ft=.4}noCall();g.out=m.ok?{k:m.ok}:g.out;
 if(m.st&&(!g.pl||g.pl.pid!==m.pid))g.pl=buildP(m);const P=g.pl;if(!P||!m.e)return;const E=P.E;
 m.e.forEach((d,i)=>{const e=E[i];if(!e)return;e.tx=d[0];e.ty=d[1];e.vx=d[2];e.vy=d[3];e.kd=d[4];e.stun=d[5];e.mv=d[6];e.mt=d[7];e.kdr=d[8];if(e.x==null){e.x=d[0];e.y=d[1]}});
 P.car=m.car>=0?E[m.car]:null;P.passed=!!m.pa;P.handed=!!m.hd;P.done=!!m.dn_;P.call=m.call||P.call;P.fy=m.fy;P.wb=m.wb;P.spk=m.spk!=null?performance.now()-m.spk:null;P.rb.uc=m.uc;
 if(m.a){const a=m.a;P.air={...a,tgt:a.tg>=0?E[a.tg]:null}}else P.air=null});
// between snapshots: glide every player toward where the QB device has him (no jumps, no lag build-up)
window.mpFTick=function(dt){const P=g.pl;if(!P||!P.E)return;const age=(performance.now()-F.t0)/1000;P.t+=dt;
 P.E.forEach(e=>{if(e.tx==null)return;const px=e.tx+(e.vx||0)*Math.min(age,.15),py=e.ty+(e.vy||0)*Math.min(age,.15),k=Math.min(1,dt*14);if(Math.hypot(px-e.x,py-e.y)>6){e.x=px;e.y=py}else{e.x+=(px-e.x)*k;e.y+=(py-e.y)*k}});
 if(P.air)P.air.t=Math.min(P.air.T,P.air.t+dt)};
// nothing on the RB device decides anything in a Duo game
['kTick','knTick','fumTick','wTick','preTick','after','wNext','tossTick'].forEach(n=>{try{const f=window[n];if(typeof f!=='function')return;const w=function(){if(typeof g!=='undefined'&&g&&g.mpF)return;return f.apply(this,arguments)};window[n]=w;try{eval(n+'=w')}catch(e){}}catch(e){}});
// the QB calls the plays: his play-call menu never shows on the RB device (it would cover your stick); you see who is calling it instead
const noCall=()=>{try{const o=document.getElementById('ov');if(o&&o.style.display!=='none'&&o.querySelector('.plays'))ovHide();const b=document.getElementById('pb');if(b)b.style.display='none'}catch(e){}};
try{const _pu=pui;pui=function(){const r=_pu.apply(this,arguments);try{if(g&&g.mpF)noCall()}catch(e){}return r};window.pui=pui}catch(e){}
// your controls go to the QB device
let sentAt=0,lastI='';
setInterval(()=>{try{if(!(amRB()&&g&&g.mpF&&live()))return;const s=(kb&&(kb.x||kb.y))?kb:(joy||{x:0,y:0});const x=Math.round((s.x||0)*100)/100,y=Math.round((s.y||0)*100)/100,sp=window.RBIN&&RBIN.spr?1:0,k=x+','+y+','+sp,t=performance.now();
 if(k!==lastI||t-sentAt>120){lastI=k;sentAt=t;send({t:'d.i',x,y,s:sp})}}catch(e){}},33);
Object.entries(MOVES).forEach(([k,n])=>{try{const f=window[n];if(typeof f!=='function')return;window[n]=function(a){if(typeof g!=='undefined'&&g&&g.mpF){send({t:'d.m',k,a});if(k==='call'&&g.pl)g.pl.cfp=1;return}return f.apply(this,arguments)}}catch(e){}});
// the final whistle: record HIS line through the normal end of game, then take the world after the week
mpOn('d.ge',m=>{if(!amRB())return;S.mp.done=S.mp.done||{};if(S.mp.done[m.gid]){if(m.W&&m.qb&&(m.wv||0)>(S.mp.wv||0))applyWorld(m.W,m.qb,m.wv);send({t:'d.ack',wv:m.wv,gid:m.gid});return}
 // his own end of game: the normal results screen grades HIS line and adds it to HIS season (stats, grade, points, cash), exactly
 // like a single-player RB game; the week itself (every score in the league, the standings, the calendar) comes from the QB device
 try{if(!g||!g.mpF||g.mpGid!==m.gid){try{startGame0(m.oi,m.kind)}catch(e){}g.mpF=1;g.mpGid=m.gid}try{if(LR)lrExit()}catch(e){}
  g.s=m.s;g.w=m.w;g.st={...Z(),...(m.rb||{}),rbm:1};g.qst=m.q;window._rbLast=null;g.mpEnd=1;g.pl=null;
  try{cv.style.display=hud.style.display='none'}catch(e){}try{endGame()}catch(e){console.warn('mp follow end',e)}}catch(e){console.warn('mp follow fin',e)}
 S.mp.done[m.gid]=1;if(m.W&&m.qb&&(m.wv||0)>=(S.mp.wv||0))applyWorld(m.W,m.qb,m.wv);try{save()}catch(e){}send({t:'d.ack',wv:m.wv,gid:m.gid})});
// the partner's look on the field
try{const _sl=window.slLook;if(typeof _sl==='function')window.slLook=function(o){try{const pt=S&&S.mp&&S.mp.pt;if(pt&&pt.ap&&o&&o.n===pt.name)return pt.ap}catch(e){}return _sl.apply(this,arguments)}}catch(e){}

// ---------------- MID-GAME REJOIN (2026-12-06) ----------------
// If the RB's phone drops (bad signal, app closed, phone died) the QB's game keeps going (his back plays on his own meanwhile, nobody waits).
// The moment the link is back, the QB's phone sends the game again: the RB's phone is pulled straight back onto the field, into the same
// game, and the very next play the back is his again. His line for the game is counted on the QB's phone the whole time.
const rejoin=()=>{try{if(!amQB()||!live()||typeof g==='undefined'||!g||!g.mpA||g.mpEnd||cv.style.display!=='block')return;send({t:'d.gs',oi:g.oi,kind:g.kind,gid:g.mpGid,wk:S.wk,stage:S.stage||'hs',title:g.title||'',rj:1})}catch(e){}};
mpOn('open',()=>setTimeout(rejoin,900));mpOn('hi',()=>setTimeout(rejoin,1100));
// ---------------- THE OFFSEASON, TOGETHER (2026-12-06) ----------------
// One team means one calendar through the offseason too: bowl / playoffs, awards, the new season, the new schedule. The QB's phone is the
// team, so whenever its calendar moves on (a new week, a new season, a new stage) it sends the team again; the RB's phone takes it (keeping
// everything personal: his ratings, training, money, contract, house). Before any game starts, the QB's phone makes sure the RB's phone has
// the current team (so the opponent and the schedule are the same on both).
const calK=()=>[S.stage||'hs',S.yr||0,S.cy||0,S.py||0,S.wk||0,(S.T&&S.T[0]&&S.T[0].n)||''].join('|');
mpOn('d.ack',m=>{if(amQB()&&m.wv)S.mp.ackWv=Math.max(S.mp.ackWv||0,m.wv)});
mpOn('d.info',m=>{if(amQB()&&m.info&&m.wv!=null&&S.mp.linked)S.mp.ackWv=m.wv});
const push=()=>{try{if(!amQB()||!live()||!S.mp.linked||!S.mp.pt||!linkable(S.mp.pt))return false;send({t:'d.world',W:mpWorldOf(),wv:S.mp.wv,qb:myInfo()});return true}catch(e){return false}};
try{const _hb2=hub;hub=function(){const r=_hb2.apply(this,arguments);try{if(amQB()&&S.mp.linked&&!(typeof g!=='undefined'&&g&&g.mpA&&!g.mpEnd&&cv.style.display==='block')){const k=calK();if(S.mp.calK&&S.mp.calK!==k){S.mp.wv=(S.mp.wv||1)+1;S.mp.calK=k;try{save()}catch(e){}push()}else if(!S.mp.calK){S.mp.calK=k}}}catch(e){}return r};window.hub=hub}catch(e){}
try{const _sg2=startGame0;startGame0=function(){try{if(amQB()&&live()&&S.mp.linked&&(S.mp.ackWv||0)<(S.mp.wv||0))push()}catch(e){}return _sg2.apply(this,arguments)};window.startGame0=startGame0}catch(e){}
window.mpCalK=calK;

// ---------------- THE QB'S PHONE DROPS MID-GAME (2026-12-06) ----------------
// The game runs on the QB's phone. If that phone drops, the RB's phone says so right away and keeps waiting. After 20 seconds it also
// offers a way off the field: "Back to the hub" (the game still finishes on the QB's phone and his line arrives when they reconnect).
// If the QB's phone comes back but that game is gone (the app was closed mid-game), the RB's phone is told and leaves the field: nothing
// from that game is counted on either phone.
const qbGame=()=>{try{return typeof g!=='undefined'&&g&&g.mpA&&!g.mpEnd&&g.ph!=='ovr'?g.mpGid:null}catch(e){return null}};
const nog=()=>{try{if(!amQB()||!live())return;const gid=qbGame();if(gid==null)send({t:'d.nog',sv:S.gsave?1:0})}catch(e){}};
mpOn('open',()=>setTimeout(nog,1000));mpOn('hi',()=>setTimeout(nog,1200));
const onField=()=>{try{return amRB()&&typeof g!=='undefined'&&g&&g.mpF&&!g.mpEnd&&cv.style.display==='block'}catch(e){return false}};
const lostEl=()=>document.getElementById('mplost');
const lostHide=()=>{const e=lostEl();if(e)e.remove()};
window.mpLeaveField=function(msg){try{lostHide();clearTimeout(L.t);g.mpEnd=1;g.ph='ovr';LRNEXT=1;try{cv.style.display=hud.style.display='none';ovHide()}catch(e){}g=null;if(msg)HM=msg;try{save()}catch(e){}hub();if(msg)window.mpBanner(msg)}catch(e){console.warn('mp leave field',e)}};
window.mpBanner=function(msg){try{window.__mpLeftMsg=msg;let d=document.getElementById('mpleft');if(d)d.remove();d=document.createElement('div');d.id='mpleft';d.style.cssText='position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:99999;background:rgba(10,14,24,.95);color:#fff;border:1px solid #f5a623;border-radius:12px;padding:12px 14px;font:14px/1.35 system-ui,sans-serif';d.textContent=msg;d.onclick=()=>d.remove();document.body.appendChild(d);setTimeout(()=>{try{d.remove()}catch(e){}},9000)}catch(e){}};
const L={t:0};
const lostShow=()=>{if(!onField()||MPN.st==='on'||lostEl())return;const nm=String(ptName()).split(' ')[0];const d=document.createElement('div');d.id='mplost';
 d.style.cssText='position:fixed;left:12px;right:12px;bottom:18%;z-index:99999;background:rgba(10,14,24,.94);color:#fff;border:1px solid #f5a623;border-radius:14px;padding:14px;font:15px/1.35 system-ui,sans-serif;text-align:center';
 d.innerHTML='<div style="font-weight:700;margin-bottom:6px">📶 '+nm+'\'s phone dropped</div><div style="opacity:.85;margin-bottom:10px">The game is running on '+nm+'\'s phone. You\'ll be pulled straight back in when they reconnect. If you leave, the game still finishes on their phone and your stats arrive when you\'re both online.</div><button id="mplostw" style="margin:4px;padding:10px 16px;border-radius:10px;border:0;background:#2b3448;color:#fff;font-weight:700">Keep waiting</button><button id="mplostl" style="margin:4px;padding:10px 16px;border-radius:10px;border:0;background:#f5a623;color:#111;font-weight:700">Back to the hub</button>';
 document.body.appendChild(d);d.querySelector('#mplostw').onclick=()=>{lostHide();clearTimeout(L.t);L.t=setTimeout(lostShow,20000)};d.querySelector('#mplostl').onclick=()=>mpLeaveField('📶 You left the game while '+nm+'\'s phone was offline. It finishes on their phone; your stats arrive when you\'re both online.')};
mpOn('status',()=>{try{if(!onField()){lostHide();return}if(MPN.st!=='on'){if(!L.t&&!lostEl())L.t=setTimeout(()=>{L.t=0;lostShow()},20000)}else{clearTimeout(L.t);L.t=0;lostHide()}}catch(e){}});
mpOn('d.nog',m=>{try{if(!onField())return;const nm=String(ptName()).split(' ')[0];mpLeaveField(m&&m.sv?'📶 '+nm+'\'s app closed during your game. The game is saved on '+nm+'\'s phone: when they tap Resume game, you\'ll be pulled right back in where it stopped.':'📶 '+nm+'\'s app closed during your game, so that game didn\'t finish. Nothing from it counts. You\'ll play the next one together.')}catch(e){}});
window.__mpLostShow=lostShow;

// ---------------- A FINISHED DUO GAME NEVER COMES BACK AS "GAME RESUMED" (2026-12-06) ----------------
// The mid-game snapshot (for "Resume game" after the app closes) must never be taken of a Duo game that is already over, and the RB's
// phone never keeps one at all (the game lives on the QB's phone; his phone is pulled back in by the QB's phone instead).
try{const _gs=gsnap;gsnap=function(){try{if(typeof g!=='undefined'&&g&&(g.mpEnd||g.mpF))return}catch(e){}return _gs.apply(this,arguments)};window.gsnap=gsnap}catch(e){}
try{const _f2=fin;fin=function(){const duoQB=(()=>{try{return AUTH()&&g&&g.mpA}catch(e){return false}})();const r=_f2.apply(this,arguments);if(duoQB){try{S.gsave=null;save()}catch(e){}}return r};window.fin=fin}catch(e){}
try{const _eg=endGame;endGame=function(){const r=_eg.apply(this,arguments);try{if(typeof g!=='undefined'&&g&&(g.mpA||g.mpF)&&S){S.gsave=null;save()}}catch(e){}return r};window.endGame=endGame}catch(e){}
})();
