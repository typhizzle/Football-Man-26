// ===== 🎥 CITY CAMERA v2 (Tyler 2026-12-28: "the camera cuts and does weird zooms when walking in or walking next to something") =====
// Before: every lamp post, tree and bin counted as a wall and yanked the camera in and out, wall corners made it jump, and a store's own
// camera spun over your head in the doorway. Now: thin things never pull it (it leans round trees and posts), buildings make it slide along
// their front instead of zooming, it follows you through a store's open door the same way in and out, and any change of view is an ease.
(()=>{const CY=window.CY;if(!CY||!CY.cam)return;const T3=THREE;
const ss=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)},wr=a=>Math.atan2(Math.sin(a),Math.cos(a));
// ---- the solid shapes the camera cares about ----
function blocks(L){const K=L.hv2;if(K._cb)return K._cb;const b=[],SW=CY.SWO;
 CY.SHOPS.forEach(s=>{if(s.id=='gas'){const r=CY.ROOMS&&CY.ROOMS.gas;if(r)b.push([r.F,r.F+r.D+.5,r.z1,r.z0]);return}
  let x0=SW,x1=s.id=='club'?36:s.id=='cars'?31.6:30,z1=s.id=='cars'?-96:s.z1,z0=s.z0;if(s.side<0){const a=x0;x0=-x1;x1=-a}
  const q=b[b.length-1];if(q&&q.sd===s.side&&q[2]-z0<2.7&&q[2]-z0>=0){q[2]=z1;if(s.side>0)q[1]=Math.max(q[1],x1);else q[0]=Math.min(q[0],x0);return}   // two shops side by side: one long front, no gap to dip into
  const B=[x0,x1,z1,z0];B.sd=s.side;b.push(B)});
 b.push([-130,-90,-184,-150]);
 ((K.lv[0]||{}).cols||[]).forEach(c=>{if(c.W||c.tun||Math.min(c[1]-c[0],c[3]-c[2])<2.2||(c.P&&c.P.top!=null&&c.P.top<3))return;if(b.some(q=>c[0]>=q[0]-1&&c[1]<=q[1]+1&&c[2]>=q[2]-1&&c[3]<=q[3]+1))return;b.push([c[0],c[1],c[2],c[3]])});
 return K._cb=b}
const PAD=.32,PADF=1.8;   // along a storefront it stays out from under the awning
function push(L,c,p){for(let k=0;k<2;k++)for(const b of blocks(L)){const x0=b[0]-(b.sd>0?PADF:PAD),x1=b[1]+(b.sd<0?PADF:PAD),z0=b[2]-PAD,z1=b[3]+PAD;if(c.x<=x0||c.x>=x1||c.z<=z0||c.z>=z1)continue;
  const ox=p.x<=b[0]?-1:p.x>=b[1]?1:0,oz=p.z<=b[2]?-1:p.z>=b[3]?1:0,ex=ox<0?c.x-x0:ox>0?x1-c.x:1e9,ez=oz<0?c.z-z0:oz>0?z1-c.z:1e9;
  if(ox&&ex<=ez)c.x=ox<0?x0:x1;else if(oz)c.z=oz<0?z0:z1}return c}
// lean round a tree or a post (it slides past, never through the leaves)
const LAMPS=[];for(let z=30;z>-200;z-=16)LAMPS.push(z);
function lean(c,p){(CY.trees||[]).forEach(t=>{const dz=Math.abs(c.z-t[1]);if(dz<4.6)one(c,p,t[0],2.15,1-ss(1.9,4.6,dz))});
 // a tree standing between the camera and you (walking along the curb): step sideways just enough to see past its leaves
 const vx=c.x-p.x,vz=c.z-p.z,l2=vx*vx+vz*vz;if(l2>4){let mv=0;const l=Math.sqrt(l2),nx=vz/l,nz=-vx/l;(CY.trees||[]).forEach(t=>{const wx=t[0]-p.x,wz=t[1]-p.z,k=(wx*vx+wz*vz)/l2;if(k<=.08||k>=1.1)return;const d=wx*nx+wz*nz,R=1.75;if(Math.abs(d)>=R)return;const q=-(d>=0?1:-1)*(R-Math.abs(d))/Math.max(.22,k)*ss(.08,.24,k)*(1-ss(.95,1.1,k));if(Math.abs(q)>Math.abs(mv))mv=q});mv=Math.max(-5,Math.min(5,mv));c.x+=nx*mv;c.z+=nz*mv}
 const lx=CY.RW+1.2;if(Math.abs(Math.abs(c.x)-lx)<1)LAMPS.forEach(z=>{const dz=Math.abs(c.z-z);if(dz<3)one(c,p,c.x<0?-lx:lx,1,1-ss(.8,3,dz))});return c}
