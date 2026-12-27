// In-page house checker (runs inside the game page). window.hvCheck(id, opts) -> {id, fails:[...], stats:{...}}
// 1. Z-FIGHTING: every merged box face (HV.ZLOG) — two faces of different colours lying in the same plane, facing the same way, and
//    overlapping with real area = flicker. Same-colour overlaps are invisible and allowed.
// 2. REACHABLE: flood fill on a 0.5 grid with the game's own wall push-out (lrWall), storey by storey, stairs and lifts joining storeys.
//    Every named room has a reachable spot; every action (bed, TV, kitchen, weed table, package, lift...) has a reachable spot near it.
// 3. CAMERA: from every reachable spot inside a building (1.0 grid) on every storey, and on every stair, facing 8 ways: the real camera
//    code (HV.tick) runs, then: inside the building, not inside a wall/furniture collider, above the floor, under the ceiling (unless
//    over a stairwell), at least 1.5 from your head (never in your back), and nothing solid between it and you (three.js raycast
//    against the real house meshes). Then the auto-swing is let run for 2 s and checked every frame.
window.hvCheck=function(id,opts){opts=opts||{};const out={id,fails:[],stats:{}};const F=m=>{if(out.fails.length<60)out.fails.push(m)};
 const ST=HV.ST;
 // ---- build ----
 S.hz=id;S.hzo=Array.from(new Set([...(S.hzo||[]),id]));HV.ZLOG=[];HV.ZLOG2=[];try{homeWalk()}catch(e){F('homeWalk threw '+e.message);return out}
 const L=LR,K=L&&L.hv2;if(!K){F('not the 3D house engine');HV.ZLOG=null;HV.ZLOG2=null;return out}
 const Z=HV.ZLOG;HV.ZLOG=null;out.stats.boxes=Z.length;
 const Z2=HV.ZLOG2||[];HV.ZLOG2=null;
 // ---- 0. CLIPPING (Tyler 2026-12-11: "no items are going through each other"; "the sink is going through the window"): every solid part of a
 //      piece of furniture / yard item is tested against every wall (and its windows / glass / frames) and every OTHER piece. Two parts that
 //      share more than 7 cm in all three directions = one is through the other. Parts of the same piece may touch (they are built as one).
 //      Stairs are allowed to run into the wall they sit against; floors, roofs and paper-thin things (rugs, the water line) are not compared.
 {const T=.07,cat=p=>p==='W'?'W':p[0]==='P'?'P':p[0]==='S'?(p[1]==='T'?'T':'S'):'X';
  const B=Z.concat(Z2).map(([k,w,h,d,x,y,z,p])=>{const c=cat(p||'?');let y0=y-h/2;/* a leg standing on a floor sits in the top of the floor slab: measure from the floor's surface */if((c==='P'||c==='S')&&Math.abs(y0-Math.round(y0/ST)*ST)<.03)y0=Math.round(y0/ST)*ST+.07;return {k,p:p||'?',c,x0:x-w/2,x1:x+w/2,y0,y1:y+h/2,z0:z-d/2,z1:z+d/2}}).filter(b=>b.c!=='X'&&b.x1-b.x0>T&&b.y1-b.y0>T&&b.z1-b.z0>T&&b.k!=='water');
  B.sort((a,b)=>a.x0-b.x0);let n=0;const ex=[];const seen=new Set();
  for(let i=0;i<B.length;i++){const a=B[i];for(let j=i+1;j<B.length&&B[j].x0<a.x1-T;j++){const b=B[j];if(a.p===b.p)continue;if(a.k===b.k)continue;/* the same colour meeting the same colour is one seamless surface (a corner joint, a post drawn twice): nothing pokes through */if(a.k===b.k&&Math.abs(a.x0-b.x0)+Math.abs(a.x1-b.x1)+Math.abs(a.y0-b.y0)+Math.abs(a.y1-b.y1)+Math.abs(a.z0-b.z0)+Math.abs(a.z1-b.z1)<.02)continue;/* the same post drawn twice (two fences meeting): nothing to see */
    if(a.c==='W'&&b.c==='W')continue;if((a.c==='T'&&b.c==='W')||(a.c==='W'&&b.c==='T'))continue;
    const ox=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),oy=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0),oz=Math.min(a.z1,b.z1)-Math.max(a.z0,b.z0);
    if(ox>T&&oy>T&&oz>T){const kk=[a.p,b.p].sort().join('/');if(seen.has(kk))continue;seen.add(kk);n++;
     if(ex.length<(window.CLIPN||10)){const d=q=>(q.c==='W'?'wall/window':q.c==='T'?'stairs':q.c==='S'?'yard item':'furniture')+' '+(typeof q.k==='number'?q.k.toString(16):q.k)+' ['+[q.x0,q.x1,q.y0,q.y1,q.z0,q.z1].map(v=>v.toFixed(2)).join(',')+']';ex.push(d(a)+' INSIDE '+d(b)+' by '+Math.min(ox,oy,oz).toFixed(2))}}}}
  out.stats.clip=n;if(n)F('items through each other: '+n+', e.g. '+ex.join(' ; '))}
 // ---- 1. z-fighting ----
 {const planes=new Map();const key=(ax,sg,v)=>ax+(sg>0?'+':'-')+Math.round(v*200);
  Z.forEach(([k,w,h,d,x,y,z],bi)=>{if(w<=0||h<=0||d<=0)return;const H=[w/2,h/2,d/2],C=[x,y,z];
   for(let ax=0;ax<3;ax++)for(const sg of [1,-1]){const v=C[ax]+sg*H[ax];if(ax===1&&sg<0&&Math.abs(v-Math.round(v/ST)*ST)<.075)continue;  /* a bottom resting on a floor / the ground: never seen */const u=(ax+1)%3,t=(ax+2)%3;const f={k,bi,u0:C[u]-H[u],u1:C[u]+H[u],t0:C[t]-H[t],t1:C[t]+H[t],v};
    const kk=key(ax,sg,v);if(!planes.has(kk))planes.set(kk,[]);planes.get(kk).push(f)}});
  // a face with solid box right in front of it (another box starts at that plane and covers the whole overlap) can never be seen
  const BX=Z.map(([k,w,h,d,x,y,z])=>[[x-w/2,x+w/2],[y-h/2,y+h/2],[z-d/2,z+d/2],k]).filter(q=>q[3]!=='glass'&&q[3]!=='water');
  const covered=(kk,u0,u1,t0,t1,v)=>{const ax=+kk[0],sg=kk[1]==='+'?1:-1,u=(ax+1)%3,t=(ax+2)%3;const FR=BX.filter(q=>{const A=q[ax];return sg>0?(A[0]<=v+.003&&A[1]>v+.02):(A[1]>=v-.003&&A[0]<v-.02)});/* the overlap is hidden if solid boxes in front of it cover every part of it (two wall pieces that meet count together) */for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const pu=u0+(u1-u0)*i/4,pt=t0+(t1-t0)*j/4;if(!FR.some(q=>q[u][0]<=pu&&q[u][1]>=pu&&q[t][0]<=pt&&q[t][1]>=pt))return false}return true};
  let n=0;const ex=[];
  planes.forEach((A,kk)=>{if(A.length<2)return;A.sort((a,b)=>a.u0-b.u0);for(let i=0;i<A.length;i++){const a=A[i];for(let j=i+1;j<A.length;j++){const b=A[j];if(b.u0>=a.u1-1e-3)break;if(a.k===b.k)continue;
     const ou=Math.min(a.u1,b.u1)-Math.max(a.u0,b.u0),ot=Math.min(a.t1,b.t1)-Math.max(a.t0,b.t0);if(ou>.02&&ot>.02&&Math.abs(a.v-b.v)<.004&&!covered(kk,Math.max(a.u0,b.u0)+.01,Math.min(a.u1,b.u1)-.01,Math.max(a.t0,b.t0)+.01,Math.min(a.t1,b.t1)-.01,a.v)){n++;if(ex.length<(window.CLIPN||14))ex.push(kk+' '+a.k.toString(16)+'/'+b.k.toString(16)+' boxes '+JSON.stringify([Z[a.bi],Z[b.bi]].map(q=>q.slice(1).map(v=>+(+v).toFixed(2)))))}}}});
  out.stats.zfight=n;if(n)F('z-fighting: '+n+' overlapping faces, e.g. '+ex.join(' ; '))}
 // ---- 2. reachable ----
 const G=.5,bd=L.bd,lvs=Object.keys(K.lv).map(Number).sort((a,b)=>a-b);const free=new Map();const reach=new Set();const kc=(n,i,j)=>n*1e9+i*1e5+j;const dk=k=>[Math.floor(k/1e9),Math.floor((k%1e9)/1e5),k%1e5];   /* 2026-12-13: numbers, not strings: the estate and the island are 6x the mansion's ground */
 const save={p:{...L.p},lv:L.lv,onSt:L.onSt};
 const BK=4,bix={};const bucket=n=>{if(bix[n])return bix[n];const cs=((K.lv[n]||{cols:[]}).cols).concat(L.props||[]),m=new Map();cs.forEach(([x1,x2,z1,z2])=>{for(let a=Math.floor((x1-.6)/BK);a<=Math.floor((x2+.6)/BK);a++)for(let c=Math.floor((z1-.6)/BK);c<=Math.floor((z2+.6)/BK);c++){const k=a*100003+c;let v=m.get(k);if(!v)m.set(k,v=[]);v.push([x1,x2,z1,z2])}});return bix[n]=m};
 const isFree=(n,x,z)=>{const v=bucket(n).get(Math.floor(x/BK)*100003+Math.floor(z/BK));if(!v||!v.some(([x1,x2,z1,z2])=>x>x1-.5&&x<x2+.5&&z>z1-.5&&z<z2+.5))return true;   /* nothing near: lrWall would not move you */
  if(v.some(([x1,x2,z1,z2])=>x>x1-.05&&x<x2+.05&&z>z1-.05&&z<z2+.05))return false;   /* standing in the railing itself: two pushes can cancel out there, but nobody can walk in (2026-12-27) */
  L.lv=n;L.onSt=null;const p={x,z};lrWall(p,.5);return Math.hypot(p.x-x,p.z-z)<.02};
 const I=x=>Math.round((x-bd[0])/G),J=z=>Math.round((z-bd[2])/G),X=i=>bd[0]+i*G,Zc=j=>bd[2]+j*G;
 const ni=I(bd[1]),nj=J(bd[3]);
 const ok=(n,i,j)=>{const k=kc(n,i,j);let f=free.get(k);if(f===undefined){f=i>=0&&j>=0&&i<=ni&&j<=nj&&isFree(n,X(i),Zc(j));free.set(k,f)}return f};
 const inSt=(s,x,z)=>x>s.x0+.2&&x<s.x1-.2&&z>s.z0+.2&&z<s.z1-.2;
 {const sp=L.p,n0=L.lv||0;let q=[[n0,I(sp.x),J(sp.z)]];if(!ok(...q[0])){const near=[];for(let d=1;d<6&&!near.length;d++)for(let a=-d;a<=d;a++)for(let b=-d;b<=d;b++)if(ok(n0,q[0][1]+a,q[0][2]+b))near.push([n0,q[0][1]+a,q[0][2]+b]);if(!near.length)F('spawn is inside a wall');q=near.slice(0,1)}
  q.forEach(c=>reach.add(kc(...c)));
  while(q.length){const [n,i,j]=q.pop();const x=X(i),z=Zc(j);
   const nb=[[n,i+1,j],[n,i-1,j],[n,i,j+1],[n,i,j-1]];
   K.stairs.forEach(s=>{if(inSt(s,x,z)){if(s.n===n)nb.push([n+1,i,j]);if(s.n+1===n)nb.push([n-1,i,j])}});
   K.lifts.forEach(Lf=>{const st=Lf.stops.find(s=>s.n===n&&Math.hypot(s.x-x,s.z-z)<2.2);if(st)Lf.stops.forEach(s2=>{const tx=s2.x+(s2.r==1?1.6:s2.r==3?-1.6:0),tz=s2.z+(s2.r==0||!s2.r?1.8:s2.r==2?-1.8:0);nb.push([s2.n,I(tx),J(tz)])})});
   nb.forEach(c=>{const k=kc(...c);if(reach.has(k))return;const stairCell=K.stairs.some(s=>inSt(s,X(c[1]),Zc(c[2]))&&(s.n===c[0]||s.n+1===c[0]));if(!stairCell&&!ok(...c))return;reach.add(k);q.push(c)})}}
 out.stats.reach=reach.size;
 const R=[...reach].map(dk);free.clear();
 // 2026-12-27: never walk on air: upstairs, every spot you can reach has a floor of a real room under it (the penthouse gallery had a 14 ft gap in its railing)
 {const air=R.filter(([n,i,j])=>{if(n<1)return false;const x=X(i),z=Zc(j);if(K.stairs.some(s=>(s.n===n||s.n+1===n)&&x>s.x0-.35&&x<s.x1+.35&&z>s.z0-.35&&z<s.z1+.35))return false;const Q=K.rooms.filter(r=>(r.n||0)===n&&x>r.x0-.3&&x<r.x1+.3&&z>r.z0-.3&&z<r.z1+.3);return !Q.some(r=>!r.void)});out.stats.air=air.length;
  if(air.length)F('you can walk on air in '+air.length+' spots, e.g. '+air.slice(0,5).map(([n,i,j])=>'floor '+(n+1)+' ('+X(i)+','+Zc(j)+')').join(' '))}
 const RH=(n,i,j)=>reach.has(kc(n,i,j));
 K.rooms.forEach(r=>{let hit=false;for(let i=Math.ceil((r.x0-bd[0])/G);!hit&&X(i)<r.x1;i++)for(let j=Math.ceil((r.z0-bd[2])/G);Zc(j)<r.z1;j++)if(X(i)>r.x0&&Zc(j)>r.z0&&RH(r.n,i,j)){hit=true;break}if(!hit)F('room not reachable: '+r.name+' (floor '+(r.n+1)+')')});
 L.all.forEach(o=>{if(o.lv==null||o.x==null)return;const n=o.lv;let hit=false;for(let i=I(o.x-2);!hit&&i<=I(o.x+2);i++)for(let j=J(o.z-2);j<=J(o.z+2);j++)if(Math.hypot(X(i)-o.x,Zc(j)-o.z)<1.9&&RH(n,i,j)){hit=true;break}if(!hit)F('cannot reach '+(o.n||o.k)+' ('+o.k+') at '+o.x.toFixed(1)+','+o.z.toFixed(1)+' floor '+(n+1))});
 // ---- 2b. FITS YOUR CHARACTER (Tyler 2026-12-05: "Everything has to fit your character") ----
 // Your character is 3.68 tall (measured). Anywhere you can walk, nothing solid may sit in your body or over your head: no door header,
 // cabinet, shelf or lamp between your knees and the top of your head. (Floor-level things are blocked by collision already.)
 {const PH=3.72,rr=.3;const BXs=Z.filter(q=>q[0]!=='glass'&&q[0]!=='water'&&q[1]>0&&q[2]>0&&q[3]>0).map(([k,w,h,d,x,y,z])=>[x-w/2,x+w/2,y-h/2,y+h/2,z-d/2,z+d/2,k]);
  const HB=new Map();BXs.forEach((b,ix)=>{for(let a=Math.floor((b[0]-.4)/BK);a<=Math.floor((b[1]+.4)/BK);a++)for(let c=Math.floor((b[4]-.4)/BK);c<=Math.floor((b[5]+.4)/BK);c++){const k=a*100003+c;let v=HB.get(k);if(!v)HB.set(k,v=[]);v.push(ix)}});
  let nh=0;const ex=[];const onStair=(n,x,z)=>K.stairs.some(s=>(s.n===n||s.n+1===n)&&x>s.x0-.3&&x<s.x1+.3&&z>s.z0-.3&&z<s.z1+.3);
  R.forEach(([n,i,j])=>{const x=X(i),z=Zc(j);if(onStair(n,x,z))return;const base=n*ST;
   const cand=HB.get(Math.floor(x/BK)*100003+Math.floor(z/BK))||[];let hix=-1;for(const ix of cand){const b=BXs[ix];if(b[2]>base+.7&&b[2]<base+PH&&x+rr>b[0]&&x-rr<b[1]&&z+rr>b[4]&&z-rr<b[5]&&(hix<0||ix<hix))hix=ix}const hit=hix<0?null:BXs[hix];
   if(hit){nh++;const d='box x'+hit[0].toFixed(1)+'..'+hit[1].toFixed(1)+' y'+hit[2].toFixed(2)+'..'+hit[3].toFixed(2)+' z'+hit[4].toFixed(1)+'..'+hit[5].toFixed(1)+' (from '+x.toFixed(1)+','+z.toFixed(1)+' f'+(n+1)+')';if(ex.length<(window.CLIPN||16)&&!ex.some(e=>e.split(' (')[0]===d.split(' (')[0]))ex.push(d)}});
  out.stats.headroom=nh;if(nh)F('your character does not fit: '+nh+' walkable spots with something in your body/over your head, e.g. '+ex.join(' ; '))}
 // ---- 3. camera ----
 const meshes=[];K.blds.forEach(b=>{for(const n in b.g){b.g[n].traverse(m=>{if(m.isMesh&&!(m.material&&m.material.transparent))meshes.push(m)});b.wg[n].traverse(m=>{if(m.isMesh&&!(m.material&&m.material.transparent))meshes.push(m)})}b.roof.traverse(m=>{if(m.isMesh)meshes.push(m)})});
 K.blds.forEach(b=>{for(const n in b.g){b.g[n].visible=true;b.wg[n].visible=true}});PL.updateMatrixWorld(true);
 const rc=new T3.Raycaster();const inside=(x,z)=>K.blds.find(b=>x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1);
 const colAt=(n,x,z,m,y)=>((K.lv[n]||{cols:[]}).cols).some(c=>!(c.W&&c.W.gh)&&x>c[0]-m&&x<c[1]+m&&z>c[2]-m&&z<c[3]+m&&!(y!=null&&c.P&&y>n*ST+c.P.top+.4));   // above a low piece (a sofa) is not inside it
 const holeAt=(n,x,z)=>K.stairs.some(s=>s.n===n&&x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1);
 let nCam=0,bad=0;const badEx=[];let nOv=0,ovBad=0;const ovEx=[];
 const checkCam=(tag,base,lc)=>{const C=cm.position,p=L.p,b=inside(p.x,p.z);nCam++;const why=[];
  if(!b||!(C.x>b.x0-4.6&&C.x<b.x1+4.6&&C.z>b.z0-4.6&&C.z<b.z1+4.6))why.push('too far outside the building');   /* 2026-12-12: the camera may step out past a see-through outside wall */
  if(colAt(lc,C.x,C.z,.12,C.y))why.push('inside a wall/furniture');
  if(C.y<base+1.2)why.push('too low '+(C.y-base).toFixed(2));
  const ce=(lc+1)*ST-.3;if(C.y>ce&&!holeAt(lc,C.x,C.z))why.push('in the ceiling');
  const hx=p.x,hy=base+1.9,hz=p.z,dd=Math.hypot(C.x-hx,C.y-hy,C.z-hz);if(dd<1.5)why.push('in your back ('+dd.toFixed(2)+')');
  // line of sight to your chest
  const tgt=new T3.Vector3(p.x,base+1.5,p.z),dir=tgt.clone().sub(C);const dist=dir.length();dir.normalize();rc.set(C.clone(),dir);rc.far=dist-.45;rc.near=0;
  // doors swing while you walk: use where they are NOW, and skip anything hidden right now (an open door steps aside from the camera line)
  K.doors.forEach(d=>d.piv.updateMatrixWorld(true));const shown=o=>{if(o.material&&o.material.transparent&&o.material.opacity<.5)return false;for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};   /* a see-through inside wall does not block */
  const hit=rc.intersectObjects(meshes,false).find(h=>h.distance>.05&&shown(h.object));if(hit)why.push('blocked by geometry at '+hit.distance.toFixed(2)+'/'+dist.toFixed(2));
  if(why.length){bad++;if(badEx.length<10)badEx.push(tag+' cam '+[C.x,C.y,C.z].map(v=>v.toFixed(1)).join(',')+': '+why.join(', '))}};
 const spots=R.filter(([n,i,j])=>i%2===0&&j%2===0&&inside(X(i),Zc(j)));
 const YAW=[0,Math.PI/4,Math.PI/2,3*Math.PI/4,Math.PI,-3*Math.PI/4,-Math.PI/2,-Math.PI/4];
 const place=(n,x,z,yaw,st)=>{L.p.x=x;L.p.z=z;L.p.ry=0;L.onSt=st||null;L.lv=n;L.yaw=yaw;L.hcamIn=0;L.hcam=null;L.hyT=10;L.hyUser=10;L.hyLast=yaw;
  let base=n*ST;if(st){const t=(()=>{const alongZ=st.d[1]=='z',up=st.d[0]=='+',a=alongZ?z:x,a0=alongZ?st.z0:st.x0,a1=alongZ?st.z1:st.x1;const tt=(a-a0)/(a1-a0);return Math.max(0,Math.min(1,up?tt:1-tt))})();base=st.n*ST+t*ST;L.stT=t}L._fy=base;return base};
 const lim=opts.max||1e9;let cnt=0;
 for(const [n,i,j] of spots){if(cnt++>lim)break;const x=X(i),z=Zc(j);if(K.stairs.some(s=>inSt(s,x,z)))continue;
  for(const yw of YAW){const base=place(n,x,z,yw);HV.tick(L,.016);checkCam('floor '+(n+1)+' ('+x.toFixed(1)+','+z.toFixed(1)+') yaw '+(yw*57.3|0),base,Math.max(0,Math.floor((base+.25)/ST)))}
  // auto-swing for 2 s from the worst facing
  if(i%4===0&&j%4===0){const base=place(n,x,z,0);L.hyUser=-9;L.hyLast=null;for(let f=0;f<40;f++){HV.tick(L,.05);checkCam('floor '+(n+1)+' swing ('+x.toFixed(1)+','+z.toFixed(1)+') f'+f,base,Math.max(0,Math.floor((base+.25)/ST)))}
   // 2026-12-12: once the camera has settled it must not hang over your head when the room has space to pull back (top-down shots in the ranch)
   const got=L.hcd||0;let best=0;for(let k=0;k<16;k++){place(n,x,z,k*Math.PI/8);HV.tick(L,.016);best=Math.max(best,L.hcd||0)}
   nOv++;if(got<2.4){out.stats.close=(out.stats.close||0)+1;(out.stats.closeEx=out.stats.closeEx||[]).length<6&&out.stats.closeEx.push('f'+(n+1)+' '+x.toFixed(1)+','+z.toFixed(1)+' '+got.toFixed(1))}if(best>=3.2&&got<1.6){ovBad++;if(ovEx.length<10)ovEx.push('floor '+(n+1)+' ('+x.toFixed(1)+','+z.toFixed(1)+') settled '+got.toFixed(1)+' could be '+best.toFixed(1))}}}
 // stairs: every step, every facing
 K.stairs.forEach((s,si)=>{const alongZ=s.d[1]=='z';for(let f=.08;f<.95;f+=.12){const a0=alongZ?s.z0:s.x0,a1=alongZ?s.z1:s.x1,up=s.d[0]=='+',a=up?a0+(a1-a0)*f:a1-(a1-a0)*f;const x=alongZ?(s.x0+s.x1)/2:a,z=alongZ?a:(s.z0+s.z1)/2;
  for(const yw of YAW){const base=place(s.n,x,z,yw,s);HV.tick(L,.016);checkCam('stairs '+si+' '+(f*100|0)+'% yaw '+(yw*57.3|0),base,Math.max(0,Math.floor((base+.25)/ST)))}}});
 out.stats.cams=nCam;out.stats.badCams=bad;out.stats.overhead=ovBad+'/'+nOv;if(ovBad)F('camera hangs overhead after settling in '+ovBad+' of '+nOv+' spots with room to pull back: '+ovEx.join(' | '));if(bad)F('camera bad in '+bad+' of '+nCam+' checks: '+badEx.join(' | '));
 L.p.x=save.p.x;L.p.z=save.p.z;L.lv=save.lv;L.onSt=save.onSt;L.hcamIn=0;
 return out};
