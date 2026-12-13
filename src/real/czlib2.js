// Clipping + z-fighting for any scene built with the house engine (the city street uses it too).
// Same rules as hvCheck (hvlib.js): the code below is copied from there unchanged.
window.hvZF=function(Z,Z2,opts){opts=opts||{};const out={fails:[],stats:{}};const F=m=>{if(out.fails.length<60)out.fails.push(m)};const ST=HV.ST;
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
 return out};