function one(c,p,x,R,w){const s=p.x<x?-1:1,d=(c.x-x)*s;if(d<R)c.x+=s*(R-d)*w}
const free=(L,p,yw,D)=>{const c=push(L,{x:p.x+Math.sin(yw)*D,z:p.z+Math.cos(yw)*D},p);return Math.hypot(c.x-p.x,c.z-p.z)};
function dims(L){const por=W<H;return L.drive?{D:por?13:11.5,H:5.4,ah:9,ly:2}:{D:por?10.5:8.8,H:4.4,ah:6,ly:2.5}}
// ease toward a spot, never faster than a brisk pan (so nothing ever zips)
function go(C,x,y,z,r,dt){const k=1-Math.exp(-r*dt);let a=(x-C.x)*k,b=(y-C.y)*k,c=(z-C.z)*k;const n=Math.hypot(a,b,c),m=(LR&&LR.drive?60:19)*dt;if(n>m){a*=m/n;b*=m/n;c*=m/n}C.x+=a;C.y+=b;C.z+=c}
function fov(v){if(cm.fov!==v){cm.fov=v;cm.updateProjectionMatrix()}}
const _c0=CY.cam;
CY.cam=function(L,dt){if(CY.shOpen&&!L.drive)return _c0.apply(this,arguments);if(CY.cpf){CY.cpf=0;CY.cp=null}
 const p=L.drive?L.drive.p:L.p,q=!L.drive&&CY.inShop?CY.inShop(p):null;if(q)return shop(L,dt,p,q);CY.shSd=0;
 const m=dims(L),yw=L.yaw||0,t=lean(push(L,{x:p.x+Math.sin(yw)*m.D,z:p.z+Math.cos(yw)*m.D},p),p),hd=Math.hypot(t.x-p.x,t.z-p.z),f=Math.min(1,hd/m.D);
 const ty=m.H+(1-f)*(L.drive?2.6:.7);   // no room behind you: it goes up a little and looks over your head (2026-12-30: it rose 2.6 and stared straight down at the sidewalk)
 const C=CY.cp||(CY.cp={x:t.x,y:ty,z:t.z}),_=go(C,t.x,ty,t.z,9,dt);push(L,C,p);
 const ah=Math.max(L.drive?.7:7.5,m.ah*ss(.1,.75,f));cm.position.set(C.x,C.y,C.z);{   // it always looks the way you face: with no room behind you it tips down, it never spins over your head
  const sx=-Math.sin(yw),sz=-Math.cos(yw),qx=p.x+sx*ah-C.x,qz=p.z+sz*ah-C.z,al=Math.max(1.6,qx*sx+qz*sz),la=(qx*-sz+qz*sx)*ss(.25,.8,f);cm.lookAt(C.x+sx*al-sz*la,m.ly,C.z+sz*al+sx*la)}fov(W<H?74:60)};
// ---- inside a store: behind you, through the open doorway, then up over the shop floor. A pure follow: walking out retraces it backwards ----
function shop(L,dt,p,q){const sd=q.sd,F=q.a-sd*(q.s.id=='cars'?.9:.75),dz=CY.door(q.s).z,d=(p.x-F)*sd,lane=Math.abs(p.z-dz)<1.35;
 const C=CY.cp||(CY.cp={x:p.x-sd*4.2,y:3,z:dz}),cc=(C.x-F)*sd,off=Math.abs(C.z-dz)>.95;
 const out=CY.shPd!=null&&d<CY.shPd-.002?1:CY.shPd!=null&&d>CY.shPd+.002?0:CY.shOut;CY.shPd=d;CY.shOut=out;   // heading for the door: it backs out ahead of you
 let c=d-4.2;if(c<.8||out&&lane&&d<5.6)c=lane&&d<(out?5.6:3.3)?Math.min(c,-1.9):.8;if(cc<-.3&&c>0&&off)c=-1.9;else if(cc>.4&&c<0&&off)c=.8;
 let tz;if(c<0||cc<.7)tz=dz;else{const rem=Math.sqrt(Math.max(0,17.6-(d-c)*(d-c)));if(!CY.shSd||rem<.2)CY.shSd=(q.lo+q.hi)/2>=p.z?1:-1;tz=Math.max(q.lo,Math.min(q.hi,p.z+CY.shSd*rem*(d-c<3.6?1:0.5)))}
 const ty=cc<0?3+1.2*ss(.5,3.2,-cc):3+(q.yy-3)*ss(.9,3.4,cc),_=go(C,F+sd*c,ty,tz,6.5,dt);
 cm.position.set(C.x,C.y,C.z);cm.lookAt(p.x+sd*1.1,1.6,p.z);fov(W<H?72:58);
 const h=Math.atan2(C.x-(p.x+sd*1.1),C.z-p.z);L.yaw=(L.yaw||0)+wr(h-(L.yaw||0))*Math.min(1,dt*5)}
