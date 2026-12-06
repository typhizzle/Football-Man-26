// ===== 🏠👥 HAVE YOUR TEAMMATE OVER (Tyler 2026-12-05) =====
// "Should be able to invite whatever co-op player is in the league to your house"
// In a multiplayer career, walking around your place shows "👥 Invite <name> over". Your friend's phone gets the invitation; if they say
// yes, their screen opens YOUR place (your house, your stuff, your family / girlfriend / dog as they are) and you both walk around it at
// the same time, each seeing the other move. Either of you can leave; when the host leaves, the guest heads home.
// Their own career is never touched by a visit: the guest's device shows your place from a copy, never saves while visiting, and puts
// their own career back the moment the visit ends (leaving, the host leaving, the link dropping, or a game starting).
(()=>{
let VISIT=null,HOST=null,RM=null,RT=null,lastTx=0;   // VISIT: I'm the guest {real,who}; HOST: I'm hosting {who}; RM: the other person's model
window.mpVisit=()=>VISIT;window.mpHosting=()=>HOST;
const live=()=>{try{return MPN&&MPN.st==='on'&&S&&S.mp&&MPN.sid===S.mp.sid}catch(e){return false}};
const inMP=()=>{try{return !!(S&&S.mp&&S.mp.sid&&(!S.mp.started||S.mp.started))}catch(e){return false}};
const send=o=>{try{return mpSend(o)}catch(e){return false}};
const first=n=>String(n||'').split(' ')[0]||'your teammate';
// who the other player is (Duo keeps it in S.mp.pt; every mode has it in the lobby record)
const partner=()=>{try{if(S.mp.pt&&S.mp.pt.name)return S.mp.pt.name}catch(e){}try{const l=mpL();if(l){const o=MPN.role==='host'?l.guest:l.host;return (o&&o.pl&&o.pl.name)||(o&&o.name)||''}}catch(e){}
 try{const r=JSON.parse(localStorage.getItem('fm_mp')||'{}')[S.mp.sid];const l=r&&r.L;if(l){const o=r.role==='host'?l.guest:l.host;return (o&&o.pl&&o.pl.name)||(o&&o.name)||''}}catch(e){}return ''};
window.mpPartnerName=partner;
const me=()=>({name:S.name,ap:JSON.parse(JSON.stringify(S.ap||{})),num:S.num});
const say=t=>{const e=document.getElementById('lrh');if(e)e.innerHTML=t};
// ---------- what the guest needs to see the host's place ----------
const HK=['hz','hzi','hzo','fam','gf','dogMine','tro','aw','stage','dogs'];
const snapHouse=()=>{const H={};HK.forEach(k=>{if(S[k]!==undefined)H[k]=JSON.parse(JSON.stringify(S[k]))});return H};
// ---------- the other person in the house ----------
function addRM(who){dropRM();try{if(!LR||!PL)return;const m=mk3({...DJ(),c1:'#34495e',c2:'#ffffff'},1.2,0,{nm:'',num:''},who.ap||AP(),1);m.position.set(LR.p.x+1.5,0,LR.p.z);PL.add(m);
  try{const b=bnr(first(who.name),'#ffffff');b.position.set(0,2.55,0);b.scale.set(1.9,.24,1);m.add(b)}catch(e){}
  RM=m;RT={x:m.position.x,z:m.position.z,ry:0};m.__who=who.name}catch(e){console.warn('visit model',e)}}
function dropRM(){try{if(RM&&RM.parent)RM.parent.remove(RM)}catch(e){}RM=null;RT=null}
// ---------- the guest's side ----------
function endVisit(why){if(!VISIT)return;const v=VISIT;VISIT=null;dropRM();S=v.real;window.__mpVisitEnd=(window.__mpVisitEnd||0)+1;if(why)HM=why;try{send({t:'h.bye',g:1})}catch(e){}}
window.mpEndVisit=endVisit;
function startVisit(H,who){if(VISIT||!S)return;try{if(LR){const was=VISIT;LR=null;const w=$('#lrw');if(w){w.style.display='none';w.innerHTML=''}}}catch(e){}
 const real=S,copy=JSON.parse(JSON.stringify(S));HK.forEach(k=>{if(H[k]!==undefined)copy[k]=H[k];else delete copy[k]});
 // the guest's own phone guests / dates don't show up at someone else's house
 copy.ph={...(copy.ph||{}),c:[]};copy.dogMine=H.dogMine;copy.hwk={};
 VISIT={real,who};S=copy;
 try{homeWalk()}catch(e){console.warn('visit walk',e);endVisit();return hub()}
 try{const e=document.querySelector('#lrw .top button');if(e)e.textContent='Head home'}catch(e){}
 say('🏠 '+first(who.name)+'\'s place. Walk around; '+first(who.name)+' is here too.');
 addRM(who)}
// never save someone else's house into your career
try{const _sv=save;save=function(){if(VISIT)return;return _sv.apply(this,arguments)};window.save=save}catch(e){}
// you can look, not use: their stuff is theirs
try{const _a=hmAct;hmAct=function(o){if(VISIT&&o&&o.k!=='hdoor'){say('🙂 You\'re a guest at '+first(VISIT.who.name)+'\'s place. Look around, hang out; it\'s their stuff.');return}return _a.apply(this,arguments)};window.hmAct=hmAct}catch(e){}
// leaving (Leave / front door): put your own career back and go to your menu
try{const _x=hmExit;hmExit=function(skip){if(VISIT){const n=first(VISIT.who.name);endVisit();try{_x.call(this,1)}catch(e){}HM='🏠 You headed home from '+n+'\'s place.';return hub()}
 if(HOST){try{send({t:'h.bye',h:1})}catch(e){}HOST=null;dropRM()}return _x.apply(this,arguments)};window.hmExit=hmExit}catch(e){}
try{const _l=lrExit;lrExit=function(){if(VISIT)endVisit();if(HOST){try{send({t:'h.bye',h:1})}catch(e){}HOST=null;dropRM()}return _l.apply(this,arguments)};window.lrExit=lrExit}catch(e){}
// a game starting (Duo) or any new screen that rebuilds the field ends the visit first
['startGame0','play','menu','menuMain'].forEach(f=>{try{const o=window[f];if(typeof o!=='function')return;const w_=function(){if(VISIT){endVisit();try{const w=$('#lrw');if(w){w.style.display='none';w.innerHTML=''}LR=null}catch(e){}}return o.apply(this,arguments)};window[f]=w_;try{eval(f+'=w_')}catch(e){}}catch(e){}});
// ---------- the host's side: the invite button ----------
window.mpHouseInvite=function(){const n=partner();if(!n)return say('No teammate in this career yet.');
 if(!live())return say('📵 '+first(n)+' isn\'t connected right now. They need Football Man open (👥 Multiplayer → Continue).');
 if(HOST&&RM)return say(first(n)+' is already here.');
 HOST={who:{name:n},pend:1};send({t:'h.inv',who:me()});say('📨 Invited '+first(n)+' over. Waiting for them to answer…')};
try{const _hw=homeWalk;homeWalk=function(){const r=_hw.apply(this,arguments);try{if(!VISIT&&inMP()&&LR&&LR.home){const n=partner();const top=document.querySelector('#lrw .top');if(n&&top&&!document.getElementById('hvinvb')){const b=document.createElement('button');b.id='hvinvb';b.textContent='👥 Invite '+first(n);b.onclick=()=>mpHouseInvite();top.insertBefore(b,top.children[1]||null)}}}catch(e){}return r};window.homeWalk=homeWalk}catch(e){}
// ---------- messages ----------
const prompt_=(who)=>{const old=document.getElementById('hvinv');if(old)old.remove();const d=document.createElement('div');d.id='hvinv';
 d.style.cssText='position:fixed;left:12px;right:12px;top:30%;z-index:10001;background:#fff;color:#000;border:4px solid #000;border-radius:14px;padding:14px;font:20px VT323,monospace;text-align:center;box-shadow:0 6px 0 #000';
 d.innerHTML='🏠 <b>'+esc(who.name)+'</b> invited you over to their place.<div class=row style="gap:8px;margin-top:10px"><button id=hvyes>✅ Go over</button><button class=g id=hvno>Not now</button></div>';
 document.body.appendChild(d);
 $('#hvyes').onclick=()=>{d.remove();send({t:'h.yes',who:me()});window.__hvWait=1};
 $('#hvno').onclick=()=>{d.remove();send({t:'h.no'})}};
mpOn('h.inv',m=>{if(!m.who)return;let busy=false;try{busy=(typeof cv!=='undefined'&&cv.style.display==='block')||!!VISIT}catch(e){}if(busy)return send({t:'h.busy'});prompt_(m.who)});
mpOn('h.yes',m=>{if(!HOST)return;if(!(LR&&LR.home)||VISIT){HOST=null;return send({t:'h.gone'})}HOST.who=m.who||HOST.who;HOST.pend=0;send({t:'h.house',H:snapHouse(),who:me(),p:{x:LR.p.x,z:LR.p.z}});addRM(HOST.who);say('🏠 '+first(HOST.who.name)+' came over.')});
mpOn('h.no',()=>{if(!HOST)return;const n=first(HOST.who.name);HOST=null;say(n+' can\'t come over right now.')});
mpOn('h.busy',()=>{if(!HOST)return;const n=first(HOST.who.name);HOST=null;say(n+' is busy (in a game). Try again later.')});
mpOn('h.gone',()=>{window.__hvWait=0;HM='They had already left home.';try{hub()}catch(e){}});
mpOn('h.house',m=>{window.__hvWait=0;if(!m.H||!m.who)return;startVisit(m.H,m.who);if(RT&&m.p){RT.x=m.p.x;RT.z=m.p.z;if(RM)RM.position.set(m.p.x,0,m.p.z)}});
mpOn('h.p',m=>{if(!RT)return;RT.x=+m.x||0;RT.z=+m.z||0;RT.ry=+m.ry||0});
mpOn('h.bye',m=>{if(m.h&&VISIT){const n=first(VISIT.who.name);endVisit();try{const w=$('#lrw');if(w){w.style.display='none';w.innerHTML=''}LR=null;FLD.visible=EZ.visible=true}catch(e){}HM='🏠 '+n+' left, so you headed home.';try{hub()}catch(e){}return}
 if(m.g&&HOST){const n=first(HOST.who.name);HOST=null;dropRM();say('👋 '+n+' headed home.')}});
mpOn('status',()=>{if(MPN.st==='on')return;if(VISIT){const n=first(VISIT.who.name);endVisit();try{const w=$('#lrw');if(w){w.style.display='none';w.innerHTML=''}LR=null;FLD.visible=EZ.visible=true}catch(e){}HM='📵 Lost the connection to '+n+'\'s phone, so you headed home.';try{hub()}catch(e){}}
 else if(HOST){HOST=null;dropRM();say('📵 Lost the connection.')}});
// ---------- moving together ----------
try{const _t=lrTick;lrTick=function(dt){const r=_t.apply(this,arguments);try{if((VISIT||HOST)&&LR&&LR.p){const now=performance.now();if(now-lastTx>120&&live()){lastTx=now;send({t:'h.p',x:+LR.p.x.toFixed(2),z:+LR.p.z.toFixed(2),ry:+(LR.p.ry||0).toFixed(2)})}
  if(RM&&RT){const m=RM,dx=RT.x-m.position.x,dz=RT.z-m.position.z,d=Math.hypot(dx,dz),k=Math.min(1,dt*8);m.position.x+=dx*k;m.position.z+=dz*k;const mov=d>.04,t=now/1000,sw=Math.sin(t*12);
   m.position.y=mov?Math.abs(sw)*.08:0;let a=RT.ry-m.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));m.rotation.y+=a*Math.min(1,dt*10);
   if(m.L&&m.A){m.L[0].rotation.x=mov?sw*.9:0;m.L[1].rotation.x=mov?-sw*.9:0;m.A[0].rotation.x=mov?-sw*.7:0;m.A[1].rotation.x=mov?sw*.7:0}}}}catch(e){}return r};window.lrTick=lrTick}catch(e){}
})();
