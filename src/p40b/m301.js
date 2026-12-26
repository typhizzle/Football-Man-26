// ===== 👥 MULTIPLAYER CAREERS · PART 1: CONNECTION, INVITES, LOBBY, YOUR PLAYER (Tyler 2026-12-05, spec: specs/multiplayer-spec.txt) =====
// "Not everyone is going to play Claude AI, so make sure it's all multiplayer on GitHub as well." So this is real peer-to-peer:
// WebRTC data channels (PeerJS, bundled in m301lib.js). The free public PeerJS server only introduces the two devices (it sees a
// random session code, nothing else); after that they talk directly. Works the same on GitHub and on claude.ai.
//
// Who decides what (no two devices ever both decide something):
//  - The LOBBY and the career's shared record live on the HOST's device. The guest sends requests ("I picked RB", "I'm ready"); the
//    host checks them and sends the whole lobby back to both. Nothing the guest's device decides about the lobby counts.
//  - Each player's own career (their player, ratings, money, house, contracts...) is a normal save slot on THEIR device, marked
//    S.mp = {sid, mode, role, pos}. Single-player saves are never touched: a multiplayer career only goes in an EMPTY slot.
//  - Rejoining uses the same session code, so nobody ever gets a duplicate career. Once two players are in, a third device is refused.
//  - Both devices must run the same build (window.BUILD); different versions are told to update instead of drifting apart.
(()=>{
const MPV=1;
const LS=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},LSS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',rnd=n=>{let s='';const a=new Uint32Array(n);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<n;i++)a[i]=Math.random()*1e9}for(let i=0;i<n;i++)s+=AB[a[i]%AB.length];return s};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MODES={qbqb:{n:'QB vs. QB',ic:'🏈⚔️🏈',d:'Two quarterbacks, two different teams, two careers. When your teams meet, you play each other live. Build the better QB career.',pos:'QB'},
 rbrb:{n:'RB vs. RB',ic:'🏃⚔️🏃',d:'Two running backs, two different teams, two careers. When your teams meet, you play each other live. Build the better RB career.',pos:'RB'},
 duo:{n:'QB / RB Duo',ic:'🏈🤝🏃',d:'Same team, same games. One of you is the quarterback, the other the running back. The QB calls and throws; hand it off and the RB takes over; on passes the RB runs the route. Win together.',pos:null}};
window.MPMODES=MODES;
// ---------------- who you are (on this device) and your multiplayer careers ----------------
window.mpMe=function(){let m=LS('fm_mpme');if(!m||!m.id){m={id:'u'+rnd(12),name:''};LSS('fm_mpme',m)}return m};
const reg=()=>LS('fm_mp')||{},regPut=(sid,o)=>{const r=reg();r[sid]={...(r[sid]||{}),...o,sid,ts:Date.now()};LSS('fm_mp',r);return r[sid]};
window.mpReg=reg;window.mpRegPut=regPut;
// ---------------- the connection ----------------
const ICE=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'}];
const pcfg=()=>{const c=window.MPCFG||{};return {debug:0,...(c.host?{host:c.host,port:c.port,path:c.path||'/',secure:!!c.secure,key:c.key||'peerjs'}:{}),config:{iceServers:c.ice||ICE}}};
const hostPid=sid=>'fm26-'+sid+'-h';
// one live link at a time on a device
const N={peer:null,conn:null,sid:null,role:null,st:'off',lastRx:0,h:{},tries:0,tm:null,hb:null,why:''};window.MPN=N;
const emit=(t,m)=>{(N.h[t]||[]).slice().forEach(f=>{try{f(m)}catch(e){console.warn('mp',t,e)}})};
window.mpOn=(t,f)=>{(N.h[t]=N.h[t]||[]).push(f);return ()=>{N.h[t]=(N.h[t]||[]).filter(x=>x!==f)}};
const setSt=(st,why)=>{if(N.st===st&&N.why===(why||''))return;N.st=st;N.why=why||'';emit('status',{st,why:N.why});try{mpPill()}catch(e){}};
// big messages (the whole league after a game) are cut into pieces: the link carries at most ~16 KB per message (4000 characters is
// at most ~12 KB even if every character were 3 bytes)
const CK=4000;N.ck={};
window.mpSend=function(o){try{if(N.conn&&N.conn.open){const s=JSON.stringify(o);if(s.length<=CK){N.conn.send(o);return true}
 const id=Math.random().toString(36).slice(2,10),n=Math.ceil(s.length/CK);for(let i=0;i<n;i++)N.conn.send({t:'_ck',id,i,n,d:s.slice(i*CK,(i+1)*CK)});return true}}catch(e){console.warn('mp send',e)}return false};
function unck(m){if(m.t!=='_ck')return m;const b=N.ck[m.id]=N.ck[m.id]||{n:m.n,p:[],got:0,ts:Date.now()};if(b.p[m.i]==null){b.p[m.i]=m.d;b.got++}
 for(const k in N.ck)if(Date.now()-N.ck[k].ts>120000)delete N.ck[k];
 if(b.got<b.n)return null;delete N.ck[m.id];try{return JSON.parse(b.p.join(''))}catch(e){return null}}
