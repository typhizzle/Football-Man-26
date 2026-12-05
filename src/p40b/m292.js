// ===== 🏃 RUNNING BACK SWEEP (Tyler 2026-12-04: "do a bug check on these running backs before I do it") =====
// Found by playing an RB career only through real taps (rbs1.js keeps it that way):
(()=>{
const RB=()=>{try{return rbCareer()}catch(e){return false}};
// 1. Ratings the old QB code still reads (sim fumbles read Carrying as "sec", the scramble speed reads "mob", prison fights read "pow" as
//    strength, ...) follow your running back ratings, so training Carrying really lowers your fumbles, Strength wins fights, and so on.
//    Your overall never counts these copies (an RB overall is the 10 RB ratings).
function rbMir(q){if(q&&q.rb&&q.spd!=null){q.mob=q.spd;q.sec=q.car;q.awr=q.vis;q.pow=q.str}}
window.rbMir=rbMir;
(()=>{const _s=save;save=function(){try{if(S)rbMir(S.q)}catch(e){}return _s.apply(this,arguments)};window.save=save})();
(()=>{const _s=startGame;startGame=function(){try{if(S)rbMir(S.q)}catch(e){}return _s.apply(this,arguments)};window.startGame=startGame})();
// 2. Training: a running back trains his 10 running back ratings (the hub listed the 6 QB ones: Accuracy, Throw power ...; points spent
//    there did nothing for an RB). Speed costs 4 points like a QB's speed; the rest 2. The "costs N points" message names the rating.
try{UPC0.spd=UPC0.spd||4}catch(e){}
(()=>{const _u=up;up=function(k){try{if(RB()&&RBN[k]){const c=upCost(k);if(S.q[k]<99&&S.pts<c){HM='+1 '+RBN[k]+' costs '+c+' training points. You have '+S.pts+'.';return hub()}}}catch(e){}const r=_u.apply(this,arguments);try{if(S)rbMir(S.q)}catch(e){}return r};window.up=up})();
function rbTrainRows(){const Q=S.q;return RBK.map(k=>`<div class=row><span>${RBN[k]}</span><b>${Q[k]}</b>${Q[k]>=qCap(k)?'<small>MAX</small>':`<button class=g onclick="up('${k}')">+1${upCostTxt(k)}</button>`}</div>`).join('')}
// 3. Words: no "throws right" in a back's bio, no "0 sacked" on his career line; Coach Lane's advice names real RB ratings
try{Object.assign(ARW,{'All-around back':['vis','spd'],'Power back':['str','trk'],'Elusive back':['agi','elu'],'Speed back':['spd','acl'],'Receiving back':['cth','agi']})}catch(e){}
(()=>{const _h=hub;hub=function(){const r=_h.apply(this,arguments);try{if(RB()&&S&&S.q&&S.q.rb&&ui.style.display!=='none'){
  const tc=[...ui.querySelectorAll('.card')].find(c=>/^Training points/.test(((c.querySelector('b')||{}).textContent)||''));
  if(tc&&!tc.querySelector('[data-rbt]')){tc.querySelectorAll('.row').forEach(x=>x.remove());tc.insertAdjacentHTML('beforeend','<div data-rbt=1>'+rbTrainRows()+'</div>')}
  const tw=document.createTreeWalker(ui,NodeFilter.SHOW_TEXT);let n;const fix=[];while(n=tw.nextNode()){if(/ · throws (right|left)/.test(n.nodeValue)||/ · \d+ sacked/.test(n.nodeValue)||/\b(Starting|Backup|Benched|Third-string) QB\b/.test(n.nodeValue))fix.push(n)}
  fix.forEach(n=>{n.nodeValue=n.nodeValue.replace(/ · throws (right|left)/,'').replace(/ · \d+ sacked/,'').replace(/\b(Starting|Backup|Benched|Third-string) QB\b/g,'$1 RB')})}}catch(e){console.warn('rb hub',e)}return r};window.hub=hub})();
// 4. The coach grade for a back judges how well you ran with the touches you got (a backup with 6 carries can earn an A), plus how much
//    you did with them; touchdowns, fumbles, drops and the result count as before. The old one mostly counted total yards, so a backup
//    got D/F every week and was "benched" (from backup to the bench) after three games.
window.rbGsc=(st,w)=>{if(!st.rbm&&!st.rc&&window._rbLast)st=window._rbLast;const c=st.rc||0,y=st.ry||0,rec=st.rec||0,ry2=st.recy||0,t=c+rec;
 const eff=c?cl((y/c-3.8)*4,-12,14):0,prod=t?cl((y+ry2-(3.8*c+7*rec))/5,-10,14):0,vol=cl(t*.5,0,9);
 return cl(Math.round(52+eff+prod+vol+(st.rtd||0)*7+(st.rectd||0)*6-(st.fum||0)*9-(st.drp||0)*2+(w?6:-4)),0,100)};
// 5. Benching (high school: three graded games averaging below a C-): only a starting back can lose his job; a backup is already behind
//    the starter (his grades still count for scholarships and the draft).
window.rbBenchOk=function(){try{if(!RB())return true;return !!S.instS||rbcOvr(S.q)>=((typeof rbRoomTop==='function'?rbRoomTop():50)-2)}catch(e){return true}};
// 6. The paused screen's "coach grade this game" counted pass attempts, so a back always read "not enough plays yet"
(()=>{const _p=pm;pm=function(){if(!(RB()&&g&&g.st))return _p.apply(this,arguments);const a=g.st.att;g.st.att=Math.max(a||0,(g.st.rc||0)+(g.st.rec||0)+(g.st.tgt||0));try{return _p.apply(this,arguments)}finally{g.st.att=a}};window.pm=pm})();
// 7. Colleges: a running back's "% to start", the room on a school's page, offers, the transfer portal and your own college team's
//    card compare you with that school's running back (the QB room was shown, so every school read "4% to start" for a back, and
//    the number had nothing to do with whether you would actually start; starting is decided against the team's backs).
function rbTeamRB(t){try{let key=null;const ix=(S.stage==='col'&&Array.isArray(S.T))?S.T.indexOf(t):-1;if(ix>=0)key='h.'+ix;else{(S.col||[]).forEach((c,ci)=>{if(key)return;let ti=c.t.indexOf(t);if(ti<0)ti=c.t.findIndex(x=>x.n===t.n);if(ti>=0)key='c.'+ci+'.'+ti})}if(!key)return []
 return (rost(key)||[]).filter(x=>x&&x.pos==='RB'&&x.n!==S.name).map(x=>({n:x.n,ovr:x.ovr||50,cls:x.cls||1})).sort((a,b)=>b.ovr-a.ovr)}catch(e){return []}}
window.rbTeamRB=rbTeamRB;
function rbSI(t){const hs=(S.stage||'hs')==='hs',R=rbTeamRB(t),yrs=hs?(5-Math.min(4,S.yr||1)):0;let st,arr=R;
 if(hs){arr=R.filter(x=>x.cls+yrs<=4).map(x=>({...x,ovr:Math.min(95,x.ovr+2*yrs),cls:x.cls+yrs}));st=arr[0]||{n:'A back from a later class',ovr:cl(t.ovr-6,40,90),cls:1,nw:1}}
 else st=R[0]||{n:'Nobody',ovr:40,cls:1};
 const me=hs?projCol():qo(S.q),d=me+2-st.ovr,pct=cl(Math.round(50+d*5),4,96);
 const txt=d>=0?'You could win the job right away: your '+(hs?'projected college rating':'rating')+' is '+me+', the starting back\'s is '+st.ovr+'.':st.n+' ('+st.ovr+') starts ahead of you: your '+(hs?'projected college rating':'rating')+' is '+me+'.';
 return {st,pct,txt,q:[st],rb:1,now:R,arr}}
window.rbSI=rbSI;
(()=>{const _s=startInfo;startInfo=function(t){if(RB())try{return rbSI(t)}catch(e){console.warn('rb si',e)}return _s.apply(this,arguments)};window.startInfo=startInfo})();
const rRow=(x,i)=>`<div class=row style="font-size:17px;gap:6px"><span style="min-width:0">${i?'':'★ '}${x.me?'<b>'+x.n+'</b>':x.n} <small>${x.nw?'':(clsN[Math.min(4,x.cls)]||'')}</small></span><b>${x.ovr}</b></div>`;
function rbRoomFix(t){if(!RB())return;const si=rbSI(t),hs=(S.stage||'hs')==='hs';[...ui.querySelectorAll('.card')].forEach(c=>{const b=((c.querySelector('b')||{}).textContent)||'';
  if(/^QB room now/.test(b))c.innerHTML=`<b>RB room now (${yrN()})</b>${si.now.map(rRow).join('')||'<br><small>No running back on the roster.</small>'}`;
  else if(/^QB room/.test(b))c.innerHTML=`<b>${hs?'RB room when you arrive ('+arrY()+')':'RB room'}</b>${hs?'<br><small>Backs who graduate before you get there are gone; the rest are a little better by then.</small>':''}${si.arr.length?si.arr.map(rRow).join(''):rRow(si.st,0)}<small>${si.txt} (about ${si.pct}% chance to start)</small>`})}
(()=>{const _c=colRoster;colRoster=function(ci,ti){const r=_c.apply(this,arguments);try{rbRoomFix(S.col[ci].t[ti])}catch(e){console.warn('rb room',e)}return r};window.colRoster=colRoster})();
(()=>{const _o=offerView;offerView=function(i){const r=_o.apply(this,arguments);try{const o=S.off[i];rbRoomFix(S.col[o.ci].t[o.ti])}catch(e){console.warn('rb room',e)}return r};window.offerView=offerView})();
(()=>{const _l=colList;colList=function(){const r=_l.apply(this,arguments);try{if(RB())ui.querySelectorAll('small').forEach(e=>{if(/its QB room/.test(e.textContent))e.textContent=e.textContent.replace('its QB room','its RB room')})}catch(e){}return r};window.colList=colList})();
(()=>{const _p=portal;portal=function(){if(!RB())return _p.apply(this,arguments);const _q=qroom;qroom=t=>{const R=rbTeamRB(t);return R.length?R:[{n:'Nobody',ovr:40,cls:1}]};try{return _p.apply(this,arguments)}finally{qroom=_q}};window.portal=portal})();
(()=>{const _q=qrCard;qrCard=function(){if(!RB())return _q.apply(this,arguments);try{if(S.stage!=='col'||!S.T||!S.T[0])return '';const me={n:S.name+' (you)',ovr:qo(S.q),cls:Math.min(4,S.cy||1),me:1},q=[...rbTeamRB(S.T[0]),me].sort((a,b)=>b.ovr-a.ovr);
  return `<div class=card><b>RB room</b> <small>you start when you are at least as good as the best other back</small>${q.map(rRow).join('')}</div>`}catch(e){return ''}};window.qrCard=qrCard})();

// 8. Cameras: First-person and Flick view are the quarterback's throwing views; a back cycles Behind the play / All-22 / TV broadcast,
//    and the button never says "Behind QB" to a back.
(()=>{const _c=camb;camb=function(){if(!(window.rbOn&&rbOn()&&!(g&&g.watch)))return _c.apply(this,arguments);const ok=[0,3,5];CAMI=ok[(ok.indexOf(CAMI)+1)%ok.length];LY=0;LP=-.04;const e=$('#camb');if(e)e.textContent='🎥 '+(CAMI===0?'Behind the play':CN4[CAMI])};window.camb=camb})();
(()=>{const _s=setup;setup=function(sw){const r=_s.apply(this,arguments);try{if(window.rbOn&&rbOn()){if(CAMI===2)CAMI=0;/* first-person (1) is a running-back camera now (m299): it stays put play after play (Tyler 2026-12-05: 'camera switches after every play') */const e=$('#camb');if(e&&CAMI===0)e.textContent='🎥 Behind the play'}}catch(e){}return r};window.setup=setup})();

// 9. "as a All-around back" → "as an All-around back"
(()=>{const _a=lrAdv;lrAdv=function(){const s=_a.apply(this,arguments);return typeof s==='string'?s.replace(/ as a ([AEIOU])/g,' as an $1'):s};window.lrAdv=lrAdv})();

// 10. "🎯 Pass types" (lob / touch / bullet) is a quarterback's card: a back never sees it. And its +1 (for a QB) used to do nothing when
//     you were short of points; now it says so, like every other +1.
(()=>{const _c=window.ptCard;if(typeof _c==='function'){window.ptCard=function(){if(RB())return '';return _c.apply(this,arguments)};try{ptCard=window.ptCard}catch(e){}}})();
(()=>{const _u=window.ptUp;if(typeof _u==='function'){window.ptUp=function(k){try{const P=ptGet();if(P[k]<99&&S.pts<2){HM='+1 '+({lob:'Lob pass',tch:'Touch pass',blt:'Bullet pass'}[k]||k)+' costs 2 training points. You have '+S.pts+'.';return hub()}}catch(e){}return _u.apply(this,arguments)};try{ptUp=window.ptUp}catch(e){}}})();
// 11. Coin toss: the coach's call card sat on top of the coin toss screen. Hide it while the toss is on; it comes back for the first snap.
(()=>{const fix=()=>{try{const d=document.querySelector('.rbcall');if(!d)return;const toss=typeof TST!=='undefined'&&!!TST;if(toss){if(d.style.display!=='none')d.style.display='none';d.dataset.tz='1'}else if(d.dataset.tz){d.style.display='';delete d.dataset.tz}}catch(e){}};
 try{const _p=pui;pui=function(){const r=_p.apply(this,arguments);fix();return r};window.pui=pui}catch(e){}setInterval(fix,150)})();
})();
