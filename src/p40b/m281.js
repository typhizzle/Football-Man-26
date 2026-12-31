// ===== 🏃 RUNNING BACK MODE — money and awards (Tyler: "same as quarterback ... little less money") =====
// • Contracts: every user-contract screen (extension, free agency, "demand the max") uses the RUNNING BACK max ($35M in 2026 rising
//   to $65M, m275) instead of the QB max; market value scales the same way. CPU quarterbacks' money is untouched.
// • College: you are on the Heisman ballot as a back (rushing + receiving), "All-American RB", and the best back in the country
//   wins the Doak Walkin' Award. The QB-only awards (Golden Arm, O'Brine) are never given to a back.
// • Pros: MVP / OPOY / OROY / Ultra Bowl MVP ballots read your running back line (see p47 lgAwards patch); you are left off the
//   QB rankings and put on the MVP ladder as a back.
(()=>{
const RBC=()=>{try{return typeof rbCareer==='function'&&rbCareer()}catch(e){return false}};
// --- contracts: the QB max inside the user's own contract screens means the RB max
(()=>{const _c=capMax;capMax=function(p,n){if(window._rbCt&&p==='QB')return _c.call(this,'RB',n);return _c.apply(this,arguments)};window.capMax=capMax})();
['mval','negOffer','negUI','negAct','faV','faSign','negotiate'].forEach(nm=>{try{const f=window[nm];if(typeof f!=='function')return;const w=function(){if(!RBC())return f.apply(this,arguments);const was=window._rbCt;window._rbCt=1;try{return f.apply(this,arguments)}finally{window._rbCt=was}};window[nm]=w;try{eval(nm+'=w')}catch(e){}}catch(e){}});
// the words on the extension screen
(()=>{const _n=window.negUI;const w=function(){const r=_n.apply(this,arguments);try{if(RBC()&&ui){ui.innerHTML=ui.innerHTML.replace('only for elite quarterbacks','only for elite running backs').replace(/The QB max goes up to \$[\d.]+M next offseason \(top: \$90M\)\.|The QB max is at its top \(\$90M\)\./,()=>{const a=capMax('RB'),b=capMax('RB',(typeof capN==='function'?capN():0)+1);return a>=65?'The RB max is at its top ($65M).':`The RB max goes up to $${b}M next offseason (top: $65M).`})}}catch(e){}return r};window.negUI=w;try{negUI=w}catch(e){}})();
// --- college awards
(()=>{const _m=mkCsum;mkCsum=function(){const n0=(S.aw||[]).length;const r=_m.apply(this,arguments);try{if(!RBC())return r;const tag='College yr '+S.cy+': ';
  for(let i=n0;i<S.aw.length;i++)if(S.aw[i]===tag+'All-American QB')S.aw[i]=tag+'All-American RB';
  if(S.csum&&S.csum.aw)S.csum.aw=S.csum.aw.map(a=>a==='All-American QB'?'All-American RB':a);
  const L=hwRace().filter(x=>x.pos==='RB'),b=L[0];if(b&&S.csum){S.csum.ra=b.n;if(b.me&&!S.aw.includes(tag+"Doak Walkin' Award (best RB)")){S.aw.push(tag+"Doak Walkin' Award (best RB)");if(S.csum.aw)S.csum.aw.push("Doak Walkin' Award (best RB)")}}save()}catch(e){console.warn('rb csum',e)}return r};window.mkCsum=mkCsum})();
(()=>{const _h=csumHtml;csumHtml=function(){let h=_h.apply(this,arguments);try{if(RBC()&&S.csum&&S.csum.ra)h=h.replace('<br>Heisman race:',`<br>Doak Walkin' Award (best RB): ${S.csum.ra}<br>Heisman race:`)}catch(e){}return h};window.csumHtml=csumHtml})();
// --- pro rankings / MVP ladder
(()=>{const _q=gpQBR;gpQBR=function(){const L=_q.apply(this,arguments);try{if(RBC())return L.filter(x=>!x.me)}catch(e){}return L};window.gpQBR=gpQBR})();
(()=>{const _m=gpMVP;gpMVP=function(){let L=_m.apply(this,arguments);try{if(RBC()&&S.stage==='pro'){const s=S.ss||{},y=(s.ry||0)+(s.recy||0),td=(s.rtd||0)+(s.rectd||0),W=(S.T[0]||{}).w||0;
  L=L.concat([{n:S.name,tm:tAb(S.T[0]),ovr:qo(S.q),y,td,int:0,g:s.g||0,me:1,rb:1,mv:y/14+td*5+W*3-12}]).sort((a,b)=>b.mv-a.mv).slice(0,5)}}catch(e){}return L};window.gpMVP=gpMVP})();
// --- simmed pro games: the team plays with its real QB (same as college/HS sims in m277); the result line shows your RB line
(()=>{const _p=psim;psim=function(){if(!RBC()||window._rbHold)return _p.apply(this,arguments);/* already lent out by simUser: a second swap would remember the borrowed ratings as his own */window._rbLast=null;let swap=null;
 try{const L=rost('h.0'),qb=rbTQ(L),qo_=qb.ovr||60,me=rbcOvr(S.q),st=!!S.instS||me>=(typeof rbRoomTop==='function'?rbRoomTop():50)-2;window._rbQ=S.q;window._rbStarter=st;
  swap={q:S.q,sq:S.sq,S};window._rbHold=swap;window._rbSim=1;const k=st?qo_:qo_-12;S.q={acc:k,pow:k,awr:k,mob:k,sec:k,trk:k};S.sq=st?qo_-20:qo_}catch(e){swap=null}
 let r;try{r=_p.apply(this,arguments)}finally{if(swap){S.q=swap.q;S.sq=swap.sq;window._rbQ=null;window._rbSim=0;window._rbHold=null}}
 try{if(window._rbLast&&typeof HM==='string'){const s=window._rbLast;HM=HM.replace(/· \d+\/\d+, \d+ yds, \d+ TD, \d+ INT/,'· '+s.rc+' car, '+s.ry+' yds, '+s.rtd+' TD, '+s.rec+' rec, '+s.recy+' yds')}}catch(e){}return r};window.psim=psim})();
// --- energy (Tyler's RB spec, kept simple): every carry or catch tires you a little, more on a long run; you get it back while
//     the clock runs and you are not carrying (the other team's drives, timeouts, between quarters). Tired = up to 12% slower.
//     Shown as ⚡ next to the move buttons. Starts full every game.
(()=>{const _s=setup;setup=function(sw){const r=_s.apply(this,arguments);try{if(rbOn()&&g.pl&&g.pl.rb&&g.pl.rb.me){const t=g.clk||0;if(g.rbF==null){g.rbF=0;g.rbFt=t}
  g.rbF=Math.max(0,g.rbF-Math.max(0,t-(g.rbFt||0))/60*8);g.rbFt=t;g.pl.rb.sp*=1-.12*g.rbF/100;g.pl.rbF0=g.rbF}}catch(e){}return r};window.setup=setup})();
(()=>{const _e=endPlay;endPlay=function(){const P=g&&g.pl;let mine=false;try{mine=rbOn()&&P&&!P.done&&P.rb&&P.rb.me&&P.car===P.rb}catch(e){}const r=_e.apply(this,arguments);
  try{if(mine){g.rbF=Math.min(100,(g.rbF||0)+5+(P.t>6?3:0));g.rbFt=g.clk||0}}catch(e){}return r};window.endPlay=endPlay})();
(()=>{const _d=draw;draw=function(){const r=_d.apply(this,arguments);try{let e=document.getElementById('rbfat');const b=document.getElementById('rbbar'),on=b&&b.style.display!=='none'&&g&&g.rbF!=null;
  if(!e&&on){e=document.createElement('div');e.id='rbfat';e.style.cssText='position:fixed;right:10px;z-index:31;font:700 13px system-ui;color:#fff;text-shadow:0 1px 2px #000;pointer-events:none';document.body.appendChild(e)}
  if(e){e.style.display=on?'block':'none';if(on){const v=Math.round(100-g.rbF);e.textContent='⚡ '+v+'%';e.style.color=v<40?'#ff6b6b':v<70?'#ffd166':'#7bed9f';const rc=b.getBoundingClientRect();e.style.bottom=(innerHeight-rc.top+4)+'px'}}}catch(x){}return r};window.draw=draw})();
})();