function attach(c){if(N.conn&&N.conn!==c){try{N.conn.close()}catch(e){}}N.conn=c;
 c.on('open',()=>{N.lastRx=Date.now();setSt('on');mpSend({t:'hi',v:MPV,b:window.BUILD||'',me:mpMe(),sid:N.sid,role:N.role});emit('open',{})});
 c.on('data',m=>{N.lastRx=Date.now();if(N.st!=='on')setSt('on');if(!m||typeof m!=='object'||typeof m.t!=='string')return;m=unck(m);if(!m||typeof m.t!=='string')return;if(m.t==='hb')return;emit('msg',m);emit(m.t,m)});
 c.on('close',()=>{if(N.conn===c){N.conn=null;setSt(!N.peer?'off':N.role==='host'?'waiting':'lost',N.role==='host'?'':'closed');emit('close',{});if(N.role==='guest')retry()}});
 c.on('error',e=>{console.warn('mp conn',e)})}
function hb(){clearInterval(N.hb);N.hb=setInterval(()=>{if(!N.peer)return;if(N.conn&&N.conn.open){mpSend({t:'hb'});if(Date.now()-N.lastRx>7000){setSt('lost','no answer');try{N.conn.close()}catch(e){}}}},1500)}
function retry(){clearTimeout(N.tm);if(!N.peer||N.role!=='guest')return;N.tm=setTimeout(()=>{if(N.peer&&!(N.conn&&N.conn.open))dial()},Math.min(8000,1500+N.tries*700))}
function dial(){if(!N.peer||N.peer.destroyed)return;N.tries++;setSt('dialing');let c;try{c=N.peer.connect(hostPid(N.sid),{reliable:true,serialization:'json'})}catch(e){return retry()}attach(c);setTimeout(()=>{if(N.conn===c&&!c.open){try{c.close()}catch(e){}N.conn=null;setSt('lost','host not answering');retry()}},9000)}
window.mpClose=function(){clearTimeout(N.tm);clearInterval(N.hb);try{N.conn&&N.conn.close()}catch(e){}try{N.peer&&N.peer.destroy()}catch(e){}N.peer=N.conn=null;N.sid=N.role=null;N.tries=0;setSt('off')};
// open as host (your device holds the session) or as guest (dial the host)
window.mpOpen=function(sid,role){if(N.peer&&N.sid===sid&&N.role===role&&!N.peer.destroyed)return;mpClose();if(typeof Peer!=='function'){setSt('error','This browser has no WebRTC.');return}
 N.sid=sid;N.role=role;N.tries=0;setSt('starting');let p;
 try{p=role==='host'?new Peer(hostPid(sid),pcfg()):new Peer(pcfg())}catch(e){setSt('error',String(e&&e.message||e));return}N.peer=p;hb();
 p.on('open',()=>{if(N.peer!==p)return;if(role==='host')setSt('waiting');else dial()});
 p.on('connection',c=>{if(N.peer!==p||role!=='host')return;c.on('open',()=>{});c.on('data',function f(m){if(!m||m.t!=='hi')return;c.off&&c.off('data',f);
   const ok=mpAdmit(m);if(ok!==true){try{c.send({t:'refuse',why:ok});setTimeout(()=>c.close(),400)}catch(e){}return}
   attach(c);N.lastRx=Date.now();setSt('on');emit('msg',m);emit('hi',m)});
  // a fresh connection's own 'hi' is the first thing it sends; attach() above takes it from there
 });
 p.on('disconnected',()=>{if(N.peer!==p)return;setTimeout(()=>{try{if(N.peer===p&&!p.destroyed)p.reconnect()}catch(e){}},1500)});
 p.on('error',e=>{if(N.peer!==p)return;const t=e&&e.type;
  if(t==='unavailable-id'){setSt('starting','your old connection is still closing, retrying');try{p.destroy()}catch(x){}N.peer=null;setTimeout(()=>{if(N.sid===sid&&!N.peer)mpOpen(sid,role)},3500);return}
  if(t==='peer-unavailable'){setSt('lost','the host is not online');retry();return}
  if(t==='network'||t==='server-error'||t==='socket-error'||t==='socket-closed'){setSt('lost','no internet connection to the matchmaking server');setTimeout(()=>{try{if(N.peer===p&&!p.destroyed)p.reconnect()}catch(x){}},3000);return}
  if(t==='browser-incompatible'){setSt('error','This browser cannot do multiplayer (no WebRTC).');return}
  console.warn('mp peer',t,e)})};
// ---------------- the lobby (authoritative on the host) ----------------
let L=null;window.mpL=()=>L;
const canStart=l=>{if(!l)return 'no lobby';if(!l.guest)return 'Waiting for your invited player to join.';if(!MODES[l.mode].pos&&l.host.pos&&l.guest.pos&&l.host.pos===l.guest.pos)return 'One of you is the QB and the other the RB: pick different positions.';if(!l.host.pl)return 'Create your player first.';if(!l.guest.pl)return (l.guest.name||'Your friend')+' is still creating their player.';if(l.mode==='duo'){const A=l.host.pl,B=l.guest.pl;if(A.lv&&B.lv&&A.lv!==B.lv)return 'A Duo plays on one team: both players must start at the same level ('+LVN(A.lv)+' vs. '+LVN(B.lv)+'). Re-create one player.';}
 const M=MODES[l.mode];if(M.pos){if(l.host.pl.pos!==M.pos||l.guest.pl.pos!==M.pos)return 'In '+M.n+' both players must be '+M.pos+'s.'}else{if(!l.host.pos||!l.guest.pos)return 'Both players pick a position.';if(l.host.pos===l.guest.pos)return 'One of you is the QB and the other the RB: pick different positions.';if(l.host.pl.pos!==l.host.pos||l.guest.pl.pos!==l.guest.pos)return 'Your players must match the positions you picked.'}
 if(l.guest.on===0)return (l.guest.name||'Your friend')+' is offline.';if(!l.host.ready||!l.guest.ready)return 'Both players tap Ready.';if(l.st!=='lobby')return 'Already started.';return true};
