// ===== 🏠 HOUSES v2 — the architect (Tyler 2026-12-11 spec, docs/houses-spec.md: "Actual hallways connecting rooms", "Real staircases that lead to
//        accessible upper floors", "A logical floor plan. Rooms should connect naturally", "Windows with views of the surrounding environment") =====
// A plan lists ROOMS per storey (rectangles that tile the floor) and LINKS between them (a door, a double door, a wide opening, or no wall at
// all for an open plan). The architect works out every wall from that: a wall wherever two rooms meet (with the doors asked for), an outside
// wall wherever a room meets the outdoors (with windows spaced along it, or floor-to-ceiling glass), a railing where a floor looks down into a
// two-storey space (a void) or where a terrace meets the air. So no room is ever sealed off and no door ever opens onto a wall.
(()=>{
const ST=HV.ST,EPS=1e-4;
const A={};window.HVA=A;
// rooms: {k, b (HV.bld), x0,z0,x1,z1, c (floor colour), name, void (no floor: a two-storey space below), out (terrace: railings to the air),
//         win ('win'|'glass'|'none', or per side {n,s,e,w}), doors:[[side,kind,at,width]] (outside doors; at = x for n/s, z for e/w)}
// links: [[ka,kb,kind,at,width]] kind 'door'|'double'|'open'|'slide'|'none' (no wall). Several links for one pair = several doors.
// o: {inC (inside walls), extC (outside walls), trim, plinth, door (leaf colour), win (default window kind), railC, ww (window width), gap (between windows)}
A.storey=function(n,rooms,links,o){o=o||{};const K=HV.cur();
 const VD=rooms.filter(r=>r.void),cov=(a0,a1,b0,b1)=>b0<=a0+EPS&&b1>=a1-EPS;
 rooms.forEach(r=>{r.n=n;if(r.void)return;K.cb=r.b;let x0=r.x0,z0=r.z0,x1=r.x1,z1=r.z1;const X_=.08;
  const ok_=(ax,v,a0,a1)=>{const nb=rooms.filter(q=>q!==r&&(ax==='x'?(Math.abs(q.x0-v)<EPS||Math.abs(q.x1-v)<EPS)&&q.z0<a1-EPS&&q.z1>a0+EPS:(Math.abs(q.z0-v)<EPS||Math.abs(q.z1-v)<EPS)&&q.x0<a1-EPS&&q.x1>a0+EPS));return nb.some(q=>q.void)&&nb.every(q=>q.void||q.c===r.c)};
  if(ok_('x',r.x1,r.z0,r.z1))x1+=X_;if(ok_('x',r.x0,r.z0,r.z1))x0-=X_;if(ok_('z',r.z1,r.x0,r.x1))z1+=X_;if(ok_('z',r.z0,r.x0,r.x1))z0-=X_;
  HV.room(n,x0,z0,x1,z1,r.c,null);if(r.name)K.rooms.push({n,x0:r.x0,z0:r.z0,x1:r.x1,z1:r.z1,name:r.name,b:r.b})});
 const L=new Map();
 const add=(ax,v,a0,a1,sd,r)=>{const k=ax+':'+Math.round(v*1000);if(!L.has(k))L.set(k,{ax,v,e:[]});L.get(k).e.push({a0,a1,sd,r})};
 rooms.forEach(r=>{add('z',r.z0,r.x0,r.x1,1,r);add('z',r.z1,r.x0,r.x1,-1,r);add('x',r.x0,r.z0,r.z1,1,r);add('x',r.x1,r.z0,r.z1,-1,r)});
 const lk=(a,b)=>(links||[]).filter(q=>(q[0]===a.k&&q[1]===b.k)||(q[0]===b.k&&q[1]===a.k));
 const sideOf=(ax,sd)=>ax==='z'?(sd>0?'n':'s'):(sd>0?'w':'e');   // which side of the room this wall is
 const out=[];
 L.forEach(line=>{const pts=[...new Set(line.e.flatMap(e=>[e.a0,e.a1]))].sort((a,b)=>a-b);let segs=[];
  for(let i=0;i<pts.length-1;i++){const p=pts[i],q=pts[i+1];if(q-p<EPS)continue;const m=(p+q)/2;
   const plus=line.e.find(e=>e.sd>0&&e.a0<m&&e.a1>m),minus=line.e.find(e=>e.sd<0&&e.a0<m&&e.a1>m);
   const R1=plus&&plus.r,R0=minus&&minus.r,last=segs[segs.length-1];
   if(last&&last.R0===R0&&last.R1===R1&&Math.abs(last.a1-p)<EPS)last.a1=q;else segs.push({a0:p,a1:q,R0,R1})}
  segs.forEach(s=>{s.ax=line.ax;s.v=line.v;out.push(s)})});
 // classify
 const walls=[];   // {ax,v,a0,a1,kind:'in'|'ext'|'rail'|'none', ops:[], b}
 out.forEach(s=>{const a=s.R0,b=s.R1;if(!a&&!b)return;
  if(a&&b){if(a.void&&b.void)return;if(a.out&&b.out)return;
   const L_=lk(a,b);if(L_.some(q=>q[2]==='none'))return;
   if(a.void||b.void){const solid=a.void?b:a;if(L_.some(q=>q[2]==='wall')){walls.push({...s,kind:'in',b:solid.b,ops:[]});return}
    walls.push({...s,kind:'rail',b:solid.b,ops:L_.filter(q=>q[2]==='open').map(q=>[(q[3]!=null?q[3]:(s.a0+s.a1)/2)-s.a0,q[4]||3])});return}
   const ops=L_.map(q=>{const w=q[4]||(q[2]==='double'?3:q[2]==='open'?3:q[2]==='slide'?3.4:2.2),at=q[3]!=null?q[3]:(s.a0+s.a1)/2;return [at-s.a0,w,q[2]||'door']}).filter(op=>op[0]-op[1]/2>-.01&&op[0]+op[1]/2<s.a1-s.a0+.01);
   const isOut=a.out||b.out;walls.push({...s,kind:isOut?'ext':'in',ops,b:(a.out?b:a).b,R:isOut?(a.out?b:a):null,sd:isOut?(a.out?1:-1):0,outRoom:isOut});return}
  const r=a||b,sd=a?-1:1;     // the room is on the minus side (a) → its wall faces +; plus side (b)
  if(r.void){walls.push({...s,kind:'ext',b:r.b,ops:[],R:r,sd,tall:1});return}
  if(r.out){walls.push({...s,kind:'rail',b:r.b,ops:[]});return}
  const side=sideOf(s.ax,a?-1:1);
  const ops=(r.doors||[]).filter(d=>d[0]===side&&d[2]>=s.a0-.01&&d[2]<=s.a1+.01).map(d=>[d[2]-s.a0,d[3]||(d[1]==='double'?3.2:d[1]==='slide'?3.4:d[1]==='open'?5.6:2.2),d[1]||'door',d[4],d[5]]);
  walls.push({...s,kind:'ext',b:r.b,ops,R:r,sd,side})});
 // windows on outside walls (and on the house side of a terrace)
 walls.forEach(w=>{if(w.kind!=='ext'||!w.R)return;const r=w.R,side=w.side||sideOf(w.ax,w.sd>0?1:-1);let wk=typeof r.win==='object'&&r.win?r.win[side]:r.win;if(wk==null)wk=o.win||'win';if(wk==='none'||r.void&&wk!=='glass'&&!o.voidWin)return;
  const len=w.a1-w.a0,ww=wk==='glass'?(o.gw||3):(o.ww||2.2),gap=wk==='glass'?.35:(o.gap||2.4);const cnt=Math.floor((len-.9+gap)/(ww+gap));if(cnt<1)return;
  const step=len/cnt;for(let i=0;i<cnt;i++){const c=step*(i+.5);if(w.ops.some(op=>Math.abs(op[0]-c)<op[1]/2+ww/2+.25))continue;if(c-ww/2<.45||c+ww/2>len-.45)continue;w.ops.push([c,ww,wk])}});
 // merge outside walls that continue along the same line (one wall, one trim band) and build
 const E={ext:1,trim:o.trim||0xf4f1ea,plinth:o.plinth||0x6d6d6d,door:o.edoor||o.door||0x5d4037,frame:o.frame};
 const key=w=>w.ax+':'+Math.round(w.v*1000)+':'+w.kind+':'+(w.b&&w.b.name);
 const done=[];walls.sort((p,q)=>p.a0-q.a0).forEach(w=>{if(w.kind==='ext'){const prev=done.find(d=>d.kind==='ext'&&key(d)===key(w)&&Math.abs(d.a1-w.a0)<EPS&&!!d.tall===!!w.tall);if(prev){w.ops.forEach(op=>prev.ops.push([op[0]+w.a0-prev.a0,op[1],op[2],op[3],op[4]]));prev.a1=w.a1;return}}done.push(w)});
 done.forEach(w=>{K.cb=w.b;const x0=w.ax==='z'?w.a0:w.v,z0=w.ax==='z'?w.v:w.a0,x1=w.ax==='z'?w.a1:w.v,z1=w.ax==='z'?w.v:w.a1;
  if(w.kind==='in')HV.wall(n,x0,z0,x1,z1,o.inC||0xefe9df,w.ops,{door:o.door||0x8a5a33,trim:o.trim,frame:o.frame});
  else if(w.kind==='ext'){/* where an inside wall carries on along the same line, the outside wall does not wrap round the end (no shared face to flicker) */const cont=e_=>done.some(d=>d!==w&&d.ax===w.ax&&Math.abs(d.v-w.v)<EPS&&d.kind==='in'&&Math.abs((e_?d.a0:d.a1)-(e_?w.a1:w.a0))<EPS);HV.wall(n,x0,z0,x1,z1,o.extC||0xd8cbb5,w.ops,{...E,osd:w.sd?-w.sd:0,noExt0:cont(0),noExt1:cont(1)})}
  else if(w.kind==='rail'){const len=w.a1-w.a0;let segs=[[0,len]];(w.ops||[]).forEach(([c,gw])=>{segs=segs.flatMap(([p,q])=>{const g0=c-gw/2,g1=c+gw/2;if(g1<=p||g0>=q)return[[p,q]];const o_=[];if(g0>p)o_.push([p,g0]);if(g1<q)o_.push([g1,q]);return o_})});
   segs.forEach(([p,q])=>{if(q-p<.05)return;A.rail(n,w.ax==='z'?x0+p:x0,w.ax==='z'?z0:z0+p,w.ax==='z'?x0+q:x0,w.ax==='z'?z0:z0+q,o.railC,o.railGlass)})}});
 return done};
// a railing (glass panes between posts, a top rail) that you cannot walk through
A.rail=function(n,x0,z0,x1,z1,rc,glass){rc=rc||0x2b2f36;const P=HV.pen(n,0,0,0),alongX=Math.abs(z1-z0)<EPS,len=alongX?Math.abs(x1-x0):Math.abs(z1-z0),cx=(x0+x1)/2,cz=(z0+z1)/2;if(len<1){P.col(alongX?len:.3,alongX?.3:len,cx,cz);return}
 const L2=Math.max(.2,len-.8);P.b(alongX?L2:.06,1.05,alongX?.06:L2,glass===false?rc:'glass',cx,.58,cz).b(alongX?L2:.14,.08,alongX?.14:L2,rc,cx,1.14,cz);
 const k=Math.max(1,Math.round(len/1.6));for(let i=0;i<=k;i++){const t=.4+(len-.8)*i/k,px=alongX?Math.min(x0,x1)+t:cx,pz=alongX?cz:Math.min(z0,z1)+t;P.b(.1,1.1,.1,rc,px,.55,pz)}
 P.col(alongX?len:.3,alongX?.3:len,cx,cz)};
// ---- placing furniture against a wall of a room: side n (back on z0), s (z1), w (x0), e (x1); t runs along the wall, off = out from it ----
A.GAP=.1;   // everything set against a wall stands a little off it, so nothing sinks into a thick outside wall
A.side=function(r,side){const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;
 if(side==='n')return {r:0,L:r.x1-r.x0,at:(t,off)=>[cx+t,r.z0+off+A.GAP]};
 if(side==='s')return {r:2,L:r.x1-r.x0,at:(t,off)=>[cx-t,r.z1-off-A.GAP]};
 if(side==='w')return {r:1,L:r.z1-r.z0,at:(t,off)=>[r.x0+off+A.GAP,cz-t]};
 return {r:3,L:r.z1-r.z0,at:(t,off)=>[r.x1-off-A.GAP,cz+t]}};
// a bathroom: fixtures along one wall (shower or tub at one end, toilet, sink; o.lux: a freestanding tub and a double vanity)
A.bath=function(n,r,side,o){o=o||{};const s=A.side(r,side),L=s.L,e=o.flip?-1:1;let t=-L/2*e+e*.2;
 const put=(f,w,d,ex)=>{const [x,z]=s.at(t+e*w/2,d/2+.2);f(n,x,z,s.r,ex);t+=e*(w+.25)};
 if(o.tub&&L>=6){const [x,z]=s.at(t+e*1.7,1.0);HF.tub(n,x,z,(s.r+1)%4);t+=e*3.5}else put(HF.shower,1.6,1.6);
 put(HF.toilet,.7,.8);put(HF.vanity,o.lux?2.4:1.4,.6,{w:o.lux?2.4:1.4,c:o.vc});
 if(o.lux&&L-Math.abs(t+L/2*e)>2){HF.plant(n,...s.at(t+e*.6,.6),{s:.7})}
 if(o.mat!==false){const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;HF.rug(n,cx,cz,Math.min(2.2,r.x1-r.x0-2),Math.min(1.4,r.z1-r.z0-2),o.rug||0x90caf9)}};
// a bedroom: bed on one wall (centred unless o.t), a dresser / wardrobe on another, a rug, art over the bed, a lamp
A.bedroom=function(C,n,r,side,o){o=o||{};const s=A.side(r,side),L_=o.single?4:4.3;const [bx,bz]=s.at(o.t||0,L_/2+.25);
 const P=o.main&&C?C.bed(n,bx,bz,s.r,{king:o.king,single:o.single,c:o.c}):HF.bed(n,bx,bz,s.r,{king:o.king,single:o.single,c:o.c,w:o.w});
 const [ax,az]=s.at(o.t||0,.27);HF.art(n,ax,az,s.r,{w:o.king?2.6:1.8,h:1.2,y:3,c:o.art});
 if(o.dresser){const d=A.side(r,o.dresser);const [dx,dz]=d.at(o.dt||0,.6);(o.wardrobe?HF.wardrobe:HF.dresser)(n,dx,dz,d.r,{w:o.dw||2,mirror:o.mirror})}
 if(o.desk){const d=A.side(r,o.desk);const [dx,dz]=d.at(o.kt||0,.75);HF.desk(n,dx,dz,d.r,{w:2})}
 if(o.rug!==false){const [rx,rz]=s.at(o.t||0,L_+.9);HF.rug(n,rx,rz,o.king?3.6:2.8,1.6,o.rug||0xb39ddb)}
 return P};
// a lounge: sofa facing a TV on the opposite wall, coffee table, rug, armchairs
A.lounge=function(C,n,r,tvSide,o){o=o||{};const s=A.side(r,tvSide),D=(tvSide==='n'||tvSide==='s')?r.z1-r.z0:r.x1-r.x0;
 const [tx,tz]=s.at(o.t||0,.55);const tv=o.noTv?null:(o.mainTv&&C?C.tv(n,tx,tz,s.r,{d:Math.min(3.2,D/2)}):HF.tv(n,tx,tz,s.r,{size:o.size||2}));
 const sd=Math.min(D-1.4,o.dist||6.2);const [sx,sz]=s.at(o.t||0,sd);(o.sectional?HF.sectional:HF.sofa)(n,sx,sz,(s.r+2)%4,{len:o.len||4.4,c:o.c});
 const [cx,cz]=s.at(o.t||0,sd-2.65);HF.coffee(n,cx,cz,s.r,{});const [rx,rz]=s.at(o.t||0,sd-2.2);HF.rug(n,rx,rz,o.rw||5.2,o.rd||3.6,o.rug||0x8e6e53);
 if(o.arm){[-1,1].forEach(q=>{const [ax,az]=s.at((o.t||0)+q*((o.len||4.4)/2+1.2),sd-2.4);HF.armchair(n,ax,az,q>0?((s.r+3)%4):((s.r+1)%4),{c:o.ac})})}
 return tv};
// stairs with the opening checked: n, rect, climbing direction. Returns the stair.
A.stairs=(n,x0,z0,x1,z1,d,c,o)=>HV.stairs(n,x0,z0,x1,z1,d,c,o);
// ceiling lights in a room
A.lights=function(n,r,kind,o){o=o||{};const w=r.x1-r.x0,d=r.z1-r.z0,nx=Math.max(1,Math.round(w/(o.sp||7))),nz=Math.max(1,Math.round(d/(o.sp||7)));
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=r.x0+w*(i+.5)/nx,z=r.z0+d*(j+.5)/nz;if(kind==='chand')HF.chandelier(n,x,z,{s:o.s||.8});else if(kind==='pend')HF.pendant(n,x,z,{c:o.c,drop:o.drop||.9});else HV.pen(n,x,z,0).b(o.w||1.2,.06,o.w||1.2,'efffbe8',0,ST-.12,0)}};
})();
