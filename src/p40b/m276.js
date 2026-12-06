// ===== 🏃 RUNNING BACK MODE — STAGE 1 (Tyler 2026-12-01) =====
// A new career as a running back. Same career as QB mode, you just play running back:
//  • Create: Position (Quarterback / Running back) and a running back type (Power, Elusive, Speed, Receiving, All-around)
//    that shapes the ratings: Speed, Acceleration, Agility, Strength, Carrying, Vision, Catching, Elusiveness, Trucking, Stiff arm.
//  • On the field you ARE the running back. Your team's QB is a real player on your roster (CPU): he takes the snap, hands off,
//    and on pass plays drops back, reads the field and throws (sometimes to you). You run your route; 🙋 I'm open calls for it
//    (he weighs it against coverage; it never guarantees the ball).
//  • After the handoff or a catch you control the back: acceleration and agility shape your cuts, sprint button, jukes (right
//    stick / swipe), spin, truck (strength + trucking), stiff arm (strength + stiff arm), dive (falls forward), hurdle (hard,
//    risky). Carrying sets your fumble odds. Vision shows the hole the blocking is opening: sooner, more accurate and with
//    cutback lanes the higher your vision. It never steers you.
//  • Your stats are your rushing and receiving, the QB gets his passing, in the game, the box score, the season and career.
// Player Lives Matter: nobody is removed or renamed; your QB and backs keep their own records; no invented stats.
(()=>{
// ---------------- ratings ----------------
const RBK=['spd','acl','agi','str','car','vis','cth','elu','trk','sta'];
const RBN={spd:'Speed',acl:'Acceleration',agi:'Agility',str:'Strength',car:'Carrying',vis:'Vision',cth:'Catching',elu:'Elusiveness',trk:'Trucking',sta:'Stiff arm'};
const RBW={spd:.17,acl:.12,agi:.11,str:.08,car:.12,vis:.14,cth:.08,elu:.08,trk:.05,sta:.05};
const RBT=[{n:'All-around back',a:{}},{n:'Power back',a:{str:9,trk:10,sta:8,car:4,spd:-5,agi:-4,elu:-4}},{n:'Elusive back',a:{agi:9,elu:10,acl:4,str:-6,trk:-7,sta:-4}},{n:'Speed back',a:{spd:9,acl:8,str:-5,trk:-5,vis:-3}},{n:'Receiving back',a:{cth:11,agi:3,vis:2,str:-5,trk:-6,sta:-5}}];
window.RBK=RBK;window.RBN=RBN;window.RBT=RBT;
window.rbCareer=()=>!!(window._rbSim||(typeof S!=='undefined'&&S&&S.q&&S.q.rb));
window.rbcOvr=q=>{let s=0;for(const k of RBK)s+=(q[k]||50)*RBW[k];return Math.round(s)};
// the overall everywhere in the game (save list, hub, recruiting) reads qo(); an RB's ratings use the RB weights
(()=>{const _w=window.qoW;window.qoW=function(q,v){if(q&&q.rb)return rbcOvr(q);return typeof _w==='function'?_w(q,v):null}})();
// attribute names for training / boosts follow your position
const ANQB={...AN};function rbAN(){try{const want=rbCareer()?RBN:ANQB;if(Object.keys(AN).join()===Object.keys(want).join())return;Object.keys(AN).forEach(k=>delete AN[k]);Object.assign(AN,want)}catch(e){}}
window.rbAN=rbAN;
// ---------------- career creation ----------------
(()=>{const _n=newC;newC=function(){const r=_n.apply(this,arguments);try{const card=ui.querySelector('.card');if(card&&!document.getElementById('pos')){const l=document.createElement('label');l.innerHTML='Position<select id=pos onchange="rbPosUI()"><option value=QB>Quarterback<option value=RB>Running back</select>';card.insertBefore(l,card.firstChild);
  const t=document.createElement('label');t.id='rbtL';t.style.display='none';t.innerHTML='Running back type<select id=rbt>'+[1,3,4].map(i=>`<option value=${i}>${RBT[i].n}`).join('')+'</select>';   /* Tyler 2026-12-05: "you would just need power back, speed back, and receiving back" (All-around / Elusive stay only for backs already made that way) */const ar=document.getElementById('ar');if(ar&&ar.parentElement)ar.parentElement.after(t);else card.appendChild(t)}}catch(e){}rbAN();return r};window.newC=newC})();
window.rbPosUI=function(){const rb=($('#pos')||{}).value==='RB';const h=ui.querySelector('h2');if(h)h.textContent=rb?'Create your running back':'Create your quarterback';['hd','ar'].forEach(id=>{const e=document.getElementById(id);if(e&&e.parentElement)e.parentElement.style.display=rb?'none':''});const t=document.getElementById('rbtL');if(t)t.style.display=rb?'':'none';
 ui.querySelectorAll('button').forEach(b=>{if(/existing (pro|college) QB/.test(b.textContent))b.style.display=rb?'none':''});const nu=document.getElementById('nu');if(nu&&rb&&nu.value==='7')nu.value='22'};
(()=>{const _s=start;start=function(){const rb=($('#pos')||{}).value==='RB',ti=+(($('#rbt')||{}).value||0),st=+(($('#st')||{}).value||3);const r=_s.apply(this,arguments);try{if(rb)rbInit(ti,st)}catch(e){console.warn('rb init',e)}return r};window.start=start})();
function rbInit(ti,st){const b=40+st*7,A=RBT[ti].a,v=k=>cl(b+(A[k]||0)+ri(-4,4),30,99),q={rb:1};RBK.forEach(k=>q[k]=v(k));if(S.gen)RBK.forEach(k=>q[k]=cl(q[k]+5,30,99));
 // the QB-only ratings stay (low) so nothing that still asks for them breaks
 q.mob=q.spd;q.sec=q.car;q.acc=40;q.pow=40;q.awr=q.vis;S.q=q;S.pos='RB';S.arch=RBT[ti].n;
 // your team: you are the back; the generated back becomes your team's starting quarterback (a brand-new save: nobody has a record yet)
 // your team's quarterback is the QB already on file for your team (S.bu); nobody on the roster changes
 S.bu=S.bu||{n:'Team QB',ovr:55};if(!S.bu.num)S.bu.num=ri(1,19);rbAN();save()}
window.rbInit=rbInit;
// ---------------- who is who on your team ----------------
// your team's QB: the best QB on your roster who is not you (a career that has none falls back to the backup on file)
function rbQB(L){let bi=-1,bo=-1;(L||[]).forEach((x,i)=>{if(x&&x.pos==='QB'&&x.n!==S.name&&(x.ovr||0)>bo){bo=x.ovr||0;bi=i}});return bi}
window.rbQB=rbQB;
// the QB himself: a QB on your roster, or the QB on file for your team
function rbTQ(L){const i=rbQB(L);if(i>=0)return L[i];const b=S.bu||{n:'Team QB',ovr:55};return {n:b.n,pos:'QB',ovr:b.ovr||55,num:b.num||12,qbv:1}}
window.rbTQ=rbTQ;
// run fn with your roster lined up QB-first (slot 0 = your QB, slot 1 = you), then put everything back exactly
function rbView(L,fn){if(!rbCareer()||!Array.isArray(L)||!L[0]||L[0].n!==S.name)return fn();const qi=rbQB(L),keep=L.slice();
 try{const me=L[0],qb=qi>=0?L[qi]:rbTQ(L),old1=L[1];L[0]=qb;L[1]=me;if(qi>=0&&qi!==1)L[qi]=old1;return fn()}finally{L.splice(0,L.length,...keep)}}
window.rbView=rbView;
// ---------------- on the field ----------------
window.rbOn=()=>{try{return rbCareer()&&g&&g.pl&&!g.sw&&!g.watch}catch(e){return false}};
(()=>{const _s=setup;setup=function(sw){if(!(rbCareer()&&!sw))return _s.apply(this,arguments);const L=rost('h.0');const r=rbView(L,()=>_s.apply(this,arguments));
 try{const P=g.pl,q=S.q,rb=P.rb,QB=P.qb;rb.me=1;rb.fn=S.name;rb.nm=String(S.name).split(' ').lnPop().toUpperCase().slice(0,13);rb.num=S.num;delete rb.ri;
  rb.sp=6.9+q.spd*.026;rb.acl=q.acl;rb.agi=q.agi;rb.elu=Math.round(q.elu*.6+q.str*.25+q.agi*.15);rb.hands=q.cth;rb.sec=q.car;rb.str=q.str;
  const qL=rbTQ(L);QB.qovr=qL.ovr||60;QB.fn=qL.n;QB.nm=String(qL.n).split(' ').lnPop().toUpperCase().slice(0,13);QB.num=qL.num!=null?qL.num:12;QB.sp=5+(qL.ovr||60)*.02;QB.me=0;P.cfp=0}catch(e){console.warn('rb setup',e)}return r};window.setup=setup})();
// the user controls the back (never the QB) in RB mode
window.rbCU=function(P){const rb=P.rb;if(P.car===rb&&rb.me)return rb;if(rb.me&&!P.passed&&P.car===P.qb&&P.call.t!=='run'&&(Math.hypot(inp.x,inp.y)>.3||rb.uc)){rb.uc=1;return rb}return null};
// movement: acceleration and agility shape your cuts; sprint; stumbles, trucks, stiff arms, dives, hurdles
window.RBIN={spr:0,cfp:0};
window.rbMove=function(c,dt){const P=g.pl,Q=S.q,t=P.t;
 if(c.dv){c.dv-=dt;c.y+=4.5*dt;c.vx*=.9;if(c.dv<=0){c.dv=0;c.kn=1;return endPlay(Math.min(100,c.y+.6),c.y+.6>=100?'TOUCHDOWN! (dive)':'DIVE',{}),true}return false}
 const l=Math.hypot(inp.x,inp.y),spr=RBIN.spr?1:.82,ts=c.sp*spr*(c.stum>0?.55:1)*(c.mv>0&&c.mt==='truck'?1.12:1)*(c.huT>t?.85:1);
 let dvx=l>.05?inp.x/l*ts*Math.min(1,l):0,dvy=l>.05?inp.y/l*ts*Math.min(1,l):0;
 // a pass is coming to you: you track the ball (a light stick still catches it; you can still run away from it on purpose)
 const A=P.air;if(A&&A.tgt===c){const ax=A.lx-c.x,ay=A.ly-c.y,ad=Math.hypot(ax,ay);if(ad>.2){const tt=Math.max(.15,(A.T-A.t)),need=Math.min(ts*1.05,ad/tt*1.05),bx=ax/ad*need,by=ay/ad*need,f=(l<.55||tt<.7)?1:.75;dvx=dvx*(1-f)+bx*f;dvy=dvy*(1-f)+by*f}else{dvx*=.3;dvy*=.3}}
 // acceleration toward the new direction; a sharp cut costs more for a low-agility back
 const sp0=Math.hypot(c.vx||0,c.vy||0),dot=sp0>.5&&l>.05?((c.vx||0)*dvx+(c.vy||0)*dvy)/(sp0*ts):1,turn=dot<.4?(.45+(Q.agi||60)/180):1;
 const k=Math.min(1,dt*(2.4+(Q.acl||60)*.05)*turn);c.vx=(c.vx||0)+(dvx-(c.vx||0))*k;c.vy=(c.vy||0)+(dvy-(c.vy||0))*k;
 c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.stum>0)c.stum-=dt;if(c.mv>0)c.mv-=dt;
 if(P.car!==c)return false;   // running your route before the ball comes
 if(c.x<0||c.x>53.3||c.y<-10){endPlay(c.y,'OUT OF BOUNDS',{oob:1});return true}
 if(c.y>=100){endPlay(100,P.passed?'TOUCHDOWN CATCH!':'TOUCHDOWN RUN!');return true}
 if(c.y>g.los+.6)P.run=true;return false};
// moves (all three control types call these)
const live=()=>{try{const P=g.pl;return rbOn()&&g.ph==='live'&&P&&P.car===P.rb&&P.rb.me&&!P.done}catch(e){return false}};
window.rbStiff=function(){if(!live())return;const c=g.pl.rb;if(c.saCd>g.pl.t)return;c.sa=g.pl.t+.7;c.saCd=g.pl.t+1.4;g.flash='STIFF ARM';g.ft=.6};
window.rbDive=function(){if(!live())return;const c=g.pl.rb;if(c.dv)return;c.dv=.35;g.flash='DIVE!';g.ft=.6};
window.rbHurdle=function(){if(!live())return;const c=g.pl.rb;if(c.huCd>g.pl.t)return;c.huT=g.pl.t+.55;c.huCd=g.pl.t+2.2;g.flash='HURDLE!';g.ft=.6;
 // nobody there to jump over: you just lose your balance a little
 const near=g.pl.def.some(d=>Math.hypot(d.x-c.x,d.y-c.y)<2.6&&d.y>c.y-.5);if(!near)c.stum=.5};
window.rbSpin=function(){if(!live())return;try{mvmove(1,-1)}catch(e){}};
window.rbTruck=function(){if(!live())return;try{mvmove(0,-1)}catch(e){}};
window.rbJuke=function(s){if(!live())return;try{mvmove(s,0)}catch(e){}};
window.rbCall=function(){try{const P=g.pl;if(!rbOn()||g.ph!=='live'||P.passed||P.call.t==='run'||P.cfp)return;P.cfp=P.t;g.flash='🙋 I\'M OPEN!';g.ft=.8}catch(e){}};
// contact: stiff arm, hurdle and trucking use your ratings; carrying sets fumbles
(()=>{const _h=hit;hit=function(d){try{const P=g.pl,c=P&&P.car;if(rbOn()&&c&&c.me&&!P.ir&&!P.done){const Q=S.q,t=P.t;
  if(c.sa>t&&Math.hypot(d.x-c.x,d.y-c.y)<1.6){const p=cl(.32+((Q.sta||60)*.5+(Q.str||60)*.5-(d.tkl||70))/110,.1,.78);c.sa=0;if(Math.random()<p){d.stun=1.1;d.cd=1.1;const dx=d.x-c.x,dy=d.y-c.y,dd=Math.hypot(dx,dy)||1;d.x+=dx/dd*1.8;d.y+=dy/dd*1.2;g.flash='STIFF ARM!';g.ft=.8;(g.st.btk=(g.st.btk||0)+1);return}}
  if(c.huT>t){const p=cl(.12+((Q.agi||60)+(Q.elu||60))/2/260-(/CB|S$/.test(d.pos||'')?.08:0),.05,.45);if(Math.random()<p){d.cd=.9;g.flash='HURDLED HIM!';g.ft=.9;(g.st.btk=(g.st.btk||0)+1);return}c.huT=0}
  if(c.mv>0&&c.mt==='truck'&&!c.trkU){c.trkU=1;const p=cl((.1+(Q.trk||60)*.0035+(Q.str||60)*.0015)*(c.eff||1)*Math.pow(.5,c.trkN||0)-((d.str||70)-70)*.004,.05,.7);c.trkN=(c.trkN||0)+1;
   if(Math.random()<p){d.stun=1.4;d.cd=1.4;d.kn=1;setTimeout(()=>{try{d.kn=0}catch(e){}},1200);c.stum=.25;g.flash='TRUCKED!';g.ft=.9;g.sh=.25;(g.st.btk=(g.st.btk||0)+1);return}}}}catch(e){console.warn('rb hit',e)}return _h.apply(this,arguments)};window.hit=hit})();
// ---------------- the QB runs the offense ----------------
// on pass plays he drops back, reads, and throws to the open man (sometimes you); pressure speeds him up; call for pass counts
function rbOpen(w,P){let m=99;P.def.forEach(d=>{const x=Math.hypot(d.x-w.x,d.y-w.y);if(x<m)m=x});return m}
function rbQBTick(dt){const P=g.pl,q=P.qb;if(!rbOn()||g.ph!=='live'||P.done||P.air||P.passed||P.car!==q||P.call.t==='run')return;
 if(P.qbT==null){P.qbT=1.5+Math.random()*1.3+(P.call.t==='pa'?.5:0)}
 const press=P.dl.some(d=>d.beat&&Math.hypot(d.x-q.x,d.y-q.y)<2.4);if(P.t<P.qbT&&!(press&&P.t>.9))return;
 const L=P.wr.filter(w=>w&&!w.out),score=w=>{const o=rbOpen(w,P),dp=Math.max(0,w.y-g.los);let s=o*1.2+Math.min(dp,25)*.08;if(w===P.rb){s+=.6;if(P.cfp&&o>2.6)s+=1.8}if(o<1.2)s-=3;if(w.y>106||w.x<1.5||w.x>51.8)s-=3;return s};
 const best=L.slice().sort((a,b)=>score(b)-score(a))[0];if(!best)return;
 // nobody open and still clean: hold a moment more; under pressure: throw it away or get sacked
 if(score(best)<-2&&!press&&P.t<P.qbT+1.2)return;
 const QO=q.qovr||60,v=16+QO*.1;let T=Math.hypot(best.x-q.x,best.y-q.y)/v;for(let k=0;k<3;k++)T=Math.hypot(best.x+(best.vx||0)*T-q.x,best.y+(best.vy||0)*T-q.y)/v;
 const ld=best===P.rb?.45:1;let lx=best.x+(best.vx||0)*T*ld,ly=best.y+(best.vy||0)*T*ld;lx=cl(lx,2,51.3);ly=Math.min(ly,108.5);if(score(best)<-2){lx=best.x<26.5?-2:55.3;ly=Math.min(best.y,g.los+8)}
 const Q=S.q,sa=[Q.acc,Q.pow];window._rbAI=1;try{Q.acc=QO;Q.pow=QO;g.qst=g.qst||{att:0,cmp:0,yds:0,td:0,int:0,sk:0};g.qst.att++;if(best===P.rb)g.st.tgt=(g.st.tgt||0)+1;P.rbTgt=best===P.rb;const kq=['att','cmp','yds','td','int','sk'].map(k=>g.st[k]);try{doThrow(best,lx,ly)}finally{['att','cmp','yds','td','int','sk'].forEach((k,i)=>{g.st[k]=kq[i]})}}catch(e){console.warn('rb qb throw',e)}finally{Q.acc=sa[0];Q.pow=sa[1];window._rbAI=0}}
window.rbQBTick=rbQBTick;
// you never throw in RB mode (swipes, buttons, the aim box all belong to the QB)
(()=>{const _d=doThrow;doThrow=function(){if(rbOn()&&!window._rbAI)return;return _d.apply(this,arguments)};window.doThrow=doThrow})();
['ctlThrow','ctlPA','swThrow'].forEach(n=>{try{const f=window[n];if(typeof f==='function')window[n]=function(){if(rbOn())return;return f.apply(this,arguments)}}catch(e){}});
// ---------------- per play: carries, the QB, your control ----------------
(()=>{const QK=['att','cmp','yds','td','int','sk'];const _u=upd;upd=function(dt){const P=g.pl;if(!rbOn()||!P)return _u.apply(this,arguments);
 const keep=QK.map(k=>g.st[k]);let r;try{r=_u.apply(this,arguments)}finally{QK.forEach((k,i)=>{g.st[k]=keep[i]})}try{if(!P.done){if(P.handed&&!P.rbCC&&P.car===P.rb){P.rbCC=1;g.st.rc=(g.st.rc||0)+1}rbQBTick(dt)}}catch(e){console.warn('rb upd',e)}return r};window.upd=upd})();
// ---------------- stats: your rushing and receiving, his passing ----------------
(()=>{const _e=endPlay;endPlay=function(ye,tx,o){const P=g.pl;if(!rbOn()||!P||P.done)return _e.apply(this,arguments);o=o||{};const real=g.st,c=P.car,me=!!(c&&c.me),passed=!!P.passed,tgtMe=!!P.rbTgt,wasInt=!!(o&&o.int)||!!P.ir;
 g.st={...real};const r=_e.call(this,ye,tx,o);const out=g.out||{},gn=Math.round(Math.min(ye,100)-g.los);g.st=real;
 try{const Q=g.qst=g.qst||{att:0,cmp:0,yds:0,td:0,int:0,sk:0};if(o.sk)Q.sk++;
  if(passed){if(wasInt)Q.int++;else if(!o.inc&&c&&c!==P.qb){Q.cmp++;Q.yds+=gn;if(out.k==='td')Q.td++}}
  if(me&&!wasInt){if(o.fum)real.fum=(real.fum||0)+1;
   if(!passed){real.ry=(real.ry||0)+gn;if(out.k==='td')real.rtd=(real.rtd||0)+1;real.lng=Math.max(real.lng||0,gn)}
   else{real.rec=(real.rec||0)+1;real.recy=(real.recy||0)+gn;if(out.k==='td')real.rectd=(real.rectd||0)+1;real.lngr=Math.max(real.lngr||0,gn)}}
  if(tgtMe&&o.inc&&o.drp)real.drp=(real.drp||0)+1;real.rbm=1}catch(e){console.warn('rb stats',e)}return r};window.endPlay=endPlay})();
})();
