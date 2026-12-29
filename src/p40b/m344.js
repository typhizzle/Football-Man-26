// ===== 🔗 JOINT SAVE IS OFFERED WHEN YOU IMPORT A CODE (Tyler 2026-12-28: "it should only ask if u want joint save once u try to import the code from another") =====
// Nothing about it in Settings until it's on. Import a short code on another device and it asks: joint save, or just a copy. Joint save takes a
// 4-digit PIN: the first device to say yes picks it, every other device types the same one. The device that made the code is asked for that PIN
// the next time the career is opened, so nobody who only knows a code's name can ever touch the maker's career.
// S.jm={c,id,sig}: "this career made code c" (sig = where it was then). It never travels inside a code. JQ<code> = "FMQ1|when": a joint save exists.
window.jmK=()=>K+'_jm';
window.jmAll=()=>{try{return JSON.parse(localStorage.getItem(jmK())||'{}')}catch(e){return {}}};
window.jmSet=function(c,sig){try{const id=Math.random().toString(36).slice(2,10),a=jmAll();a[c]=id;localStorage.setItem(jmK(),JSON.stringify(a));S.jm={c,id,sig:sig||jtSig(S)};save()}catch(e){}};
window.jmOk=()=>{try{return !!(S&&!S.jt&&S.jm&&jmAll()[S.jm.c]===S.jm.id)}catch(e){return false}};
// making a code marks the career
(()=>{try{const _m=scMake;window.scMake=async function(){const s0=S,sl=SLOT,t0=Date.now(),sig=jtSig(S);const r=await _m.apply(this,arguments);try{const x=scNamed().filter(q=>q.t>=t0).pop();if(x&&S===s0&&SLOT===sl&&S)jmSet(x.c,sig)}catch(e){}return r}}catch(e){}})();
(()=>{try{const _r=readCode;readCode=async function(){const s=await _r.apply(this,arguments);try{if(s&&s.jm)delete s.jm}catch(e){}return s};window.readCode=readCode}catch(e){}})();
const jpBox=(id,fn,b)=>`<label style="display:block;margin:8px 0">4-digit PIN <input id=${id} inputmode=numeric maxlength=4 autocomplete=off style="width:5em;font:18px monospace"></label><button onclick="${fn}">${b}</button>`;
const jpin=()=>String(($('#jqp')||{}).value||'').replace(/\D/g,'');
// after an import
(()=>{try{const _i=impS;impS=async function(i){let c='';try{const v=($('#xc').value||'').trim().toUpperCase();if(/^[A-Z0-9]{2,10}$/.test(v)&&!v.startsWith('FM')&&v!=='TYPHIZZLE2')c=v}catch(e){}const h=window._webHold,held=!!(h&&c&&h.c===c),s0=S,fromShort=!!c;const r=await _i.apply(this,arguments);
 try{if(!fromShort)return r;if(S===s0||!S||!S.T){if(/isn't online|not found/i.test(($('#xm')||{}).textContent||''))jtCard(c);return r}
  if(held){jmSet(c);window._webHold=null;return r}   // pasted from the Claude version: this device is where the online code lives now
  if(jmAll()[c]&&SLOTS().some(k=>{const d=k!==SLOT&&load(k);return d&&d.jm&&d.jm.c===c&&d.jm.id===jmAll()[c]}))return r;   // made on this very device: just a copy
  jtAsk(c)}catch(e){}return r};window.impS=impS}catch(e){}})();
window.jtAsk=async function(c){const s0=S,sl=SLOT;window._jq={c,s0,sl};const wait=async f=>{for(let k=0;k<200;k++){if(S!==s0||SLOT!==sl)return false;if(f())return true;await new Promise(r=>setTimeout(r,250))}return false};
 if(!await wait(()=>ui.style.display!=='none'&&(ov.style.display==='none'||!ov.innerHTML)&&(typeof LR==='undefined'||!LR)))return;
 ovShow(`<h2>🔗 Make this a joint save?</h2><p>Is this your career from another device? With a joint save, a game you win on one device is there on the other.</p><button onclick="jtAsk2()">Yes, joint save</button><button class=g onclick="ovHide()">No, just a copy</button>`)};
window.jtAsk2=async function(){const q=window._jq;if(!q||S!==q.s0)return ovHide();ovShow('<h2>🔗 Joint save</h2><p>Checking…</p>');let has=false;try{has=!!await jtGet('JQ'+q.c)}catch(e){}if(S!==q.s0)return ovHide();q.has=has;
 ovShow(`<h2>🔗 Joint save</h2><p>${has?'Type the PIN you picked for <b>'+esc(q.c)+'</b> on your other device.':'Pick a 4-digit PIN for <b>'+esc(q.c)+'</b>. Your other devices will ask for it.'}</p>${jpBox('jqp','jtAskGo(0)',has?'Join':'Turn on joint save')}<p id=jqm></p><button class=g onclick="ovHide()">Not now, just a copy</button>`)};
const jqSay=t=>{const x=$('#jqm');if(x)x.innerHTML=t};
window.jtAskGo=async function(fresh){const q=window._jq,p=jpin();if(!q||S!==q.s0||q.busy)return;if(p.length!==4)return jqSay('It has to be 4 numbers.');if(_jtBusy)return jqSay('One moment, still syncing.');
 for(const i of SLOTS()){const d=i!==SLOT&&load(i);if(d&&d.jt&&d.jt.c===q.c&&d.jt.p===p)return jqSay('You already have this joint save on this device, in slot '+i+'. Play that one.')}
 q.busy=1;_jtBusy=1;const s0=S;try{jqSay('Checking…');const j={c:q.c,p};const h=await jtHead(j);if(S!==s0)return;
  if(h){jqSay('Getting your career…');const P=await jtPull(j);if(!P)throw new Error('Couldn\'t get it just now. Try again in a moment.');if(S!==s0)return;ovHide();await jtApply(P,{c:q.c,p,id:P.h.id});return}
  if(q.has&&!fresh){jqSay(`That's not the PIN for <b>${esc(q.c)}</b>. Try again. <button class=g onclick="jtAskGo(1)">Start a new joint save with ${esc(p)}</button>`);return}
  jqSay('Sending your career…');S.jt={c:q.c,p,id:Math.random().toString(36).slice(2,10)+Date.now().toString(36)};
  try{if(!await jtPush(null))throw new Error('Someone just used that PIN. Pick another one.')}catch(e){if(S===s0)delete S.jt;throw e}
  try{await jtPutK('JQ'+q.c,'FMQ1|'+Date.now())}catch(e){}if(S!==s0)return;window._jtOpen=S;window._jtAt=Date.now();save();ovHide();hub();jtNote('🔗 Joint save is on. Your other device will ask for the PIN.')}
 catch(e){jqSay(esc(String(e&&e.message||e)))}finally{q.busy=0;_jtBusy=0;jtChip()}};
// the device that made the code: asked once per joint save, when the career is open and nothing else is on screen
let JMN=0,JMS=null,JMD=null;window.jmCheck=async function(){try{if(!jmOk()||_jtBusy)return;if(S===JMS&&Date.now()-JMN<60000)return;JMS=S;JMN=Date.now();const s0=S,sl=SLOT,t=await jtGet('JQ'+S.jm.c);JMD=s0;if(S!==s0||SLOT!==sl||!jmOk()||!t)return;const at=t.split('|')[1];if(!/^FMQ1\|\d+/.test(t)||S.jm.no===at)return;
  if(ui.style.display==='none'||(ov.style.display!=='none'&&ov.innerHTML)||(typeof LR!=='undefined'&&LR)||cv.style.display==='block'){JMN=0;JMD=null;return}
  window._jq={c:S.jm.c,s0,sl,at};ovShow(`<h2>🔗 Join your other device?</h2><p>Joint save was turned on for <b>${esc(S.jm.c)}</b> on another device. If that was you, type the PIN you picked there.</p>${jpBox('jqp','jmGo()','Join')}<p id=jqm></p><button class=g onclick="jmNo()">That wasn't me</button><p><small>Nobody can change this career without your PIN.</small></p>`)}catch(e){JMN=0}};
// interrupted (busy, no internet, a pop-up in the way): try again until it has gone through once for this career
setInterval(()=>{try{if(jmOk()&&JMD!==S&&!document.hidden)jmCheck()}catch(e){}},5000);
window.jmNo=function(){try{const q=window._jq;if(q&&S===q.s0&&S.jm){S.jm.no=q.at;save()}}catch(e){}ovHide()};
window.jmGo=async function(){const q=window._jq,p=jpin();if(!q||S!==q.s0||q.busy||!S.jm)return;if(p.length!==4)return jqSay('It has to be 4 numbers.');q.busy=1;_jtBusy=1;const s0=S,sig0=S.jm.sig;let ask=0;try{jqSay('Checking…');const j={c:q.c,p},h=await jtHead(j);if(S!==s0)return;if(!h)return jqSay('That\'s not the PIN. Try again.');
  jqSay('Getting your career…');const P=await jtPull(j);if(!P)throw new Error('Couldn\'t get it just now. Try again in a moment.');if(S!==s0)return;const jt={c:q.c,p,id:P.h.id};
  if(jtSig(S)===sig0||jtSig(S)===jtSig(P.s)){ovHide();await jtApply(P,jt);return}   // nothing played here since the code: pick up what's online
  S.jt=jt;save();ovHide();
  if(jtSig(P.s)===sig0){if(!await jtPush(P.h))window._jtLate=1;window._jtOpen=S;window._jtAt=Date.now();hub();jtNote('🔗 Joint save is on');return}   // only this device played on: send it
  jtSet({sig:'',tag:''});ask=1}
 catch(e){jqSay(esc(String(e&&e.message||e)))}finally{q.busy=0;_jtBusy=0;if(ask)jtSync(0);else jtChip()}};
(()=>{try{const _h=hub;hub=function(){const r=_h.apply(this,arguments);try{if(S&&S.jm&&!S.jt)setTimeout(jmCheck,900)}catch(e){}return r};window.hub=hub}catch(e){}})();
// Settings: how to get one, in the same box as the code
(()=>{try{const _s=settings;settings=function(){const r=_s.apply(this,arguments);try{const i=$('#scn'),sm=i&&i.closest('.card').querySelector('small');if(sm&&!S.jt)sm.insertAdjacentHTML('beforeend',' Import the code on another device and it asks if you want a joint save, so both stay the same.')}catch(e){}return r};window.settings=settings}catch(e){}})();
