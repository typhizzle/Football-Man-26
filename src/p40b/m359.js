// m359 (2027-01-01) THE COVER VOTE. Tyler: "Here are the cover vote potential athletes. Order them in this order. Put a vote for everyone that plays
// the game. A one time vote for each person, keep these votes tallied for me, but don't show anyone who's winning or anything like that".
// - Ten names, his order, his spelling. Each shows his real model in the game (g = his name in the game).
// - ONE BALLOT BOX for every version: the online store the save codes use. claude.ai blocks its pages from other sites and friends can't write to a
//   claude.ai copy's storage, so on a claude.ai copy the last button opens the website's ballot (?vote=3) with the same man picked.
// - One vote per device (txDev). Votes sit in 32 boxes picked from the device id; a box is read, added to and read back, and each later visit puts
//   the vote back if somebody else's save stepped on it. The tally counts one vote per device no matter what.
// - Nobody can see who is winning: the game never shows or counts anything, and the pick is sealed with a public key. Only the private key opens it
//   (kept in Tyler's private claude.ai copy, document fm27/votekey). Count with src/real/cvtally.js.
(()=>{try{
 const PUB={kty:'RSA',e:'AQAB',n:'r3yP5FRCiJwvT5uCVHweV5oURymhruieSe5ZTA2j5ghPlyZOXb93TvZRpCZQx1fNBUV151dPmnXPRPaMO99cjaksxcEMK8n6qlAdZB7JN80T-vZLEzkc3zYRCV0OrXpGbSIIrX9wDhtUxBG6fCnxtsibz86VOh_qMlHTeQcaNneFQVJT6O3X4YoLgR4CHDs_ZBx1Ec3RWzsBil1c5CKsynzNd2H2GqDVnEG0m9Rz1ant8P70T6RTKQEAeBmtXve0L10Ek9fDKXVudYS7NQwhSkMaDTO_nBSmFZCWKe7K_ln6xJAgH5qXEeuDUoL0qHCXqCJ2M4sb64RogVAp14KR8Q'};
 window.CVP='CV27-B';window.CVSITE='https://typhizzle.github.io/Football-Man-26/';
 const L=[['Jarsh Fallon','Jarsh Fallon','QB','Buffalo Chills',17,'#00338d','#c60c30',2],['Jah Sawyer','Jah Sawyer','RB','Detroit Gears',0,'#0076b6','#b0b7bc',0],
  ['James Smothers-Ninja','James Smothers-Ninja','WR','Seattle Evergreens',11,'#002244','#69be28',1],['Christopher McCunningham','Christopher McCunningham','RB','San Francisco Gold Rush',23,'#aa0000','#b3995d',1],
  ['Joe Shiesty','Joseph Shiesty','QB','Cincinnati Stripes',9,'#fb4f14','#000000',2],['Fim Willie','Fim Willie','QB','Chicago Icemen',18,'#0b162a','#c83803',0],
  ['Eddie Pretty','Eddie Pretty','QB','San Francisco Gold Rush',13,'#aa0000','#b3995d',1],['Jack Mascott','Jack Mascott','QB','Dallas Cattle Boys',4,'#003594','#869397',3],
  ['Ferb Nandolorean','Ferb Nandolorean','QB','Las Vegas Gamblers',15,'#000000','#a5acaf',0],['JaQuon Barker','JaQuon Barker','RB','Philadelphia Founders',26,'#004c54','#a5acaf',3]];
 window.CVL=L.map(a=>({n:a[0],g:a[1],pos:a[2],tm:a[3],num:a[4],c1:a[5],c2:a[6],d:a[7]}));
 const KY='fm_cv27',got=()=>{try{return JSON.parse(localStorage.getItem(KY)||'null')}catch(e){return null}},put=o=>{try{localStorage.setItem(KY,JSON.stringify(o));return 1}catch(e){return 0}};
 window.cvMine=got;
 // Tyler 2027-01-01: "It ends a week from today": Friday January 8, until midnight Pacific so the whole country gets the full day
 window.CVEND=Date.UTC(2027,0,9,8);window.cvOver=()=>Date.now()>=CVEND;const LEFT=()=>{const h=(CVEND-Date.now())/36e5;return h<24?'Last day to vote!':'Vote ends Friday, January 8.'};
 const nap=ms=>new Promise(r=>setTimeout(r,ms));
 window.cvBox=d=>{let h=2166136261;for(const c of String(d)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return CVP+((h>>>0)%32)};
 const seal=async i=>{const k=await crypto.subtle.importKey('jwk',PUB,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);const b=new Uint8Array(await crypto.subtle.encrypt({name:'RSA-OAEP'},k,new TextEncoder().encode(JSON.stringify({c:i,v:27,t:Math.floor(Date.now()/1000)}))));return btoa(String.fromCharCode(...b))};
 const has=(t,d)=>String(t||'').split('\n').find(x=>x.startsWith(d+':'));
 // puts one line in its box; true once it has been read back
 window.cvDrop=async function(line){const d=line.slice(0,line.indexOf(':')),k=cvBox(d);for(let i=0;i<6;i++){const t=await txGet(k);if(has(t,d))return true;await txPut(k,(t?t.replace(/\n+$/,''):'FMCV27')+'\n'+line);await nap(500+Math.random()*900);if(has(await txGet(k),d))return true}return false};
 window.cvCast=async function(i){const was=got();if(was)return was;if(cvOver())throw new Error('The cover vote has ended.');const d=txDev();if(!d||d==='nodev')throw new Error('This browser is in private mode, so it can\'t save your vote. Open the game in a normal window.');
  const old=has(await txGet(cvBox(d)),d);if(old){const o={c:null,l:old,ok:1};put(o);return o}
  const line=d+':'+await seal(i),o={c:i,l:line,ok:0,t:Date.now()};if(!put(o))throw new Error('This phone is out of space, so your vote can\'t be saved.');
  try{if(await cvDrop(line)){o.ok=1;put(o);return o}throw new Error('The ballot box didn\'t answer.')}catch(e){try{localStorage.removeItem(KY)}catch(x){}throw e}};
 let healed=0;window.cvHeal=async function(){if(healed||webMine())return;healed=1;const o=got();if(!o||!o.l)return;try{if(await cvDrop(o.l)&&!o.ok){o.ok=1;put(o)}}catch(e){healed=0}};
 // ---- the ballot ----
 let PICK=0,ASK=0,BUSY=0;
 const show=i=>{const c=CVL[i];if(!PL.vm)PL.vm={};for(const k in PL.vm)PL.vm[k].visible=false;let m=PL.vm[i];if(!m){const ap=slLook({n:c.g,pos:c.pos});m=PL.vm[i]=mk3({c1:c.c1,c2:c.c2,d:c.d,hc:c.c1,nc:'#ffffff'},1.7,SK[ap.sk]||SK[0],{nm:c.n.split(' ').pop().split('-')[0].toUpperCase(),num:c.num},ap,1,1);m.position.set(0,0,-46);PL.add(m)}m.visible=true;PL.vc=m;PL.vt=0};
 const draw=()=>{const v=got(),c=CVL[PICK],off=webMine();let b;
  if(v)b='<div class=cvok>✅ '+(v.c!=null?'You voted for '+esc(CVL[v.c].n)+'.':'You already voted.')+'<br><small>'+(cvOver()?'The vote has ended. The winner gets revealed soon.':LEFT()+' The winner gets revealed after that.')+'</small></div>';
  else if(BUSY)b='<button disabled><span class=spin></span>Sending your vote…</button>';
  else if(cvOver())b='<div class=cvok>🔒 The vote has ended.<br><small>The winner gets revealed soon.</small></div>';
  else if(off)b='<a class=cva target=_blank rel=noopener href="'+CVSITE+'?vote='+(PICK+1)+'">🗳️ Vote for '+esc(c.n)+' on the website</a><small class=cvs>Opens the website, so all votes count together.</small>';
  else if(ASK)b='<div class=cvq>You only get <b>one vote</b> and you can\'t change it.</div><div class=cvr><button onclick="cvLock()">✅ Lock in my vote</button><button class=g onclick="cvNo()">Go back</button></div>';
  else b='<button onclick="cvAsk()">🗳️ Vote for '+esc(c.n)+'</button><small class=cvs>'+LEFT()+'</small>';
  ui.querySelector('#cvname').innerHTML='<b>'+esc(c.n)+'</b><br>'+c.pos+' · '+esc(c.tm)+' · #'+c.num;ui.querySelector('#cvact').innerHTML=b;
  ui.querySelectorAll('.cvt').forEach((e,i)=>{e.classList.toggle('on',i===PICK);e.setAttribute('aria-pressed',i===PICK)})};
 window.cvPick=function(i){if(BUSY)return;PICK=(i+CVL.length)%CVL.length;ASK=0;show(PICK);draw()};
 window.cvAsk=function(){ASK=1;draw()};window.cvNo=function(){ASK=0;draw()};
 const msg=t=>{const e=document.getElementById('cvmsg');if(e)e.textContent=t||''};
 window.cvLock=async function(){if(BUSY)return;BUSY=1;msg('');draw();let er='';try{await cvCast(PICK)}catch(e){er=String(e&&e.message||e)}BUSY=0;ASK=0;if(!document.getElementById('cvact'))return;draw();if(er)msg(cvOver()?er:er+' Your vote was not counted yet. Try again in a moment.')};
 window.cvBack=function(){scene('cover');menuMain()};
 window.cvOpen=function(i){const v=got();scene('cover');PL.cvm='vote';PL.vm={};[PL.my,PL.mq,PL.mg,PL.cv,PL.fb].forEach(o=>{if(o)o.visible=false});ASK=0;PICK=v&&v.c!=null?v.c:(i>=0&&i<CVL.length?i:0);
  ui.style.display='block';ui.innerHTML='<div class=cvb><div class=cvst><button class="g cvar" aria-label="Previous player" onclick="cvPick(cvAt()-1)">◀</button><button class="g cvar" aria-label="Next player" onclick="cvPick(cvAt()+1)">▶</button></div><div class=cvp><div class=cvh>🗳️ FOOTBALL MAN \'27 COVER VOTE</div><div id=cvname></div><div class=cvg>'+CVL.map((c,k)=>'<button class="g cvt" style="--a:'+c.c1+';--b:'+c.c2+'" onclick="cvPick('+k+')"><i>'+c.num+'</i>'+esc(c.n)+'</button>').join('')+'</div><div id=cvact></div><div id=cvmsg role=status></div><button class=g onclick="cvBack()">◀ Main menu</button></div></div>';ui.scrollTop=0;show(PICK);draw();try{scrH()}catch(e){}};
 window.cvAt=()=>PICK;
 const _q=coverQB;coverQB=function(m,t){if(PL.cvm==='vote'){if(PL.cb)PL.cb.visible=false;if(PL.fb)PL.fb.visible=false;return}return _q.apply(this,arguments)};
 const _t=coverTick;coverTick=function(t,por,dt){const r=_t.apply(this,arguments);try{if(PL.cvm==='vote'&&PL.vc){if(PL.cv)PL.cv.visible=false;const m=PL.vc;PL.vt=(PL.vt||0)+(dt||.016);m.rotation.y=.32+Math.sin(t*.55)*.5;m.position.y=Math.sin(t*2)*.012;if(m.A){const s=Math.sin(t*2)*.03;m.A[0].rotation.z=-.12-s;m.A[1].rotation.z=.12+s;m.A[0].rotation.x=m.A[1].rotation.x=s}
   cm.fov=por?50:42;cm.position.set(0,2.9,-46-(por?13.5:10.5));cm.lookAt(0,por?-.35:2.3,-46);if(!por)cm.translateX(Math.min(440,.54*W)/W*Math.tan(21*Math.PI/180)*10.5*W/H);cm.updateProjectionMatrix();cm.updateMatrixWorld()}}catch(e){}return r};
 const st=document.createElement('style');st.textContent=`
.cvb{min-height:100%;display:flex;flex-direction:column}.cvst{height:37vh;flex:none;display:flex;justify-content:space-between;align-items:center}
.cvst .cvar{width:52px!important;min-height:52px;font-size:20px;padding:0;margin:0;opacity:.9}
.cvp{max-width:440px;width:100%;box-sizing:border-box;margin:0 auto;background:linear-gradient(180deg,#07122bf2,#05080fee);border:2px solid #ffd23b;box-shadow:0 0 0 3px #000;border-radius:12px;padding:10px;text-align:center}
.cvh{color:#ffd23b;font:11px/1.6 'Press Start 2P',monospace}#cvname{color:#dfe8ff;margin:6px 0 8px;font-size:15px;line-height:1.35}#cvname b{font:14px/1.5 'Press Start 2P',monospace;color:#fff}
.cvg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px}
.cvg .cvt{margin:0;padding:6px 8px;min-height:46px;display:flex;align-items:center;gap:8px;text-align:left;font-size:10px;line-height:1.35;background:linear-gradient(90deg,var(--a) 0 42px,#16203a 42px);border:2px solid #000;color:#fff;box-shadow:none}
.cvg .cvt i{flex:0 0 28px;text-align:center;font:400 20px/1 Impact,sans-serif;font-style:normal;color:#fff;text-shadow:1px 1px #000}
.cvg .cvt.on{border-color:#ffd23b;outline:2px solid #ffd23b}
.cvok{background:#0d3b1e;border:2px solid #37c871;border-radius:8px;color:#fff;padding:10px;margin-bottom:8px}.cvq{color:#fff;margin:2px 0 6px}.cvr{display:grid;grid-template-columns:3fr 2fr;gap:6px}
.cva{display:block;background:#5a9e2f;border:3px solid #000;color:#fff;text-decoration:none;padding:13px 8px;font:11px/1.5 'Press Start 2P',monospace;text-shadow:2px 2px #0008;margin-bottom:6px}.cvs{display:block;color:#b9c6e6;margin-bottom:8px}#cvmsg{color:#ffb4a8}#cvmsg:empty{display:none}
@media (orientation:landscape){.cvp{position:fixed;right:max(8px,env(safe-area-inset-right,0px));top:50%;transform:translateY(-50%);max-height:calc(100% - 14px);overflow-y:auto;width:min(440px,54vw)}.cvst{position:fixed;left:max(8px,env(safe-area-inset-left,0px));top:0;height:100%;width:calc(100% - min(440px,54vw) - 34px)}}
.cvote{cursor:pointer}.cvote small{display:block;font-size:16px;line-height:1.3;text-wrap:balance}.cvote .r{grid-template-columns:repeat(5,1fr)!important}.cvote .n{padding:5px 1px!important;color:#fff!important;background:var(--a)!important;font-size:7px!important;border-color:var(--b)!important}.cvote .n i{font-size:22px!important;color:#fff!important}.cvote button{margin:8px 0 0}`;document.head.appendChild(st);
 const _a=menu;menu=function(){const r=_a.apply(this,arguments);try{const q=ui.querySelector('.covq .cq');if(q)q.innerHTML=got()?'<i>✓</i>YOU<br>VOTED':cvOver()?'<i>?</i>WINNER<br>SOON':'<i>?</i>COVER VOTE<br>IS OPEN'}catch(e){}return r};window.menu=menu;
 const last=n=>n.split(' ').pop().split('-');
 const _m=menuMain;menuMain=function(){try{if(PL.cvm==='vote')scene('cover');const u=new URLSearchParams(location.search).get('vote');if(u&&!window.__cvU){window.__cvU=1;try{history.replaceState(null,'',location.pathname)}catch(e){}return cvOpen(u-1)}}catch(e){}
  const r=_m.apply(this,arguments);try{const c=ui.querySelector('.cvote');if(c){const v=got();c.onclick=()=>cvOpen();c.innerHTML='<b class=h>🗳️ '+(cvOver()?'COVER VOTE HAS ENDED':v?'YOUR VOTE IS IN':'COVER VOTE IS OPEN')+'</b><small>'+(v?(v.c!=null?'You voted for '+esc(CVL[v.c].n)+'. ':'')+(cvOver()?'The winner gets revealed soon.':LEFT()+' The winner gets revealed after that.'):cvOver()?'The winner gets revealed soon.':'Who should be on the cover of Football Man \'27? Everybody gets one vote. '+LEFT())+'</small>'+(v||cvOver()?'':'<div class=r>'+CVL.map(x=>'<div class=n style="--a:'+x.c1+';--b:'+x.c2+'"><i>'+x.num+'</i>'+esc(last(x.n)[0]).toUpperCase()+'</div>').join('')+'</div><button onclick="event.stopPropagation();cvOpen()">🗳️ Vote now</button>')}setTimeout(()=>cvHeal(),2500)}catch(e){console.log('m359 menu',e)}return r};window.menuMain=menuMain;
}catch(e){console.log('m359',e)}})();
