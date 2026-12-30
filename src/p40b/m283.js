// ===== 🏠 HOUSES v2 — the engine (Tyler 2026-12-04: "REAL HOUSES, REAL MANSIONS, and REAL ESTATES. Not empty boxes, not one-room
//        buildings, and not decorative staircases that lead nowhere"; his medieval-house-kit used as the blueprint, rebuilt for this
//        game's three.js r128 and box style) =====
// What the kit taught (and this does the same way):
//  • a plan: buildings → storeys → rooms (floor rectangles) and walls (a line with door / window / glass openings);
//  • colliders per storey (walls between doorways, windows count as solid, furniture that blocks), so you can walk room to room;
//  • a floor-height function for the stairs: walk onto the bottom step and you climb to the next storey; upstairs is a real floor;
//  • the upper storeys and the roof hide while you are downstairs inside; walls between the camera and you drop (Sims-style cutaway);
//  • doors swing open when you walk up; static furniture is merged into one draw call per colour (phones stay smooth).
// Units: this game's (your character is 3.68 tall). Storey 4.6 (walls 4.2 + slab). Doorways 2.2 wide, 3.95 tall (your character is 3.68 tall).
(()=>{
const ST=4.6,WH=4.2,SL=.35,DW=2.2,DH=3.95;   /* fit 2026-12-05: your character is 3.68 tall, so doorways clear your head */
const HKM={};const mat=k=>{if(HKM[k])return HKM[k];let m;
 if(k==='glass')m=new T3.MeshLambertMaterial({color:0xa9dcff,transparent:true,opacity:.32,depthWrite:false});
 else if(k==='water')m=new T3.MeshLambertMaterial({color:0x1fa2e8,transparent:true,opacity:.82});
 else if(k==='sea')m=new T3.MeshLambertMaterial({color:0x1678b8});
 else if(typeof k==='string'&&k[0]==='e')m=new T3.MeshBasicMaterial({color:parseInt(k.slice(1),16)});
 else m=new T3.MeshLambertMaterial({color:k});return HKM[k]=m};
// ---- geometry merging: one buffer per material per group ----
const FACES=[[0,1,[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],[0,-1,[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],[1,1,[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],[1,-1,[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[2,1,[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[2,-1,[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]]];
function MB(){return {B:{},n:0}}
function bkt(M,k){return M.B[k]||(M.B[k]={p:[],n:[],i:[],c:0})}
function mbox(M,k,w,h,d,x,y,z){if(window.HV&&HV.ZLOG)HV.ZLOG.push([k,w,h,d,x,y+(HV._zy||0),z,HV._pid||'?']);const b=bkt(M,k);M.n++;FACES.forEach(([ax,sg,V])=>{const nn=[0,0,0];nn[ax]=sg;const o=b.c;V.forEach(v=>{b.p.push(x+v[0]*w/2,y+v[1]*h/2,z+v[2]*d/2);b.n.push(nn[0],nn[1],nn[2])});b.i.push(o,o+1,o+2,o,o+2,o+3);b.c+=4})}
const GEOC={};function mgeo(M,k,key,mk,x,y,z,ry){const g=GEOC[key]||(GEOC[key]=mk());if(window.HV&&HV.ZLOG2){if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox;HV.ZLOG2.push([k,bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z,x+(bb.max.x+bb.min.x)/2,y+(HV._zy||0)+(bb.max.y+bb.min.y)/2,z+(bb.max.z+bb.min.z)/2,HV._pid||'?'])}const b=bkt(M,k);M.n++;const P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index?g.index.array:null,o=b.c,c=Math.cos(ry||0),s=Math.sin(ry||0);
 for(let i=0;i<P.length;i+=3){const px=P[i],pz=P[i+2],nx=N[i],nz=N[i+2];b.p.push(x+px*c+pz*s,y+P[i+1],z-px*s+pz*c);b.n.push(nx*c+nz*s,N[i+1],-nx*s+nz*c)}
 const nv=P.length/3;if(I)for(let i=0;i<I.length;i++)b.i.push(o+I[i]);else for(let i=0;i<nv;i++)b.i.push(o+i);b.c+=nv}
function mfin(M,grp){for(const k in M.B){const b=M.B[k];if(!b.c)continue;const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T3.Float32BufferAttribute(b.n,3));g.setIndex(b.c>65000?new T3.Uint32BufferAttribute(b.i,1):new T3.Uint16BufferAttribute(b.i,1));
  const m=new T3.Mesh(g,mat(isNaN(+k)?k:+k));m.receiveShadow=true;m.castShadow=false;m.matrixAutoUpdate=false;m.updateMatrix();grp.add(m)}M.B={}}
// ---- the plan being built ----
let K=null;
const HV={ST,WH,DW,DH,_pc:0};window.HV=HV;
HV.begin=function(id,o){o=o||{};K={id,blds:[],lv:{},stairs:[],lifts:[],doors:[],O:[],labels:[],rooms:[],site:MB(),siteG:new T3.Group(),bd:o.bd||[-60,60,-90,40],spawn:o.spawn||{x:0,z:0,ry:0},cr:null,slot:{},foot:[]};PL.add(K.siteG);HV.K=K;return K};
const LV=n=>K.lv[n]||(K.lv[n]={n,y:n*ST,cols:[],walls:[]});
HV.y=n=>n*ST;
// a building: its own storeys (merged groups), walls, floors and roof; rect = the footprint used for "am I inside"
HV.bld=function(name,x0,z0,x1,z1,top){const b={name,x0,z0,x1,z1,top:top||0,g:{},wg:{},M:{},roof:new T3.Group(),roofM:MB(),floors:[]};K.blds.push(b);K.cb=b;PL.add(b.roof);return b};
const BG=(b,n)=>{if(!b.g[n]){b.g[n]=new T3.Group();b.wg[n]=new T3.Group();b.M[n]=MB();PL.add(b.g[n]);PL.add(b.wg[n])}return b};
// pen: draw boxes in a piece's local frame (facing +z, turned r quarter turns) at x,z on storey n of the current building (or the site)
HV.pen=function(n,x,z,r,site){r=((r||0)%4+4)%4;const y0=(n||0)*ST,b=site?null:BG(K.cb,n),M=site?K.site:b.M[n];
 const tf=(lx,lz)=>r==0?[x+lx,z+lz]:r==1?[x+lz,z-lx]:r==2?[x-lx,z-lz]:[x-lz,z+lx];
 const P={n,x,z,r,pid:(site?'S':'P')+(++HV._pc),top:0,bb:[1e9,-1e9,1e9,-1e9,1e9,-1e9],parts:[],hasCol:0,
  grow(cx,cz,hw,hd,y0_,y1_){const B=P.bb;B[0]=Math.min(B[0],cx-hw);B[1]=Math.max(B[1],cx+hw);B[2]=Math.min(B[2],cz-hd);B[3]=Math.max(B[3],cz+hd);B[4]=Math.min(B[4],y0_);B[5]=Math.max(B[5],y1_);P.parts.push([cx-hw,cx+hw,cz-hd,cz+hd,y0_,y1_])},   /* every piece's own box: the camera judges the real shape, not one box around a whole room set */
  b(w,h,d,c,lx,ly,lz){HV._pid=P.pid;P.top=Math.max(P.top,(ly||0)+h/2);const[wx,wz]=tf(lx||0,lz||0);const sw=r%2?d:w,sd=r%2?w:d;P.grow(wx,wz,sw/2,sd/2,y0+(ly||0)-h/2,y0+(ly||0)+h/2);mbox(M,c,sw,h,sd,wx,y0+(ly||0),wz);return P},
  cyl(rt,rb,h,c,lx,ly,lz,seg){HV._pid=P.pid;P.top=Math.max(P.top,(ly||0)+h/2);const[wx,wz]=tf(lx||0,lz||0);P.grow(wx,wz,Math.max(rt,rb),Math.max(rt,rb),y0+(ly||0)-h/2,y0+(ly||0)+h/2);mgeo(M,c,'c'+rt+'_'+rb+'_'+h+'_'+(seg||12),()=>new T3.CylinderGeometry(rt,rb,h,seg||12),wx,y0+(ly||0),wz,0);return P},
  sph(rad,c,lx,ly,lz,sy){HV._pid=P.pid;P.top=Math.max(P.top,(ly||0)+rad*(sy||1));const[wx,wz]=tf(lx||0,lz||0);P.grow(wx,wz,rad,rad,y0+(ly||0)-rad*(sy||1),y0+(ly||0)+rad*(sy||1));mgeo(M,c,'s'+rad+'_'+(sy||1),()=>{const g=new T3.SphereGeometry(rad,10,7);if(sy)g.scale(1,sy,1);return g},wx,y0+(ly||0),wz,0);return P},
  col(w,d,lx,lz){const[wx,wz]=tf(lx||0,lz||0);const sw=r%2?d:w,sd=r%2?w:d;const cc=[wx-sw/2,wx+sw/2,wz-sd/2,wz+sd/2];cc.P=P;P.hasCol=1;LV(n).cols.push(cc);return P},   /* cc.P: how tall the piece is (the camera may pass over a sofa, never through a wall) */
  at(lx,lz){return tf(lx||0,lz||0)}};if(!site&&K.cb){const L_=LV(n);(L_.pcs||(L_.pcs=[])).push(P)}return P};
HV.site=(x,z,r)=>HV.pen(0,x,z,r,1);
// a gate in a fence: leaves swing open as you walk up and close behind you. alongX: the fence runs along x. o.iron = tall bars
HV.gate=function(x,z,w,alongX,o){o=o||{};const zl_=HV.ZLOG;HV.ZLOG=null;const h=o.h||1.3,c=o.c||0xf5f5f5,two=w>3.2,lw=two?w/2:w;(two?[-1,1]:[-1]).forEach(sd=>{const piv=new T3.Group(),M=MB(),L=lw-.08,bx=(l,hh,u,y,th)=>mbox(M,c,alongX?l:th,hh,alongX?th:l,alongX?-sd*u:0,y,alongX?0:-sd*u);piv.position.set(alongX?x+sd*w/2:x,0,alongX?z:z+sd*w/2);
 bx(L,.13,L/2+.03,h*.9,.13);bx(L,.13,L/2+.03,.22,.13);if(!o.iron&&h>.9)bx(L,.1,L/2+.03,h*.55,.11);const N=Math.max(2,Math.round(L/(o.iron?.5:o.rail?1.6:.5)));for(let i=0;i<=N;i++)bx(.1,h-.05,.08+i*(L-.1)/N,h/2+.06,.1);
 HV._zy=0;mfin(M,piv);PL.add(piv);K.doors.push({w:{cut:0,gh:0},n:0,piv,x,z,a:0,nr:w/2+2.6,sw:sd*(alongX?-1:1)*(o.swing||1)})});HV.ZLOG=zl_};
// a floor (room) on storey n: slab with the stairwells cut out; name -> where-am-I label
HV.room=function(n,x0,z0,x1,z1,c,name){BG(K.cb,n);K.cb.floors.push({n,x0,z0,x1,z1,c});if(name)K.rooms.push({n,x0,z0,x1,z1,name,b:K.cb});return K.cb};
HV.floor=HV.room;
// a wall along a straight axis line on storey n: ops = [[at, width, kind, sill, head]] (at = from the start point a)
// kinds: 'door' (swinging leaf), 'double' (two leaves), 'open' (just an opening), 'win' (window), 'glass' (floor-to-ceiling glass,
// solid), 'slide' (open glass slider: walkable). c = colour, o.h = height, o.t = thickness, o.ext = exterior (thicker, trims)
HV.wall=function(n,ax0,az0,ax1,az1,c,ops,o){o=o||{};HV._pid='W';const t=o.t||(o.ext?.45:.25),alongX=Math.abs(az1-az0)<1e-6;
 /* an outside wall is thicker than an inside one: the extra goes OUTWARD, so its room side is where every inside wall's is (0.125 off the line)
    and nothing set against it (a sink, a bed, a sofa) ends up in the wall or the window (Tyler 2026-12-11: "the sink is going through the window") */
 let sh=0;if(o.ext&&t>.25){let sd=o.osd;if(!sd){const B=K.cb||{},cm=alongX?((B.z0||0)+(B.z1||0))/2:((B.x0||0)+(B.x1||0))/2,v=alongX?az0:ax0;sd=v>=cm?1:-1}sh=sd*(t-.25)/2;if(alongX){az0+=sh;az1+=sh}else{ax0+=sh;ax1+=sh}}
 const b=BG(K.cb,n),h=o.h||ST,y0=n*ST,len=alongX?Math.abs(ax1-ax0):Math.abs(az1-az0),sgn=alongX?Math.sign(ax1-ax0)||1:Math.sign(az1-az0)||1;
 HV._zy=y0;const grp=new T3.Group(),M=MB(),W_={n,ax:alongX?'x':'z',v:alongX?az0:ax0,a0:Math.min(alongX?ax0:az0,alongX?ax1:az1),a1:Math.max(alongX?ax0:az0,alongX?ax1:az1),h,g:grp,cut:0,gh:0,ext:!!o.ext,t,b};
 const put=(s0,s1,yb,yt,k,th)=>{if(s1-s0<.01||yt-yb<.01)return;const T_=th||t;if(o.ext&&alongX){if(s0<=1e-6&&!o.noExt0)s0-=T_/2+Math.abs(sh);if(s1>=len-1e-6&&!o.noExt1)s1+=T_/2+Math.abs(sh)}const m=(s0+s1)/2,L_=s1-s0,cx=alongX?ax0+sgn*m:ax0,cz=alongX?az0:az0+sgn*m;mbox(M,k,alongX?L_:T_,yt-yb,alongX?T_:L_,cx,(yb+yt)/2,cz)};
 const colr=(s0,s1)=>{if(s1-s0<.01)return;const m=(s0+s1)/2,L_=s1-s0,cx=alongX?ax0+sgn*m:ax0,cz=alongX?az0:az0+sgn*m;const cc=alongX?[cx-L_/2,cx+L_/2,cz-t/2-.05,cz+t/2+.05]:[cx-t/2-.05,cx+t/2+.05,cz-L_/2,cz+L_/2];cc.W=W_;LV(n).cols.push(cc)};   /* cc.W: which wall (an inside wall can turn see-through for the camera) */
 const O=(ops||[]).map(q=>({a:q[0]-q[1]/2,b:q[0]+q[1]/2,k:q[2]||'door',sill:q[3]!=null?q[3]:(q[2]=='win'?1.2:0),head:q[4]!=null?q[4]:(q[2]=='win'?3.7:q[2]=='glass'||q[2]=='slide'?h-.25:DH)})).sort((p,q)=>p.a-q.a);
 let s=0,cs=0;const trim=o.trim||0xf4f1ea,fr=o.frame||0x2b2f36;
 O.forEach(q=>{put(s,q.a,0,h,c);const walk=q.k=='door'||q.k=='double'||q.k=='open'||q.k=='slide'||q.k=='roll'||q.k=='stall';if(walk){colr(cs,q.a);cs=q.b;{const m_=(q.a+q.b)/2,L_=q.b-q.a,cx_=alongX?ax0+sgn*m_:ax0,cz_=alongX?az0:az0+sgn*m_,lv_=LV(n);(lv_.lins=lv_.lins||[]).push({r:alongX?[cx_-L_/2,cx_+L_/2,cz_-t/2-.05,cz_+t/2+.05]:[cx_-t/2-.05,cx_+t/2+.05,cz_-L_/2,cz_+L_/2],y:y0+q.head-.12,W:W_})}}   /* the wall above a doorway (its header): the camera never looks through it */
  put(q.a,q.b,q.head,h,c);if(q.sill>0)put(q.a,q.b,0,q.sill,c);
  const m=(q.a+q.b)/2,cx=alongX?ax0+sgn*m:ax0,cz=alongX?az0:az0+sgn*m,wd=q.b-q.a;
  if(q.k=='win'||q.k=='glass'||q.k=='slide'){ // frame + glass
   const gl=q.k=='slide'?[[q.a,q.a+wd*.28],[q.b-wd*.28,q.b]]:[[q.a,q.b]];gl.forEach(([g0,g1])=>put(g0+.07,g1-.07,q.sill+.07,q.head-.07,'glass',.06));
   put(q.a,q.a+.07,q.sill,q.head,fr,t+.06);put(q.b-.07,q.b,q.sill,q.head,fr,t+.06);put(q.a+.07,q.b-.07,q.head-.07,q.head,fr,t+.06);if(q.sill>0)put(q.a-.14,q.b+.14,q.sill-.1,q.sill+.02,trim,t+.16);else put(q.a+.07,q.b-.07,0,.07,fr,t+.06);
   if(q.k=='win'&&wd>2.2)put(m-.04,m+.04,q.sill,q.head,fr,.12)}
  else{ // door frame (casing)
   put(q.a-.14,q.a+.03,0,q.head+.14,trim,t+.08);put(q.b-.03,q.b+.14,0,q.head+.14,trim,t+.08);put(q.a+.03,q.b-.03,q.head-.1,q.head+.14,trim,t+.08);
   if(q.k=='door'||q.k=='double'){const leaves=q.k=='double'?[[q.a,wd/2,1],[q.b,wd/2,-1]]:[[q.a,wd,1]];leaves.forEach(([hs,lw,dir])=>{const hx=alongX?ax0+sgn*hs:ax0,hz=alongX?az0:az0+sgn*hs;
     const piv=new T3.Group();piv.position.set(hx,y0,hz);const leaf=new T3.Mesh(new T3.BoxGeometry(alongX?lw-.1:.1,q.head-.16,alongX?.1:lw-.1),mat(o.door||0x8a5a33));leaf.position.set(alongX?sgn*dir*(lw/2):0,(q.head-.16)/2+.02,alongX?0:sgn*dir*(lw/2));piv.add(leaf);
     const kn=new T3.Mesh(new T3.BoxGeometry(.12,.12,.12),mat(0xd4af37));kn.position.set(alongX?sgn*dir*(lw-.3):(.1),1.6,alongX?.1:sgn*dir*(lw-.3));piv.add(kn);
     b.wg[n].add(piv);K.doors.push({w:W_,n,piv,x:alongX?ax0+sgn*m:ax0,z:alongX?az0:az0+sgn*m,a:0,nr:wd>3.4?wd/2+2:3,sw:dir*sgn*(alongX?1:-1)*(o.swing||1)})})}
   /* 2026-12-29 (Tyler: "the ranch has the animals with the doors just open. Make sure the houses make sense"): 'roll' = a garage door that rolls up as you walk up, 'stall' = a horse stall gate that slides into the wall */
   if(q.k=='roll'||q.k=='stall'){const zl_=HV.ZLOG;HV.ZLOG=null;const rl=q.k=='roll',cx=alongX?ax0+sgn*m:ax0,cz=alongX?az0:az0+sgn*m,W2=wd-.08,piv=new T3.Group(),LM=MB(),bx=(w,h_,c_,u,y,th)=>mbox(LM,c_,alongX?w:th,h_,alongX?th:w,alongX?u:0,y,alongX?0:u);
    if(rl){const H4=(q.head-.14)/4;piv.position.set(cx,y0+q.head-.1,cz);for(let i=0;i<4;i++){bx(W2,H4-.05,o.gdoor||0xf5f5f5,0,-H4*(i+.5),.12);bx(W2-.02,.05,0x9e9e9e,0,-H4*(i+1)+.025,.09)}for(let i=0;i<3;i++)bx(W2/4,H4*.5,'glass',(i-1)*W2/3.4,-H4*.5,.16)}
    else{const c_=o.door||0x6d4c33;piv.position.set(cx,y0,cz);bx(W2,.14,c_,0,2.05,.13);bx(W2,.14,c_,0,1.1,.13);bx(W2,.14,c_,0,.2,.13);const N=6;for(let i=0;i<=N;i++)bx(.12,1.95,c_,-W2/2+.06+i*(W2-.12)/N,1.13,.1)}
    HV.ZLOG=zl_;HV._zy=0;mfin(LM,piv);b.wg[n].add(piv);K.doors.push({w:W_,n,piv,x:cx,z:cz,a:0,nr:rl?wd/2+2.2:2.6,lift:rl?1:0,sl:rl?null:alongX?[-(wd-.35),0]:[0,-(wd-.35)],px:cx,pz:cz})}}
  s=q.b;if(!walk){/* windows stay solid */}});
 put(s,len,0,h,c);colr(cs,len);
 // exterior trims: plinth + top band
 if(o.ext){if(n===0)put(0,len,.02,.42,o.plinth||0x6d6d6d,t+.1);put(0,len,h-.2,h+.1,trim,t+.16)}
 HV._zy=0;mfin(M,grp);grp.position.y=y0;b.wg[n].add(grp);LV(n).walls.push(W_);return W_};
// a rectangle of walls (a room): sides = {n:[ops], s:[ops], e:[ops], w:[ops]} (null side = no wall). n = -z side, s = +z side
HV.box=function(n,x0,z0,x1,z1,c,sides,o){sides=sides||{};const r={};if(sides.n!==null)r.n=HV.wall(n,x0,z0,x1,z0,c,sides.n||[],o);if(sides.s!==null)r.s=HV.wall(n,x0,z1,x1,z1,c,sides.s||[],o);if(sides.w!==null)r.w=HV.wall(n,x0,z0,x0,z1,c,sides.w||[],o);if(sides.e!==null)r.e=HV.wall(n,x1,z0,x1,z1,c,sides.e||[],o);return r};
// stairs on storey n climbing in direction d ('+z','-z','+x','-x') inside the rect; the next storey gets a stairwell with a railing
HV.stairs=function(n,x0,z0,x1,z1,d,c,o){o=o||{};const b=BG(K.cb,n);BG(b,n+1);const s={n,x0,z0,x1,z1,d,b};K.stairs.push(s);const P=HV.pen(n,0,0,0);P.pid='ST'+K.stairs.length;const steps=o.steps||14,alongZ=d[1]=='z',up=d[0]=='+'?1:-1,len=alongZ?z1-z0:x1-x0,wid=alongZ?x1-x0:z1-z0,tr=len/steps,rh=ST/steps,c2=o.rail||0x2b2f36,cs=c||0x8d6e4f;
 for(let i=0;i<steps;i++){const a=up>0?(alongZ?z0:x0)+tr*(i+.5):(alongZ?z1:x1)-tr*(i+.5),hh=rh*(i+1),th=o.float?.16:hh,cy=o.float?hh-.08:hh/2;
  if(alongZ)P.b(wid-.02,th,tr,cs,(x0+x1)/2,cy,a);else P.b(tr,th,wid-.02,cs,a,cy,(z0+z1)/2);
  // a post on each side of every other step and a handrail that climbs with the steps
  [0,1].forEach(sd=>{const e=sd?(alongZ?x1:z1)-.14:(alongZ?x0:z0)+.14;if(i%2===0){if(alongZ)P.b(.07,1,.07,c2,e,hh+.5,a);else P.b(.07,1,.07,c2,a,hh+.5,e)}
   if(alongZ)P.b(.1,.08,tr,c2,e,hh+1.04+sd*.002,a);else P.b(tr,.08,.1,c2,a,hh+1.04+sd*.002,e)})}
 // colliders: downstairs the two long sides + the high end; upstairs the two long sides + the low end (the stairwell edge)
 const L0=LV(n),L1=LV(n+1),t=.18;
 if(alongZ){L0.cols.push([x0-t,x0+t,z0,z1],[x1-t,x1+t,z0,z1]);L1.cols.push([x0-t,x0+t,z0,z1],[x1-t,x1+t,z0,z1]);const hi=up>0?z1:z0,lo=up>0?z0:z1;L0.cols.push([x0,x1,hi-t,hi+t]);L1.cols.push([x0,x1,lo-t,lo+t])}
 else{L0.cols.push([x0,x1,z0-t,z0+t],[x0,x1,z1-t,z1+t]);L1.cols.push([x0,x1,z0-t,z0+t],[x0,x1,z1-t,z1+t]);const hi=up>0?x1:x0,lo=up>0?x0:x1;L0.cols.push([hi-t,hi+t,z0,z1]);L1.cols.push([lo-t,lo+t,z0,z1])}
 // the railing round the stairwell upstairs
 const P1=HV.pen(n+1,0,0,0);if(alongZ){[x0,x1].forEach(x=>P1.b(.1,1.1,len,o.glassRail?'glass':c2,x,.55,(z0+z1)/2));const lo=up>0?z0:z1;P1.b(wid,1.1,.1,o.glassRail?'glass':c2,(x0+x1)/2,.55,lo);[x0,x1].forEach(x=>P1.b(.12,.08,len,c2,x,1.12,(z0+z1)/2))}
 else{[z0,z1].forEach(z=>P1.b(len,1.1,.1,o.glassRail?'glass':c2,(x0+x1)/2,.55,z));const lo=up>0?x0:x1;P1.b(.1,1.1,wid,o.glassRail?'glass':c2,lo,.55,(z0+z1)/2)}
 return s};
// a lift: a call point on each storey listed; picking a floor takes you there (the tower, the condo building, the estate)
HV.lift=function(name,stops){const L_={name,stops};K.lifts.push(L_);stops.forEach((s,i)=>{const P=HV.pen(s.n,s.x,s.z,s.r||0);P.b(2.8,DH+.4,.1,0xb0b7bf,0,(DH+.4)/2,-.42).b(2.4,DH,.06,0x8f979f,0,DH/2,-.34).b(.06,DH,.03,0x30353b,0,DH/2,-.295).b(.3,.5,.06,'e2ecc71',1.7,1.6,-.34);
  K.O.push({k:'hvlift',n:name,lift:K.lifts.length-1,stop:i,x:s.x+(s.r==1?1.4:s.r==3?-1.4:0),z:s.z+(s.r==0||!s.r?1.4:s.r==2?-1.4:0),lv:s.n})});return L_};
HV.act=(n,k,name,x,z,extra)=>{const o={k,n:name,x,z,lv:n,...(extra||{})};K.O.push(o);return o};
// in a small room the camera sits close behind you: you turn see-through so the room is not hidden behind your back (2026-12-12)
HV._ghost=(H_,lc,C,p)=>{const gm=(w,on)=>{if(w.gh===(on?1:0))return;w.gh=on?1:0;w.g.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;if(!o._gm0)o._gm0=o.material;if(o._gm0.transparent)return;
  if(on){if(!o._gmG){o._gmG=o._gm0.clone();o._gmG.transparent=true;o._gmG.opacity=.18;o._gmG.depthWrite=false}o.material=o._gmG}else o.material=o._gm0})};
 for(const n in H_.lv){const Lv=H_.lv[n];(Lv.walls||[]).forEach(w=>{let on=false;
  if(C&&+n===lc){const X_=w.ax=='x',a=(X_?C.z:C.x)-w.v,b=(X_?p.z:p.x)-w.v,ca=X_?C.x:C.z,pa=X_?p.x:p.z,inS=u=>u>w.a0-.3&&u<w.a1+.3;
   if(a*b<0)on=inS(ca+(pa-ca)*a/(a-b));   // the line from the camera to you crosses this wall
   // or runs along inside it (you in a doorway, the camera back along the same wall), or the camera is right up against it
   for(let k=0;k<=12&&!on;k++){const f=k/12*.96,d=Math.abs(a+(b-a)*f);if(d<(w.t||.25)/2+(k?.15:.45)&&inS(ca+(pa-ca)*f))on=true}}
  gm(w,on)})}};
HV._fade=(L,d)=>{const pm=L&&L.pm;if(!pm)return;const al=d<1.8?.3:d<3.4?.3+.7*(d-1.8)/1.6:1;if(pm._al!=null&&Math.abs(pm._al-al)<.02)return;pm._al=al;
 pm.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;if(!o._ownM){o.material=o.material.clone();o._ownM=1}const m=o.material,t=al<.99;if(m.transparent!==t){m.transparent=t;m.needsUpdate=true}m.opacity=al;m.depthWrite=true})};   /* depth stays on: you fade as one clean shape, never the inside of your head through your face (Tyler 2026-12-12) */
HV.label=(n,text,x,z,y,sc)=>{K.labels.push({n,text,x,z,y,sc})};
// finish: floors (with stairwell holes), merged groups, labels
function subRect(r,h){if(h.x1<=r.x0||h.x0>=r.x1||h.z1<=r.z0||h.z0>=r.z1)return[r];const o=[];if(h.z0>r.z0)o.push({...r,z1:h.z0});if(h.z1<r.z1)o.push({...r,z0:h.z1});const zz0=Math.max(r.z0,h.z0),zz1=Math.min(r.z1,h.z1);if(h.x0>r.x0)o.push({...r,x1:h.x0,z0:zz0,z1:zz1});if(h.x1<r.x1)o.push({...r,x0:h.x1,z0:zz0,z1:zz1});return o}
HV.finish=function(){HV._pid='FL';K.blds.forEach(b=>{b.floors.forEach(f=>{let R_=[{...f}];K.stairs.filter(s=>s.b===b&&s.n+1===f.n).forEach(s=>{const h={x0:s.x0,x1:s.x1,z0:s.z0,z1:s.z1};R_=R_.flatMap(r=>subRect(r,h))});
  R_.forEach(r=>{if(r.x1-r.x0<.02||r.z1-r.z0<.02)return;mbox(b.M[f.n],r.c,r.x1-r.x0,SL,r.z1-r.z0,(r.x0+r.x1)/2,f.n*ST-SL/2+.06,(r.z0+r.z1)/2);if(f.n>0)mbox(b.M[f.n],0xf3f1ec,r.x1-r.x0,.04,r.z1-r.z0,(r.x0+r.x1)/2,f.n*ST-SL-.0,(r.z0+r.z1)/2)})});
  for(const n in b.M)mfin(b.M[n],b.g[n]);mfin(b.roofM,b.roof)});mfin(K.site,K.siteG);
 K.labels.forEach(l=>{const s=lbl(l.text,'#ffffff');s.position.set(l.x,(l.n||0)*ST+(l.y||3.6),l.z);s.scale.set(4*(l.sc||1),1*(l.sc||1),1);PL.add(s);l.m=s});return K};
// roofs (hidden while you are inside that building)
HV.roof=function(b,x0,z0,x1,z1,y,kind,c,o){o=o||{};HV._pid='RF';const M=b.roofM,w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;if(!o.noCeil)mbox(M,o.ceil||0xf3f1ec,w-.1,.06,d-.1,cx,y-.06,cz);
 if(kind=='flat'){mbox(M,c,w+.6,.5,d+.6,cx,y+.25,cz);mbox(M,o.trim||0xeeeeee,w+.8,.18,d+.8,cx,y+.55,cz)}
 else{const rise=o.rise||Math.min(w,d)*.32,steps=10;for(let i=0;i<steps;i++){const f=i/steps,f2=(i+1)/steps;if(kind=='gableX'){const dd=d*(1-f)+.8;mbox(M,c,w+.8,rise/steps,dd,cx,y+rise*(f+f2)/2,cz)}else{const ww=w*(1-f)+.8;mbox(M,c,ww,rise/steps,d+.8,cx,y+rise*(f+f2)/2,cz)}}}};
HV.cur=()=>K;
HV.roofBox=(b,w,h,d,c,x,y,z)=>(HV._pid='RF',mbox(b.roofM,c,w,h,d,x,y,z));
// things built by the older helpers (people, trophies, posters) go into a storey group of the current building
HV.grab=function(n,fn){const before=new Set(PL.children);let r;try{r=fn()}catch(e){console.warn('hv grab',e)}if(K&&K.cb&&n!=null){BG(K.cb,n);PL.children.filter(c=>!before.has(c)).forEach(c=>{PL.remove(c);K.cb.g[n].add(c);try{c.updateMatrixWorld(true);const B=new T3.Box3().setFromObject(c);if(isFinite(B.min.x)){const L_=LV(n),parts=[];c.traverse(m=>{if(!m.isMesh)return;const b_=new T3.Box3().setFromObject(m);if(isFinite(b_.min.x))parts.push([b_.min.x,b_.max.x,b_.min.z,b_.max.z,b_.min.y,b_.max.y])});(L_.pcs||(L_.pcs=[])).push({bb:[B.min.x,B.max.x,B.min.z,B.max.z,B.min.y,B.max.y],parts,hasCol:0})}}catch(e){}})}return r};   /* the camera knows where grabbed things (people, trophy shelves, posters) really are */
// ---------- runtime: storey, stairs, colliders, visibility, doors, cutaway ----------
function inR(p,r,m){m=m||0;return p.x>r.x0-m&&p.x<r.x1+m&&p.z>r.z0-m&&p.z<r.z1+m}
function stT(s,p){const alongZ=s.d[1]=='z',up=s.d[0]=='+',a=alongZ?p.z:p.x,a0=alongZ?s.z0:s.x0,a1=alongZ?s.z1:s.x1;const t=(a-a0)/(a1-a0);return Math.max(0,Math.min(1,up?t:1-t))}
HV.fy=function(L,p){const H_=L.hv2;if(!H_)return 0;if(L.onSt){const s=L.onSt;if(inR(p,s,.05)){const t=stT(s,p);L.stT=t;return s.n*ST+t*ST}L.lv=(L.stT||0)>.5?s.n+1:s.n;L.onSt=null}
 for(const s of H_.stairs){if(!inR(p,s))continue;const t=stT(s,p);if(L.lv===s.n&&t<.4){L.onSt=s;L.stT=t;return s.n*ST+t*ST}if(L.lv===s.n+1&&t>.6){L.onSt=s;L.stT=t;return s.n*ST+t*ST}}
 return (L.lv||0)*ST};
// colliders for where you are now (getter on LR.walls; LR.props keep working for things added at ground level)
HV.wire=function(L){const H_=L.hv2;let props=[];Object.defineProperty(L,'walls',{configurable:true,get(){if(L.onSt){const s=L.onSt,t=.18;return s.d[1]=='z'?[[s.x0-t-.3,s.x0+t-.3,s.z0-3,s.z1+3],[s.x1-t+.3,s.x1+t+.3,s.z0-3,s.z1+3]]:[[s.x0-3,s.x1+3,s.z0-t-.3,s.z0+t-.3],[s.x0-3,s.x1+3,s.z1-t+.3,s.z1+t+.3]]}return (H_.lv[L.lv||0]||{cols:[]}).cols},set(v){}});
 Object.defineProperty(L,'props',{configurable:true,get(){return (L.lv||0)===(L.propLv||0)&&!L.onSt?props:[]},set(v){props=v||[]}});L.fy=p=>(L._fy=HV.fy(L,p))};
HV.tick=function(L,dt){const H_=L.hv2;if(!H_)return;const p=L.p,lv=L.lv||0,top=L.onSt?L.onSt.n+1:lv,base=L._fy||lv*ST;
 const inside=H_.blds.find(b=>inR(p,b));
 // ---- inside: a real camera (Tyler 2026-12-04: "make any upstairs look like how you would actually see if you were walking upstairs, not
 //      just a floating roof ... you should probably be able to see the roof above your heads"): every storey, ceiling and roof stays,
 //      and the camera follows close behind you under the ceiling, stopping at walls instead of going through them.
 //      v2 (Tyler: "showing me up-close photos of my character ... make sure the camera never messes up in any of these houses"):
 //      the camera never sits in your back. Room behind you → it stays behind at a normal height. Tight spot → it rises toward the
 //      ceiling and looks down over your shoulder, and it slowly swings to the open side of the room. It is never inside a wall, a floor,
 //      a ceiling or outside the building, and nothing ever stands between it and you (proven over every house by hvc1.js).
 if(inside){const lc=Math.max(0,Math.floor((base+.25)/ST)),M_=.34;
  const holeAt=(x,z)=>H_.stairs.some(s=>s.n===lc&&x>s.x0+.15&&x<s.x1-.15&&z>s.z0+.15&&z<s.z1-.15);
  // pieces with no footprint of their own (a pendant lamp, a chandelier, a hanging bulb, a TV on the wall) still stop the camera where they really are
  const hang=n=>{const L_=H_.lv[n]||{};if(L_._hg)return L_._hg;const G=new Map();Object.values(H_.lv).flatMap(q=>q.pcs||[]).flatMap(P=>P.parts||[P.bb]).filter(B=>B[0]<1e8&&B[5]>n*ST+.9&&B[4]<(n+1)*ST+.5).forEach(B=>{for(let i=Math.floor((B[0]-.7)/2);i<=Math.floor((B[1]+.7)/2);i++)for(let j=Math.floor((B[2]-.7)/2);j<=Math.floor((B[3]+.7)/2);j++){const k=i*4096+j;let a=G.get(k);if(!a)G.set(k,a=[]);a.push(B)}});return L_._hg=G};   // a pendant from a double-height ceiling hangs into the floor above it too; 2 m grid so it stays cheap   // a pendant from a double-height ceiling hangs into the floor above it too
  const colAt=(n,x,z,m,y)=>((H_.lv[n]||{cols:[]}).cols).some(c=>!(n===lc&&c.W)&&x>c[0]-m&&x<c[1]+m&&z>c[2]-m&&z<c[3]+m&&!(y!=null&&c.P&&y>n*ST+c.P.top+.4))||(y!=null&&(hang(n).get(Math.floor(x/2)*4096+Math.floor(z/2))||[]).some(B=>x>B[0]-m&&x<B[1]+m&&z>B[2]-m&&z<B[3]+m&&y>B[4]-.35&&y<B[5]+.35))||(y!=null&&(H_.npc||[]).some(m=>Math.abs(m.position.y-n*ST)<1&&Math.hypot(x-m.position.x,z-m.position.z)<.75+m&&y<n*ST+3.7));   // the people in your house too
  const ceil=(x,z)=>(holeAt(x,z)?lc+2:lc+1)*ST-.55;   // hAt never climbs more than 4.1 above your feet: in a stairwell the opening goes up a whole floor (beach house, 2026-12-12)
  const hAt=(d,x,z)=>Math.min(ceil(x,z),base+4.1);   /* always up under the ceiling: your character is 3.68 tall, so anything lower looks at the back of your head (2026-12-12) */
  const linAt=(x,z,y,m)=>((H_.lv[lc]||{}).lins||[]).some(l=>!l.W&&y>l.y-m&&x>l.r[0]-m&&x<l.r[1]+m&&z>l.r[2]-m&&z<l.r[3]+m);
  const overRm=(x,z)=>H_.rooms.some(r=>(r.n||0)===lc&&x>r.x0-.3&&x<r.x1+.3&&z>r.z0-.3&&z<r.z1+.3);   // upstairs the camera stays over a floor of yours (never out over a lower roof); downstairs it may step outside
  const okAt=(x,z,y)=>{if(!(lc===0?inR({x,z},inside,HV.CAMOUT!=null?HV.CAMOUT:4.5):overRm(x,z))||y<base+1.3)return false;if(colAt(lc,x,z,M_,y)||linAt(x,z,y,M_))return false;
   if(y>(lc+1)*ST-.55){if(!holeAt(x,z)||colAt(lc+1,x,z,.14))return false}return true};   /* up in a stairwell: the railing round the opening only needs to not be touched */
  const clear=yw=>{const dx=Math.sin(yw),dz=Math.cos(yw);for(let f=.15;f<=6.9;f+=.15){const x=p.x+dx*f,z=p.z+dz*f,y=hAt(f,x,z);if(!okAt(x,z,y)&&!okAt(x,z,Math.max(base+1.6,Math.min(y,base+2.1))))return f-.45}return 6.9};   /* a low spot counts too (going up stairs under the landing) */
  L.hyT=(L.hyT||0)+dt;if(L.hyLast!=null&&Math.abs((L.yaw||0)-L.hyLast)>1e-4)L.hyUser=L.hyT;   // you turned the camera yourself: leave it
  let yw=L.yaw||0,d=clear(yw);
  const segOk=(x,z,y)=>{for(let q=1;q<=16;q++){const f=q/16,sx=p.x+(x-p.x)*f,sz=p.z+(z-p.z)*f,sy=base+1.5+(y-base-1.5)*f;if(colAt(lc,sx,sz,.12,sy)||linAt(sx,sz,sy,.12))return false;if(sy>(lc+1)*ST-.4&&(!holeAt(sx,sz)||colAt(lc+1,sx,sz,.12)))return false}return true};
  // how far back the camera can REALLY sit facing yw (clear() checks the spot; this also checks it can see you from there).
  // Capped at the same distance the camera is allowed to use (2026-12-13: it used to look up to 6.4 back, so it swung toward a
  // side that was only clear BEYOND 4.8, e.g. past a tall shelf, and then settled right over your head)
  const realD=yw_=>{const ex=Math.sin(yw_),ez=Math.cos(yw_);for(let q=Math.min(clear(yw_),HV.CAMD||4.8);q>=.3;q-=.2){const x_=p.x+ex*q,z_=p.z+ez*q,y_=hAt(q,x_,z_);if(okAt(x_,z_,y_)&&segOk(x_,z_,y_))return q;const y2=Math.max(base+1.6,Math.min(y_,base+2.1));if(q>=1.5&&y2<y_&&okAt(x_,z_,y2)&&segOk(x_,z_,y2))return q}return 0};
  if(window.HDBG)HV._dbg={realD,clear,okAt,segOk,colAt,hAt,ceil,holeAt,linAt,lc,base,inside,hang};   // tests only
  const dNow=L.hcamIn&&L.hcd!=null?Math.min(d,L.hcd+.3):d;   // a spot that is clear but cannot see you counts as boxed in
  if(L.hyUser===L.hyT)L.swT=null;   // you turned it yourself: forget where it was heading
  if(dNow<2.4&&L.hyT-(L.hyUser==null?-9:L.hyUser)>1.2){let best=null,bd=dNow;
   // keep heading for the open side it already picked (2026-12-12: between two gym machines it flicked back and forth and never got there)
   if(L.swT!=null&&realD(L.swT)>=2.4)best=L.swT-yw;
   else{for(const o of HV._SWO||(HV._SWO=[...Array(21)].flatMap((_,k)=>[(k+1)*.15,-(k+1)*.15]))){const c=realD(yw+o);if(c>=2.4){best=o;bd=c;break}if(c>bd+.4){best=o;bd=c}}L.swT=best!=null&&bd>=2.4?yw+best:null}
   if(best!=null&&Math.abs(best)>1e-3){yw+=Math.sign(best)*Math.min(Math.abs(best),dt*(L.hcamIn?(dNow<1.4?3.6:1.7):99));L.yaw=yw;d=clear(yw)}}
  else if(dNow>=2.4)L.swT=null;
  L.hyLast=L.yaw||0;
  const dx=Math.sin(yw),dz=Math.cos(yw);let tx,tz,ty,dd=Math.min(d,HV.CAMD||4.8);   /* big rooms: pull back so you see the room, not just your back (2026-12-12) */
  for(;dd>=.3;dd-=.1){tx=p.x+dx*dd;tz=p.z+dz*dd;ty=hAt(dd,tx,tz);if(okAt(tx,tz,ty)&&segOk(tx,tz,ty))break;const ty2=Math.max(base+1.6,Math.min(ty,base+2.1));if(dd>=1.5&&ty2<ty&&okAt(tx,tz,ty2)&&segOk(tx,tz,ty2)){ty=ty2;break}}
  if(dd<.3){dd=0;tx=p.x;tz=p.z;ty=Math.min(ceil(p.x,p.z),base+4.1);
   // standing in a doorway: look through it from a couple of steps back in one of the two rooms, under the header
   const L_=((H_.lv[lc]||{}).lins||[]).find(l=>p.x>l.r[0]-.05&&p.x<l.r[1]+.05&&p.z>l.r[2]-.05&&p.z<l.r[3]+.05);
   if(L_){const nx=(L_.r[1]-L_.r[0])<(L_.r[3]-L_.r[2]),hy=Math.max(base+1.6,L_.y-.22);let done=0;
    for(const dist of [2.6,2.2,1.8,1.4,1.0])for(const sd of [1,-1]){if(done)break;const cx_=p.x+(nx?sd*dist:0),cz_=p.z+(nx?0:sd*dist);if(okAt(cx_,cz_,hy)&&segOk(cx_,cz_,hy)){tx=cx_;tz=cz_;ty=hy;dd=dist;done=1}}
    if(!done)ty=Math.min(ty,L_.y-.22)}}   /* never up inside the door header (2026-12-12: the apartment's bedroom-bath doorway) */                       // boxed in on every side: straight above you, under the ceiling

  if(!L.hcamIn||!L.hcam)L.hcam={x:tx,y:ty,z:tz};const Hc=L.hcam,k=Math.min(1,dt*6);L.hcamIn=1;
  Hc.x+=(tx-Hc.x)*k;Hc.y+=(ty-Hc.y)*k;Hc.z+=(tz-Hc.z)*k;
  // the smoothing never drags it through anything: if the in-between spot is not a clean spot, jump straight to the clean one
  if(!(Math.hypot(Hc.x-p.x,Hc.z-p.z)<.35&&Hc.y>=base+1.3&&Hc.y<=ceil(Hc.x,Hc.z)+.01)&&!(okAt(Hc.x,Hc.z,Hc.y)&&segOk(Hc.x,Hc.z,Hc.y))){Hc.x=tx;Hc.y=ty;Hc.z=tz}
  const ah=dd<1.8?1.4:.5,ly=dd<1.8?base+.8:base+1.35;
  cm.position.set(Hc.x,Hc.y,Hc.z);cm.lookAt(p.x-dx*ah,ly,p.z-dz*ah);L.cpos={x:Hc.x,y:Hc.y,z:Hc.z};L.hcd=dd;
  {const fv=W<H?88:62;if(cm.fov!==fv){cm.fov=fv;cm.updateProjectionMatrix()}}
  HV._ghost(H_,lc,Hc,p);   // inside walls between the camera and you turn see-through (2026-12-12: no more close-ups over your head in small rooms)
  HV._fade(L,Math.hypot(Hc.x-p.x,Hc.z-p.z,Hc.y-(base+1.3)));   // inside, a wider view on a phone held upright: the room around you, not a close-up of your back
 }else{L.hcamIn=0;HV._ghost(H_,-1);HV._fade(L,9)}
 const C=cm.position;
 // which storeys show: inside, all of them (you see the ceiling, the stairwell, the roof); outside, everything unless the building
 // stands between you and the camera (then its upper storeys and roof step aside so you are never lost behind it)
 const segHit=(b)=>{const x0=C.x,z0=C.z,x1=p.x,z1=p.z;for(let i=1;i<12;i++){const f=i/12,x=x0+(x1-x0)*f,z=z0+(z1-z0)*f;if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1)return true}return false};
 H_.blds.forEach(b=>{const blk=!inside&&segHit(b);for(const n in b.g){const vis=!blk||+n<=top;b.g[n].visible=vis;b.wg[n].visible=vis}b.roof.visible=!blk});
 // doors swing open as you come near (same storey)
 H_.doors.forEach(d=>{const near=d.n===lv&&Math.hypot(d.x-p.x,d.z-p.z)<(d.nr||3);const tg=near?1.35:0;d.a+=(tg-d.a)*Math.min(1,dt*6);if(d.lift)d.piv.scale.y=1-.93*d.a/1.35;else if(d.sl)d.piv.position.set(d.px+d.sl[0]*d.a/1.35,d.piv.position.y,d.pz+d.sl[1]*d.a/1.35);else d.piv.rotation.y=d.a*d.sw;let vis=!d.w.cut&&!d.w.gh;
  // an open door never stands between the camera and you (2026-12-12: the studio bathroom door filled the whole screen)
  if(vis&&inside&&d.n===lv){d.piv.updateMatrixWorld(true);const bb=(HV._bb||(HV._bb=new T3.Box3())).setFromObject(d.piv);const e=.3;
   for(let i=0;i<=12&&vis;i++){const f=i/12,x=C.x+(p.x-C.x)*f,z=C.z+(p.z-C.z)*f;if(x>bb.min.x-e&&x<bb.max.x+e&&z>bb.min.z-e&&z<bb.max.z+e&&f<.92)vis=false}
   if(vis){const tg=(HV._tg||(HV._tg=new T3.Vector3())).set(p.x,(L._fy||0)+1.5,p.z),dir=tg.clone().sub(C),ds=dir.length();dir.normalize();const ry=(HV._ry||(HV._ry=new T3.Ray()));ry.set(C,dir);const hp=ry.intersectBox(bb.expandByScalar(.15),new T3.Vector3());if(hp&&hp.distanceTo(C)<ds-.3)vis=false}}
  d.piv.visible=vis});
 // cutaway only outside: walls between the camera and you drop to a low stub
 for(const n in H_.lv){const Lv=H_.lv[n];Lv.walls.forEach(w=>{let cut=false;if(!inside&&+n<=top+1){if(w.ax=='x'){const dz=p.z-C.z;if(Math.abs(dz)>1e-3&&(C.z-w.v)*(p.z-w.v)<0){const xc=C.x+(p.x-C.x)*(w.v-C.z)/dz;cut=xc>w.a0-.8&&xc<w.a1+.8}}
   else{const dx=p.x-C.x;if(Math.abs(dx)>1e-3&&(C.x-w.v)*(p.x-w.v)<0){const zc=C.z+(p.z-C.z)*(w.v-C.x)/dx;cut=zc>w.a0-.8&&zc<w.a1+.8}}}
  const k=cut?1:0;if(w.cut!==k){w.cut=k;w.g.scale.y=cut?.9/w.h:1}})}
 // labels: only your storey, close by
 // a sign shows only in the room you are standing in (never through a wall) and never right in the camera's face (2026-12-12: 'Apt 1B' floated inside the studio)
 const rmAt=(n,x,z)=>H_.rooms.find(r=>(r.n||0)===n&&x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1),myR=rmAt(lv,p.x,p.z);
 H_.labels.forEach(l=>{if(!l.m)return;let v=(l.n||0)===lv&&Math.hypot(l.x-p.x,l.z-p.z)<18;if(v){const lr=rmAt(l.n||0,l.x,l.z);v=lr?lr===myR:!inside}
  if(v&&Math.hypot(l.x-C.x,l.z-C.z)<2.6)v=false;l.m.visible=v});
 // where am I
 const rm=H_.rooms.find(r=>r.n===(L.onSt?L.onSt.n:lv)&&inR(p,r));const el=document.getElementById('hvloc');const txt=(L.onSt?'🪜 Stairs':rm?'📍 '+rm.name:inside?'📍 '+inside.name:(window.cyInShop&&cyInShop(p))||'🌳 Outside')+(H_.blds.some(b=>b.top>0)?' · '+(lv===0?'Ground floor':'Floor '+(lv+1)):'');if(el&&el.textContent!==txt)el.textContent=txt};
// the lift: pick a floor
window.hvLift=function(o){const H_=LR&&LR.hv2;if(!H_)return;const L_=H_.lifts[o.lift];talk('mate','🛗 '+L_.name,'Which floor?','happy',L_.stops.map((s,i)=>[(i===o.stop?'• ':'')+s.name,`hvGo(${o.lift},${i})`]).concat([['Stay here','ovHide()']]))};
window.hvGo=function(li,si){ovHide();const L=LR,H_=L&&L.hv2;if(!H_)return;const s=H_.lifts[li].stops[si];L.onSt=null;L.lv=s.n;L.p.x=s.x+(s.r==1?1.6:s.r==3?-1.6:0);L.p.z=s.z+(s.r==0||!s.r?1.8:s.r==2?-1.8:0);L.cpos=null;const h=$('#lrh');if(h)h.textContent='🛗 '+s.name+'.'};
// actions: per storey
(()=>{const _t=lrTick;lrTick=function(dt){const L=LR;if(!L||!L.hv2)return _t.apply(this,arguments);const lv=L.onSt?-1:(L.lv||0);const away=L.O.filter(o=>o.lv!=null&&o.lv!==lv);if(away.length)L.O=L.O.filter(o=>!away.includes(o));let r;try{r=_t.apply(this,arguments)}finally{try{L.all.forEach(o=>{if(o.m&&o.lv>0){const y=o.m.position.y;o.m.position.y=(y>=HV.ST-.5?y%HV.ST:y)+o.lv*HV.ST}})}catch(e){}if(away.length&&LR===L){L.O=L.O.concat(away.filter(o=>!L.O.includes(o)));const top=L.onSt?L.onSt.n+1:(L.lv||0);away.forEach(o=>{if(o.m&&(o.lv||0)<=top)o.m.visible=true})}}try{HV.tick(L,dt)}catch(e){console.warn('hv tick',e)}return r};window.lrTick=lrTick})();
(()=>{const _a=hmAct;hmAct=function(o){if(o&&o.k=='hvlift')return hvLift(o);if(o&&o.k=='hvinfo')return talk('mate',o.n,o.say||'','happy',[['OK','ovHide()']]);return _a.apply(this,arguments)};window.hmAct=hmAct})();
(()=>{const _l=lrLabel;lrLabel=function(o){if(o&&o.k=='hvlift')return '🛗 Elevator';if(o&&o.lab)return o.lab;if(o&&o.k=='hvinfo')return 'Look at the '+o.n.toLowerCase();return _l.apply(this,arguments)};window.lrLabel=lrLabel})();
// leaving: clean up the storey getters
(()=>{const _x=hmExit;hmExit=function(){try{const e=document.getElementById('hvloc');if(e)e.remove()}catch(x){}return _x.apply(this,arguments)};window.hmExit=hmExit})();
})();
// ---------- 🪑 sitting (Tyler 2026-12-05: "All furniture you can sit down in, you should be able to sit down in") ----------
// Tap 🪑 Sit at a couch cushion, a chair, a stool, the gaming chair, a theater row, a lounge chair...: you sit on that seat, facing the
// way it faces (knees bent, on the cushion, not floating or sunk into it). Push the stick or tap somewhere to walk and you stand back
// up where you were standing. Every other button nearby (Watch TV...) still works while you sit.
(()=>{
window.hvStand=function(){const L=LR;if(!L||!L.sit)return;try{L.pm.L[0].rotation.x=L.pm.L[1].rotation.x=0}catch(e){}L.sit=null};
window.hvSit=function(o){const L=LR;if(!L||!L.pm)return;if(L.sit&&L.sit.o===o){hvStand();return}hvStand();const pm=L.pm,v=new T3.Vector3();let hip=1.1;
 try{pm.L[0].rotation.x=pm.L[1].rotation.x=0;pm.updateMatrixWorld(true);pm.L[0].getWorldPosition(v);hip=v.y-pm.position.y}catch(e){}
 L.sit={o,hip};L.tg=null;L.pend=null;L.joy=null;try{crToast('🪑 You sit down. Move to get up.')}catch(e){}};
(()=>{const _a=hmAct;hmAct=function(o){if(o&&o.k=='hsit')return hvSit(o);return _a.apply(this,arguments)};window.hmAct=hmAct})();
(()=>{const _t=lrTick;lrTick=function(dt){const r=_t.apply(this,arguments);try{const L=LR;if(L&&L.sit&&L.pm){
  if((L.joy&&Math.hypot(L.joy.x||0,L.joy.z||0)>.15)||L.tg)hvStand();
  else{const o=L.sit.o,pm=L.pm,base=(o.lv||0)*HV.ST;pm.position.set(o.sx!=null?o.sx:o.x,base+o.sy+.04-L.sit.hip,o.sz!=null?o.sz:o.z);pm.rotation.y=o.ry;try{pm.L[0].rotation.x=pm.L[1].rotation.x=-1.45}catch(e){}}}}catch(e){}return r};window.lrTick=lrTick})();
})();
