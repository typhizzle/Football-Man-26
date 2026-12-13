// Z-fighting finder for any walk-around scene (Tyler 2026-12-13: "Fix all the Z fighting and even fix the Z fighting in the town. There's quite a bit").
// Collects every box and flat sign in the live scene in WORLD coordinates (only ones that sit square to the axes; that is nearly all of them),
// then looks for two faces of different colours lying in the same plane and overlapping: that is what flickers on screen.
// A face that is fully covered by a solid box right in front of it can never be seen, so it is not counted.
window.czCheck=function(root,opts){opts=opts||{};const out={boxes:0,faces:0,n:0,ex:[]};const V=new T3.Vector3();const L=[];
 const skip=o=>{for(let q=o;q;q=q.parent){if(q.userData&&q.userData.czSkip)return true;if(opts.skip&&opts.skip(q))return true}return false};
 root.updateMatrixWorld(true);
 root.traverse(o=>{if(!o.isMesh||!o.visible||!o.geometry)return;const g=o.geometry,t=g.type;if(t!=='BoxGeometry'&&t!=='PlaneGeometry')return;if(skip(o))return;
  let vis=true;for(let q=o;q;q=q.parent)if(q.visible===false){vis=false;break}if(!vis)return;
  const m=o.material;if(!m||m.visible===false||(m.transparent&&m.opacity<.05))return;
  const P=g.parameters,w=P.width,h=P.height,d=t==='BoxGeometry'?P.depth:0;const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
  for(const sx of [-1,1])for(const sy of [-1,1])for(const sz of [-1,1]){V.set(sx*w/2,sy*h/2,sz*d/2).applyMatrix4(o.matrixWorld);const a=[V.x,V.y,V.z];for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],a[i]);mx[i]=Math.max(mx[i],a[i])}}
  const ext=[mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]];const sc=new T3.Vector3();o.matrixWorld.decompose(new T3.Vector3(),new T3.Quaternion(),sc);
  const want=[w*Math.abs(sc.x),h*Math.abs(sc.y),d*Math.abs(sc.z)].sort((a,b)=>a-b),got=ext.slice().sort((a,b)=>a-b);if(want.some((v,i)=>Math.abs(v-got[i])>.01))return;   // tilted: skip
  const col=(m.map?'tex:'+(m.map.uuid||'').slice(0,6):'')+(m.color?m.color.getHexString():'?');
  // which way a plane faces (it is drawn one-sided unless DoubleSide)
  let pn=null;if(t==='PlaneGeometry'){V.set(0,0,1).transformDirection(o.matrixWorld);const a=[V.x,V.y,V.z];const ax=a.map(Math.abs).indexOf(Math.max(...a.map(Math.abs)));pn=[ax,m.side===2?0:Math.sign(a[ax])]}
  L.push({o,col,mn,mx,pn,nm:(o.name||o.parent&&o.parent.name||'')})});
 out.boxes=L.length;
 const planes=new Map(),key=(ax,v)=>ax+':'+Math.round(v*200);
 L.forEach((b,bi)=>{for(let ax=0;ax<3;ax++){const u=(ax+1)%3,t=(ax+2)%3;if(b.mx[ax]-b.mn[ax]<.0005){if(!b.pn||b.pn[0]!==ax)continue;const sides=b.pn[1]?[b.pn[1]]:[1,-1];sides.forEach(sg=>{const f={bi,sg,v:b.mn[ax],u0:b.mn[u],u1:b.mx[u],t0:b.mn[t],t1:b.mx[t]};const k=key(ax,f.v);if(!planes.has(k))planes.set(k,[]);planes.get(k).push(f)});continue}
   for(const sg of [1,-1]){const v=sg>0?b.mx[ax]:b.mn[ax];if(ax===1&&sg<0&&Math.abs(v)<.02)continue;/* resting on the ground: never seen */const f={bi,sg,v,u0:b.mn[u],u1:b.mx[u],t0:b.mn[t],t1:b.mx[t]};const k=key(ax,v);if(!planes.has(k))planes.set(k,[]);planes.get(k).push(f)}}});
 const solid=L.filter(b=>b.mx[0]-b.mn[0]>.0005&&b.mx[1]-b.mn[1]>.0005&&b.mx[2]-b.mn[2]>.0005&&!/glass/.test(b.nm));
 const covered=(ax,sg,u0,u1,t0,t1,v)=>{const u=(ax+1)%3,t=(ax+2)%3;const FR=solid.filter(q=>sg>0?(q.mn[ax]<=v+.003&&q.mx[ax]>v+.02):(q.mx[ax]>=v-.003&&q.mn[ax]<v-.02)).filter(q=>q.mx[u]>u0&&q.mn[u]<u1&&q.mx[t]>t0&&q.mn[t]<t1);
  for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const pu=u0+(u1-u0)*i/4,pt=t0+(t1-t0)*j/4;if(!FR.some(q=>q.mn[u]<=pu&&q.mx[u]>=pu&&q.mn[t]<=pt&&q.mx[t]>=pt))return false}return true};
 const seen=new Set();
 planes.forEach((A,kk)=>{const ax=+kk.split(':')[0];if(A.length<2)return;A.sort((a,b)=>a.u0-b.u0);for(let i=0;i<A.length;i++){const a=A[i];for(let j=i+1;j<A.length;j++){const b=A[j];if(b.u0>=a.u1-1e-3)break;if(a.sg!==b.sg)continue;
   const A_=L[a.bi],B_=L[b.bi];if(A_.col===B_.col)continue;if(Math.abs(a.v-b.v)>.004)continue;
   const ou=Math.min(a.u1,b.u1)-Math.max(a.u0,b.u0),ot=Math.min(a.t1,b.t1)-Math.max(a.t0,b.t0);if(ou<=.02||ot<=.02)continue;
   if(covered(ax,a.sg,Math.max(a.u0,b.u0)+.01,Math.min(a.u1,b.u1)-.01,Math.max(a.t0,b.t0)+.01,Math.min(a.t1,b.t1)-.01,a.v))continue;
   const pk=[a.bi,b.bi].sort().join('/');if(seen.has(pk))continue;seen.add(pk);out.n++;
   if(out.ex.length<(opts.max||60)){const d=q=>q.col+'['+q.mn.map((v,i)=>v.toFixed(2)+'..'+q.mx[i].toFixed(2)).join(' ')+']';out.ex.push('xyz'[ax]+(a.sg>0?'+':'-')+'@'+a.v.toFixed(2)+' '+d(A_)+' vs '+d(B_))}}}});
 return out};
