// ===== 🏃 RUNNING BACK MODE — STAGE 1, part 2: the coach's call, buttons, controller & keyboard, vision, stats =====
(()=>{
const rbOnL=()=>{try{return rbOn()&&g.ph==='live'}catch(e){return false}};
// ---------------- the coach calls the play (realistic mix; you just hike it) ----------------
function rbChoose(){const pick=t=>{const out=[];for(const c in PB)PB[c].forEach((p,i)=>{if(t.includes(p[1]))out.push([c,i])});return out[Math.floor(Math.random()*out.length)]};
 const rem=(g.clk<1800?1800:3600)-g.clk,lead=g.s[0]-g.s[1];let pr=.56;
 if(g.two||g.tg<=2)pr=.72;else if(g.dn===3&&g.tg>=7)pr=.22;else if(g.dn===2&&g.tg>=9)pr=.42;
 if(g.clk>=3000&&lead<0&&rem<300)pr=.25;if(g.clk>=3000&&lead>0&&rem<360)pr=.8;if(100-g.y<=5)pr=Math.max(pr,.62);
 return Math.random()<pr?pick(['run']):pick(['pass','pa','screen'])}
window.rbChoose=rbChoose;
const RTX={swing:'swing route out of the backfield',flat:'flat route',screen:'screen: let the blockers set up in front of you',stay:'stay in and block, then release as a checkdown',drag:'drag across the middle',wheel:'wheel route up the sideline'};
// Tyler 2026-12-05: "you still need to be able to call the plays like you're the quarterback" + the big coach's-call card "is in the way
// and ... you can't get it off the screen" + "running back controls should just probably be in the main menu".
// So: you call the play from the normal playbook (the coach's pick is one tap away at the top of it), and on the line a small note
// says your job on that play; tap ✕ and it's gone. RB controls live in the pause menu and in Settings (m298).
(()=>{const _p=pui;pui=function(){const r=_p.apply(this,arguments);try{if(rbOn())rbNote()}catch(e){}return r};window.pui=pui})();
window.rbNote=function(){try{let d=document.getElementById('rbnote');const P_=typeof g!=='undefined'&&g;
 const ovEl=document.getElementById('ov'),menu=(ovEl&&getComputedStyle(ovEl).display!=='none')||(ui&&ui.style.display!=='none'&&ui.innerHTML.length>0&&getComputedStyle(ui).display!=='none')||g.paused;
 const show=P_&&!menu&&rbOn()&&g.ph==='pre'&&g.stage==='line'&&!g.am&&!(typeof TST!=='undefined'&&TST)&&g.sel&&PB[g.sel[0]]&&PB[g.sel[0]][g.sel[1]];
 if(!show){if(d)d.style.display='none';return}
 const pl=PB[g.sel[0]][g.sel[1]],key=[g.s,g.clk,g.y,g.dn,g.sel].join('|');if(g.rbnX===key){if(d)d.style.display='none';return}
 if(!d){d=document.createElement('div');d.id='rbnote';d.className='rbcall';document.body.appendChild(d)}
 const lb=document.getElementById('lb'),q=lb&&lb.style.display!=='none'?lb.getBoundingClientRect():null,top=q&&q.height?Math.round(q.bottom+6):Math.round(innerHeight*.12);
 d.style.cssText='position:fixed;left:6px;top:'+top+'px;max-width:min(300px,62vw);z-index:6;background:#0d47a1e6;color:#fff;border-radius:10px;padding:5px 30px 5px 9px;font:600 13px/1.3 system-ui;box-shadow:0 2px 8px #0006';
 const run=pl[1]==='run',st=pl[1]==='st',rt=String(pl[2]).split(',')[4]||'stay';
 const job=st?'Special teams: stay on the sideline.':run?'Take the handoff, hit the hole.':'Your route: '+(RTX[rt]||rt)+'. 🙋 OPEN calls for the ball.';
 d.innerHTML='<b>'+esc(pl[0])+'</b> · '+job+'<button aria-label="Close" onclick="g.rbnX=\''+key.replace(/'/g,'')+'\';rbNote()" style="position:absolute;right:2px;top:2px;width:26px;height:26px;margin:0;padding:0;border-radius:8px;background:#ffffff33;color:#fff;font:800 14px system-ui;border:0">✕</button>'}catch(e){}};
setInterval(()=>{try{if(typeof g!=='undefined'&&g&&rbOn())rbNote();else{const d=document.getElementById('rbnote');if(d)d.style.display='none'}}catch(e){}},200);
window.rbHelp=function(){ovShow(`<h2>🎮 Running back controls</h2><div class=card style="text-align:left;font-size:14px"><b>Touch</b><br>Drag anywhere to run · hold SPRINT · swipe left/right or ◀ JUKE ▶ · SPIN · STIFF (stiff arm) · TRUCK · DIVE · HURDLE · 🙋 OPEN (call for the pass before the throw)<br><br><b>Controller</b><br>Left stick run · R2 sprint · right stick left/right juke, up truck · B spin · A stiff arm · X / Square dive · Y / Triangle hurdle · R1 call for pass · A hikes the ball<br><br><b>Keyboard</b><br>WASD / arrows run · Shift sprint · Z / C juke left/right · Q spin · E stiff arm · F truck · X dive · V hurdle · R call for pass</div><p><small>The green arrows show the hole your blockers are opening; yellow is a cutback lane (vision 78+). Better vision = sooner and more accurate.</small></p><button onclick=ovHide()>Got it</button>`)};
// ---------------- on-screen buttons (touch) ----------------
function bar(){let b=document.getElementById('rbbar');if(!b){b=document.createElement('div');b.id='rbbar';b.style.cssText='position:fixed;right:8px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:30;display:none;grid-template-columns:repeat(3,62px);gap:6px;touch-action:none';
  const B=[['SPRINT','',1],['SPIN','rbSpin()'],['STIFF','rbStiff()'],['TRUCK','rbTruck()'],['DIVE','rbDive()'],['HURDLE','rbHurdle()'],['◀ JUKE','rbJuke(-1)'],['JUKE ▶','rbJuke(1)'],['🙋 OPEN','rbCall()']];
  b.innerHTML=B.map(([t,f,h])=>`<button data-rb="${t}" style="margin:0;padding:10px 2px;font:800 12px system-ui;border-radius:12px;background:${h?'#2e7d32':'#263238cc'};color:#fff;border:2px solid #ffffff55" ${f?`onclick="${f}"`:''}>${t}</button>`).join('');document.body.appendChild(b);
  const sp=b.querySelector('[data-rb="SPRINT"]');['pointerdown','touchstart'].forEach(ev=>sp.addEventListener(ev,e=>{RBIN.spr=1;e.stopPropagation()},{passive:true}));['pointerup','pointercancel','pointerleave','touchend'].forEach(ev=>sp.addEventListener(ev,()=>{RBIN.spr=0}));
  b.querySelectorAll('button').forEach(x=>['pointerdown','touchstart','mousedown'].forEach(ev=>x.addEventListener(ev,e=>e.stopPropagation(),{passive:true})))}return b}
window.rbBar=bar;
function barTick(){try{const b=bar(),on=rbOnL(),P=g&&g.pl;b.style.display=on?'grid':'none';if(!on)return;const mine=P.car===P.rb,pre=!P.passed&&P.call.t!=='run'&&P.car===P.qb;
 b.querySelectorAll('button').forEach(x=>{const t=x.dataset.rb;x.style.visibility=(t==='🙋 OPEN'?pre&&!P.cfp:mine||t==='SPRINT')?'visible':'hidden'})}catch(e){}}
// ---------------- keyboard ----------------
const KEYS={q:'rbSpin()',e:'rbStiff()',f:'rbTruck()',z:'rbJuke(-1)',c:'rbJuke(1)',x:'rbDive()',v:'rbHurdle()',r:'rbCall()'};
addEventListener('keydown',e=>{try{if(!rbOnL()||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='Shift'){RBIN.spr=1;return}const f=KEYS[String(e.key).toLowerCase()];if(f&&!e.repeat){e.preventDefault();(new Function(f))()}}catch(x){}});
addEventListener('keyup',e=>{if(e.key==='Shift')RBIN.spr=0});
// ---------------- controller: A stiff arm, B spin (built in), X dive, Y hurdle, R1 call for pass, R2 sprint, right stick juke/truck (built in) ----------------
const PADP={};(()=>{const _c=window.ctlStep;window.ctlStep=function(){const r=typeof _c==='function'?_c.apply(this,arguments):undefined;try{if(!rbOnL())return r;const pad=[...(navigator.getGamepads?navigator.getGamepads():[])].find(p=>p&&p.connected);if(!pad)return r;
 const prs=i=>!!(pad.buttons[i]&&(pad.buttons[i].pressed||pad.buttons[i].value>.4)),edge=i=>{const v=prs(i),w=!PADP[i]&&v;PADP[i]=v;return w};
 RBIN.spr=prs(7)?1:(RBIN.padSpr?0:RBIN.spr);RBIN.padSpr=prs(7);
 if(edge(0))rbStiff();if(edge(2))rbDive();if(edge(3))rbHurdle();if(edge(5))rbCall()}catch(e){}return r}})();
// ---------------- vision: where the hole is (sooner, sharper and with cutbacks the better your vision) ----------------
function laneScore(P,x,y0,c){let t=0;P.def.forEach(d=>{const dd=Math.hypot(d.x-x,d.y-y0);if(dd>7)return;const held=d.pb&&!d.beat;t+=(held?.35:1)*Math.exp(-dd/(held?1.2:2.2))});return t+Math.abs(x-c.x)*.035}
function vision(P){const c=P.rb,v=(S.q.vis||60),now=P.t;if(!P.vis)P.vis={t:-9,x:c.x,cb:null};const V=P.vis,every=.12+(100-v)*.009;if(now-V.t<every)return V;V.t=now;
 const y0=g.los+1.2;let best=null,bs=1e9;for(let x=Math.max(3,c.x-11);x<=Math.min(50.3,c.x+11);x+=.75){const s=laneScore(P,x,y0,c);if(s<bs){bs=s;best=x}}
 const err=(100-v)/9*(Math.random()*2-1);V.x=cl(best+err,2,51.3);V.cb=null;
 if(v>=78){let cb=null,cs=1e9;for(let x=Math.max(3,c.x-14);x<=Math.min(50.3,c.x+14);x+=.75){if(Math.sign(x-c.x)===Math.sign(best-c.x)||Math.abs(x-best)<5)continue;const s=laneScore(P,x,y0,c);if(s<cs){cs=s;cb=x}}if(cb!=null&&cs<bs*1.35)V.cb=cb}
 return V}
window.rbVision=vision;
function chev(x,y,col,a,lab){const p=pj(x,y,.05);if(!p)return;const s=Math.max(10,Math.min(26,sc*1.2||14));cx.save();cx.globalAlpha=a;cx.fillStyle=col;cx.strokeStyle='#00000088';cx.lineWidth=2;
 for(let k=0;k<2;k++){const yy=p[1]-k*s*.8;cx.beginPath();cx.moveTo(p[0]-s,yy+s*.35);cx.lineTo(p[0],yy-s*.4);cx.lineTo(p[0]+s,yy+s*.35);cx.lineTo(p[0]+s*.6,yy+s*.55);cx.lineTo(p[0],yy-s*.05);cx.lineTo(p[0]-s*.6,yy+s*.55);cx.closePath();cx.fill();cx.stroke()}
 if(lab){cx.font='700 12px system-ui';cx.textAlign='center';cx.fillStyle='#fff';cx.fillText(lab,p[0],p[1]+s)}cx.restore()}
(()=>{const _d=draw;draw=function(){const r=_d.apply(this,arguments);try{barTick();const P=g&&g.pl;if(rbOnL()&&P&&P.call&&P.call.t==='run'&&P.rb.me&&!P.done&&P.rb.y<g.los+4){const V=vision(P),y0=g.los+1.2;chev(V.x,y0,'#00e676',.82,'');if(V.cb!=null)chev(V.cb,y0,'#ffeb3b',.6,'cutback')}}catch(e){}return r};window.draw=draw})();
// ---------------- stat lines and the coach's grade for a running back ----------------
window.rbSline=s=>{const c=s.rc||0,y=s.ry||0;return `${c} car · ${y} rush yds${c?' ('+(y/c).toFixed(1)+')':''} · ${s.rtd||0} rush TD · ${s.rec||0} rec · ${s.recy||0} rec yds · ${s.rectd||0} rec TD · ${s.fum||0} fum`};
window.rbGsc=(st,w)=>{if(!st.rbm&&!st.rc&&window._rbLast)st=window._rbLast;const c=st.rc||0,y=st.ry||0;return cl(Math.round(50+(y-50)/5+(st.rtd||0)*7+(st.recy||0)/7+(st.rectd||0)*6+(c>=5?(y/c-4)*3:0)-(st.fum||0)*9-(st.drp||0)*2+(w?6:-4)),0,100)};
// career totals: the new keys start at zero (QB careers are untouched)
const RBS=['rc','rec','recy','rectd','tgt','btk'];
(()=>{const _a=addStats;addStats=function(st,w,post){try{if(rbCareer()){if(!st.rbm)st=rbSimLine(st,w);const sg=S.stage||'hs';S.cst=S.cst||{};const B=(S.cst[sg]=S.cst[sg]||{reg:Z(),post:Z()})[post?'post':'reg'];
  [S.ss,S.cs,B,S.ssr].forEach(o=>{if(o)RBS.concat(['ry','rtd','fum','drp']).forEach(k=>{if(o[k]==null)o[k]=0})});['lng','lngr'].forEach(k=>delete st[k]);delete st.rbm}}catch(e){console.warn('rb addStats',e)}return _a.call(this,st,w,post)};window.addStats=addStats})();
// a simulated game for a running back: carries, yards and catches from your ratings (same idea as a QB's simmed line); never passing
function rbSimLine(st,w){const Q=window._rbQ||S.q,bk=window._rbStarter===false,o=rbcOvr(Q),car=bk?ri(2,7):ri(13,23),ypc=cl(3.3+(o-60)/14+(typeof gs==='function'?gs():0)*.7,1.8,8.5),ry=Math.round(car*ypc),rtd=Math.random()<cl(.25+(o-60)/80,.1,.7)?(Math.random()<.35?2:1):0,rec=bk?ri(0,1):ri(0,4),recy=rec?Math.round(rec*cl(6+(Q.cth-60)/12+(Math.random()-.5)*4,2,14)):0;
 const out={...Z(),rc:car,ry,rtd,rec,recy,rectd:rec&&Math.random()<.12?1:0,fum:Math.random()<cl(.12-(Q.car-60)/400,.02,.2)?(bk?0:1):0};window._rbLast=out;return out}
window.rbSimLine=rbSimLine;
// the box score of a simmed game shows exactly your simmed line (so your season page and the box scores agree)
function rbSimBox(w,oi,sc,L){const B=bxMake(w,0,oi,sc[0],sc[1],null);if(!B||!B.A)return;const A=B.A;
 let me=(A.rush||[]).find(x=>x.n===S.name);if(!me){me={n:S.name,p:'RB'};A.rush=[me].concat(A.rush||[])}Object.assign(me,{c:L.rc,y:L.ry,td:L.rtd});A.ry=(A.rush||[]).reduce((a,x)=>a+(x.y||0),0);
 let rc=(A.rec||[]).find(x=>x.n===S.name);if(L.rec){if(!rc){rc={n:S.name,p:'RB'};A.rec=(A.rec||[]).concat([rc])}Object.assign(rc,{c:L.rec,y:L.recy,td:L.rectd})}else if(rc)A.rec=A.rec.filter(x=>x!==rc);
 const oth=(A.rec||[]).filter(x=>x.n!==S.name),left=Math.max(0,(A.py||0)-(L.recy||0)),ot=oth.reduce((a,x)=>a+(x.y||0),0)||1;oth.forEach(x=>{x.y=Math.round((x.y||0)*left/ot)});
 A.cmp=Math.max(A.cmp||0,(A.rec||[]).reduce((a,x)=>a+(x.c||0),0));A.tot=(A.py||0)+A.ry;S.bx=S.bx||{};S.bx[bxKey(w,0,oi)]=B}
window.rbSimBox=rbSimBox;
(()=>{const _s=simUser;simUser=function(){window._rbLast=null;const w0=S.wk||0;
 // a running back's simmed game: the team plays with its real QB; you start if you are as good as the other backs
 let swap=null;if(rbCareer()){try{const L=rost('h.0'),qb=rbTQ(L),qo_=qb.ovr||60,me=rbcOvr(S.q),st=!!S.instS||me>=(typeof rbRoomTop==='function'?rbRoomTop():50)-2;window._rbQ=S.q;window._rbStarter=st;
  swap={q:S.q,sq:S.sq,S};window._rbHold=swap;window._rbSim=1;const k=st?qo_:qo_-12;S.q={acc:k,pow:k,awr:k,mob:k,sec:k,trk:k};S.sq=st?qo_-20:qo_}catch(e){swap=null}}
 let r;try{r=_s.apply(this,arguments)}finally{if(swap){S.q=swap.q;S.sq=swap.sq;window._rbQ=null;window._rbSim=0;window._rbHold=null}}try{if(rbCareer()&&window._rbLast&&g&&g.s&&g.oi!=null&&(S.stage||'hs')==='hs')rbSimBox(w0,g.oi,g.s,window._rbLast)}catch(e){console.warn('rb sim box',e)}try{if(rbCareer()&&window._rbLast&&typeof HM==='string'){const s=window._rbLast;HM=HM.replace(/· \d+\/\d+, \d+ yds, \d+ TD, \d+ INT/,'· '+s.rc+' car, '+s.ry+' yds, '+(s.rtd)+' TD, '+s.rec+' rec, '+s.recy+' yds')}}catch(e){}return r};window.simUser=simUser})();
// hub: your attribute names follow your position
(()=>{const _h=hub;hub=function(){try{rbAN()}catch(e){}return _h.apply(this,arguments)};window.hub=hub})();
// ---------------- box scores: you on the rushing and receiving lines, your QB on the passing line ----------------
(()=>{const _b=bxSide;bxSide=function(ti){if(ti===0&&rbCareer()){const L=rost('h.0');return rbView(L,()=>_b.apply(this,arguments))}return _b.apply(this,arguments)};window.bxSide=bxSide})();
// catches by everyone else on your team, for the real box score
(()=>{const _e=endPlay;endPlay=function(ye,tx,o){const P=g.pl;let rc=null;try{if(rbOn()&&P&&!P.done&&P.passed&&!(o&&(o.int||o.inc))&&P.car&&P.car!==P.qb&&!P.car.me)rc=[P.car.fn||P.car.nm,Math.round(Math.min(ye,100)-g.los),ye>=100]}catch(e){}const r=_e.apply(this,arguments);try{if(rc){g.rcv=g.rcv||{};const x=g.rcv[rc[0]]=g.rcv[rc[0]]||{c:0,y:0,td:0};x.c++;x.y+=rc[1];if(rc[2])x.td++}}catch(e){}return r};window.endPlay=endPlay})();
(()=>{const _e=endGame;endGame=function(){let pre=null;try{if(rbCareer()&&g&&!g.iwF)pre={w:S.wk||0,oi:g.oi,st:{...g.st},q:{...(g.qst||{att:0,cmp:0,yds:0,td:0,int:0,sk:0})},rcv:JSON.parse(JSON.stringify(g.rcv||{}))}}catch(e){}const r=_e.apply(this,arguments);
 try{if(pre&&S.bx){const k=bxKey(pre.w,0,pre.oi),B=S.bx[k];if(B&&B.A){const A=B.A,L=rost('h.0'),qn=rbTQ(L).n,Q=pre.q,st=pre.st;
  A.pass=[{n:qn,c:Q.cmp,a:Q.att,y:Q.yds,td:Q.td,i:Q.int}];A.py=Q.yds;A.cmp=Q.cmp;A.att=Q.att;A.int=Q.int;A.sk=Q.sk;
  A.rush=[{n:S.name,p:'RB',c:st.rc||0,y:st.ry||0,td:st.rtd||0}];A.ry=st.ry||0;
  const rec=[];if(st.rec)rec.push({n:S.name,p:'RB',c:st.rec,y:st.recy||0,td:st.rectd||0});Object.entries(pre.rcv).forEach(([n,x])=>{const p=(L.find(y=>y&&y.n===n)||{}).pos||'WR';rec.push({n,p,c:x.c,y:x.y,td:x.td})});A.rec=rec;
  A.tot=A.py+A.ry;A.rbReal=1;save()}}}catch(e){console.warn('rb box',e)}return r};window.endGame=endGame})();
})();