window.mpCanStart=canStart;
const pub=()=>{if(!L||N.role!=='host')return;L.ts=Date.now();regPut(L.sid,{L,mode:L.mode});mpSend({t:'lobby',L});emit('lobby',L)};
window.mpAdmit=function(m){if(!L||N.role!=='host')return 'That career is not open on the host right now.';if(m.v!==MPV||String(m.b||'')!==String(window.BUILD||''))return 'Different game versions (host '+(window.BUILD||'?')+', you '+(m.b||'?')+'). Both players need the same update.';
 const me=m.me||{};if(!me.id)return 'bad hello';if(me.id===L.host.id)return 'That is the host\'s own device.';
 if(L.guest&&L.guest.id!==me.id&&L.guest.inv!=='declined')return 'This career already has two players.';
 if(L.st!=='lobby'&&(!L.guest||L.guest.id!==me.id))return 'This career already started with someone else.';return true};
// the host handles the guest's requests
mpOn('hi',m=>{if(N.role!=='host'||!L)return;const me=m.me||{};const same=L.guest&&L.guest.id===me.id;
 if(!same)L.guest={id:me.id,name:String(me.name||'Player 2').slice(0,20),pos:MODES[L.mode].pos||null,ready:0,pl:null,inv:'open'};else L.guest.name=String(me.name||L.guest.name).slice(0,20);L.guest.on=1;pub()});
mpOn('close',()=>{if(N.role!=='host'||!L||!L.guest)return;L.guest.on=0;if(L.st==='lobby'&&L.guest.inv!=='accepted'){L.guest=null}else if(L.st==='lobby'){L.guest.ready=0}pub()});
mpOn('g',m=>{if(N.role!=='host'||!L||!L.guest)return;const G=L.guest,k=m.k,v=m.v;
 if(k==='accept'){G.inv='accepted'}else if(k==='decline'){G.inv='declined';L.lastDecl=G.name;L.guest=null;pub();try{N.conn&&N.conn.close()}catch(e){}return}
 else if(k==='pos'&&!MODES[L.mode].pos&&(v==='QB'||v==='RB')&&L.st==='lobby'){if(G.pl&&G.pl.pos!==v){pub();return}G.pos=v;G.ready=0;L.host.ready=0}
 else if(k==='pl'&&v&&typeof v==='object'&&L.st==='lobby'){G.pl={name:String(v.name||'').slice(0,40),pos:v.pos==='RB'?'RB':'QB',ovr:+v.ovr||0,home:String(v.home||'').slice(0,40),num:+v.num||0,team:String(v.team||'').slice(0,50),arch:String(v.arch||'').slice(0,30),lv:['hs','col','pro'].includes(v.lv)?v.lv:'',stage:['hs','col','pro','draft'].includes(v.stage)?v.stage:''};if(!MODES[L.mode].pos)G.pos=G.pl.pos;G.ready=0}
 else if(k==='ready'&&L.st==='lobby'){G.ready=v?1:0}
 else if(k==='leave'){if(L.st==='lobby'){L.guest=null}else L.guest.on=0;pub();try{N.conn&&N.conn.close()}catch(e){}return}
 pub()});
mpOn('lobby',m=>{if(N.role!=='guest'||!m.L)return;L=m.L;const me=mpMe();if(L.guest&&L.guest.id===me.id)regPut(L.sid,{L,mode:L.mode,role:'guest',hostName:L.host.name});emit('lobby',L)});
mpOn('refuse',m=>{setSt('refused',m.why||'refused');emit('refused',m)});
// ---------------- screens ----------------
const scr=h=>{try{ovHide()}catch(e){}try{scene('cover')}catch(e){}ui.style.display='block';ui.innerHTML='<div class=mpv>'+h+'</div>'};
const stTxt=()=>({off:'⚪ Offline',starting:'🟡 Connecting…',waiting:'🟢 Online · waiting for your friend',dialing:'🟡 Connecting to the host…',on:'🟢 Connected',lost:'🔴 Connection lost · reconnecting…',refused:'⛔ Not let in',error:'⛔ Multiplayer unavailable'}[N.st]||N.st)+(N.why&&N.st!=='on'?' <small>('+E(N.why)+')</small>':'');
window.mpNameAsk=function(next){const m=mpMe();scr(`<h2>👥 Your multiplayer name</h2><div class=card><small>This is what your friend sees in the lobby. Use a nickname, not your real full name.</small><label>Name<input id=mpnm maxlength=20 value="${E(m.name||'')}" placeholder="Nickname"></label></div><button id=mpnmok>Continue</button><button class=g onclick="menu()">Back</button>`);
 $('#mpnmok').onclick=()=>{const v=($('#mpnm').value||'').trim().slice(0,20);if(!v){$('#mpnm').focus();return}m.name=v;LSS('fm_mpme',m);next()}};
