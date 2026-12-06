// ===== 🏠👥 HAVE YOUR TEAMMATE OVER (Tyler 2026-12-05) =====
// "Should be able to invite whatever co-op player is in the league to your house"
// In a multiplayer career, walking around your place shows "👥 Invite <name> over". Your friend's phone gets the invitation; if they say
// yes, their screen opens YOUR place (your house, your stuff, your family / girlfriend / dog as they are) and you both walk around it at
// the same time, each seeing the other move. Either of you can leave; when the host leaves, the guest heads home.
// Guests can use anything in the house (Tyler 2026-12-06: "Allow the guests to use whatever in the house, including weed, put a little caption
// towards the bottom whenever they use one of your items ... so he knows his stuff is going away"): what they USE up (weed, joints, rillos)
// comes off the host's own save; what it DOES (happiness, the high, a training point) goes to the guest's own career. The host sees a caption.
// No invites while your teammate is in a game (Tyler 2026-12-06): the button says so and can't be tapped.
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
const INV=['wd','wcb','gear','ever'];
const snapHouse=()=>{const H={};HK.forEach(k=>{if(S[k]!==undefined)H[k]=JSON.parse(JSON.stringify(S[k]))});try{if(S.cr){H.cr={};INV.forEach(k=>{if(S.cr[k]!==undefined)H.cr[k]=JSON.parse(JSON.stringify(S.cr[k]))})}}catch(e){}return H};
// ---------- the other person in the house ----------
function addRM(who){dropRM();try{if(!LR||!PL)return;const m=mk3({...DJ(),c1:'#34495e',c2:'#ffffff'},1.2,0,{nm:'',num:''},who.ap||AP(),1);m.position.set(LR.p.x+1.5,0,LR.p.z);PL.add(m);
  try{const b=bnr(first(who.name),'#ffffff');b.position.set(0,2.55,0);b.scale.set(1.9,.24,1);m.add(b)}catch(e){}
  RM=m;RT={x:m.position.x,z:m.position.z,ry:0};m.__who=who.name}catch(e){console.warn('visit model',e)}}
function dropRM(){try{if(RM&&RM.parent)RM.parent.remove(RM)}catch(e){}RM=null;RT=null}
// ---------- the guest's side ----------
function endVisit(why){if(!VISIT)return;try{sync()}catch(e){}const v=VISIT;VISIT=null;dropRM();S=v.real;window.__mpVisitEnd=(window.__mpVisitEnd||0)+1;if(why)HM=why;try{send({t:'h.bye',g:1})}catch(e){}}
window.mpEndVisit=endVisit;
function startVisit(H,who){if(VISIT||!S)return;try{if(LR){const was=VISIT;LR=null;const w=$('#lrw');if(w){w.style.display='none';w.innerHTML=''}}}catch(e){}
 const real=S,copy=JSON.parse(JSON.stringify(S));HK.forEach(k=>{if(H[k]!==undefined)copy[k]=H[k];else delete copy[k]});
 // the guest's own phone guests / dates don't show up at someone else's house
 copy.ph={...(copy.ph||{}),c:[]};copy.dogMine=H.dogMine;
 copy.cr={...(copy.cr||{}),wd:[0,0,0,0,0,0],wcb:[0,0,0,0,0,0],gear:{own:{}},pkg:[],ord:[]};if(H.cr)INV.forEach(k=>{if(H.cr[k]!==undefined)copy.cr[k]=JSON.parse(JSON.stringify(H.cr[k]))});
 VISIT={real,who,base:null};S=copy;VISIT.base=baseOf(copy);
 try{homeWalk()}catch(e){console.warn('visit walk',e);endVisit();return hub()}
 try{const e=document.querySelector('#lrw .top button');if(e)e.textContent='Head home'}catch(e){}
 say('🏠 '+first(who.name)+'\'s place. Walk around; '+first(who.name)+' is here too.');
 addRM(who)}
