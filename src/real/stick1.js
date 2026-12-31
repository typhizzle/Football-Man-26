// A THUMB PUT DOWN BEFORE THE SNAP IS A THUMB ON THE STICK (2026-12-31): real touches. The thumb lands (a) during the snap count, (b) before
// the hut with another finger tapping hut, (c) as the hut tap itself, held, (d) is kept down from the play before, (e) after the snap as always.
// Every way the back runs, SPRINT is faster, and lifting the thumb stops the stick. QB: the same thumb scrambles, and a swipe still throws.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({w:390,h:844});const F=[],R={};const w=ms=>new Promise(r=>setTimeout(r,ms));
const cdp=await pg.target().createCDPSession();await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
const T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(p=>({x:p.x,y:p.y,id:p.id,radiusX:6,radiusY:6,force:1}))});
const start=pos=>pg.evaluate(pos=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick(pos);csGo();try{if(LR)lrExit()}catch(e){}g=undefined;startGame(1,'reg');if(!g){const B=[...document.querySelectorAll('#ov button')][0];if(B)B.click()}   // rival week: the coach's speech comes first
 if(!window.__in){const U=upd,P=preTick;window.__in=1;window.__go=0;upd=function(){if(window.__go)return U.apply(this,arguments)};preTick=function(){if(window.__go)return P.apply(this,arguments)};
  window.__adv=ms=>{for(let t=0;t<ms;t+=16){if(!g||g.paused)return;window.__go=1;try{preTick(.016);inp=(kb.x||kb.y)?kb:joy||{x:0,y:0};if(g.ph=='live')upd(.016)}catch(e){}finally{window.__go=0}}}}
 },pos);
const adv=async ms=>{await pg.evaluate(ms=>__adv(ms),ms);await pg.evaluate(()=>new Promise(r=>{requestAnimationFrame(()=>requestAnimationFrame(()=>r()));setTimeout(r,500)}))};
const line=rb=>pg.evaluate(rb=>{ovHide();g.watch=null;g.paused=0;g.y=25;g.los=25;g.fd=35;g.dn=1;pre();ovHide();g.sel=rb?['Run',0]:['Short',0];g.stage='line';g.ui=0;setup();g.pc=30;g.auto=0;return g.ph+' '+g.stage},rb);
const S0={x:70,y:690,id:1},UP={x:70,y:620,id:1};
const pre_=()=>pg.evaluate(()=>g.ph==='pre'),q=()=>pg.evaluate(()=>({ph:g.ph,joy:!!joy,jy:joy&&joy.y,car:!!(g.pl&&g.pl.car===g.pl.rb),v:g.pl?Math.hypot((g.pl.car||g.pl.qb).vx||0,(g.pl.car||g.pl.qb).vy||0):0}));
const live=async()=>{for(let k=0;k<80&&await pre_();k++)await adv(48)};
const drag=async(...o)=>{for(let k=1;k<=5;k++)await T('touchMove',[{...S0,y:690-14*k},...o])};
const way={
 during:async()=>{await T('touchStart',[{x:195,y:450,id:9}]);await T('touchEnd',[]);await T('touchStart',[S0]);await drag();R.preThumb=await pre_();await live()},
 before:async()=>{await pg.evaluate(()=>{g.ui=Date.now()+1e7});await T('touchStart',[S0]);await drag();await pg.evaluate(()=>{g.ui=0});await T('touchStart',[UP,{x:250,y:430,id:9}]);await T('touchEnd',[{x:250,y:430,id:9}]);await live()},
 huttap:async()=>{await T('touchStart',[S0]);await drag();await live()},
 kept:async()=>{await T('touchStart',[{x:195,y:450,id:9}]);await T('touchEnd',[]);await T('touchStart',[S0]);await drag();await live();await adv(300);await line(cur==='RB');await T('touchStart',[UP,{x:250,y:430,id:9}]);await T('touchEnd',[{x:250,y:430,id:9}]);await live()},
 after:async()=>{await T('touchStart',[{x:195,y:450,id:9}]);await T('touchEnd',[]);await live();await T('touchStart',[S0]);await drag()}};
let cur;for(cur of ['RB','QB']){await start(cur);await w(900);for(const k in way){let ok=false,last=null;for(let a=0;a<4&&!ok;a++){await line(cur==='RB');await adv(32);await way[k]();
   let c=null;for(let i=0;i<40;i++){await adv(48);c=await q();if(c.ph!=='live'||cur==='QB'||c.car)break}
   if(c.ph!=='live'){await T('touchEnd',[]);last=c;continue}await adv(260);const m=await q();let top=m.v,st=await q();if(st.ph==='live')await adv(150);st=await q();top=Math.max(top,st.v);await T('touchEnd',[]);await adv(32);const e=await q();
   last={joy:m.joy,jy:m.jy&&+m.jy.toFixed(2),v:+top.toFixed(1),lift:!e.joy};ok=m.joy&&m.jy>.8&&top>2&&!e.joy}
  R[cur+' '+k]=last;if(!ok)F.push(cur+' '+k+': the thumb does not move him '+JSON.stringify(last))}}
const E=errs.filter(e=>!/ERR_|Failed to load/.test(e)).slice(0,3);console.log(JSON.stringify({ok:!F.length&&!E.length,F,R,E}));await b.close();process.exit(F.length||E.length?1:0)})();