const freeSlot=()=>{for(let i=1;i<=NSLOT;i++){let d=null;try{d=load(i)}catch(e){d=null}if(d)continue;if(window.CLST&&CLST[i]&&CLST[i]!=='ok')continue;if(window.CLFAIL&&CLFAIL[i])continue;return i}return 0};
window.mpFreeSlot=freeSlot;
// new career → Single-player or Multiplayer
window.mpChoose=function(slot){scr(`<h2>New career</h2><p><small>Slot ${slot}</small></p>
 <button class=mpbig onclick="mpSP(${slot})"><b>🧍 Single-player career</b><br><small>The Football Man career you know. You and your player.</small></button>
 <button class=mpbig onclick="mpHostNew(${slot})"><b>👥 Multiplayer career</b><br><small>You and a friend, each with your own player, in one connected career. QB vs. QB, RB vs. RB, or a QB/RB Duo on the same team.</small></button>
 <button class=g onclick="menu()">Back</button>`)};
window.mpSP=function(slot){SLOT=slot;window.__mpRawNew=1;try{newC()}finally{window.__mpRawNew=0}};
window.mpHostNew=function(slot){if(!mpMe().name)return mpNameAsk(()=>mpHostNew(slot));
 scr(`<h2>👥 Multiplayer career</h2><p>Pick how you'll play:</p>${Object.entries(MODES).map(([k,M])=>`<button class=mpbig data-mode=${k} onclick="mpHostMode('${k}',${slot})"><b>${M.ic} ${M.n}</b><br><small>${M.d}</small></button>`).join('')}<button class=g onclick="menu()">Back</button>`)};
window.mpHostMode=function(mode,slot){const me=mpMe(),sid=rnd(6);L={v:MPV,sid,mode,st:'lobby',host:{id:me.id,name:me.name,pos:MODES[mode].pos||null,ready:0,pl:null},guest:null,created:Date.now()};
 regPut(sid,{L,mode,role:'host',slot});mpOpen(sid,'host');mpLobby()};
const inviteURL=sid=>{try{const u=new URL(location.href);if(!/^https?:$/.test(u.protocol)||/claude|usercontent|anthropic/i.test(u.hostname))return '';u.search='';u.hash='';u.searchParams.set('join',sid);return u.toString()}catch(e){return ''}};
window.mpInviteURL=inviteURL;
const plTxt=p=>p?`${E(p.name)} · ${p.pos} ${p.ovr} OVR<br><small>${p.lv?E(window.LVN(p.lv))+' · ':''}${p.stage==='draft'?'Draft day (from '+E(p.team||'')+')':E(p.team||'')}${p.home?' · from '+E(p.home):''}</small>`:'<small>No player yet</small>';
window.mpLobby=function(){if(!L)return mpHome();const me=mpMe(),host=N.role==='host',M=MODES[L.mode],mine=host?L.host:L.guest,oth=host?L.guest:L.host;if(!mine&&!host)return mpHome();
 const cs=canStart(L),url=inviteURL(L.sid);
 const posPick=who=>{const P=who==='me'?mine:oth;if(M.pos)return `<b>${M.pos}</b>`;if(who!=='me')return P&&P.pos?`<b>${P.pos}</b>`:'<small>choosing…</small>';
  return ['QB','RB'].map(p=>`<button type=button class="mpchip ${mine.pos===p?'on':''}" ${mine.pl&&mine.pl.pos!==p?'disabled title="Your player is a '+mine.pl.pos+'"':''} onclick="mpPos('${p}')">${p==='QB'?'🏈 QB':'🏃 RB'}</button>`).join(' ')};
 const inv=host?(L.guest?(L.guest.inv==='accepted'?'✅ Accepted':'📨 Opened your invite…'):(L.lastDecl?'❌ '+E(L.lastDecl)+' declined. Send the invite again to someone.':'📨 Not sent yet / not opened')):'✅ You accepted';
 scr(`<h2>${M.ic} ${M.n}</h2><div class=card><small>${M.d}</small></div>
 <div class=card id=mpst>${stTxt()}</div>
 ${host&&L.st==='lobby'?`<div class=card><b>Invite a friend</b><br><small>Send them this code. They open Football Man (the same update as you), tap 👥 Multiplayer → Join, and type it.${url?' Or send the link:':''}</small><div class=mpcode id=mpcode>${L.sid}</div>${url?`<input id=mpurl readonly value="${E(url)}" onclick="this.select()">`:''}<div class=row style="gap:8px"><button type=button id=mpcopy onclick="mpCopy()">📋 Copy ${url?'link':'code'}</button>${navigator.share?`<button type=button class=g onclick="mpShare()">📤 Share</button>`:''}</div><small>Invitation: <b id=mpinv>${inv}</b></small></div>`:''}
 <div class=card><b>Players</b>
  <div class=mprow><div><b>${host?'You':'Host'}: ${E(L.host.name)}</b>${host?'':' 👑'}<br>${host?posPick('me'):posPick('oth')}<br>${plTxt(L.host.pl)}</div><div class=mprd>${L.host.ready?'✅ Ready':'⏳ Not ready'}</div></div>
  <div class=mprow><div>${L.guest?`<b>${host?'Invited player':'You'}: ${E(L.guest.name)}</b>${L.guest.on===0?' <small>(offline)</small>':''}<br>${host?posPick('oth'):posPick('me')}<br>${plTxt(L.guest.pl)}`:'<b>Invited player</b><br><small>Waiting for your friend to join…</small>'}</div><div class=mprd>${L.guest?(L.guest.ready?'✅ Ready':'⏳ Not ready'):''}</div></div></div>
 ${L.st==='lobby'?`${mine.pl?'':`<button type=button id=mpcreate ${!M.pos&&!mine.pos?'disabled':''} onclick="mpCreate()">${!M.pos&&!mine.pos?'Pick QB or RB first':'🧍 Create your '+(M.pos||mine.pos)}</button>`}
 ${mine.pl?`<button type=button id=mpready class="${mine.ready?'g':''}" onclick="mpReady(${mine.ready?0:1})">${mine.ready?'Not ready':'✅ Ready'}</button>`:''}
 ${host?`<button type=button id=mpstart ${cs===true?'':'disabled'} onclick="mpStart()">🏁 Start career</button><small id=mpwhy>${cs===true?'Everyone is ready.':E(cs)}</small>`:`<small>${cs===true?'Waiting for the host to start.':E(cs)}</small>`}`:'<button onclick="mpContinue()">▶ Continue career</button>'}
 <button type=button class=g onclick="mpLeave()">${L.st==='lobby'?(host?'Close lobby':'Leave lobby'):'Back'}</button>`);
 window.__mpScr='lobby'};