// never save someone else's house into your career
let _sv0=null;try{const _sv=save;_sv0=_sv;save=function(){if(VISIT)return;return _sv.apply(this,arguments)};window.save=save}catch(e){}
// ---------- what a guest does at your place ----------
// personal keys: everything small that isn't the house itself (happiness, points, weekly limits, the crime/high state...)
const NOTMINE=new Set([...HK,'ph','mp','ro','T','col','pro','sch','csch','psch','cr']);
const baseOf=c=>{const b={k:{},wd:(c.cr&&c.cr.wd||[]).slice(),gear:JSON.parse(JSON.stringify((c.cr&&c.cr.gear)||{})),cr:{}};for(const k in c){if(NOTMINE.has(k))continue;let j;try{j=JSON.stringify(c[k])}catch(e){continue}if(j&&j.length<30000)b.k[k]=j}
 for(const k in (c.cr||{})){if(INV.includes(k)||k==='pkg'||k==='ord')continue;try{b.cr[k]=JSON.stringify(c.cr[k])}catch(e){}}return b};
function sync(){if(!VISIT||!VISIT.base)return;const c=S,r=VISIT.real,b=VISIT.base;let ch=0;
 for(const k in c){if(NOTMINE.has(k))continue;let j;try{j=JSON.stringify(c[k])}catch(e){continue}if(!j||j.length>=30000)continue;if(b.k[k]!==j){r[k]=JSON.parse(j);b.k[k]=j;ch=1}}
 if(c.cr){r.cr=r.cr||{};for(const k in c.cr){if(INV.includes(k)||k==='pkg'||k==='ord')continue;let j;try{j=JSON.stringify(c.cr[k])}catch(e){continue}if(b.cr[k]!==j){r.cr[k]=JSON.parse(j);b.cr[k]=j;ch=1}}
  // what came off the host's table
  const d={wd:{},gear:{}};let any=0;(c.cr.wd||[]).forEach((v,q)=>{const x=+((b.wd[q]||0)-(v||0)).toFixed(2);if(x>0){d.wd[q]=x;any=1}});
  const G=c.cr.gear||{};for(const k in G){if(k==='own')continue;const x=(b.gear[k]||0)-(G[k]||0);if(x>0){d.gear[k]=x;any=1}}
  if(any){b.wd=(c.cr.wd||[]).slice();b.gear=JSON.parse(JSON.stringify(G));send({t:'h.use',d,who:S.name})}}
 if(ch){const cur=S;try{S=r;_sv0&&_sv0()}catch(e){}finally{S=cur}}}