// someone walking right through the camera is not drawn for that moment (no faces filling the screen)
function people(L){const c=cm.position;(CY.peds||[]).forEach(q=>{const m=q.m;if(!m)return;const d=Math.hypot(m.position.x-c.x,m.position.z-c.z);if(d<3.1&&!L.hcamIn){if(m.visible){m.visible=false;q.cmH=1}}else if(q.cmH&&d>3.5){m.visible=true;q.cmH=0}})}
// ---- every frame: no swinging into a wall, and any sudden change of view becomes a short ease ----
const V=new T3.Vector3(),Q=new T3.Quaternion();let O=null;
(()=>{const _t=lrTick;lrTick=function(dt){const L=LR;if(!L||!L.city){if(O){O=null;if(cm.near!==.1){cm.near=.1;cm.updateProjectionMatrix()}}return _t.apply(this,arguments)}
 const y0=L.yaw||0,r=_t.apply(this,arguments);if(LR!==L)return r;const p=L.drive?L.drive.p:L.p;
 const look=L.pts&&Object.values(L.pts).some(d=>d.look);
 if(!look&&!L.hcamIn&&!L.drive){const dy=wr((L.yaw||0)-y0),mx=2.5*dt;if(Math.abs(dy)>mx&&Math.abs(dy)<1)L.yaw=y0+Math.sign(dy)*mx}
 if(!look&&!L.hcamIn&&!CY.shOpen&&!(CY.inShop&&CY.inShop(p))&&L.yaw!==y0){const D=dims(L).D,a=free(L,p,L.yaw,D);if(a<D*.6&&a<free(L,p,y0,D)-1e-3)L.yaw=y0}
 people(L);const nr=L.hcamIn?.3:.5;if(cm.near!==nr){cm.near=nr;cm.updateProjectionMatrix()}   // far-away surfaces close together stop flickering
 const f=cm.fov,py=L._fy||0;V.set(cm.position.x-p.x,cm.position.y-py,cm.position.z-p.z);Q.copy(cm.quaternion);
 if(!O||O.L!==L||dt>.4){O={L,o:V.clone(),q:Q.clone(),f,ro:V.clone(),rq:Q.clone(),t:1,px:p.x,pz:p.z};return r}
 const tele=Math.hypot(p.x-O.px,p.z-O.pz)>2.5;O.px=p.x;O.pz=p.z;
 if(tele)O.t=1;else if(!look&&(V.distanceTo(O.ro)>.42||Q.angleTo(O.rq)>.11||Math.abs(f-O.rf)>3)){O.fo=O.o.clone();O.fq=O.q.clone();O.ff=O.f;O.t=0}
 O.ro.copy(V);O.rq.copy(Q);O.rf=f;
 if(O.t<1){O.t=Math.min(1,O.t+Math.min(dt,.05)/.55);const e=O.t*O.t*(3-2*O.t);O.o.lerpVectors(O.fo,V,e);O.q.slerpQuaternions(O.fq,Q,e);O.f=O.ff+(f-O.ff)*e;
  cm.position.set(p.x+O.o.x,py+O.o.y,p.z+O.o.z);cm.quaternion.copy(O.q);const ff=O.f;if(Math.abs(cm.fov-ff)>.01){cm.fov=ff;cm.updateProjectionMatrix();cm.fov=f}}
 else{O.o.copy(V);O.q.copy(Q);if(O.f!==f)cm.updateProjectionMatrix();O.f=f}
 return r};window.lrTick=lrTick})();
(()=>{const _s=scene;scene=function(){O=null;if(cm.near!==.1){cm.near=.1;cm.updateProjectionMatrix()}return _s.apply(this,arguments)}})();
})();