const rerender=()=>{if(window.__mpScr==='lobby'&&ui.querySelector('.mpv'))mpLobby()};
mpOn('lobby',rerender);
// the guest's player can be missing from the lobby if its message was lost on a reconnect: send it again (at most every 2 s)
let plT=0;mpOn('lobby',()=>{try{if(N.role!=='guest'||!L||L.st!=='lobby'||!L.guest||L.guest.pl)return;if(!(S&&S.mp&&S.mp.sid===L.sid&&S.name))return;const t=Date.now();if(t-plT<2000)return;plT=t;ask('pl',plSum())}catch(e){}});
mpOn('open',()=>{plT=0;setTimeout(()=>{try{if(N.role==='guest'&&L&&L.st==='lobby'&&L.guest&&!L.guest.pl&&S&&S.mp&&S.mp.sid===L.sid&&S.name)ask('pl',plSum())}catch(e){}},400)});mpOn('status',()=>{const e=$('#mpst');if(e)e.innerHTML=stTxt()});
window.mpCopy=function(){const u=inviteURL(L.sid)||L.sid;const done=()=>{const b=$('#mpcopy');if(b)b.textContent='✅ Copied'};try{navigator.clipboard.writeText(u).then(done,()=>{const i=$('#mpurl');if(i){i.select();document.execCommand('copy');done()}})}catch(e){}};
window.mpShare=function(){const u=inviteURL(L.sid);try{navigator.share({title:'Football Man',text:'Join my Football Man multiplayer career! Code: '+L.sid,...(u?{url:u}:{})})}catch(e){}};
// your own choices: the host applies them directly, the guest asks the host
const ask=(k,v)=>{if(N.role==='host'){const H=L.host;if(k==='pos'&&!MODES[L.mode].pos){if(H.pl&&H.pl.pos!==v)return;H.pos=v;H.ready=0;if(L.guest)L.guest.ready=0}else if(k==='pl'){H.pl=v;if(!MODES[L.mode].pos)H.pos=v.pos;H.ready=0}else if(k==='ready')H.ready=v?1:0;pub();rerender()}else mpSend({t:'g',k,v})};
window.mpPos=p=>ask('pos',p);window.mpReady=v=>ask('ready',v);
window.mpLeave=function(){if(!L){mpClose();return menu()}if(N.role==='guest'&&L.st==='lobby'){mpSend({t:'g',k:'leave'});setTimeout(mpClose,300);const r=reg();delete r[L.sid];LSS('fm_mp',r)}else if(N.role==='host'&&L.st==='lobby'){mpSend({t:'closed'});setTimeout(mpClose,300)}
 window.__mpScr='';L=null;menu()};