window.mpVisitSync=sync;
setInterval(()=>{try{if(VISIT)sync()}catch(e){}},500);
// tell the host what you used (a caption on his screen)
const useMsg=t=>{if(VISIT)send({t:'h.use',what:t,who:S.name})};
[['hmNap','took a nap in your bed'],['hmPlay','played on your gaming setup'],['hmLift','worked out in your home gym'],['hmEat','ate from your kitchen'],['hmSwim','swam in your pool'],['hmPet','pet your dog']].forEach(([f,t])=>{try{const o=window[f];if(typeof o!=='function')return;const w_=function(){const r_=o.apply(this,arguments);try{useMsg(t)}catch(e){}return r_};window[f]=w_;eval(f+'=w_')}catch(e){}});
// the host's caption
const cap=t=>{let d=document.getElementById('hvcap');if(!d){d=document.createElement('div');d.id='hvcap';d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(64px + env(safe-area-inset-bottom));z-index:10000;max-width:86%;background:#000c;color:#fff;font:15px system-ui;padding:6px 12px;border-radius:12px;text-align:center;pointer-events:none';document.body.appendChild(d)}
 d.textContent=t;d.style.display='block';clearTimeout(d._t);d._t=setTimeout(()=>{d.style.display='none'},5000);window.__hvCap=(window.__hvCap||[]).concat([t]).slice(-10)};
window.mpHvCap=cap;
// you can look, not use: their stuff is theirs
try{const _a=hmAct;hmAct=function(o){if(VISIT&&o){const n=first(VISIT.who.name);
  if(o.k==='hbed')return hmNap();
  if(o.k==='htv'){useMsg('watched GSPN on your TV');return say('📺 You watch some GSPN at '+n+'\'s.')}
  if(o.k==='hgf')return say('👋 '+esc(String(o.n||'').split(' ')[0])+': "Hey! Make yourself at home."');
  if(o.k==='hpkg')return say('📦 That package is '+n+'\'s.');
  if(o.k==='htr')return say('🏆 '+n+'\'s trophy shelf: '+(()=>{try{return troList().length}catch(e){return 0}})()+' trophies.');
  if(o.k==='hweed'){const r_=_a.apply(this,arguments);try{useMsg('is at your weed table');document.querySelectorAll('#ov button').forEach(b=>{if(/Stash/.test(b.textContent))b.remove()})}catch(e){}return r_}}
 return _a.apply(this,arguments)};window.hmAct=hmAct}catch(e){}
// leaving (Leave / front door): put your own career back and go to your menu
try{const _x=hmExit;hmExit=function(skip){if(VISIT){const n=first(VISIT.who.name);endVisit();try{_x.call(this,1)}catch(e){}HM='🏠 You headed home from '+n+'\'s place.';return hub()}
 if(HOST){try{send({t:'h.bye',h:1})}catch(e){}HOST=null;dropRM()}return _x.apply(this,arguments)};window.hmExit=hmExit}catch(e){}
try{const _l=lrExit;lrExit=function(){if(VISIT)endVisit();if(HOST){try{send({t:'h.bye',h:1})}catch(e){}HOST=null;dropRM()}return _l.apply(this,arguments)};window.lrExit=lrExit}catch(e){}
// a game starting (Duo) or any new screen that rebuilds the field ends the visit first
['startGame0','play','menu','menuMain'].forEach(f=>{try{const o=window[f];if(typeof o!=='function')return;const w_=function(){if(VISIT){endVisit();try{const w=$('#lrw');if(w){w.style.display='none';w.innerHTML=''}LR=null}catch(e){}}return o.apply(this,arguments)};window[f]=w_;try{eval(f+'=w_')}catch(e){}}catch(e){}});
// ---------- the host's side: the invite button ----------
// whether your teammate is in a game right now (each phone tells the other when it starts / stops playing)
let PG=0,myG=-1;window.mpPartnerInGame=()=>!!PG;
setInterval(()=>{try{if(!S||!S.mp||!live())return;const now=(typeof cv!=='undefined'&&cv.style.display==='block'&&!!(typeof g!=='undefined'&&g&&g.st))?1:0;if(now!==myG){myG=now;send({t:'h.st',g:now})}
  const b=document.getElementById('hvinvb');if(b){const n=partner();b.disabled=!!PG;b.textContent=PG?'🏈 '+first(n)+' is in a game':'👥 Invite '+first(n);b.style.opacity=PG?.6:1}}catch(e){}},700);
mpOn('h.st',m=>{PG=m.g?1:0});mpOn('open',()=>{myG=-1});mpOn('status',()=>{if(MPN.st!=='on'){PG=0;myG=-1}});
window.mpHouseInvite=function(){const n=partner();if(!n)return say('No teammate in this career yet.');
 if(PG)return say('🏈 '+first(n)+' is in a game right now. Invite them when it\'s over.');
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
mpOn('h.busy',()=>{PG=1;if(!HOST)return;const n=first(HOST.who.name);HOST=null;say('🏈 '+n+' is in a game right now. Invite them when it\'s over.')});
// the guest used your stuff: it comes off your table, and you see it
mpOn('h.use',m=>{if(!HOST)return;const who=first(m.who||HOST.who.name);
 if(m.what)return cap('👀 '+who+' '+m.what);
 const d=m.d||{},L=[];try{const c=crEns();for(const q in (d.wd||{})){const x=Math.min(+d.wd[q]||0,c.wd[q]||0);if(x>0){c.wd[q]=+((c.wd[q]||0)-x).toFixed(2);L.push(x+'g of your '+crName(+q))}}
  for(const k in (d.gear||{})){const x=Math.min(+d.gear[k]||0,c.gear[k]||0);if(x>0){c.gear[k]-=x;L.push(x+' '+((CRG[k]&&CRG[k].n)||k).toLowerCase()+(x>1?'s':''))}}save();try{crHomeAdd()}catch(e){}}catch(e){console.warn('h.use',e)}
 if(L.length)cap('🌿 '+who+' smoked '+L.join(' + '))});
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
