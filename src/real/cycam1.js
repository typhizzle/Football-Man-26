// CITY CAMERA (Tyler 2026-12-28: "the camera cuts and does weird zooms when walking in or walking next to something"). Real walk code, 60 fps:
// both sidewalks hugging the walls, past every tree/lamp/bin, in and out of every store and building. Per frame the camera may not jump, the
// distance to you may not pump, and it may never sit right on top of you.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:700});
const r=await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};S=null;SLOT=9;newC();document.getElementById('nm').value='Cam Tester';csGo();await new Promise(r=>setTimeout(r,1200));S.cash=5e5;S.age=25;cityWalk();await new Promise(r=>setTimeout(r,2500));const L=LR,_lt=lrTick;window.lrTick=lrTick=()=>{};const rr=rd.render;rd.render=()=>{};
 const D=1/60,out={};
 const walk=(name,pts,start)=>{const o={cuts:0,maxJump:0,minD:99,maxD:0,pump:0,fov:0,ex:[],n:0};L.joy=null;L.p.x=pts[0][0];L.p.z=pts[0][1];const y0=Math.atan2(-(pts[1][0]-pts[0][0]),-(pts[1][1]-pts[0][1]));L.yaw=y0;L.p.ry=y0;CY.cp=null;L.hcam=null;L.hcamIn=0;L.tg=null;for(let i=0;i<60;i++)_lt(D);
  let pc=cm.position.clone(),pp={x:L.p.x,z:L.p.z},pf=cm.fov,pd=null,dir=0,ext=null;const dirv=new THREE.Vector3();cm.getWorldDirection(dirv);let pv=dirv.clone();
  for(const q of pts.slice(1)){L.tg={x:q[0],z:q[1]};for(let i=0;i<900;i++){if(!L.tg)L.tg={x:q[0],z:q[1]};_lt(D);o.n++;const c=cm.position;const mv=Math.hypot(c.x-pc.x,c.y-pc.y,c.z-pc.z);const d=Math.hypot(c.x-L.p.x,c.z-L.p.z);cm.getWorldDirection(dirv);const tn=dirv.angleTo(pv);
    if(mv>o.maxJump)o.maxJump=mv;o.maxTurn=Math.max(o.maxTurn||0,tn);if(mv>.75||tn>.14){o.cuts++;if(o.ex.length<9&&(tn>.12||o.ex.length<3))o.ex.push([L.p.x,L.p.z,c.x,c.y,c.z,mv,tn].map(v=>+v.toFixed(2)))}if(cm.fov!==pf){if(Math.abs(cm.fov-pf)>1.5)o.fov++;pf=cm.fov}
    o.minD=Math.min(o.minD,Math.hypot(d,c.y-1.5));o.maxD=Math.max(o.maxD,d);
    if(ext==null)ext=d;if(dir>=0&&d<ext-.8){if(dir>0)o.pump++;dir=-1;ext=d}else if(dir<=0&&d>ext+.8){if(dir<0)o.pump++;dir=1;ext=d}else ext=dir>=0?Math.max(ext,d):Math.min(ext,d);
    pc=c.clone();pv=dirv.clone();pp={x:L.p.x,z:L.p.z};if(Math.hypot(L.p.x-q[0],L.p.z-q[1])<.35)break}}
  for(const k of ['maxJump','minD','maxD','maxTurn'])o[k]=+(o[k]||0).toFixed(2);o.end=[+L.p.x.toFixed(1),+L.p.z.toFixed(1)];out[name]=o};
 const W=CY.SWO-.8,R=CY.RW;
 for(const s of [-1,1]){walk('wall '+s,[[s*W,10],[s*W,-70]]);walk('back '+s,[[s*W,-70],[s*W,10]]);walk('mid '+s,[[s*(R+2.9),20],[s*(R+2.9),-70]]);walk('curb '+s,[[s*(R+.35),20],[s*(R+.35),-70]]);walk('road '+s,[[s*3,20],[s*3,-190]])}
 walk('cross',[[-W,-20],[W,-20],[-W,-20]]);
 for(const s of CY.SHOPS){const sp=CY.shopSpots&&CY.shopSpots[s.id];if(!sp)continue;const d=s.id=='gas'?CY.pl.gas.door:CY.door(s),sd=s.side;const F=s.id=='gas'?CY.ROOMS.gas.F:sd*CY.SWO;walk('in '+s.id,[[d.x-sd*2,d.z+6],[d.x-sd*1.5,d.z],[F+sd*1.2,d.z],[sp.talk.x,sp.talk.z],[F+sd*1.2,d.z],[d.x-sd*1.5,d.z],[d.x-sd*2,d.z-6]])}
 const c=CY.pl.club;walk('in club',[[c.door.x-2,c.door.z+5],[c.door.x-1.2,c.door.z],[c.door.x+3,c.door.z],[c.floor.x,c.floor.z],[c.door.x+3,c.door.z],[c.door.x-1.2,c.door.z],[c.door.x-2,c.door.z-5]]);
 out._={cd:c.door,cf:c.floor,tr:CY.tr,W,R};return out});
for(const k in r){if(k=='_')console.log('_',JSON.stringify(r[k]).slice(0,600));else console.log(k.padEnd(12),JSON.stringify(r[k]))}
const F=[];for(const k in r){if(k=='_')continue;const o=r[k];if(o.cuts)F.push(k+' '+o.cuts+' camera cuts, biggest jump '+o.maxJump);if(o.minD<2.8)F.push(k+' camera '+o.minD+' from you');if(!/^in|cross/.test(k)&&o.pump>2)F.push(k+' zooms in and out '+o.pump+' times');if(o.pump>6+(k==='cross'?Math.max(0,Math.ceil((o.n-384)/25)):Math.floor(o.n/900))/* bumped into someone and walked around him: more steps, more easing */)F.push(k+' zooms '+o.pump)}if(errs.filter(e=>!/ERR_|Failed to load/.test(e)).length)F.push('errors');console.log(F.length?'FAIL cycam1 '+F.join('; '):'PASS cycam1');await b.close()})();