mpOn('closed',()=>{if(N.role!=='guest')return;const sid=L&&L.sid;mpClose();if(sid){const r=reg();if(r[sid]&&(!r[sid].L||r[sid].L.st==='lobby')){delete r[sid];LSS('fm_mp',r)}}L=null;window.__mpScr='';scr(`<h2>Lobby closed</h2><div class=card>The host closed the lobby.</div><button onclick="menu()">OK</button>`)});
// start: the host locks the lobby; both devices go into their careers (part 2 links the two careers: shared team/world/timeline)
window.mpStart=function(){if(N.role!=='host'||canStart(L)!==true)return;L.st='started';L.started=Date.now();L.host.ready=L.guest.ready=1;pub();mpSend({t:'go',sid:L.sid});emit('go',{host:1});mpContinue()};
mpOn('go',m=>{if(N.role!=='guest'||!L||m.sid!==L.sid)return;L.st='started';regPut(L.sid,{L});emit('go',{});mpContinue()});
// ---------------- creating your player (the normal creator, position locked, into an empty slot) ----------------
window.mpCreate=function(){const host=N.role==='host',mine=host?L.host:L.guest,pos=MODES[L.mode].pos||mine.pos;if(!pos)return;
 let slot=(reg()[L.sid]||{}).slot;if(slot){let d=null;try{d=load(slot)}catch(e){}if(d&&!(d.mp&&d.mp.sid===L.sid)&&!(reg()[L.sid]||{}).pend)slot=0}if(!slot)slot=freeSlot();
 if(!slot)return scr(`<h2>No empty save slot</h2><div class=card>A multiplayer career needs its own save slot and all ${NSLOT} have careers in them. Your single-player saves are never touched: delete one you don't need first.</div><button onclick="mpLobby()">Back to the lobby</button>`);
 regPut(L.sid,{slot});SLOT=slot;window.MPCR={sid:L.sid,pos,mode:L.mode,role:N.role};window.__mpRawNew=1;try{newC()}finally{window.__mpRawNew=0}
 try{posPick(pos)}catch(e){}
 try{const host_=ui.firstElementChild||ui;host_.querySelectorAll('button').forEach(b=>{const oc=b.getAttribute('onclick')||'';if(/posPick\('(QB|RB)'\)/.test(oc)&&!oc.includes("'"+pos+"'"))b.style.display='none';if(oc==='menu()'){b.setAttribute('onclick','MPCR=null;mpLobby()');b.textContent='Back to the lobby'}});
  const h=host_.querySelector('h2');if(h)h.innerHTML='👥 Create your '+(pos==='RB'?'running back':'quarterback')+' <small>('+MODES[L.mode].n+')</small>'}catch(e){}
 // Duo: one team. Once your teammate has a player, you start where he is: same level; in college the same school; in the pros his team drafts you
 try{const oth=host?L.guest:L.host,op=oth&&oth.pl;if(L.mode==='duo'&&op&&op.lv){const lv=op.lv,sel=document.getElementById('cslv');
  if(sel){sel.value=lv;CSOPT.lv=lv;sel.disabled=true;if(lv==='col'&&op.stage==='col'&&op.team)CSOPT.col=op.team;try{csOpts()}catch(e){}const cc=document.getElementById('cscol');if(cc&&lv==='col'&&op.stage==='col'){cc.value=op.team;cc.disabled=true}}
  (ui.firstElementChild||ui).querySelectorAll('button').forEach(b=>{const oc=b.getAttribute('onclick')||'';if(/tkStart/.test(oc)&&lv!=='pro')b.style.display='none';if(/tcStart/.test(oc)&&lv!=='col')b.style.display='none'});
  const c=document.createElement('div');c.className='card';c.id='mpduolv';
  c.innerHTML='🤝 <b>Duo: one team.</b> '+E(op.name)+' starts in <b>'+LVN(lv)+'</b>'+(op.team?(op.stage==='draft'?' (draft day)':' with the <b>'+E(op.team)+'</b>'):'')+', so you do too. '+(pos==='RB'?(lv==='col'?'You enroll at his school (an existing college back you take over transfers there).':lv==='pro'?'Whichever team has '+E(op.name)+' drafts you (an existing pro back you take over is traded there).':'You play for his high school team.'):('The team is yours: '+E(op.name)+' (your running back) joins whatever '+(lv==='col'?'school':lv==='pro'?'team':'high school team')+' you play for.'));
  const at=sel?sel.closest('.card'):null;if(at&&at.parentNode)at.parentNode.insertBefore(c,at);else (ui.firstElementChild||ui).insertBefore(c,(ui.firstElementChild||ui).children[1]||null)}}catch(e){console.warn('mp lv',e)}};
window.LVN=v=>({hs:'high school',col:'college',pro:'the pros'})[v]||v;const LVN=window.LVN;
const lvOf=st=>st==='col'?'col':(st==='pro'||st==='draft')?'pro':'hs';window.mpLvOf=lvOf;
const plSum=()=>({lv:lvOf(S.stage),stage:S.stage||'hs',name:S.name,pos:(S.q&&S.q.rb)?'RB':'QB',ovr:(()=>{try{return qo(S.q)}catch(e){return 0}})(),home:S.home||'',num:S.num||0,team:(S.T&&S.T[0]&&S.T[0].n)||'',arch:(S.arch&&S.arch.n)||S.arch||''});
window.mpPlSum=plSum;
// the creator ends in hub(): for a multiplayer player, mark the save and go back to the lobby instead
try{const _h=hub;hub=function(){const C=window.MPCR;if(C&&S&&S.T&&S.name&&!(S.mp&&S.mp.sid===C.sid)&&L&&L.sid===C.sid){window.MPCR=null;
  S.mp={v:MPV,sid:C.sid,mode:C.mode,role:C.role,pos:(S.q&&S.q.rb)?'RB':'QB',slot:SLOT};try{save()}catch(e){}regPut(C.sid,{slot:SLOT,pend:0});ask('pl',plSum());return mpLobby()}
  // until the career starts, the lobby is home (the college/pro/existing-player starts pass through hub() more than once)
  try{if(S&&S.mp&&L&&S.mp.sid===L.sid&&L.st==='lobby'&&!window.MPCR){try{ask('pl',plSum())}catch(e){}return mpLobby()}}catch(e){}
  return _h.apply(this,arguments)};window.hub=hub}catch(e){}
