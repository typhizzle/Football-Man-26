// ===== 🏃 RUNNING BACK MODE — play as an existing running back (Tyler: "Should be able to play as any existing running backs too,
//        from college to pro. Same things as quarterbacks pretty much. Just remember to maintain PLM") =====
// With "Running back" picked on the new-career screen, the two "existing player" buttons list running backs instead of QBs.
//  • Pro: every team's back. You become him: his team, age, rating, number, and his stats so far (his recorded seasons when the save
//    has them, otherwise estimated like the QB version). His roster spot is filled by the best free-agent back, who signs with the
//    team (a real player moving, nobody made up, nobody deleted); only if there is no free-agent back does the team sign a rookie.
//  • College: pick the school, then the back. You become him (his class, rating, number); his spot goes to a walk-on.
//  Player Lives Matter: one man, one record. The man you take over is you now; he never appears twice.
(()=>{
const isRBsel=()=>(($('#pos')||{}).value==='RB');
const nm=()=>NF[Math.random()*NF.length|0]+' '+NL[Math.random()*NL.length|0];
const freshName=L=>{const have=new Set();try{for(const k in S.ro){const R_=S.ro[k];if(Array.isArray(R_))R_.forEach(x=>x&&have.add(x.n))}}catch(e){}(L||[]).forEach(x=>x&&have.add(x.n));let n=nm(),g=0;while((have.has(n)||n===S.name)&&g++<50)n=nm();return n};
// Tyler 2026-12-05: a takeover never puts anybody "in your spot". You ARE the man you took over, so you start. The empty roster slot he
// leaves behind is filled the way a real team would: the best back already on the roster moves up into it, and the new man (a free
// agent in the pros, a walk-on in college) joins at the end of the bench. No message about it.
const keepMk=(old,nw)=>{if(old&&nw)['dn','qn','qp'].forEach(f=>{if(old[f]!==undefined)nw[f]=old[f]})};
const benchRB=(L,k)=>{let bj=-1;(L||[]).forEach((z,j)=>{if(j>=23&&j!==k&&z&&z.pos==='RB'&&z.n!==S.name&&(bj<0||(z.ovr||0)>(L[bj].ovr||0)))bj=j});return bj};
const fillSlot=(L,k,rep)=>{const j=k<23?benchRB(L,k):-1;if(j<0){keepMk(L[k],rep);L[k]=rep;return}const up=L[j];keepMk(L[j],rep);L[k]=up;L[j]=rep};
window.rbFillSlot=fillSlot;
const jyName=()=>{try{S.jy=S.jy||{};S.jy.nm=(typeof nmLast==='function'?nmLast(S.name):String(S.name).split(' ').lnPop()).toUpperCase();S.jyFor=S.name}catch(e){}};
function fitOvr(t){const b0={...S.q};let lo=31,hi=160,best=null;for(let k=0;k<30;k++){const m=(lo+hi)/2;S.q={...b0};rescaleTo(m);const o=qo(S.q);if(!best||Math.abs(o-t)<Math.abs(qo(best)-t))best={...S.q};if(o<t)lo=m;else if(o>t)hi=m;else break}S.q=best;S.q.rb=1}
// ---------- pro ----------
window.rbTkList=function(){const out=[];try{(S.pro||[]).forEach((t,i)=>{const L=rost('p.'+i);(L||[]).forEach((x,k)=>{if(x&&x.pos==='RB'&&x.n)out.push({i,k,n:x.n,ovr:x.ovr||60,age:x.age||25,team:tn(t)})})})}catch(e){}return out.sort((a,b)=>b.ovr-a.ovr)};
window.rbTkStart=function(){try{start()}catch(e){console.warn(e)}setTimeout(rbTkPick,60)};
window.rbTkPick=function(){const L=rbTkList();ui.style.display='block';ovHide();ui.innerHTML=`<div><h2>🎭 Play as an existing pro RB</h2><div class=card><small>You take over his career where it is right now: his team, age, rating and number. Your career starts at week 1 of the season.</small></div>
 <div class=card>${L.map(e=>`<div class=row style="font-size:16px;gap:6px"><span><b>${esc(e.n)}</b> <small>${esc(e.team)}</small><br><small>RB ${e.ovr} · age ${e.age}</small></span><button class=g style="width:auto;flex:none" onclick="rbTkGo(${e.i},${e.k})">Play</button></div>`).join('')}</div><button class=g onclick=menuMain()>Back</button></div>`;ui.scrollTop=0};
window.rbTkGo=function(ti,k){try{const L0=rost('p.'+ti),x=L0&&L0[k];if(!x||x.pos!=='RB')return;const me={...x};
 // his spot: the best free-agent back signs; otherwise a rookie
 let rep=null;try{const fa=S.ro&&Array.isArray(S.ro.fa)?S.ro.fa:[];let bi=-1;fa.forEach((z,i)=>{if(z&&z.pos==='RB'&&(bi<0||(z.ovr||0)>(fa[bi].ovr||0)))bi=i});if(bi>=0){rep=fa.splice(bi,1)[0];rep.tm=rep.tm||[]}}catch(e){}
 if(!rep)rep={n:freshName(L0),pos:'RB',num:me.num===20?21:20,ovr:cl((me.ovr||70)-14,52,72),cls:0,age:22,pot:cl((me.ovr||70)-6,55,80),qp:1,ny:0,h:[],cs:{},tm:[],aw:{}};
 fillSlot(L0,k,rep);
 S.name=me.n;jyName();S.age=me.age||25;S.num=me.num||S.num;S.y0=2026-(S.hist||[]).length;S.dr={done:0,pk:224,P:[],picks:[]};S.npxd=1;
 const was=TKGO;TKGO=1;try{proStart(ti,-1)}catch(e){console.warn(e)}finally{TKGO=was}ovHide();
 fitOvr(me.ovr||70);const yrs=Math.max(1,(me.age||25)-21);S.py=yrs;S.tkY=yrs;S.tk=me.n;S.tkyf=1;S.tkRB=1;
 try{const L=rost('h.0');if(L[0]&&L[0].n===S.name){L[0].ovr=qo(S.q);L[0].num=me.num||L[0].num;L[0].pos='RB';L[0].age=S.age}}catch(e){}
 try{rbSync()}catch(e){}
 const o=me.ovr||70,sal=+Math.min(capMax('RB'),Math.max(1,(o-68)*1.15)).toFixed(1);S.ct={yrs:2+(o>=90?1:0),sal,gtd:o>=88?70:35,inc:0,team:tn(S.T[0])};
 S.cash=Math.round(yrs*Math.max(sal,(o-68)*.9)*.42*1e6/1000)*1000;S.pop=cl(Math.round(50+(o-80)*1.5),35,100);S.aw=o>=90?['Pro yr '+yrs+': Pro Bowl']:[];
 // his numbers so far: his recorded seasons if the save has them, else an estimate from age and rating
 const n=yrs-1,rec=(me.pre22x&&me.pre22x.h)||[];let ry=0,rtd=0,recy=0,rectd=0;rec.forEach(v=>{ry+=v[2]||0;rtd+=v[3]||0;recy+=v[4]||0;rectd+=v[5]||0});(me.h||[]).forEach(v=>{ry+=v[2]||0;rtd+=v[3]||0;recy+=v[4]||0;rectd+=v[5]||0});
 const sz=rec.length+(me.h||[]).length,ny=Math.max(n,sz);if(!sz&&n){ry=Math.round(n*cl(700+(o-75)*45,250,1700));rtd=Math.round(n*cl(6+(o-75)*.35,1,16));recy=Math.round(n*cl(220+(o-75)*12,60,700));rectd=Math.round(n*cl(1+(o-75)*.08,0,5))}
 const g=ny*16,w=Math.round(g*.5),rc=Math.round(ry/cl(4+(o-75)/40,3.6,5.4)),rcv=Math.round(recy/8.5);
 S.cst={pro:{reg:{...Z(),g,w,l:g-w,rc,ry,rtd,rec:rcv,recy,rectd,fum:Math.round(ny*2)},post:{...Z()}}};S.cs={...S.cst.pro.reg};
 S.hz=S.cash>=30e6?'estate':S.cash>=9e6?'mansion':S.cash>=2.5e6?'lux':S.cash>=750000?'house2':'apt';S.hzo=[S.hz];
 HM='🎭 You are now '+me.n+', the starting running back for the '+tn(S.T[0])+'. '+'Career totals before today are '+(sz?'his recorded seasons.':'estimated from his age and rating.');save();hub()}catch(e){console.warn('rb takeover',e);hub()}};
// ---------- college ----------
window.rbTcStart=function(){try{start()}catch(e){console.warn(e)}setTimeout(rbTcPick,60)};
window.rbTcPick=function(){const T=[];try{(S.col||[]).forEach((c,ci)=>(c.t||[]).forEach(t=>T.push({n:t.n,ovr:t.ovr||70,ci,cf:c.n})))}catch(e){}T.sort((a,b)=>b.ovr-a.ovr);ui.style.display='block';ovHide();
 ui.innerHTML=`<div><h2>🎓 Play as an existing college RB</h2><div class=card><small>Pick the school, then pick the running back. You take over his college career where it is right now: his school, his class and his rating. Your career starts at week 1 of this college season.</small></div>
 <div class=card>${T.map(t=>`<div class=row style="font-size:16px;gap:6px"><span><b>${esc(t.n)}</b><br><small>${esc(t.cf)} · team ${t.ovr}</small></span><button class=g style="width:auto;flex:none" onclick="rbTcSchool('${String(t.n).replace(/'/g,"\\'")}')">Backs</button></div>`).join('')}</div><button class=g onclick=menuMain()>Back</button></div>`;ui.scrollTop=0};
window.rbTcSchool=function(team){try{S.yr=5;S.grd=S.grd||{};S.grd.hs=1;S.tkc=1;S.y0=2026-(S.hist||[]).length;enroll(team);ovHide();rbTcBacks()}catch(e){console.warn(e);hub()}};
window.rbTcBacks=function(){const L=rost('h.0'),B=[];L.forEach((x,k)=>{if(k>0&&x&&x.pos==='RB'&&x.n!==S.name)B.push({k,n:x.n,ovr:x.ovr||60,cls:x.cls||1,num:x.num})});ui.style.display='block';
 ui.innerHTML=`<div><h2>🎓 ${esc(S.T[0].n)} running backs</h2><div class=card>${B.map(b=>`<div class=row style="font-size:16px;gap:6px"><span><b>${esc(b.n)}</b><br><small>RB ${b.ovr} · ${['','Freshman','Sophomore','Junior','Senior'][Math.min(4,b.cls)]}</small></span><button class=g style="width:auto;flex:none" onclick="rbTcGo(${b.k})">Play</button></div>`).join('')||'<small>No running backs on this roster.</small>'}</div><button class=g onclick="rbTcPick()">Pick another school</button></div>`;ui.scrollTop=0};
window.rbTcGo=function(k){try{const L=rost('h.0'),x=L[k];if(!x||k===0||x.pos!=='RB')return;const me={...x},cls=Math.min(4,me.cls||1);
 fillSlot(L,k,{n:freshName(L),pos:'RB',num:me.num===34?35:34,ovr:cl((me.ovr||60)-12,45,70),cls:1,age:18,pot:cl((me.ovr||60)-2,50,80),qp:1,ny:0,h:[],cs:{},tm:[],aw:{},walk:1});
 S.name=me.n;jyName();S.num=me.num||S.num;S.age=17+cls;S.cy=cls;fitOvr(me.ovr||60);
 L[0]={...L[0],n:me.n,pos:'RB',num:me.num||L[0].num,ovr:qo(S.q)};try{rbSync()}catch(e){}
 HM='🎓 You are '+me.n+', '+['','freshman','sophomore','junior','senior'][cls]+' RB at '+S.T[0].n+'. Week 1 is up.';save();hub()}catch(e){console.warn('rb col takeover',e);hub()}};
// ---------- the new-career buttons follow the Position pick ----------
(()=>{const _t=tkStart;tkStart=function(){if(isRBsel())return rbTkStart();return _t.apply(this,arguments)};window.tkStart=tkStart})();
(()=>{const _t=window.tcStart;window.tcStart=function(){if(isRBsel())return rbTcStart();return _t.apply(this,arguments)};try{tcStart=window.tcStart}catch(e){}})();
(()=>{const _p=window.rbPosUI;window.rbPosUI=function(){const r=_p.apply(this,arguments);try{const rb=isRBsel();ui.querySelectorAll('button').forEach(b=>{const oc=b.getAttribute('onclick')||'';if(/tkStart\(\)/.test(oc)){b.textContent='🎭 Play as an existing pro '+(rb?'RB':'QB');b.style.display=''}if(/tcStart\(\)/.test(oc)){b.textContent='🎓 Play as an existing college '+(rb?'RB':'QB');b.style.display=''}})}catch(e){}return r}})();
// Tyler 2026-12-04: "When you click on running back, there's no play as existing running back ... when you go back to click quarterback, the
// play as existing quarterback goes away." The older QB-only rule (m276) hid these two buttons for RB; they are meant for both, so they always show.
// Proven by pos2.js (tapping QB / RB back and forth, both buttons stay, say the right position and open the right list).
})();
