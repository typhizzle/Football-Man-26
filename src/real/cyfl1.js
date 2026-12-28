// CITY FLICKER (Tyler 2026-12-28: "there's some z fighting in the city"). Same camera, same frame, drawn with a different near plane: the picture
// may only change where two surfaces fight for the same depth. Real street/store/building views, day light, everything frozen.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:700});
const r=await pg.evaluate(async(only)=>{window.confirm=()=>true;window.alert=()=>{};S=null;SLOT=9;newC();document.getElementById('nm').value='Flick Tester';csGo();await new Promise(r=>setTimeout(r,1200));S.cash=5e5;S.age=25;cityWalk();await new Promise(r=>setTimeout(r,2500));const L=LR,_lt=lrTick;window.lrTick=lrTick=()=>{};
 const V=[];const A=(n,x,z,yaw)=>V.push([n,x,z,yaw]);
 for(let z=20;z>-195;z-=24){for(const sx of [-1,1]){A('st'+sx+' '+z+' N',sx*8.6,z,0);A('st'+sx+' '+z+' out',sx*8.6,z,sx*Math.PI/2);A('st'+sx+' '+z+' in',sx*8.6,z,-sx*Math.PI/2)}A('st '+z+' S',0,z,Math.PI)}
 for(const id in CY.shopSpots){const t=CY.shopSpots[id].talk;A('shop '+id,t.x,t.z,0)}
 const P=CY.pl.club;for(const k of ['floor','bar','dj','booth'])A('club '+k,P[k].x,P[k].z,1.5);for(const k of ['weights','film','turf'])A('train '+k,CY.tr[k].x,CY.tr[k].z,1.5);A('stad',CY.st.x,CY.st.z,1.6);A('prac',CY.pf.x,CY.pf.z,1.6);
 const gl=rd.getContext(),out=[],hot={};const ry=new THREE.Raycaster();const n0=cm.near;
 const grab=()=>{rd.render(scn,cm);const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return {a,w,h}};
 for(const [n,x,z,yaw] of V){if(only&&!n.includes(only))continue;L.p.x=x;L.p.z=z;L.yaw=yaw;L.p.ry=yaw;L.joy=null;L.tg=null;CY.cp=null;L.hcam=null;L.hcamIn=0;for(let i=0;i<25;i++)_lt(1/30);
  const nn=cm.near;const im=[1,1.07,1.19].map(k=>{cm.near=nn*k;cm.updateProjectionMatrix();return grab()});cm.near=nn;cm.updateProjectionMatrix();
  const {w,h}=im[0];let c=0;const pts=[],m1=new Uint8Array(w*h);for(let i=0;i<w*h;i++){const o=i*4;let d=0;for(const q of [1,2])d=Math.max(d,Math.abs(im[0].a[o]-im[q].a[o])+Math.abs(im[0].a[o+1]-im[q].a[o+1])+Math.abs(im[0].a[o+2]-im[q].a[o+2]));m1[i]=d>30?1:0}for(let i=w+1;i<w*h-w-1;i++)if(m1[i]){let k=0;for(const j of [-w-1,-w,-w+1,-1,1,w-1,w,w+1])k+=m1[i+j];if(k>=4){c++;pts.push(i)}}   /* a 1-pixel line where two solids cross is a normal edge, not flicker */
  if(c>25){for(let k=0;k<8;k++){const i=pts[Math.floor(pts.length*(k+.5)/8)];ry.setFromCamera(new THREE.Vector2((i%w+.5)/w*2-1,(Math.floor(i/w)+.5)/h*2-1),cm);const hs=ry.intersectObjects(scn.children,true).filter(q=>q.object.visible);if(!hs.length)continue;const q=hs[0],q2=hs.find(e=>e!==q&&Math.abs(e.distance-q.distance)<.15);const f=e=>e?((e.object.material.color?e.object.material.color.getHexString():'')+(e.object.material.map?'M':'')+(e.object.userData.cy||'')):'-';const ky=f(q)+'/'+f(q2)+' @'+q.point.x.toFixed(1)+','+q.point.y.toFixed(2)+','+q.point.z.toFixed(1)+' gap '+(q2?(q2.distance-q.distance).toFixed(3):'')+' d'+q.distance.toFixed(0);(hot[n]=hot[n]||[]).push(ky)}
   out.push([n,c])}}
 return {views:V.length,out:out.sort((a,b)=>b[1]-a[1]),hot,near:n0,depth:gl.getParameter(gl.DEPTH_BITS)}},process.env.ONLY||'');
if(process.env.V)console.log(JSON.stringify(r,null,1));else console.log(JSON.stringify({views:r.views,out:r.out.slice(0,12)}));
const F=[];if(r.out.length)F.push(r.out.length+' views flicker, worst '+r.out[0].join(' ')+' px');console.log(F.length?'FAIL cyfl1 '+F.join('; '):'PASS cyfl1');await b.close()})();