// a multiplayer player being made: the half-made save belongs to this lobby (backing out reuses the slot, never fills another one),
// and "Back" on the existing-player lists returns to the lobby
try{const _st=start;start=function(){const r=_st.apply(this,arguments);try{const C=window.MPCR;if(C&&S)regPut(C.sid,{slot:SLOT,pend:1})}catch(e){}return r};window.start=start}catch(e){}
try{const _mm=menuMain;window.menuMain=menuMain=function(){const C=window.MPCR;if(C&&L&&L.sid===C.sid&&window.__mpScr!=='home'){window.MPCR=null;return mpLobby()}return _mm.apply(this,arguments)}}catch(e){}
// the main menu's quick "New career" (first empty slot) asks too
try{const _sn=window.slotNew;if(typeof _sn==='function')window.slotNew=function(){const _n=newC;let hit=0;newC=function(){hit=1;newC=_n;return mpChoose(SLOT)};try{return _sn.apply(this,arguments)}finally{if(!hit)newC=_n}}}catch(e){}
// ---------------- the Multiplayer home: join with a code, your multiplayer careers ----------------
window.mpHome=function(){const r=reg(),L_=Object.values(r).sort((a,b)=>(b.ts||0)-(a.ts||0));window.__mpScr='home';
 scr(`<h2>👥 Multiplayer</h2>
 <div class=card><b>Join a friend</b><br><small>Got an invite code? Type it here.</small><input id=mpjc maxlength=6 placeholder="ABC123" style="text-transform:uppercase;letter-spacing:4px;font-size:22px;text-align:center"><button type=button id=mpjoin onclick="mpJoin(($('#mpjc').value||'').trim().toUpperCase())">Join</button></div>
 <div class=card><b>Start one</b><br><small>Pick an empty save slot's "New career" on the main menu and choose 👥 Multiplayer, or:</small><button type=button onclick="(()=>{const s=mpFreeSlot();if(!s)return alert('All save slots are full. Delete one first.');mpHostNew(s)})()">👥 New multiplayer career</button></div>
 ${L_.length?`<div class=card><b>Your multiplayer careers</b>${L_.map(x=>{const l=x.L||{},M=MODES[x.mode]||{n:'?'},oth=x.role==='host'?(l.guest&&l.guest.name):(l.host&&l.host.name);return `<div class=mprow><div><b>${E(M.n)}</b> · ${x.role==='host'?'you host':'hosted by '+E(oth||'?')}<br><small>${l.st==='lobby'?'In the lobby':'Career started'}${oth&&x.role==='host'?' · with '+E(oth):''} · code ${E(x.sid)}</small></div><button type=button style="width:auto" onclick="mpResume('${x.sid}')">${l.st==='lobby'?'Open':'Continue'}</button></div>`}).join('')}</div>`:''}
 <div class=card><small>Multiplayer connects your device straight to your friend's (WebRTC). Both of you need the same update of Football Man and an internet connection. Works on the website and on claude.ai.</small></div>
 <button class=g onclick="menu()">Back</button>`)};
window.mpResume=function(sid){const x=reg()[sid];if(!x)return mpHome();L=x.L||null;if(!L)return mpHome();if(x.role==='host'){mpOpen(sid,'host');if(L.guest)L.guest.on=0}else mpOpen(sid,'guest');
 if(L.st==='lobby')return mpLobby();return mpContinue()};
// joining
window.mpJoin=function(code){code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==6){const i=$('#mpjc');if(i)i.focus();return}if(!mpMe().name)return mpNameAsk(()=>mpJoin(code));
 const x=reg()[code];if(x&&x.role==='host'){return mpResume(code)}
 L=x&&x.L||null;window.__mpScr='join';mpOpen(code,'guest');
 scr(`<h2>👥 Joining ${E(code)}…</h2><div class=card id=mpst>${stTxt()}</div><div class=card id=mpjw><small>Looking for the host. They need to have Football Man open on their lobby screen.</small></div><button class=g onclick="mpClose();menu()">Cancel</button>`);
 const off=[];const done=()=>off.forEach(f=>f());
 off.push(mpOn('lobby',l=>{if(window.__mpScr!=='join')return done();const me=mpMe();if(l.guest&&l.guest.id===me.id&&l.guest.inv==='accepted'){done();return mpLobby()}const M=MODES[l.mode]||{};
  scr(`<h2>📨 You're invited!</h2><div class=card><b>${E(l.host.name)}</b> invited you to a <b>${E(M.n)}</b> multiplayer career.<br><small>${E(M.d)}</small></div><div class=card id=mpst>${stTxt()}</div><button type=button id=mpacc onclick="mpAccept()">✅ Accept</button><button type=button class=g id=mpdec onclick="mpDecline()">❌ Decline</button>`)}));
 off.push(mpOn('refused',m=>{done();scr(`<h2>⛔ Can't join</h2><div class=card>${E(m.why)}</div><button onclick="mpClose();menu()">OK</button>`)}));
 off.push(mpOn('status',()=>{const e=$('#mpst');if(e)e.innerHTML=stTxt()}))};
window.mpAccept=function(){mpSend({t:'g',k:'accept'});regPut(N.sid,{role:'guest',mode:L&&L.mode,L});window.__mpScr='lobby';setTimeout(()=>{if(window.__mpScr==='lobby')mpLobby()},50)};
window.mpDecline=function(){mpSend({t:'g',k:'decline'});setTimeout(mpClose,300);L=null;window.__mpScr='';menu()};
// a ?join=CODE link opens straight into joining
try{const q=new URLSearchParams(location.search).get('join');if(q&&/^[A-Za-z0-9]{6}$/.test(q))window.MPJOIN0=q.toUpperCase()}catch(e){}
try{const _m=menuMain;menuMain=function(){if(window.MPJOIN0){const c=window.MPJOIN0;window.MPJOIN0=null;try{history.replaceState(null,'',location.pathname)}catch(e){}return mpJoin(c)}const r=_m.apply(this,arguments);
 try{const pan=ui.querySelector('.mpan')||ui.firstElementChild||ui;if(!pan.querySelector('#mpmenu')){const b=document.createElement('button');b.id='mpmenu';b.type='button';b.className='g';b.textContent='👥 Multiplayer';b.onclick=()=>mpHome();const nb=[...pan.querySelectorAll('button')].find(x=>(x.getAttribute('onclick')||'')==='slotNew()');if(nb&&nb.parentNode)nb.parentNode.insertBefore(b,nb);else pan.insertBefore(b,pan.firstChild)}
  // every "New career" button asks first: Single-player or Multiplayer (newC itself is unchanged, so nothing else that starts a career changes)
  pan.querySelectorAll('button').forEach(x=>{const oc=x.getAttribute('onclick')||'';const m=oc.match(/^SLOT=(\d+);newC\(\)$/);if(m)x.setAttribute('onclick','SLOT='+m[1]+';mpChoose('+m[1]+')')});
  // multiplayer careers are labeled on their slots
  for(let i=1;i<=NSLOT;i++){let d=null;try{d=load(i)}catch(e){}if(!d||!d.mp)continue;const bt=[...pan.querySelectorAll('button')].find(x=>(x.getAttribute('onclick')||'').startsWith('SLOT='+i+';S=load('));if(bt&&!bt.dataset.mp){bt.dataset.mp=1;const M=MODES[d.mp.mode]||{n:'Multiplayer'};bt.innerHTML='👥 '+bt.innerHTML+'<br><small>'+E(M.n)+'</small>'}}}catch(e){}return r};window.menuMain=menuMain}catch(e){}
// opening a multiplayer career's slot goes through the multiplayer link (reconnect to your friend)
window.mpContinue=function(){const x=L&&reg()[L.sid];const slot=x&&x.slot;if(!slot)return mpHome();SLOT=slot;S=load(slot);if(!S)return mpHome();LRNEXT=1;window.__mpScr='';hub()};
// the little status pill while you're in a multiplayer career
window.mpPill=function(){let p=document.getElementById('mppill');const on=typeof S!=='undefined'&&S&&S.mp&&S.mp.sid&&N.sid===S.mp.sid&&(!ui||ui.style.display!=='none'||true);
 if(!on){if(p)p.style.display='none';return}if(!p){p=document.createElement('div');p.id='mppill';p.style.cssText='position:fixed;right:6px;top:calc(6px + env(safe-area-inset-top,0px));z-index:40;background:#000c;color:#fff;border-radius:12px;padding:3px 9px;font:700 12px system-ui;pointer-events:none';document.body.appendChild(p)}
 const oth=L?(N.role==='host'?L.guest:L.host):null;p.style.display='block';/* never on top of the score or the money/looks panel (2026-12-26): in a game it sits on the left under the score bar, while walking around it sits under the Player menu button */
 {const vis=e=>e&&e.offsetParent!==null||e&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0;let left=0,top=0;const hd=document.getElementById('hud'),cvs=document.getElementById('cv'),lw=document.getElementById('lrw');
  if(cvs&&cvs.style.display==='block'&&vis(hd)){left=1;top=hd.getBoundingClientRect().bottom+6;const lb=document.getElementById('lb');if(vis(lb)){const q=lb.getBoundingClientRect();if(q.height>0&&q.left<innerWidth*.5&&q.top<innerHeight*.4)top=Math.max(top,q.bottom+6)}}else if(typeof LR!=='undefined'&&LR&&vis(lw)){const b=[...lw.querySelectorAll('button')].map(x=>x.getBoundingClientRect()).filter(r=>r.height>0&&r.left<innerWidth*.4&&r.top<140);left=1;top=(b.length?Math.max(...b.map(r=>r.bottom)):0)+6}
  p.style.left=left?'6px':'auto';p.style.right=left?'auto':'6px';p.style.top=left?Math.round(top)+'px':'calc(6px + env(safe-area-inset-top,0px))'}
 p.textContent='👥 '+(oth?oth.name:'Partner')+' '+(N.st==='on'?'🟢':'🔴')};
setInterval(()=>{try{mpPill()}catch(e){}},1000);
// styles (match the game's cards and buttons)
try{const st=document.createElement('style');st.textContent='.mpv .mpbig{text-align:left;padding:12px 14px;line-height:1.3}.mpv .mpbig small{opacity:.85;font-weight:400}.mpv .mpcode{font:700 34px/1.2 "Press Start 2P",monospace;letter-spacing:6px;text-align:center;margin:10px 0;color:#ffe93b}.mpv .mprow{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #ffffff22}.mpv .mprow:first-of-type{border-top:0}.mpv .mprd{white-space:nowrap;font-weight:700}.mpv .mpchip{width:auto;display:inline-block;margin:4px 4px 0 0;padding:6px 12px}.mpv .mpchip.on{outline:3px solid #ffe93b}.mpv button[disabled]{opacity:.45}';document.head.appendChild(st)}catch(e){}
})();
