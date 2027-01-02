// m365 (2027-01-02) BLOCK PLAYERS, '27 EDITION. Tyler: "take the models we have and make them better ... a better graphics version of Minecraft. Because it's already
// blocky, right? Make better blocky characters ... stick to a similar style so it looks like the same game, just updated in a new year, new version."
// Every piece is a block with soft edges: chunky hair tiles, block beards, 3D brows and nose, big painted eyes, pads, trim, gloves, socks and cleats.
// Joints stay where they always were (hips 1.05, shoulders 1.85, elbows, knees, head 2.36), so every move in the game works the same.
(()=>{try{
 const cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,PI=Math.PI,C3=new T3.Color();
 const col=c=>{if(Array.isArray(c))return c;C3.set(c==null?0xffffff:c);return [C3.r,C3.g,C3.b]},shade=(c,k)=>col(c).map(v=>cl(v*k,0,1)),blend=(a,b,t)=>{a=col(a);b=col(b);return a.map((v,i)=>mix(v,b[i],t))};
 const css=(c,o)=>'rgba('+col(c).map(v=>Math.round(cl(v,0,1)*255)).join()+','+(o==null?1:o)+')';
 const hsh=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0},rnd=s=>()=>{s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return((s^s>>>14)>>>0)/4294967296};
 const MAT=new T3.MeshLambertMaterial({vertexColors:true}),MATS=new T3.MeshPhongMaterial({vertexColors:true,shininess:70,specular:0x181818});
 let REC=null;   // finished shapes are kept and used again: the same man is not modelled twice (menus and every new play used to rebuild everybody)
 const KEEP=new Map(),DUM=new T3.BufferGeometry();DUM.setAttribute('position',new T3.Float32BufferAttribute([],3));DUM.userData.mg=1;
 const kept=(sig,fn)=>{const old=REC,e=KEEP.get(sig);if(e){KEEP.delete(sig);KEEP.set(sig,e);REC={rp:1,i:0,L:e.L,rig:e.rig};try{const G=fn();if(REC.i!==e.L.length)throw 0;return G}catch(x){KEEP.delete(sig)}finally{REC=old}}
  REC={rp:0,i:0,L:[],rig:null};try{const G=fn();KEEP.set(sig,{L:REC.L,rig:REC.rig});if(KEEP.size>140)KEEP.delete(KEEP.keys().next().value);return G}finally{REC=old}};window.KEEP27=KEEP;
 const Part=()=>({p:[],n:[],c:[],rp:REC&&REC.rp}),E0=new T3.Euler(),M0=new T3.Matrix4(),V0=new T3.Vector3();
 const AX=[[2,1,0,1],[2,1,0,-1],[0,2,1,1],[0,2,1,-1],[0,1,2,1],[0,1,2,-1]];
 // plain box for tiny pieces on far-away players: 12 triangles, same shape and shift
 const BX=(pt,x,y,z,w,h,d,c,o)=>{const K=col(c),g=o.g==null?.13:o.g,R=o.rot?M0.makeRotationFromEuler(E0.set(o.rot[0],o.rot[1]||0,o.rot[2]||0)):null,t1=o.tx==null?1:o.tx,t2=o.tz==null?1:o.tz;for(const [a,b,e,s] of AX){if(o.no&&o.no(e,s))continue;const fl=(a===0&&b===1?1:a===2&&b===1?-1:-1)*s>0,n=[0,0,0];n[e]=s;const G=[[-1,-1],[1,-1],[-1,1],[1,1]].map(q=>{const p=[0,0,0];p[a]=q[0]*.5;p[b]=q[1]*.5;p[e]=s*.5;const t=p[1]+.5;p[0]=p[0]*w*mix(1,t1,t)+(o.ox||0)*t;p[1]*=h;p[2]=p[2]*d*mix(1,t2,t)+(o.oz||0)*t;let N=n;if(R){V0.set(p[0],p[1],p[2]).applyMatrix4(R);p[0]=V0.x;p[1]=V0.y;p[2]=V0.z;V0.set(n[0],n[1],n[2]).applyMatrix4(R);N=[V0.x,V0.y,V0.z]}return [p[0]+x,p[1]+y,p[2]+z,N[0],N[1],N[2],1-g*(1-t)]});for(const t of fl?[0,1,2,1,3,2]:[0,2,1,1,2,3]){const v=G[t],u=v[6];pt.p.push(v[0],v[1],v[2]);pt.n.push(v[3],v[4],v[5]);pt.c.push(cl(K[0]*u,0,1),cl(K[1]*u,0,1),cl(K[2]*u,0,1))}}};
 // soft-edged block for people seen from game distance: 44 triangles instead of 108, same shape
 const BC=(pt,x,y,z,w,h,d,c,o)=>{const H=[w/2,h/2,d/2],r=Math.min(o.r==null?.03:o.r,H[0]*.98,H[1]*.98,H[2]*.98),K=col(c),CT=o.ct?col(o.ct):null,g=o.g==null?.13:o.g,t1=o.tx==null?1:o.tx,t2=o.tz==null?1:o.tz,R=o.rot?M0.makeRotationFromEuler(E0.set(o.rot[0],o.rot[1]||0,o.rot[2]||0)):null;
  const V=(e,S)=>{const q=[0,1,2].map(i=>S[i]*(i===e?H[i]:i===1&&o.flat&&S[1]*o.flat>0?H[1]:H[i]-r)),n=[0,0,0];n[e]=S[e];const t=q[1]/h+.5;q[0]=q[0]*mix(1,t1,t)+(o.ox||0)*t;q[2]=q[2]*mix(1,t2,t)+(o.oz||0)*t;if(R){V0.set(q[0],q[1],q[2]).applyMatrix4(R);q[0]=V0.x;q[1]=V0.y;q[2]=V0.z;V0.set(n[0],n[1],n[2]).applyMatrix4(R);n[0]=V0.x;n[1]=V0.y;n[2]=V0.z}
   const u=1-g*(1-t),m=CT?cl(t,0,1):0;return[q[0]+x,q[1]+y,q[2]+z,n[0],n[1],n[2],...[0,1,2].map(i=>cl((CT?mix(K[i],CT[i],m):K[i])*u,0,1))]};
  const put=v=>{pt.p.push(v[0],v[1],v[2]);pt.n.push(v[3],v[4],v[5]);pt.c.push(v[6],v[7],v[8])},tri=(a,b,c)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(nx*(a[3]+b[3]+c[3])+ny*(a[4]+b[4]+c[4])+nz*(a[5]+b[5]+c[5])<0){const t=b;b=c;c=t}put(a);put(b);put(c)},quad=(a,b,c,d)=>{tri(a,b,c);tri(b,d,c)},ok=(e,s)=>!(o.no&&o.no(e,s)),P=(e,s,a,sa,b,sb)=>{const S=[0,0,0];S[e]=s;S[a]=sa;S[b]=sb;return V(e,S)};
  for(const e of [0,1,2]){const a=(e+1)%3,b=(e+2)%3;for(const s of [-1,1])if(ok(e,s))quad(P(e,s,a,-1,b,-1),P(e,s,a,1,b,-1),P(e,s,a,-1,b,1),P(e,s,a,1,b,1));
   for(const sa of [-1,1])for(const sb of [-1,1])if(ok(a,sa)||ok(b,sb))quad(P(a,sa,b,sb,e,-1),P(a,sa,b,sb,e,1),P(b,sb,a,sa,e,-1),P(b,sb,a,sa,e,1))}
  for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])if(ok(0,i)||ok(1,j)||ok(2,k)){const S=[i,j,k];tri(V(0,S),V(1,S),V(2,S))}};
 // one soft-edged block. o: r edge size, tx/tz width and depth at the top (1 = same as the bottom), ox/oz top shift, rot, g how much darker the bottom is, k edge steps
 const B=(pt,x,y,z,w,h,d,c,o)=>{if(pt.rp)return;o=o||{};if(pt.lo&&!o.keep&&Math.min(w,h,d)<pt.lo)return BX(pt,x,y,z,w,h,d,c,o);if(pt.lo&&!window.NOBC)return BC(pt,x,y,z,w,h,d,c,o);const H=[w/2,h/2,d/2],r=Math.min(o.r==null?.03:o.r,H[0]*.98,H[1]*.98,H[2]*.98),k=pt.lo?1:o.k||pt.k||2,K=col(c),g=o.g==null?.13:o.g;
  const cs=H.map(q=>{const L=[];for(let i=0;i<=k;i++)L.push(-q+r*(1-Math.cos(i/k*PI/2)));for(let i=k;i>=0;i--)L.push(q-r*(1-Math.cos(i/k*PI/2)));return L});
  const R=o.rot?M0.makeRotationFromEuler(E0.set(o.rot[0],o.rot[1]||0,o.rot[2]||0)):null;
  const vt=p=>{const q=[0,1,2].map(i=>cl(p[i],-H[i]+r,H[i]-r));if(o.flat&&p[1]*o.flat>0)q[1]=p[1];const n=p.map((v,i)=>v-q[i]);let l=Math.hypot(n[0],n[1],n[2]);if(!l){l=1e9;n[1]=1e9}for(let i=0;i<3;i++){n[i]/=l;if(l<1e8)q[i]+=n[i]*r}const t=q[1]/h+.5,sx=mix(1,o.tx==null?1:o.tx,t),sz=mix(1,o.tz==null?1:o.tz,t);q[0]=q[0]*sx+(o.ox||0)*t;q[2]=q[2]*sz+(o.oz||0)*t;
   if(R){V0.set(q[0],q[1],q[2]).applyMatrix4(R);q[0]=V0.x;q[1]=V0.y;q[2]=V0.z;V0.set(n[0],n[1],n[2]).applyMatrix4(R);n[0]=V0.x;n[1]=V0.y;n[2]=V0.z}return [q[0]+x,q[1]+y,q[2]+z,n[0],n[1],n[2],1-g*(1-t),t]},CT=o.ct?col(o.ct):null;
  for(const [a,b,e,s] of AX){if(o.no&&o.no(e,s))continue;const A=cs[a],C=cs[b],m=A.length,G=[];for(let j=0;j<C.length;j++)for(let i=0;i<m;i++){const p=[0,0,0];p[a]=A[i];p[b]=C[j];p[e]=s*H[e];G.push(vt(p))}
   const fl=(a===0&&b===1?1:a===2&&b===1?-1:-1)*s>0;for(let j=0;j<C.length-1;j++)for(let i=0;i<m-1;i++){const q=j*m+i,T=fl?[q,q+1,q+m,q+1,q+m+1,q+m]:[q,q+m,q+1,q+1,q+m,q+m+1];for(const t of T){const v=G[t];pt.p.push(v[0],v[1],v[2]);pt.n.push(v[3],v[4],v[5]);const u=v[6],m=CT?cl(v[7],0,1):0;pt.c.push(...[0,1,2].map(q=>cl((CT?mix(K[q],CT[q],m):K[q])*u,0,1)))}}}};
 const mesh0=pt=>{if(REC?(REC.rp?REC.L[REC.i]===null:!pt.p.length):!pt.p.length){if(REC){REC.rp?REC.i++:REC.L.push(null)}return null}return mesh(pt)};
 const mesh=(pt,m)=>{let G;if(REC&&REC.rp){G=REC.L[REC.i++];if(!G)throw 0}else{G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(pt.p,3));G.setAttribute('normal',new T3.Float32BufferAttribute(pt.n,3));G.setAttribute('color',new T3.Float32BufferAttribute(pt.c,3));if(REC)REC.L.push(G)}const q=new T3.Mesh(G,m||MAT);q.castShadow=true;q.k27=1;G.userData.mg=1;return q};

 // one drawing per person: body, arms, forearms, legs and shins become a single mesh that follows the same joints (G.A, a.F, G.L, l.S), so every
 // animation works as before. Close-up models (hi) keep separate pieces for hats and masks. window.NORIG=1 = separate pieces (to compare).
 const MATK=new T3.MeshLambertMaterial({vertexColors:true,skinning:true});
 const rig=G=>{if(window.NORIG||!T3.SkinnedMesh)return G;G.updateMatrixWorld(true);const J=[G],P=[],take=(o,i)=>o.children.slice().forEach(c=>{if(c.isMesh&&c.material===MAT&&!c.children.length){P.push([c,i]);o.remove(c)}});
  const all=[[G,0]];(G.A||[]).forEach(a=>{J.push(a);all.push([a,J.length-1]);if(a.F){J.push(a.F);all.push([a.F,J.length-1])}});(G.L||[]).forEach(l=>{J.push(l);all.push([l,J.length-1]);if(l.S){J.push(l.S);all.push([l.S,J.length-1])}});
  all.forEach(q=>take(q[0],q[1]));let g5=REC&&REC.rp&&REC.rig;if(!g5){let n=0;P.forEach(q=>n+=q[0].geometry.attributes.position.count);const po=new Float32Array(n*3),no=new Float32Array(n*3),co=new Uint8Array(n*3),si=new Uint8Array(n*4),sw=new Uint8Array(n*4),ix=n>65535?new Uint32Array(n):new Uint16Array(n),v=new T3.Vector3(),nm=new T3.Matrix3();let k=0,ii=0;
  P.forEach(([c,i])=>{c.updateMatrix();const M=new T3.Matrix4().multiplyMatrices(J[i].matrixWorld,c.matrix),a=c.geometry.attributes;nm.getNormalMatrix(M);const pa=a.position.array,na=a.normal.array,ca=a.color.array,k0=k,src=[];for(let t=0;t<a.position.count;t++){
    const o=t*3;let hit=-1;for(let q=src.length-1,e=Math.max(0,src.length-26);q>=e;q--){const r=src[q]*3;if(pa[r]===pa[o]&&pa[r+1]===pa[o+1]&&pa[r+2]===pa[o+2]&&na[r]===na[o]&&na[r+1]===na[o+1]&&na[r+2]===na[o+2]&&ca[r]===ca[o]&&ca[r+1]===ca[o+1]&&ca[r+2]===ca[o+2]){hit=q;break}}
    if(hit>=0){ix[ii++]=k0+hit;continue}src.push(t);ix[ii++]=k;v.fromBufferAttribute(a.position,t).applyMatrix4(M);po[k*3]=v.x;po[k*3+1]=v.y;po[k*3+2]=v.z;v.fromBufferAttribute(a.normal,t).applyMatrix3(nm).normalize();no[k*3]=v.x;no[k*3+1]=v.y;no[k*3+2]=v.z;for(let e=0;e<3;e++)co[k*3+e]=Math.round(cl(ca[o+e],0,1)*255);si[k*4]=i;sw[k*4]=255;k++}});
  g5=new T3.BufferGeometry();g5.setAttribute('position',new T3.BufferAttribute(po.slice(0,k*3),3));g5.setAttribute('normal',new T3.BufferAttribute(no.slice(0,k*3),3));g5.setAttribute('color',new T3.BufferAttribute(co.slice(0,k*3),3,true));g5.setAttribute('skinIndex',new T3.BufferAttribute(si.slice(0,k*4),4));g5.setAttribute('skinWeight',new T3.BufferAttribute(sw.slice(0,k*4),4,true));
  g5.setIndex(new T3.BufferAttribute(ix,1));g5.boundingSphere=new T3.Sphere(new T3.Vector3(0,1.4,0),2.3);g5.userData.mg=1;g5._sk=[];g5.addEventListener('dispose',()=>{g5._sk.splice(0).forEach(k=>{try{k.boneTexture&&k.boneTexture.dispose();k.boneTexture=null}catch(e){}})});if(REC){REC.rig=g5;const used=new Set(P.map(q=>q[0].geometry));REC.L=REC.L.map(q=>q&&used.has(q)?DUM:q)}}
  const m=new T3.SkinnedMesh(g5,MATK),sk=new T3.Skeleton(J);m.k27=1;m.castShadow=true;G.add(m);m.updateMatrixWorld(true);m.bind(sk,m.matrixWorld);g5._sk.push(sk);G.rg=m;return G};

 // ---- each star: w head width, h head height, j jaw (1 = square), es eyes, ex eyes apart, et tilt, ec eye color, bt brow thickness, ba brow slant, nw/nl nose, lp lips,
 // sm smile, hs hair shape, hv hair size, hd 2nd hair color, hl hairline, bl beard length, bt2 beard thickness, bc beard color, mus arms, leg thighs, nk neck ----
 const D={w:1,h:1,j:.9,es:1,ex:1,et:0,ec:'#4a2c17',bt:1,ba:0,nw:1,nl:1,lp:1,sm:.3,hv:1,hl:0,bl:.5,bd:1,mus:1,leg:1,nk:1,eh:1,mw:1,cy:0};
 const F={
  'Jarsh Fallon':{w:1.02,h:1.04,j:.88,ec:'#4f8fc4',es:.95,eh:.9,bt:1.1,ba:.1,nl:1.15,lp:.8,sm:.25,hs:'short',hv:.8,bl:0,bd:.32,bc:'#7a5030',mus:1.1,nk:1.15},
  'Jah Sawyer':{w:.98,j:.84,es:1.05,nw:1.15,lp:1.2,sm:.45,hs:'locs',hv:1,ln:.34,bl:.3,bd:.9,mus:1.1,leg:1.06},
  'James Smothers-Ninja':{w:1.03,h:1,j:.9,es:.96,eh:.9,bt:1,nw:1.2,nl:1,lp:1.25,mw:1.05,sm:.45,hs:'taper',hv:.55,bl:.12,bd:.85,mus:.95,nk:1.05},
  'Christopher McCunningham':{w:.98,h:1.02,j:.9,ec:'#6c8fa8',es:.9,eh:.82,ba:.25,bt:.9,nw:.95,lp:.85,sm:.3,hs:'crop',hv:.5,mus:1.16,leg:1.1,nk:1.15},
  'Joseph Shiesty':{w:.94,h:1.07,j:.8,ec:'#6f9dbb',es:.9,eh:.8,bt:.85,ba:.12,nw:.92,nl:1.15,lp:.95,sm:.1,mw:.92,hs:'swept',hv:.75},
  'Fim Willie':{w:.97,h:1.03,j:.82,es:1,bt:1.15,nw:1.1,nl:1.05,lp:1.15,sm:.4,hs:'taper',hv:.9,bl:.12,bd:.8},
  'Eddie Pretty':{w:1.05,h:.96,j:.94,ec:'#7d9a63',bt:.9,nw:.92,lp:.85,sm:.55,hs:'short',hv:1.15,es:1.06},
  'Jack Mascott':{w:1.02,h:1.03,j:.88,es:.95,eh:.9,bt:1.05,nw:1.18,lp:1.1,sm:.85,mw:1.15,hs:'shaved',bl:.14,bd:.85,nk:1.1},
  'Ferb Nandolorean':{w:.98,h:1.05,j:.86,ec:'#5b4630',es:.92,bt:1,nl:1.1,lp:.9,sm:.9,mw:1.1,hs:'wavy',hv:.95},
  'JaQuon Barker':{w:1.04,h:1.03,j:.9,es:.95,eh:.74,ex:1.02,bt:.9,ba:.12,nw:1.3,nl:.95,lp:1.45,sm:.7,mw:1.02,hs:'waves',hv:.45,hl:.02,bl:.22,bd:.86,cs:1,cy:.105,mus:1.25,leg:1.12,nk:1.35,lc:'#a8625a'},
  'Gene Smothers':{w:.97,j:.84,hs:'waves',hv:.6,bd:.6,bl:.05,nw:1.1,lp:1.15},
  'Drako September':{w:.98,h:1.09,j:.84,hs:'wavy',hv:.9,ec:'#5f86a5',bt:1.15,nl:1.12,lp:.85,es:1.04},
  'Lamarcus Action':{w:1,h:1.02,j:.88,hs:'corn',bl:.05,bd:.55,nw:1.25,lp:1.3,es:1.08,sm:.1,ba:-.1,nk:1.15},
  'Eric Rodney':{w:1,h:1.03,j:.86,hs:'short',hv:.8,bd:.75,bl:.2,bc:'#5a4838',ec:'#7d9a63',sm:.8,eh:.8},
  'DaSettlement Won':{w:.96,h:1.04,j:.82,hs:'short',hv:.7,bd:.8,bl:.15,nw:1.15,lp:1.15,sm:.05},
  'Coleridge Loud':{w:.96,h:1.03,j:.78,hs:'locs',ln:.1,bl:0,bd:.55,nw:1.12,lp:1.25,es:1.02,eh:.85,sm:.1},
  'DJ Scones':{w:.95,h:1.06,j:.82,hs:'short',hv:.95,ec:'#6b5138',bt:1.25,ba:.15,nl:1.15,lp:.85,sm:.05,hl:-.01},
  'Travis Scoot':{w:.95,h:1.04,j:.84,hs:'locs',ln:.06,bd:.5,bl:0,nw:1.15,lp:1.15,sm:.1},
  'Drizzle':{w:1,h:1.02,j:.88,hs:'waves',hv:.9,bd:.9,bl:.12,bt:1.25,nw:1.1,lp:1.15,sm:.4},
  'Kanye Westley':{w:1.03,h:.98,j:.94,hs:'waves',hv:.8,nw:1.15,lp:1.1,sm:0},
  'Lil Wane':{w:.92,h:1,j:.82,hs:'locs',ln:.34,hv:1.05,nw:1.15,lp:1.15,sm:.3},
  'Playboi Kartz':{w:.9,h:1.08,j:.78,hs:'locs',ln:.14,nw:1.1,lp:1.15,sm:0},
  'Key Clock':{w:1.03,h:1,j:.94,hs:'locs',ln:.08,nw:1.2,lp:1.15,sm:0},
  'Snoop Hogg':{w:.9,h:1.12,j:.78,hs:'locs',ln:.3,hv:.9,nw:1.1,nl:1.15,lp:1.05,sm:.2},
  'Sauce Walker':{w:.97,h:1.03,j:.86,hs:'locs',ln:.2,nw:1.15,lp:1.1},
  'Chief Beef':{w:.96,h:1.04,j:.84,hs:'locs',ln:.34,nw:1.15,lp:1.15,sm:0},
  'Chamillionz':{w:1.05,h:1,j:.95,hs:'corn',nw:1.15,lp:1.1,sm:.3},
  'Trippy Redd':{w:.95,h:1,j:.84,hs:'locs',ln:.1,nw:1.15,lp:1.15},
  'Justin Beaver':{w:.94,h:1.02,j:.8,hs:'wavy',hv:1.1,es:1.04,sm:.4},
  'M&Em':{w:.93,h:1.05,j:.82,hs:'crop',hv:.8,sm:0,ec:'#5f9ac4'},
  'Jelly Bowl':{w:1.14,h:1.02,j:1.02,nk:1.3,bd:.95,bl:.4,sm:.6},
  'LiAngelo Bawl':{w:1,h:1.03,j:.88,hs:'taper',hv:.9,bd:.4,bl:0,nw:1.1,sm:.2},
  'Paul Hall':{w:1.04,h:1,j:.92,hs:'crop',hv:.8},
  'Greed':{w:.96,h:1.08,j:.86,hs:'long',ln:.24,ba:.15,sm:.1},
  'Kween':{w:.93,h:1.06,j:.82,hs:'swept',hv:.8,nl:1.1,mw:1.15},
  'The Weakend':{w:.97,h:1.03,j:.86,hs:'afro',hv:.8,nw:1.1,lp:1.1},
  'Black Eyed Beans':{w:1.02,h:1,j:.9,hs:'waves',hv:.8},
  'Leonard Skynard':{w:.97,h:1.06,j:.86,hs:'long',ln:.34},
  'Jake Pall':{w:1.05,h:1.03,j:.97,hs:'wavy',hv:.9,bt:.85,sm:.5,nw:1.1,mus:1.15},
  'Jack Blackk':{w:1.1,h:1,j:.98,hs:'long',ln:.12,bt:1.35,ba:.35,sm:.8,mw:1.2,nk:1.2},
  'Hiss':{w:.95,h:1.06,j:.86,hs:'long',ln:.4},
  'Franklin Lawford':{w:.94,h:1.07,j:.8,hs:'long',ec:'#5f8aa8',bt:.85,nl:1.15,lp:.9,sm:.15},
  'Ricky MaClones':{w:.97,h:1.07,j:.86,hs:'loose',hv:1.05,hd:'#6b4f35',bl:.16,bd:.6,ec:'#4b3a24',es:.94,eh:.78,bt:1,ba:.04,nw:1.24,lp:1.1,sm:.1,mw:.95},
  'No Pix':{w:.99,h:1.01,j:.86,hs:'swept',hv:.8,ec:'#6c8fa8',bt:1.1},
  'Kirko Chainz':{w:.96,h:1.08,j:.88,hs:'part',hv:.75,ec:'#5f8aa8',eh:.85,sm:.5,lp:.75,bt:.8,nl:1.12},
  'Just Chillin':{w:1,h:1.1,j:.93,hs:'wavy',hv:1.3,ec:'#5d9ac4',bt:1.15,lp:.85,sm:.4,eh:.86,nl:1.08},
  'Jay-Jay Pain':{w:1,h:1,j:.9,hs:'waves',hv:.55,bd:.75,bl:.1,nw:1.15,lp:1.1,sm:.15,nk:1.2},
  'Jay Copyright':{w:.91,h:1.04,j:.78,hs:'curls',hv:1.5,bd:.45,bl:0,nw:1.05,lp:1.05,sm:.75,bt:.9},
  'Jake Mobile':{w:.96,h:1.02,j:.84,hs:'mullet',hv:.9,ec:'#5f8aa8',sm:.5},
  'Jack Goff':{w:.94,h:1.08,j:.8,hs:'short',hv:1.1,ec:'#7a8f9c',eh:.82,nl:1.18,sm:.85,mw:1.1},
  'Jort Valentine':{w:.94,h:1.04,j:.82,hs:'taper',hv:.7,bd:.4,bl:0,nw:1.1,lp:1.15,sm:.3},
  'Kyle Kerr':{w:1,h:1,j:.88,hs:'curls',hv:1,bd:.6,bl:0,nw:1.1,lp:1.1,eh:.85,sm:0,bt:1.15},
  'Miguel Penits II':{w:.96,h:1.04,j:.84,hs:'waves',hv:.6,bd:.6,bl:.08,nw:1.12,lp:1.1,sm:.2,ec:'#4a3018'},
  'Bacon Maple':{w:1.01,h:1,j:.88,hs:'short',hv:.75,bd:.8,bl:.1,ec:'#6c8fa8',bt:1.2,ba:.15,eh:.82,sm:0},
  'Bruce Old':{w:.95,h:1.02,j:.78,hs:'curls',hv:1.2,bd:.45,bl:0,nw:1.15,lp:1.25,sm:.95,mw:1.1,es:1.02},
  'Ham Luther':{w:1,h:1.02,j:.86,hs:'short',hv:.8,bd:.7,bl:.08,bc:'#a5623a',ec:'#5f8aa8',bt:.9},
  'Jake Efficiency':{w:.98,h:1.03,j:.84,hs:'curls',hv:.7,bd:.95,bl:.75,nw:1.15,lp:1.1,sm:.1},
  'Matty Gafford':{w:1.03,h:1.02,j:.92,hs:'short',hv:.9,ec:'#5f8aa8',eh:.82,sm:.3},
  'Famous Dubstin':{w:1,h:1.03,j:.86,hs:'waves',hv:.5,bd:.35,bl:0,nw:1.2,lp:1.25,sm:.3},
  'Mac Dadderson':{w:1.06,h:.97,j:.95,hs:'crop',hv:.8,ec:'#6c8fa8',bt:.8,eh:.85,sm:.35},
  'Dustin Plane':{w:.95,h:1.03,j:.8,hs:'locs',ln:.1,hd:'#7a5230',bd:.4,bl:0,nw:1.2,lp:1.25,eh:.85,sm:.1},
  'Kevin Sprinter':{w:1.02,h:.99,j:.86,hs:'waves',hv:.5,bd:.35,bl:0,nw:1.25,lp:1.15,mus:1.15},
  'Daryl Henny':{w:1.02,h:1.02,j:.86,hs:'locs',ln:.4,hd:'#6b4428',bd:.7,bl:.1,nw:1.2,lp:1.05,sm:.9,mw:1.1,mus:1.22,leg:1.12},
  'Axel Jean':{w:1.05,h:.97,j:.9,hs:'locs',ln:.25,hd:'#8a5a30',bd:.4,bl:0,nw:1.25,lp:1.2,eh:.85,sm:0,mus:1.25,leg:1.12},
  'Quinton Truckems':{w:1,h:1,j:.84,hs:'locs',ln:.32,hd:'#d8b25c',nw:1.2,lp:1.25,sm:.1,mus:1.18,leg:1.1},
  'Cameron Skat':{w:1.05,h:.98,j:.92,hs:'mullet',hv:.8,bd:.6,ec:'#6c8fa8',sm:.5,mus:1.18,leg:1.12},
  'Nuka Biten':{w:.98,h:1.03,j:.84,hs:'wavy',hv:1.1,bd:.7,bl:.05,nw:1.1,lp:1,sm:.2,ec:'#4a2c17'},
  'Hooper Bol':{w:.96,h:1.02,j:.84,hs:'short',hv:.75,bd:.55,bl:.08,bc:'#9a7046',ec:'#5f8aa8',sm:.35},
  'Lavante Snaggems':{w:.97,h:1.03,j:.84,hs:'locs',ln:.12,bd:.5,bl:.05,nw:1.1,lp:1.1,sm:.3},
  'BB Deer':{w:1,h:1.04,j:.82,hs:'locs',ln:.5,hd:'#5a3622',bd:.45,bl:0,nw:1.2,lp:1.15,sm:1,mw:1.2,bt:1},
  'Marco Harris':{w:1,h:1.03,j:.82,hs:'locs',ln:.42,nw:1.3,lp:1.45,sm:0,es:1},
  'Tractor Huntley':{w:.98,h:1.02,j:.8,hs:'locs',ln:.2,nw:1.25,lp:1.15,sm:1,mw:1.25,es:.95},
  'JA Blue':{w:1.02,h:1.01,j:.86,hs:'twists',hv:1,bd:.3,bl:0,nw:1.3,lp:1.15,sm:.9,mw:1.1,mus:1.18},
  'DK Midcalf':{w:1.02,h:1.02,j:.86,hs:'taper',hv:.8,nw:1.25,lp:1.15,sm:0,mus:1.24,nk:1.25},
  'Apollo St. Gold':{w:1,h:1,j:.9,hs:'waves',hv:.6,bd:.55,bl:.05,ec:'#7a5230',nw:1.15,lp:1,sm:0,ba:.25,bt:1,mus:1.15},
  'Tractor Swift':{w:1,h:1.05,j:.88,hs:'buzz',hv:.9,bd:.72,bl:.22,bc:'#5a3a24',ec:'#6c8fa8',bt:1.15,sm:.95,mw:1.12,mus:1.15},
  'Eddie Bowser':{w:1,h:1.02,j:.88,hs:'short',hv:.8,ec:'#6c8fa8',sm:.3,mus:1.12},
  'Jordan Cattle':{w:1,h:1.05,j:.88,hs:'long',bd:.5,bl:.1,bc:'#a8693a',ec:'#5f8aa8',sm:1,mw:1.15,mus:1.15},
  'Houston Godfrey':{w:1.02,h:1.02,j:.88,hs:'short',hv:.8,bd:.6,bl:.08,ec:'#6c8fa8',sm:.6},
  'Meters Ferret':{w:1,h:1.04,j:.84,hs:'taper',hv:.45,bd:.7,bl:.08,nw:1.25,lp:1.1,sm:1,mw:1.15,mus:1.25,nk:1.25},
  'Will Sackerson Jr.':{w:1,h:1.02,j:.84,hs:'locs',ln:.06,bd:.6,bl:.15,nw:1.25,lp:1.15,sm:0,mus:1.2},
  'Mac-Daddy Kelly':{w:.97,h:1.03,j:.82,hs:'swept',hv:.8,bd:.8,bl:.5,bc:'#b0542a',ec:'#5f8aa8',sm:.8,mus:1.08},
  'Nate Bosen':{w:1.04,h:1.01,j:.92,hs:'crop',hv:.8,bd:.75,bl:.18,ec:'#6b5138',sm:1,mw:1.2,mus:1.2,nk:1.3},
  'Joseph Bosen':{w:1,h:1.04,j:.88,hs:'swept',hv:1,ec:'#5f8aa8',sm:0,bt:.95,mus:1.18,nk:1.2},
  'Michael Parkins':{w:1.02,h:1.01,j:.88,hs:'locs',ln:.14,bd:.7,bl:.15,nw:1.2,lp:1.1,sm:.1,mus:1.18},
  'Teej Waddle':{w:1,h:1.04,j:.88,hs:'short',hv:.8,bd:.5,bl:.02,ec:'#5f8aa8',bt:1.1,eh:.82,sm:0,mus:1.24,nk:1.25},
  'Vito Ve':{w:1.12,h:1,j:.96,hs:'curls',hv:1,bd:.65,bl:.12,nw:1.3,lp:1.05,sm:1,mw:1.15,mus:1.25,leg:1.12,nk:1.35},
  'Chris Bones':{w:1.08,h:1,j:.92,hs:'waves',hv:.6,bd:.75,bl:.12,nw:1.3,lp:1.15,sm:.3,mus:1.25,nk:1.35},
  'Saucer Garden':{w:.9,h:1.05,j:.76,hs:'locs',ln:.04,hv:1,nw:1.15,lp:1.2,sm:.5,mus:.92},
  'Hooper Dalean':{w:1,h:1.02,j:.86,hs:'taper',hv:1.7,ec:'#6b5138',bt:1.25,ba:.2,eh:.85,sm:0},
  'Jalon Rammer':{w:.98,h:1.03,j:.84,hs:'taper',hv:.4,bd:.6,bl:0,nw:1.2,lp:1.15,sm:.7},
  'Trentin Wilford':{w:1.1,h:1,j:.94,hs:'waves',hv:.7,bd:.55,bl:.05,nw:1.3,lp:1.15,sm:.05,mus:1.25,leg:1.12,nk:1.4},
  'Johnny Football':{w:.96,h:1.03,j:.82,hs:'taper',hv:.9,ec:'#7d8a63',bt:1.1,nl:1.1,sm:.35},
  'Rylan Tannen':{w:.96,h:1.07,j:.9,hs:'short',hv:.75,ec:'#5f8aa8',eh:.82,sm:0},
  'Kellen Kapper':{w:.95,h:1.04,j:.8,hs:'afro',hv:1.3,bd:.7,bl:.1,nw:1.1,lp:1.05,sm:.8,ec:'#6b4a28'},
  'Rob Griffith III':{w:.96,h:1.05,j:.82,hs:'corn',bd:.45,bl:0,nw:1.15,lp:1.15,sm:.2},
  'James Garo':{w:1,h:1.03,j:.88,hs:'swept',hv:1,ec:'#5b4630',bt:1.35,eh:.82,nl:1.05,sm:.9,mw:1.12},
  'Archer Manny':{w:.95,h:1.1,j:.88,hs:'wavy',hv:1.1,ec:'#5f8aa8',sm:.4,bt:1.2,nl:1.15},
  'Tim Brody':{w:.97,h:1.09,j:.95,hs:'part',hv:.95,ec:'#5f8aa8',eh:.82,nl:1.05,lp:.85,sm:.35},
  'Raymond Monster':{w:1.04,h:1.01,j:.9,hs:'shaved',bd:.8,bl:.15,nw:1.25,lp:1.1,sm:.9,mw:1.12,mus:1.24,nk:1.35},
  'Brandick Drake':{w:.94,h:1.07,j:.84,hs:'part',hv:1.1,ec:'#7fb0cc',bt:.85,sm:.7},
  'Zavier Pennies':{w:.92,h:1.03,j:.78,hs:'locs',ln:.06,nw:1.2,lp:1.2,sm:.9,mw:1.1,mus:.9},
  'Jaden Penguins':{w:.94,h:1.03,j:.8,hs:'locs',ln:.12,bd:.65,bl:.12,nw:1.2,lp:1.15,sm:0,mus:.95},
  'Kyle Chriss':{w:1,h:1.05,j:.86,hs:'waves',hv:.5,bd:.75,bl:.12,nw:1.2,lp:1.1,sm:.3,mus:1.15},
  "Andrew Dawson":{w:.98,h:1.04,j:.86,hs:'swept',hv:.85,ec:'#5f8aa8',bt:.8,sm:.75},
  "Andrew Keys":{w:.99,h:1.03,j:.88,hs:'short',hv:.8,ec:'#6c8fa8',sm:.3},
  "Andrew Messmaker":{w:1.03,h:1,j:.9,hs:'wavy',hv:1.15,sm:.4},
  "Antonio Windfield Jr.":{w:.95,h:1.02,j:.82,hs:'taper',hv:.6,bd:.45,bl:0,nw:1.15,lp:1.15,sm:.3,mus:.95},
  "Barbell Geese":{w:.98,h:1.02,j:.84,hs:'locs',ln:.14,hv:.9,nw:1.2,lp:1.2,sm:0,mus:1.15},
  "Ben Epstein":{w:1.1,h:1,j:.94,hs:'waves',hv:.7,bd:.95,bl:.4,nw:1.25,lp:1.2,sm:.1,mus:1.25,leg:1.12,nk:1.35},
  "Berry Flooring":{w:.95,h:1.02,j:.82,hs:'waves',hv:.5,nw:1.2,lp:1.1,sm:1,mw:1.15},
  "Blake Paris":{w:.97,h:1.03,j:.84,hs:'taper',hv:1.5,hd:'#6a4a30',bd:.3,bl:0,nw:1.1,lp:1.05,sm:.9},
  "Blake Ups":{w:.98,h:1.02,j:.84,hs:'taper',hv:1.6,nw:1.15,lp:1.15,sm:.1,gls:'#c9ccd2'},
  "Bravebeyond Denderson":{w:.98,h:1.01,j:.84,hs:'waves',hv:.5,bd:.6,bl:.05,nw:1.15,lp:1.1,sm:.2},
  "Brett Waggoner":{w:1,h:1,j:.88,hs:'waves',hv:.6,bd:.75,bl:.1,nw:1.2,lp:1.1,sm:.1,mus:1.18},
  "Bruce Undertree":{w:.97,h:1.03,j:.82,hs:'locs',ln:.4,bd:.35,bl:0,nw:1.1,lp:1.15,sm:.1,gls:'#8a5a3a'},
  "Bubba Wifey":{w:.96,h:1.02,j:.82,hs:'taper',hv:.9,nw:1.15,lp:1.15,sm:.5},
  "Byron Dillems":{w:.98,h:1.03,j:.86,hs:'curls',hv:1,bd:.95,bl:.35,nw:1.15,lp:1.1,sm:.3,bt:1.15},
  "Cam Haywire":{w:1.08,h:1,j:.94,hs:'taper',hv:.9,bd:.95,bl:.5,nw:1.25,lp:1,sm:0,ba:.35,mus:1.25,nk:1.35},
  "Camerick Big":{w:.92,h:1,j:.82,hs:'part',hv:1.05,ec:'#6c8fa8',sm:.5,mus:.9,es:1.05},
  "Carmel Grape":{w:.95,h:1.02,j:.8,hs:'corn',nw:1.15,lp:1.15,sm:0},
  "Chase Leenum":{w:.98,h:1.03,j:.86,hs:'crop',hv:.7,ec:'#5f8aa8',sm:.8},
  "Christopher Gonzalez":{w:.96,h:1.03,j:.82,hs:'taper',hv:1.5,nw:1.15,lp:1.15,sm:.2,bt:1.1},
  "Clay Roses":{w:.93,h:1.02,j:.8,hs:'locs',ln:.14,nw:1.15,lp:1.1,sm:.95,mw:1.1,mus:.92},
  "Clyde Gabriella":{w:.95,h:1.02,j:.84,hs:'taper',hv:1,bd:.4,bl:0,nw:1.1,lp:1,sm:.1},
  "Cort Cutler":{w:.96,h:1.03,j:.82,hs:'waves',hv:.5,nw:1.15,lp:1.1,sm:1,mw:1.15},
  "DJ Suspense":{w:1,h:1,j:.88,hs:'wavy',hv:1.05,sm:.3,bt:1.1},
  "DaBron Eight-Chains":{w:.95,h:1.03,j:.84,hs:'waves',hv:.9,nw:1.2,lp:1.3,sm:.1},
  "Daddy Wildes":{w:1,h:1.02,j:.86,hs:'taper',hv:.5,bd:.4,bl:0,nw:1.2,lp:1.15,sm:.1,mus:1.18},
  "Daniel Hate":{w:.99,h:1.03,j:.84,hs:'waves',hv:.5,bd:.55,bl:.05,nw:1.2,lp:1.2,sm:.5},
  "Danny Hunter-Gatherer":{w:.98,h:1.02,j:.86,hs:'waves',hv:.5,nw:1.25,lp:1.15,sm:0,mus:1.2},
  "Darius Guard":{w:.97,h:1.02,j:.84,hs:'locs',ln:.02,hv:1.1,bd:.85,bl:.15,nw:1.15,lp:1.1,sm:1,mw:1.15},
  "Darryl Bee":{w:.96,h:1.02,j:.82,hs:'twists',hv:.9,bd:.4,bl:0,nw:1.15,lp:1.15,sm:.2},
  "Darryn Plum":{w:.97,h:1.03,j:.84,hs:'waves',hv:.5,nw:1.1,lp:1.1,sm:.3,bt:1.1,mus:1.15},
  "Darwin Games":{w:.99,h:1.01,j:.86,hs:'corn',bd:.6,bl:.05,nw:1.25,lp:1.2,sm:0,mus:1.15},
  "David Miller":{w:1,h:1.02,j:.88,hs:'short',hv:.8,sm:.2,ec:'#5b4630'},
  "David Pov":{w:1.06,h:.95,j:.98,hs:'short',hv:.9,sm:.5,ec:'#5b4630',bt:1.25,nw:1.12},
  "Delonte Less":{w:.97,h:1.03,j:.84,hs:'afro',hv:1.15,bd:.6,bl:.08,nw:1.15,lp:1.15,sm:.3,gls:'#15171b'},
  "Derek Black":{w:1.08,h:1,j:.92,hs:'locs',ln:.2,bd:.6,bl:.1,nw:1.3,lp:1.2,sm:.1,mus:1.25,leg:1.12,nk:1.35},
  "Desmond Mills":{w:.95,h:1.03,j:.82,hs:'locs',ln:.12,bd:.45,bl:0,nw:1.2,lp:1.15,sm:.2},
  "Devin Turner-Robertson":{w:.92,h:1.05,j:.78,hs:'corn',bd:.55,bl:.05,nw:1.1,lp:1.1,sm:.1,mus:.9},
  "Dill Rolley":{w:1,h:1.02,j:.86,hs:'taper',hv:1.4,sm:.3,bt:1.1,ec:'#4a2e1c'},
  "Dolph Shula":{w:1.02,h:1.02,j:.9,hs:'short',hv:.8,sm:.2,mus:1.12},
  "Doobie Emmanuel":{w:1,h:1.02,j:.86,hs:'waves',hv:.5,bd:.85,bl:.12,nw:1.2,lp:1.15,sm:.6,mus:1.12},
  "EJ Dobber":{w:1,h:1.02,j:.86,hs:'waves',hv:.9,bd:.6,bl:.08,nw:1.2,lp:1.2,sm:0,mus:1.2},
  "Esteban Shovel":{w:.96,h:1.03,j:.82,hs:'corn',bd:.7,bl:.1,nw:1.15,lp:1.15,sm:.1},
  "Everett Erving":{w:.98,h:1.02,j:.86,hs:'taper',hv:.7,bd:.5,bl:0,nw:1.15,lp:1.15,sm:.2,mus:1.12},
  "Femmifer Coleman":{w:.94,h:1.02,j:.82,hs:'corn',nw:1.15,lp:1.1,sm:.85,mus:.92},
  "Gamble Bentley":{w:.97,h:1.03,j:.84,hs:'corn',bd:.55,bl:.08,nw:1.2,lp:1.15,sm:.1,eh:.85},
  "Garrett Brickwall":{w:1.05,h:1.03,j:.92,hs:'short',hv:1,ec:'#5f8aa8',sm:.3,mus:1.25,nk:1.35},
  "Gavin Whistle":{w:.96,h:1.03,j:.84,hs:'waves',hv:.6,nw:1.15,lp:1.2,sm:.2},
  "Gunter Henny":{w:1.01,h:1.02,j:.9,hs:'short',hv:.8,sm:.3,mus:1.12},
  "Hadouken Sandler":{w:.95,h:1.04,j:.82,hs:'locs',ln:.06,bd:.65,bl:.1,nw:1.15,lp:1.1,sm:.5},
  "JD Less":{w:.98,h:1.02,j:.86,hs:'taper',hv:.7,bd:.6,bl:.05,nw:1.15,lp:1.15,sm:.1},
  "Jacob Jackson":{w:.96,h:1.03,j:.82,hs:'taper',hv:.9,bd:.5,bl:0,nw:1.2,lp:1.15,sm:.7},
  "Jacque Hilton III":{w:.97,h:1.03,j:.84,hs:'locs',ln:.14,hd:'#c79a4b',bd:.35,bl:0,nw:1.2,lp:1.15,sm:.9,mw:1.1,mus:1.08},
  "Jacque Hilton":{w:.97,h:1.03,j:.84,hs:'locs',ln:.14,hd:'#c79a4b',bd:.35,bl:0,nw:1.2,lp:1.15,sm:.9,mw:1.1,mus:1.08},
  "Jade Ball":{w:1,h:1.03,j:.86,hs:'waves',hv:.6,bd:.55,bl:.08,nw:1.25,lp:1.2,sm:.1,mus:1.15},
  "Jaden Wardell":{w:1,h:1.01,j:.88,hs:'locs',ln:.06,bd:.45,bl:0,nw:1.2,lp:1.2,sm:.2,mus:1.2},
  "Jadeveon Carton":{w:1.1,h:1,j:.94,hs:'waves',hv:.6,bd:.55,bl:.08,nw:1.3,lp:1.25,sm:.4,mus:1.25,leg:1.12,nk:1.4},
  "Jake Flossing-Liar":{w:.95,h:1.02,j:.82,hs:'locs',ln:.06,nw:1.2,lp:1.2,sm:0},
  "Jalen Ross":{w:.93,h:1.03,j:.8,hs:'waves',hv:1,nw:1.2,lp:1.25,sm:0,mus:.9},
  "Jeremy Smothers":{w:.98,h:1.02,j:.84,hs:'locs',ln:.28,bd:.35,bl:0,nw:1.2,lp:1.2,sm:.2},
  "Jesse Baits III":{w:.99,h:1.03,j:.86,hs:'waves',hv:.5,bd:.9,bl:.25,nw:1.15,lp:1.1,sm:.8},
  "Joey Tune":{w:1.06,h:1.02,j:.94,hs:'wavy',hv:.9,bd:.85,bl:.3,bc:'#8a4a28',ec:'#6c8fa8',sm:0,mus:1.25,nk:1.35},
  "John Flack":{w:1,h:1.06,j:.88,hs:'swept',hv:.95,ec:'#5b4630',bt:1.4,eh:.8,nl:1.15,sm:1,mw:1.15},
  "Jordan Tua":{w:1,h:1.02,j:.86,hs:'afro',hv:.8,bd:.35,bl:0,nw:1.15,lp:1.1,sm:.2,bt:1.1},
  "KJ Ham":{w:.93,h:1.02,j:.8,hs:'twists',hv:.8,bd:.4,bl:0,nw:1.15,lp:1.15,sm:.4,mus:.88},
  "Kareem Jabarter":{w:.99,h:1.02,j:.86,hs:'taper',hv:.7,bd:.45,bl:0,nw:1.2,lp:1.15,sm:.1,mus:1.15},
  "Kenny Fallon":{w:.98,h:1.03,j:.86,hs:'waves',hv:.5,bd:.95,bl:.55,nw:1.15,lp:1.05,sm:.1},
  "Kerry Hunter":{w:1,h:1.02,j:.86,hs:'locs',ln:.35,hd:'#8a4a28',bd:.6,bl:.05,nw:1.25,lp:1.2,sm:.3,mus:1.2},
  "Kyler Hambleton":{w:1,h:1.03,j:.86,hs:'curls',hv:.9,bd:.35,bl:0,nw:1.15,lp:1.15,sm:.1,bt:1.1,mus:1.12,ec:'#3a2414'},
  "Lav Shen":{w:1,h:1.02,j:.86,hs:'locs',ln:.2,bd:.5,bl:0,nw:1.25,lp:1.15,sm:.9,mus:1.15},
  "Manny Escort":{w:.95,h:1.04,j:.82,hs:'locs',ln:-.06,bd:.45,bl:0,nw:1.05,lp:1.05,sm:.1,bt:1.2,ec:'#3a2414'},
  "Marcus Endzone":{w:1.02,h:1.02,j:.9,hs:'short',hv:.8,bd:.6,bl:.08,bt:1.2,sm:.3,mus:1.15},
  "Markie Goata":{w:.97,h:1.03,j:.86,hs:'short',hv:.8,bd:.75,bl:.1,nw:1.1,lp:1,bt:1.25,ec:'#4a2e1c',sm:.1},
  "Mason Latimer":{w:.95,h:1.03,j:.82,hs:'waves',hv:.5,bd:.55,bl:.08,nw:1.1,lp:1.15,sm:.1},
  "Mason Reindeer":{w:1,h:1.04,j:.9,hs:'swept',hv:.9,bd:1,ec:'#5b4630',bt:1.3,sm:.2},
  "Matthew Curtain":{w:.96,h:1.03,j:.82,hs:'locs',ln:.1,bd:.5,bl:0,nw:1.2,lp:1.15,sm:.1},
  "Michael Apple":{w:.97,h:1.02,j:.82,hs:'locs',ln:.3,nw:1.15,lp:1.15,sm:.1,gls:'#c9a468'},
  "Miguel Pittboy":{w:.98,h:1.02,j:.86,hs:'taper',hv:.8,bd:.6,bl:.08,nw:1.1,lp:1.1,sm:.3,mus:1.1},
  "Mike Coral":{w:.96,h:1.03,j:.82,hs:'mullet',hv:1,sm:0,bt:1.1,ec:'#4a2e1c'},
  "NFL Youngboy":{w:.97,h:1.02,j:.84,hs:'twists',hv:1,bd:.4,bl:0,nw:1.2,lp:1.15,sm:.1},
  "Ned Brothers":{w:.96,h:1.04,j:.84,hs:'bun',hv:1.2,bd:.75,bl:.2,nw:1.1,lp:1,bt:1.2,sm:0,mus:1.18,ec:'#3a2414'},
  "Nicholas Banner":{w:.96,h:1.02,j:.82,hs:'locs',ln:.06,nw:1.2,lp:1.15,sm:.2,mus:1.12},
  "Number Nine":{w:.92,h:1.05,j:.78,hs:'wavy',hv:1.25,ec:'#5f8aa8',sm:.9,bt:.9,es:1.06},
  "Osmell Wrectomm Jr.":{w:.98,h:1.02,j:.88,hs:'taper',hv:.5,bc:'#17110e',bw:'#17110e',bd:.98,bl:.35,nw:1.15,lp:1.1,sm:.05,eh:.85},
  "Patterson King":{w:1,h:1.02,j:.86,hs:'waves',hv:.5,bd:.55,bl:.05,nw:1.25,lp:1.15,sm:0,es:1.1,mus:1.18},
  "Phony Caller":{w:.98,h:1.03,j:.84,hs:'waves',hv:.8,bd:.75,bl:.12,nw:1.2,lp:1.15,sm:0,ba:.1},
  "Pitre Dish":{w:.96,h:1.01,j:.84,hs:'taper',hv:.6,bd:.5,bl:0,nw:1.15,lp:1.15,sm:.2},
  "Racer Noodle":{w:.97,h:1.02,j:.82,hs:'locs',ln:.32,hd:'#6b4428',bd:.45,bl:0,nw:1.2,lp:1.15,sm:.2},
  "Rohan Steele":{w:1.03,h:1,j:.88,hs:'waves',hv:1,bd:.5,bl:.05,nw:1.3,lp:1.1,sm:1,mw:1.25,eh:.75,mus:1.22},
  "Ruger Nash":{w:.99,h:1.02,j:.88,hs:'short',hv:.8,bt:1.1,sm:0},
  "Sacramento Blue":{w:.91,h:1.01,j:.8,hs:'locs',ln:.14,bd:.5,bl:0,nw:1.15,lp:1.1,sm:.5,mus:.85},
  "Shamar Catch":{w:.95,h:1.02,j:.82,hs:'locs',ln:.04,bd:.4,bl:0,nw:1.15,lp:1.2,sm:.1},
  "Slingshot Elm":{w:1,h:1.04,j:.9,hs:'short',hv:.8,sm:0,bt:1,mus:1.1},
  "Snitchell Biscuit":{w:.97,h:1.05,j:.86,hs:'short',hv:.8,bd:.75,bl:.12,ec:'#6c8fa8',bt:1.15,sm:.3},
  "Taco Charles":{w:.97,h:1.03,j:.84,hs:'waves',hv:.9,bd:.35,bl:0,nw:1.2,lp:1.25,sm:.2,mus:1.12},
  "Tankin O'dell":{w:.91,h:1.01,j:.8,hs:'twists',hv:1.3,bd:.4,bl:0,nw:1.15,lp:1.2,sm:0,mus:.82},
  "Tay Johnson":{w:.97,h:1.02,j:.84,hs:'taper',hv:1.5,hd:'#3a2618',bd:.45,bl:0,nw:1.2,lp:1.2,sm:.2,mus:1.1},
  "Taylen Hills":{w:.99,h:1.03,j:.88,hs:'swept',hv:.8,bd:.7,bl:.12,ec:'#6c8fa8',sm:.95,mus:1.15},
  "Taylor Wardawg":{w:1.01,h:1.02,j:.88,hs:'long',ln:.1,ec:'#5f8aa8',sm:.3,mus:1.12},
  "Tiktok Guy":{w:.97,h:1.03,j:.84,hs:'taper',hv:.8,bd:.8,bl:.12,nw:1.2,lp:1.1,sm:1,mw:1.15},
  "Todd Simperson":{w:1.02,h:.98,j:.9,hs:'wavy',hv:1.1,ec:'#6c8fa8',sm:.4,bt:1.1,nw:1.05},
  "Toot McVillain":{w:.95,h:1.03,j:.82,hs:'waves',hv:.9,bd:.4,bl:.02,nw:1.05,lp:1.05,sm:1,eh:.82,mw:1.1},
  "Tooth Nah":{w:1,h:1.01,j:.88,hs:'taper',hv:.9,bd:.4,bl:0,nw:1.15,lp:1.1,sm:.4,bt:1.15},
  "Tradonte Shovel":{w:.97,h:1.03,j:.84,hs:'locs',ln:.14,bd:.55,bl:.06,nw:1.2,lp:1.25,sm:0},
  "Troy McKnight":{w:1,h:1.04,j:.88,hs:'crop',hv:.9,ec:'#5f8aa8',bt:.8,sm:.4,mus:1.15},
  "Ty Huggle":{w:.95,h:1.03,j:.82,hs:'twists',hv:.8,bd:.4,bl:0,nw:1.2,lp:1.15,sm:.6},
  "Dijon Mustardson":{w:.98,h:1.02,j:.84,hs:'taper',hv:.6,bd:.5,bl:0,nw:1.2,lp:1.15,sm:.3,mus:1.12},
  "Drake Ups":{w:.93,h:1.02,j:.82,hs:'twists',hv:.9,bd:.35,bl:0,nw:1.15,lp:1.1,sm:.4,mus:.9},
  "Tyron Hills":{w:.97,h:1.01,j:.86,hs:'taper',hv:1.2,hd:'#b08d57',nw:1.3,lp:1.25,sm:.1,mus:1.08},
  "Uncle Rico":{w:.99,h:1.04,j:.88,hs:'mullet',hv:1,bd:1,ec:'#6b5a3a',bt:1.1,sm:.1,mw:1.1},
  "Vin Maller":{w:1,h:1.02,j:.88,hs:'waves',hv:.4,bd:.75,bl:.02,nw:1.25,lp:1.15,sm:.2,mus:1.15},
  "Walker Old":{w:1.02,h:1.03,j:.86,hs:'locs',ln:.3,hd:'#a5763f',bd:.5,bl:.05,nw:1.25,lp:1.15,sm:.1,mus:1.2},
  "Watchu BiSayin":{w:.94,h:1.04,j:.8,hs:'wavy',hv:1.6,bt:1.15,sm:0,es:1.02},
  "Mallet Williams":{w:.98,h:1.02,j:.84,hs:'twists',hv:.7,bd:.5,bl:0,nw:1.2,lp:1.2,sm:.3,mus:1.15},
  "Charvarious McWharton":{w:.97,h:1.02,j:.84,hs:'locs',ln:.04,bd:.5,bl:0,nw:1.2,lp:1.2,sm:.3},
  "Skylar Shook":{w:.97,h:1.08,j:.9,hs:'short',hv:1.2,ec:'#6b5a3a',sm:.8,bt:1.15},
  "JJ Crablegs":{w:1.02,h:1.02,j:.88,hs:'waves',hv:.6,bd:.55,bl:.05,nw:1.25,lp:1.2,sm:1,mw:1.15,es:1.06,mus:1.1},
  "Antonio Ricard":{w:.99,h:1.03,j:.85,hs:'locs',ln:.06,bd:.35,bl:0,nw:1.25,lp:1.15,sm:1,mw:1.15,mus:1.15},
  "Jameson Potts":{w:.95,h:1.05,j:.82,hs:'locs',ln:.3,bd:.55,bl:.06,nw:1.15,lp:1.1,sm:.1},
  "Jamonte Williard":{w:.99,h:1.01,j:.86,hs:'corn',bd:.5,bl:.05,nw:1.2,lp:1.15,sm:.2,mus:1.15},
  "Joshua Jackrabbit":{w:1.01,h:1.01,j:.87,hs:'locs',ln:.1,bd:.65,bl:.08,nw:1.25,lp:1.15,sm:.1,mus:1.2},
  "Jordan Give-Itt":{w:.94,h:1.03,j:.82,hs:'corn',nw:1.15,lp:1.15,sm:.4,mus:.9},
  "Peter Lincoln":{w:.98,h:1.01,j:.85,hs:'taper',hv:.8,bd:.45,bl:0,nw:1.2,lp:1.15,sm:.3},
  "Nigel Ballins":{w:.96,h:1.04,j:.83,hs:'twists',hv:.8,bd:.55,bl:.05,nw:1.2,lp:1.15,sm:.2,mus:1.08},
  "Mordecai Neighbors":{w:.95,h:1.02,j:.82,hs:'twists',hv:1.2,hd:'#b08d57',bd:.4,bl:0,nw:1.15,lp:1.15,sm:.2},
  "Lavante Smothers":{w:.9,h:1.04,j:.79,hs:'locs',ln:.12,nw:1.1,lp:1.1,sm:.1,mus:.82},
  "Krispo Wave":{w:.94,h:1.03,j:.82,hs:'curls',hv:.8,nw:1.05,lp:1.05,sm:.2,bt:1.1,mus:.9},
  "Daejon Love":{w:.96,h:1.02,j:.83,hs:'locs',ln:.14,bd:.4,bl:0,nw:1.15,lp:1.15,sm:.3},
  "Eric Darnold":{w:1.06,h:1,j:.93,hs:'waves',hv:.6,bd:.85,bl:.18,nw:1.2,lp:1.1,sm:0,ba:.25,mus:1.28,nk:1.35},
  "Jaxon Saw":{w:1.01,h:1.03,j:.9,hs:'long',ln:-.02,ec:'#6c8fa8',sm:.1,mus:1.18},
  "Camaro Lasso":{w:.95,h:1.02,j:.82,hs:'twists',hv:.8,bd:.4,bl:0,nw:1.15,lp:1.15,sm:.2},
  "Tristan Whirley":{w:1.08,h:1,j:.93,hs:'taper',hv:.7,bd:.6,bl:.06,nw:1.25,lp:1.1,sm:.8,mus:1.25,leg:1.12,nk:1.35},
  "Russell Westbrook":{w:1.06,h:1,j:.93,hs:'waves',hv:.7,bd:.6,bl:.06,nw:1.3,lp:1.2,sm:.2,mus:1.25,leg:1.12,nk:1.35},
  "Cameron Nugent":{w:.97,h:1.06,j:.86,hs:'locs',ln:.3,hv:1.1,bg:.0,es:.97,eh:.95,bd:.62,bl:.04,nw:1.14,nl:1.05,lp:1.1,sm:1,mw:1.3,bt:.95,mus:1.22,nk:1.15},
  "Pot McGee":{w:1.02,h:1.02,j:.92,hs:'swept',hv:1.15,hd:'#8a6238',ec:'#6c8fa8',es:.95,eh:.9,bt:1.1,ba:.15,nl:1.05,sm:.8,mw:1.1,bd:.45,bl:0,mus:1.2,nk:1.3},
  "Jake Portals":{w:1,h:1.06,j:.93,hs:'part',hv:1.1,ec:'#6c8fa8',sm:.4},
  "Nick Parkerman":{w:.98,h:1.03,j:.87,hs:'short',hv:.8,ec:'#5b4630',sm:.3},
  "Kiwi Langfield":{w:.96,h:1.01,j:.83,hs:'locs',ln:.1,bd:.35,bl:0,nw:1.2,lp:1.15,sm:.2},
  "Wun-in-da Chamba":{w:.95,h:1.02,j:.83,hs:'locs',ln:.02,bd:.4,bl:0,nw:1.15,lp:1.1,sm:.8},
  "Kashon Tripdub":{w:.93,h:1.03,j:.81,hs:'taper',hv:1.2,nw:1.15,lp:1.15,sm:.2},
  "Jarvis Hooters":{w:1.04,h:1.02,j:.94,hs:'short',hv:.9,ec:'#5b4630',sm:.5,bt:1.1},
  "Charles Beckham":{w:.93,h:1.06,j:.82,hs:'crop',hv:.9,ec:'#5f8aa8',sm:.5,bt:.85},
  "Ham Leaver":{w:.96,h:1.03,j:.84,hs:'mullet',hv:1,bd:.35,ec:'#6b5a3a',sm:.3},
  "Marshawn Redd":{w:.93,h:1.02,j:.81,hs:'twists',hv:.9,bd:.5,nw:1.15,lp:1.15,sm:.3,mus:.92},
  "Juan MaDeer":{w:.98,h:1.03,j:.87,hs:'swept',hv:1,ec:'#5f8aa8',sm:.6}
 };
 window.F65=F;
 const CAR=k=>{const o={},X={w:[1,1.5],h:[1,1.5],j:[.86,1.5],es:[1,1.5],eh:[.97,1.3],nw:[1.08,1.5],nl:[1,1.5],lp:[1.05,1.4],mw:[1,1.3]};for(const q in X)if(k[q]!=null)o[q]=X[q][0]+(k[q]-X[q][0])*X[q][1];return o};
 // your own face (look menu): each choice is 0 = leave it alone, so old careers look the same until you pick something
 const CFO={s:['Face shape',['Default','Slim','Round','Square jaw','Wide','Long'],[,{w:.93,j:.78,h:1.02},{w:1.03,j:.9,h:.96},{w:1.03,j:1,h:1},{w:1.08,j:.92,h:.99},{w:.95,j:.84,h:1.08}]],
  e:['Eye color',['Default','Dark brown','Brown','Hazel','Green','Blue','Gray'],[,{ec:'#2e190d'},{ec:'#5b3418'},{ec:'#8a6a2e'},{ec:'#5f8f4e'},{ec:'#4286c8'},{ec:'#7d8b97'}]],
  b:['Eyebrows',['Default','Thin','Thick','Angled','Raised'],[,{bt:.75,ba:0},{bt:1.35,ba:.05},{bt:1.15,ba:.7},{bt:1,ba:-.5}]],
  n:['Nose',['Default','Small','Wide','Long','Big'],[,{nw:.82,nl:.85},{nw:1.28,nl:1},{nw:.95,nl:1.28},{nw:1.28,nl:1.25}]],
  x:['Expression',['Default','Serious','Slight smile','Big smile','Mean mug'],[,{sm:.02},{sm:.5},{sm:1},{sm:0,ba:.8}]],
  l:['Beard size',['Default','Short','Medium','Long'],[,{bl:.05},{bl:.45},{bl:1}]]};window.CF65=CFO;
 const CUF=A=>{const c=A&&A.cf,o={};if(c)for(const k in CFO)if(c[k]&&CFO[k][2][c[k]])Object.assign(o,CFO[k][2][c[k]]);return o};
 window.cfH=a=>{const c=a&&a.cf||{};return Object.keys(CFO).map(k=>'<label>'+CFO[k][0]+'<select id=cf_'+k+' onchange=jr()>'+CFO[k][1].map((n,i)=>'<option value='+i+((c[k]||0)==i?' selected':'')+'>'+n+'</option>').join('')+'</select></label>').join('')};
 const face=(n,A)=>{const k=n&&F[n],r=rnd(hsh(n||[A.sk,A.hr,A.hcl,A.fh].join())),v=(c,s)=>c+(r()+r()-1)*s,sq=col(typeof skOf==='function'?(A._c!=null?A._c:skOf(A)):0xc68642),dk=sq[0]*.3+sq[1]*.59+sq[2]*.11<.5,mid=sq[0]*.3+sq[1]*.59+sq[2]*.11<.6;return Object.assign({},D,{w:v(1,.06),h:v(1,.05),j:v(.84,.1),es:v(1,.1),ex:v(1,.08),et:v(0,.06),bt:v(1.05,.3),ba:v(0,.2),nw:v(dk?1.1:.94,.14),nl:v(1,.15),eh:v(.95,.12),mw:v(1,.14),lp:v(dk?1.15:.86,.16),sm:r()*.6,hv:v(.95,.25),hl:v(0,.015),bl:r()*.45,bd:v(.8,.25),mus:v(1,.1),leg:v(1,.07),nk:v(1,.1),ec:r()<.45||mid?'#4a2c17':['#4f8fc4','#6c8fa8','#7d9a63','#7a5230'][r()*4|0]},k||{},k?CAR(k):{},CUF(A))};
 const HY=2.365,HW=.535,HH=.63,HD=.53;
 // ---- painted face ----
 const TC={},TK=[];
 const faceTex=(f,A,sk,key,N,eb,hc)=>{const kk=key+N+eb;if(TC[kk])return TC[kk];const cv=document.createElement('canvas');cv.width=cv.height=N;const t=cv.getContext('2d'),S=N/.6,X=x=>N/2+x*S,Y=y=>N/2-y*S,lum=sk[0]*.3+sk[1]*.59+sk[2]*.11,dk=lum<.45;
  t.fillStyle=css(sk,.03);t.fillRect(0,0,N,N);
  const rr=(x,y,w,h,r)=>{t.beginPath();const x0=X(x-w/2),y0=Y(y+h/2),W=w*S,H=h*S,q=Math.min(r*S,W/2,H/2);t.moveTo(x0+q,y0);t.arcTo(x0+W,y0,x0+W,y0+H,q);t.arcTo(x0+W,y0+H,x0,y0+H,q);t.arcTo(x0,y0+H,x0,y0,q);t.arcTo(x0,y0,x0+W,y0,q);t.closePath()};
  const dr=shade(sk,.72),rd=blend(sk,dk?[.55,.2,.14]:[.93,.42,.36],.45);
  const BO=!window.F27R;
  if(BO)[-1,1].forEach(s=>{if(!dk){t.fillStyle=css(rd,.3);rr(s*.158,-.092,.07,.036,.014);t.fill()}
   const ex=s*.125*f.ex,ey=.004,w=.122*f.es,h=.104*f.es*f.eh,iw=.066*f.es,lid=.02+.03*cl(1-f.eh,0,.3);
   t.save();t.translate(X(ex),Y(ey));t.rotate(-s*f.et);t.translate(-X(ex),-Y(ey));
   t.fillStyle='#ffffff';rr(ex,ey,w,h,.018);t.fill();t.save();rr(ex,ey,w,h,.018);t.clip();
   const ix=ex-s*.012;t.fillStyle=css(shade(f.ec,.62));t.fillRect(X(ix-iw/2),Y(ey+h/2),iw*S,h*S);t.fillStyle=css(shade(f.ec,1.25));t.fillRect(X(ix-iw/2),Y(ey-h*.08),iw*S,h*.42*S);
   t.fillStyle='#0d0a09';t.fillRect(X(ix-iw*.29),Y(ey+h*.3),iw*.58*S,h*.56*S);t.fillStyle='#fff';t.fillRect(X(ix-iw*.4),Y(ey+h*.34),.022*S,.022*S);
   t.fillStyle=css(shade(sk,.5));t.fillRect(X(ex-w),Y(ey+h/2),w*2*S,lid*S);t.restore();
   if(f.fem){t.fillStyle='#120c0a';rr(ex+s*w*.56,ey+h*.34,.03,.016,.004);t.fill()}t.restore();
   if(eb){t.fillStyle='rgba(14,14,16,.95)';rr(s*.14,-.092,.115,.032,.006);t.fill()}});
  else [-1,1].forEach(s=>{t.fillStyle=css(rd,dk?.16:.22);rr(s*.175,-.095,.09,.05,.02);t.fill();
   const ex=s*.121*f.ex,ey=.004,w=.112*f.es,h=.082*f.es*f.eh;
   t.fillStyle=css(dr,.3);rr(ex,ey-.006,w+.012,h+.016,.03);t.fill();                                  // socket
   t.fillStyle='#fbfaf7';rr(ex,ey,w,h,.026);t.fill();t.save();rr(ex,ey,w,h,.026);t.clip();
   const ix=ex-s*.008,iw=.066*f.es,ih=.078*f.es,g=t.createLinearGradient(0,Y(ey+ih/2),0,Y(ey-ih/2));g.addColorStop(0,css(shade(f.ec,.5)));g.addColorStop(1,css(shade(f.ec,1.35)));t.fillStyle=g;rr(ix,ey-.004,iw,ih,.024);t.fill();
   t.fillStyle='#0b0908';rr(ix,ey-.002,iw*.5,ih*.56,.014);t.fill();t.fillStyle='rgba(20,12,8,.28)';t.fillRect(X(ex-w),Y(ey+h/2),w*2*S,h*.24*S);t.fillStyle='#fff';rr(ix-.014,ey+.02*f.es,.02,.022,.006);t.fill();t.fillStyle='rgba(255,255,255,.55)';rr(ix+.015,ey-.024*f.es,.012,.012,.004);t.fill();t.restore();
   if(f.fem){t.fillStyle='#120c0a';[[.072,.03,.5],[.066,.012,.15]].forEach(q=>{t.save();t.translate(X(ex+s*q[0]*f.es),Y(ey+q[1]));t.rotate(-s*q[2]);t.fillRect(-.018*S,-.005*S,.036*S,.011*S);t.restore()})}
   t.fillStyle=css(shade(sk,.3));t.save();t.translate(X(ex),Y(ey+h/2));t.rotate(-s*f.et);t.fillRect(-w*.53*S,-.009*S,w*1.06*S,.016*S);t.restore();
   if(eb){t.fillStyle='rgba(14,14,16,.9)';rr(s*.14,-.085,.11,.03,.008);t.fill()}});
  const P2=(pts,cl_)=>{t.beginPath();pts.forEach((p,i)=>{const x=X(p[0]),y=Y(p[1]);if(!i)t.moveTo(x,y);else if(p.length===4)t.quadraticCurveTo(x,y,X(p[2]),Y(p[3]));else t.lineTo(x,y)});if(cl_!==0)t.closePath()};
  const hcl=col(A.hcl||'#2b1b12'),fhc=f.bc?col(f.bc):shade(hcl,.95),bwc=css(blend(f.bw?col(f.bw):hcl,[.07,.05,.04],.35),.95);
  // eyebrows: thick toward the nose, thin at the end
  if(BO)[-1,1].forEach(s=>{const c=.127*f.ex,y=.088+.012*(f.es-1)*4,th=.03*cl(f.bt,.75,1.35),a=(f.ba+(f.sm>.6?0:.12))*.075;t.fillStyle=bwc;P2([[s*(c-.07),y-a-th*.5],[s*(c-.07),y-a+th*.5],[s*(c+.075),y+a*.6+th*.38],[s*(c+.075),y+a*.6-th*.38]]);t.fill()});
  else [-1,1].forEach(s=>{const c=.121*f.ex,y=.072+.012*f.es,th=.026*f.bt,a=f.ba*.05,x0=c-.066,x1=c+.07;t.fillStyle=bwc;P2([[s*x0,y-a*.9-th*.5],[s*(x0+.003),y-a*.9+th*.5],[s*(c+.02),y+.014+a*.5+th*.5,s*x1,y-.008+a],[s*(c+.02),y+.008+a*.5-th*.3,s*x0,y-a*.9-th*.5]]);t.fill()});
  // facial hair
  {const fh=A.fh||0,MY=-.19,m2=.17*f.mw/2,d=cl(f.bd,0,1),c=fh===1?blend(sk,fhc,.36):blend(sk,fhc,.4+.58*d),al=.55+.45*d;
   const mus=(w,ends)=>{t.fillStyle=css(c,al);const th=.016+.016*d;P2([[0,MY+.034],[-w*.5,MY+.036,-w,MY+(ends?-.004:.016)],[-w-.012,MY+(ends?-.004:.018)],[-w*.75,MY+.036+th*1.5,-.012,MY+.036+th],[0,MY+.03+th],[.012,MY+.036+th],[w*.75,MY+.036+th*1.5,w+.012,MY+(ends?-.004:.018)],[w,MY+(ends?-.004:.016)],[w*.5,MY+.036,0,MY+.034]]);t.fill()};
   const conn=()=>{t.strokeStyle=css(c,al);t.lineWidth=(.012+.008*d)*S;[-1,1].forEach(s=>{P2([[s*(m2+.01),MY],[s*(m2+.016),MY-.045,s*.055,MY-.078]],0);t.stroke()})};
   const chin=w=>{t.fillStyle=css(c,al);P2([[-w,MY-.072],[0,MY-.05,w,MY-.072],[w*1.02,MY-.14],[0,MY-.16,-w*1.02,MY-.14]]);t.fill();rr(0,MY-.043,.035,.022,.008);t.fill()};
   if(fh===2)mus(m2+.006,0);else if(fh===4)chin(.05);else if(fh===5){mus(m2+.006,d>.6?1:0);if(d>.6)conn();chin(.07)}
   else if(fh===3||fh===1){const st=fh===1||d<.5,yc=-.085-f.cy;   // the shell behind is beard colored all over: paint the skin back in above the cheek line and around the mouth
    t.save();t.filter='none';t.fillStyle=css(sk);if(f.cs){P2([[-.23,yc+.04],[-.23,yc-.01],[-.165,yc-.012,-.13,MY-.055],[-.085,MY-.098,0,MY-.094],[.085,MY-.098,.13,MY-.055],[.165,yc-.012,.23,yc-.01],[.23,yc+.04]]);t.fill();t.restore();const al2=.62;t.fillStyle=css(c,al2);P2([[0,MY+.036],[-m2*.9,MY+.034,-m2-.004,MY+.006],[-m2*.7,MY+.05,-.01,MY+.05],[0,MY+.045],[.01,MY+.05],[m2*.7,MY+.05,m2+.004,MY+.006],[m2*.9,MY+.034,0,MY+.036]]);t.fill()}else{P2([[-.212,yc+.03],[-.212,yc-.004],[-.15,yc-.012,-.118,yc-.055],[-.105,MY+.045,-m2-.02,MY+.03],[-m2-.012,MY+.01,-m2-.006,MY-.01],[-m2*.9,MY-.05,-.035,MY-.055],[0,MY-.046,.035,MY-.055],[m2*.9,MY-.05,m2+.006,MY-.01],[m2+.012,MY+.01,m2+.02,MY+.03],[.105,MY+.045,.118,yc-.055],[.15,yc-.012,.212,yc-.004],[.212,yc+.03]]);t.fill();t.restore();
    mus(m2+.014,1);if(d>.3&&fh===3){t.fillStyle=css(f._bc);rr(0,MY-.053,.032,.026,.008);t.fill()}}}}
  const my=-.19,mw=.17*f.mw,lc=f.lc?col(f.lc):dk?blend(sk,[.5,.2,.18],.5):blend(sk,[.82,.36,.34],.6),b=f.sm*.022;t.lineCap='round';t.lineJoin='round';
  const arc=(y,lw,c,ww)=>{t.strokeStyle=css(c);t.lineWidth=lw*S;t.beginPath();t.moveTo(X(-mw/2*ww),Y(y+b));t.quadraticCurveTo(X(0),Y(y-b),X(mw/2*ww),Y(y+b));t.stroke()};if(BO){if(f.sm>.68){const g=mw*.47,u=my+.007,d=.036+.012*f.sm;t.fillStyle=css(shade(lc,dk?.9:.8));P2([[-g-.01,u+.014],[g+.01,u+.014],[g+.004,my-d*.4,0,my-d-.012],[-g-.004,my-d*.4,-g-.01,u+.014]]);t.fill();t.fillStyle='#3a1512';P2([[-g,u+.004],[g,u+.004],[g-.012,my-d*.35,0,my-d+.006],[-g+.012,my-d*.35,-g,u+.004]]);t.fill();t.save();t.clip();t.fillStyle='#fdfcf8';t.fillRect(X(-g),Y(u+.004),g*2*S,(d*.62)*S);t.restore()}
   else{arc(my-.016*f.lp,.02*f.lp,lc,.62);arc(my,.0145,shade(lc,.36),.98)}}
  else{arc(my-.011*f.lp,.02*f.lp,lc,.8);arc(my+.008*f.lp,.014*f.lp,shade(lc,.85),.8);arc(my,.0085,shade(lc,.33),1.02)}
  const T=new T3.CanvasTexture(cv);T.anisotropy=4;TK.push(kk);if(TK.length>260){const o=TK.shift();try{TC[o].dispose()}catch(e){}delete TC[o]}return TC[kk]=T};
 const plane=(w,h,T)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshLambertMaterial({map:T,transparent:true,alphaTest:.06,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.k27=1;return m};
 // ---- hair ----
 const HSTY={1:'short',2:'afro',3:'mohawk',4:'long',5:'swept',6:'locs',7:'locs',8:'waves',9:'taper',10:'curls',11:'corn',12:'hightop',13:'bun',14:'mullet',15:'twists',16:'buzz2',17:'crew',18:'ivy',19:'caesar',20:'frcrop',21:'tfade',22:'lfade',23:'hfade',24:'bfade',25:'flat',26:'spart',27:'mpart',28:'combo',29:'slick',30:'pomp',31:'quiff',32:'under',33:'faux',34:'frohawk',35:'mini',36:'bigafro',37:'sdread',38:'htdread',39:'locbun',40:'ltwist',41:'box',42:'pony',43:'knot',44:'flow',45:'surf',46:'bowl',47:'spiky',48:'cmullet',49:'balding'};window.HSN65=HSTY;
 const hair=(P,f,A,hi,hel,key)=>{const H=A.hr,LK=window.LOOKT;if(!H&&f.hs!=='shaved')return;const nat=c=>{c=col(c);const l=c[0]*.3+c[1]*.59+c[2]*.11;return c.map((v,i)=>mix(v,l,.18)*(l>.2?.9:1))},hc=nat(A.hcl||'#2b1b12'),h2=f.hd?nat(f.hd):null,R=rnd(hsh(key+'h')),st=!H?'shaved':f.hs&&(!LK||!LK[f.nm]||LK[f.nm][1]===H)?f.hs:H===4&&f.hs==='long'?'long':HSTY[H]||'short';
  const W=HW*f.w,hh=HH*f.h,top=HY+hh/2,hw=W/2,hd=HD/2,T=k=>shade(hc,k*(.96+R()*.08)),V=f.hv,hlY=HY+.185+f.hl,sk=f._sk,kk=hi?2:1;
  if(hel){if(st==='locs'||st==='long')locs(.1);else if(st==='mullet'||st==='cmullet'||st==='flow'||st==='surf')B(P,0,HY-.24,hd+.03,W*.8,.2,.08,T(.95),{r:.03});else if(st==='ltwist'||st==='box')locs(.1);return}
  // painted-on base: same rounded shape as the skull, so a fade never looks like a lid. e how far out, lo bottom of the sides, fd how faded
  const base=(e,lo,fd,c)=>{c=c||hc;B(P,0,(hlY+top+e)/2,0,W+e*2,top+e-hlY,HD+e*2,c,{r:.06,g:.04,k:hi?4:2,flat:-1});
   const z0=-hd+.15,sd=(y0,y1,c0,c1)=>{const d=hd+e-z0;B(P,0,(y0+y1)/2,z0+d/2,W+e*2,y1-y0,d,c0,{r:.06,ct:c1,g:0,k:hi?4:2,no:(a,s)=>a===1||(a===2&&s<0),flat:0})};
   const m=blend(c,sk,fd*.5);B(P,0,(lo+hlY)/2+.02,(z0+hd+e)/2,W+e*1.7,hlY-lo+.06,hd+e-z0,blend(c,sk,Math.min(.92,fd)),{r:.03,ct:m,g:0,k:hi?3:1});
   [-1,1].forEach(q=>B(P,q*(hw+e*.5-.007),HY+.06,z0-.025,.012+e,.17,.06,blend(c,sk,Math.min(.9,fd+.1)),{r:.007,ct:m,g:0}))};
  // soft tiles on top, overlapping, rounded off toward the edges so the outline is a shape, not a brick row
  const tiles=(nx,nz,fn,o)=>{o=o||{};const w=(W+(o.w||.01))/nx,d=(HD+(o.d||.02))/nz;for(let i=0;i<nx;i++)for(let k=0;k<nz;k++){const u=nx>1?i/(nx-1)*2-1:0,v=nz>1?k/(nz-1)*2-1:0,q=fn(u,v,i,k)*(1-.3*u*u-.12*v*v);if(!q||q<=0)continue;const c=h2&&R()<(.35+.35*(v<0))?blend(h2,hc,R()*.3):T(1.04-.05*Math.abs(u));B(P,u*(W+(o.w||.01)-w)/2+(o.sx?o.sx(u,v):0),top+q/2-.02,v*(HD+(o.d||.02)-d)/2+(o.sz?o.sz(u,v):0),w*1.14,q+.04,d*1.16,c,{r:.02,k:kk,g:.06,rot:o.rot?o.rot(u,v):null})}};
  // a fringe: thin overlapping strands over the hairline
  const fringe=(n,len,th,o)=>{o=o||{};const w=(W+.012)/n;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,l=len*(.85+R()*.3)*(1-(o.arc||0)*(1-u*u));B(P,u*(W+.012-w)/2+(o.dx||0),top+.012-l/2,-hd-.008-R()*.006,w*1.18,l,th,h2&&R()<.5?blend(h2,hc,.2):T(1.03),{r:.014,k:kk,g:.04,rot:[o.lean||0,0,(o.tilt||0)+(R()-.5)*.08]})}};
  const sides=(y,t,c)=>{[-1,1].forEach(q=>B(P,q*(hw+t*.35),(y+top)/2,.045,t,top-y,HD-.1,c||T(.96),{r:.02,g:.08,k:kk}));B(P,0,(y-.05+top)/2,hd+t*.35,W-.01,top-y+.05,t,c||T(.92),{r:.02,g:.08,k:kk})};
  function locs(yt){const ln=f.ln||.3,n=hi?7:5,w=(HD+.02)/n;const one=(x,z,l)=>{const a=R()*.05;let y=HY+(yt==null?.2:yt);const c=T(1);const seg=hi?3:2;for(let q=0;q<seg;q++){const L=(y-(HY-.06)+l)/(seg-q)*1;B(P,x+(R()-.5)*.012,y-L/2,z+(R()-.5)*.01,w*(.88-.08*q),L+.014,w*(.88-.08*q),h2&&q?blend(shade(c,1),h2,q/(seg-1)):shade(c,1-.05*q),{r:.02,k:kk});y-=L;if(y<HY-l-.05)break}};
   [-1,1].forEach(s=>{for(let i=1;i<n;i++)one(s*(hw+.035),-hd-.01+w*(i+.5),ln*(.75+R()*.35)+(i<2?-.1:0))});for(let i=0;i<n+1;i++)one(-hw+(W)/(n)*i,hd+.03,ln*(.9+R()*.3))}
  const rope=(Q,w,c0,nt)=>{if(P.lo>=.3&&Q.length>3)Q=[Q[0],Q[Q.length>4?2:1],Q[Q.length-1]];for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d)||.001,u=i/(Q.length-1),q=w*(1-.16*u),tp=h2&&!nt&&Q.length>3?cl((i-2)/(Q.length-3),0,1):0;B(P,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,q,L+w*.34,q,tp>0?blend(c0,shade(h2,.92+R()*.16),tp>.9?1:.55):shade(c0,1.05-.09*u),{r:q*.34,k:hi?2:1,g:0,rot:[Math.atan2(d[2],d[1]),0,-Math.asin(cl(d[0]/L,-1,1))]})}};
  const comb=(o)=>{const n=hi?8:5,w=W/n*1.22;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.03)-(o.pt!=null?0:(o.sw||0)*.45),e=1-.55*u*u,h=(o.h+o.j*(R()-.5))*V*e,sx=o.sw||0,pt=o.pt!=null&&Math.abs(u-o.pt)<1/n?.35:1,dx=o.pt!=null?(u<o.pt?-1:1)*Math.abs(sx):sx;
    const Q=[[x*.94,top-.05,hd+.012],[x,top+.012+h*.35*pt,hd-.07],[x+dx*.3,top+.014+h*.75*pt,0],[x+dx*.8,top+h*pt,-hd+.09]];
    if(o.up)Q.push([x+dx,top+h*.6*pt-.03,-hd-.01],[x+dx*.55,hlY+.045+R()*.012,-hd-.016]);else Q.push([x+dx,top+h*.35-.012,-hd-.01],[x+dx*1.25,hlY+.03-(o.f||0)*(.55+R()*.75),-hd-.026]);
    if(o.wv)for(let k=1;k<Q.length;k++){Q[k][0]=cl(Q[k][0]+(k%2?1:-1)*o.wv*(.4+R()*.8),-hw,hw);Q[k][1]+=(R()-.35)*o.wv*.8}
    rope(Q,w*(.94+R()*.12)*(o.wv?1.06+R()*.1:1),T(.95+R()*.14))}};
  const sheet=()=>{const ln=f.ln==null?.42:f.ln,n=hi?8:5,w=(HD+.02)/n*1.3,end=HY-.06-ln,y0=top+.008;
   [-1,1].forEach(q=>{for(let i=hi?2:1;i<n;i++){const z=-hd+(HD)*(i+.5)/n,l=end+R()*.05+(i<4?.05:0),x=hw+.022;rope([[q*.015,y0+.014,z*.92],[q*(hw-.07),y0+.014,z],[q*x,top-.08,z],[q*(x+.012),HY+.08+(R()-.5)*.16,z+.006],[q*(x+.02+R()*.01),HY-.14+(R()-.5)*.14,z+(R()-.5)*.02],[q*(x+.012),l,z+(R()-.5)*.03]],w,T(.96+R()*.12))}});
   for(let i=0;i<n;i++){const x=-hw+W*(i+.5)/n,l=end-.02+R()*.05;rope([[x*.9,y0+.012,hd-.07],[x,top-.08,hd+.018],[x,HY,hd+.03],[x,l,hd+.03]],W/n*1.25,T(.9+R()*.12))}
   if(f.hat)return;const m=hi?8:5;for(let i=0;i<m;i++){const u=(i+.5)/m*2-1,x=u*(hw-.03);rope([[x*.9+(u<0?-.01:.01),y0+.016,.06],[x*.98,y0+.045*V,-hd+.07],[x*.98,top-.02,-hd-.01],[x*.96,hlY+.08,-hd-.016]],W/m*1.2,T(.98+R()*.12),1)}};
  const FAR=P.lo>=.3,puff=(ex,ey,cy,n,sz,y0,o)=>{o=o||{};if(FAR){n=Math.round(n*.45);sz*=1.45}const RX=hw+ex,RZ=hd+ex,RY=top+ey-cy,G5=2.399963;for(let i=0;i<n;i++){const t=1-(i+.5)/n*1.45,rr=Math.sqrt(Math.max(0,1-t*t)),a=i*G5,pw=.72,cx=Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),pw),sz_=Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),pw);
    const x=cx*rr*RX,y=cy+t*RY,z=sz_*rr*RZ+.01;if(y<y0)continue;if(z<-hd+.14&&y<Math.min(hlY+.09,top-.03))continue;if(z<-hd+.3&&y<hlY-.06)continue;const q=sz*(.86+R()*.3);B(P,x+(R()-.5)*.015,y+(R()-.5)*.015,z+(R()-.5)*.015,q,q*(o.tall||1),q,h2&&R()<.5?shade(h2,.94+R()*.12):T(.98+.08*t),{r:q*.32,k:kk,g:.05,rot:[R()*.9,R()*1.4,R()*.9]})}};
  const fr=(sz,rows,o)=>{if(f.hat||A.hb||FAR)return;o=o||{};const n=hi?8:5;for(let k=0;k<rows;k++)for(let i=0;i<n;i++){const x=(-1+2*(i+.5)/n)*(hw-.02)+(R()-.5)*.02,y=hlY+.035+k*(top-hlY)/rows+(R()-.5)*.02,q=sz*(.85+R()*.3);B(P,x,y,-hd-.004-R()*.014,q,q*(o.tall||1),q*.8,h2&&R()<.35?shade(h2,.94+R()*.12):T(1+.06*k),{r:q*.3,k:kk,g:.05,rot:[(R()-.5)*.5,R()*.8,(R()-.5)*.8]})}};
  const locs2=()=>{const ln=f.ln==null?.3:f.ln,n=hi?8:5,w=(HD+.04)/n*.86*cl(V,.85,1.15),y0=top+.02,end=HY-.06-ln,bg=f.bg||0,J=k=>(R()-.5)*k;
   [-1,1].forEach(s=>{for(let i=0;i<n;i++){const z=-hd+.005+(HD+.01)*(i+.5)/n,l=end+(R()*.13)*(ln>0?1:.5)+(i<1?.06:0),x=hw+(A.hb?.006:.03)+R()*.014,sp=.02+R()*.035;const Q=[[s*.02,y0+.012,z*.9],[s*(hw-.07),y0+.024,z],[s*x,top-.07,z+J(.02)]];if(l<top-.14){const m=(top-.07+l)/2;Q.push([s*(x+sp*.35),top-.07-(top-.07-l)*.33,z+J(.02)],[s*(x+sp*.7),top-.07-(top-.07-l)*.66,z+J(.03)],[s*(x+sp*(ln>.2?.6:1.2)),l,z+J(.04)])}rope(Q,w*(.92+R()*.2),T(1))}});
   for(let i=0;i<n;i++){const x=-hw+W*(i+.5)/n,l=end-.03+R()*.12;rope([[x*.8,y0+.012,.04],[x,y0+.02,hd-.06],[x,top-.08,hd+.03],[x+J(.02),top-.08-(top-.08-l)*.33,hd+.045],[x+J(.03),top-.08-(top-.08-l)*.66,hd+.05],[x*1.04+J(.03),l,hd+.045]],w*(.95+R()*.15),T(.94))}
   if(f.hat)return;const m=hi?7:5;for(let i=0;i<m;i++){const u=(i+.5)/m*2-1,x=u*(hw-.01),q=bg*(Math.abs(u)>.35?1:.25)*(.7+R()*.5),l=hlY+.025-q;rope(A.hb?[[x*.55,y0+.02,-.02],[x*.92,y0+.022,-hd+.06],[x,top-.03,-hd+.012],[x,HY+.2,-hd+.02]]:[[x*.55,y0+.02,-.02],[x*.92,y0+.022,-hd+.05],[x,top-.045,-hd-.022],[x*1.03+J(.02),l,-hd-.034]],W/m*.84,T(1.04),1)}};
  const balls=(n,rows,sz,lift,o)=>{o=o||{};const w=(W+.02)/n;for(let L=0;L<rows;L++)for(let i=0;i<n;i++)for(let k=0;k<n;k++){const u=(i+.5)/n*2-1,v=(k+.5)/n*2-1;if(L&&Math.hypot(u,v)>1.05-.2*L)continue;const q=w*sz*(.85+R()*.35);B(P,u*(hw+.01-w*.1-(o.in||0))+(R()-.5)*.016,top+.012+lift*V*(1-.35*(u*u+v*v)/2)+L*.05*Math.min(V,1.15)+(R()-.5)*.016,v*(hd+.01-w*.1)+(R()-.5)*.016,q,q*(o.tall||1),q,h2&&R()<(L?.9:.55)?shade(h2,.94+R()*.12):T(1.03),{r:q*.3,k:kk,g:.06,rot:[(R()-.5)*.9,R()*1.2,(R()-.5)*.9]})}};
  const dome=(c,e,l)=>{B(P,0,top+e+l/2-.012,.005,W*.95,l+.03,HD*.95,c,{r:Math.min(.05,l*.9),tx:.84,tz:.84,g:.02,k:hi?4:1,flat:-1});B(P,0,top+e+l*1.35,.01,W*.72,l*.7,HD*.74,c,{r:l*.3,tx:.8,tz:.8,g:0,k:hi?3:1})};
  if(st==='shaved')base(.002,HY-.02,.96,blend(hc,sk,.93));else if(st==='waves')base(.004+.008*V,HY-.03,.3+.35*(1-V),blend(hc,sk,.08+.18*(1-V))),f.hat||dome(blend(hc,sk,.06+.16*(1-V)),.004+.008*V,.022+.035*V);
  else if(st==='buzz')base(.01+.006*V,HY-.05,.15);
  else if(st==='corn'){base(.004,HY-.06,.35,blend(hc,sk,.25));const n=hi?9:6;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.02),e=.02*(1-u*u),w=W/n*.74,Q=[[x*.94,hlY+.02,-hd-.006],[x*.97,top-.035,-hd+.004],[x,top+.012+e,-hd+.1],[x,top+.018+e,0],[x,top+.012+e,hd-.1],[x*.97,top-.06,hd+.014],[x*.9,HY+.02,hd+.02],[x*.78,HY-.16-.34*(f.ln||.1),hd+.045]];rope(Q,w,T(1.02),1)}[-1,1].forEach(q=>{for(let k=0;k<(hi?4:2);k++){const y=top-.06-k*.055;rope([[q*(hw-.012),y-.015,-hd+.1+k*.035],[q*(hw-.004),y,0],[q*(hw-.008),y-.02,hd-.05]],.036,T(.98),1)}})}
  else if(st==='short'){base(.012,HY-.06,.3);comb({h:.055,j:.03,sw:.014,f:-.03})}
  else if(st==='crop'){base(.01,HY-.05,.4);comb({h:.035,j:.015,sw:.008,f:-.045})}
  else if(st==='swept'){base(.012,HY-.07,.25);comb({h:.115,j:.03,sw:.055,up:1})}
  else if(st==='part'){base(.012,HY-.07,.2);comb({h:.1,j:.02,sw:.05,pt:-.45,up:1})}
  else if(st==='mullet'){base(.012,HY-.05,.2);comb({h:.07,j:.03,sw:.03,f:-.01});const n=hi?6:4;for(let i=0;i<n;i++){const x=(-.5+(i+.5)/n)*(W-.04);rope([[x,top-.1,hd+.016],[x,HY+.02,hd+.03],[x*1.02,HY-.18,hd+.045],[x*1.05,HY-.34-R()*.05,hd+.06]],W/n*1.15,T(.92+R()*.12))}}
  else if(st==='mohawk'){base(.006,HY-.04,.55);tiles(5,5,(u,v,i)=>i===2?(.16-.03*v+.02*R())*V:i===1||i===3?.02:0)}
  else if(st==='hightop'){base(.01,HY-.05,.5);B(P,0,top+.09*V,0,W*.98,.2*V+.03,HD*.98,T(1),{r:.045,tx:1.05,tz:1.04,g:.1,k:hi?3:2});}
  else if(st==='wavy'){base(.012,HY-.07,.25);comb({h:.085,j:.06,sw:.035,f:-.035+.1*Math.max(0,V-1),wv:.03})}
  else if(st==='taper'){base(.01,HY-.03,.5);fr(hi?.088:.14,2);puff(.004,.035+.055*V,top-.1,hi?120:44,hi?.088:.14,top-.06)}
  else if(st==='twists'){base(.01,HY-.03,.5);fr(hi?.075:.13,2,{tall:1.35});const n=hi?8:5,w=W/n*.72;for(let i=0;i<n;i++)for(let k=0;k<n;k++){const u=(i+.5)/n*2-1,v=(k+.5)/n*2-1;if(u*u+v*v>1.75)continue;const x=u*(hw-.03),z=v*(hd-.03),l=(.085+.05*R()+.035*(1-(u*u+v*v)/2))*V,a=u*.035+(R()-.5)*.07,b=v*.035+(R()-.5)*.07;rope([[x,top-.03,z],[x+a*.6,top+l*.55,z+b*.6],[x+a*1.5,top+l,z+b*1.5]],w*(.9+R()*.25),T(1),0);if(h2){const c=R()<.55?h2:hc;B(P,x+a*1.5,top+l,z+b*1.5,w,w*.9,w,shade(c,.95+R()*.1),{r:w*.3,k:kk,g:0})}}}
  else if(st==='loose'){base(.01,HY+.02,.55);puff(.03,.1+.06*V,top-.12,hi?190:60,hi?.082:.14,top-.1,{tall:1.15});
   if(!f.hat){const n=hi?9:5;for(let k=0;k<(hi?3:2);k++)for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,q=(hi?.085:.14)*(.85+R()*.35);B(P,u*(hw+.005)+(R()-.5)*.03,hlY+.05+k*.085-.03*R(),-hd-.012-k*.012-R()*.03,q,q*1.1,q,R()<.4&&h2?shade(h2,.92+R()*.12):T(1),{r:q*.32,k:kk,g:.05,rot:[R()*.8,R(),(R()-.5)*1.1]})}
    for(let i=0;i<(hi?16:5);i++){const a=R()*6.28,r=R(),x=Math.cos(a)*r*hw,z=Math.sin(a)*r*hd-.04,y=top+.1+.06*V-.05*r*r;rope([[x,y-.06,z],[x+.02,y,z-.01],[x+.045,y+.028,z-.02],[x+.06,y+.01,z-.02]],.034,h2?shade(h2,1):T(1.1),1)}}
   for(let i=0;i<(hi?8:4);i++)for(let k=0;k<(hi?5:3);k++){const x=(-1+2*(i+.5)/(hi?8:4))*(hw-.02),y=top-.05-k*(hi?.1:.16);const q=(hi?.075:.12)*(.9+R()*.3);B(P,x+(R()-.5)*.02,y,hd+.03+R()*.03,q,q*1.15,q,R()<.4&&h2?shade(h2,.85):T(.98),{r:q*.3,k:kk,g:.05,rot:[R(),R(),R()]})}}
  else if(st==='curls'){base(.012,HY-.05,.15);fr(hi?.095:.15,2);puff(.02+.018*V,.055+.05*V,top-.1,hi?110:42,hi?.1:.165,HY+.04)}
  else if(st==='afro'){base(.012,HY-.06,0);puff(.02+.06*V,.03+.13*V,HY+.2,hi?150:54,hi?.118:.21,HY-.04)}
  else if(st==='locs'){base(.008,HY-.05,0);locs2()}
  else if(st==='bun'){base(.01,HY-.05,.3);const n=hi?8:5;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.03);rope([[x,hlY+.04,-hd-.014],[x*.97,top+.008,-hd+.04],[x*.6,top+.025,0],[x*.25,top+.05,hd-.16]],W/n*1.1,T(.97+R()*.1),1)}for(let i=0;i<(hi?12:6);i++){const a=i*2.4,r=.05+.035*(i%3),t=.1+R()*.14*V;rope([[0,top+.05,hd-.15],[Math.cos(a)*r,top+.05+t*.7,hd-.15+Math.sin(a)*r],[Math.cos(a)*(r+.06),top+.04+t,hd-.15+Math.sin(a)*(r+.06)]],.07,T(1),1)}}
  else if(st==='long'){base(.006,HY-.02,0);sheet()}
  // ---- '27 barbershop (Tyler: 40-50 real styles): every one is a cut people ask for by name
  else if(st==='buzz2')base(.008,HY-.05,.2,blend(hc,sk,.22));
  else if(st==='crew'){base(.01,HY-.05,.5);comb({h:.045,j:.02,sw:.006,f:.02})}
  else if(st==='ivy'){base(.01,HY-.05,.4);comb({h:.075,j:.02,sw:.05,pt:-.4,f:.02})}
  else if(st==='caesar'){base(.01,HY-.05,.35);comb({h:.03,j:.01,sw:0,f:-.03});fringe(hi?10:6,.1,.03)}
  else if(st==='frcrop'){base(.008,HY-.03,.75);comb({h:.065,j:.035,sw:.01,f:-.03});fringe(hi?9:6,.14,.035,{tilt:.06})}
  else if(st==='tfade'){base(.012,HY-.03,.55);dome(T(1),.012,.05);}
  else if(st==='lfade'){base(.01,HY-.04,.7);comb({h:.065,j:.03,sw:.03,f:.01})}
  else if(st==='hfade'){base(.004,HY-.02,.88,blend(hc,sk,.35));fr(hi?.085:.14,2);puff(.0,.05+.06*V,top-.06,hi?100:40,hi?.088:.14,top-.05)}
  else if(st==='bfade'){base(.002,HY-.02,.97,blend(hc,sk,.3));dome(blend(hc,sk,.04),.004,.045+.02*V)}
  else if(st==='flat'){base(.008,HY-.04,.7);B(P,0,top+.055*V,0,W*.99,.12*V+.04,HD*.99,T(1),{r:.022,tx:1.01,tz:1.01,g:.08,k:hi?3:2})}
  else if(st==='spart'){base(.012,HY-.06,.25);comb({h:.085,j:.015,sw:.06,pt:.45,f:-.01});}
  else if(st==='mpart'){base(.012,HY-.07,.15);comb({h:.08,j:.02,sw:.05,pt:0});[-1,1].forEach(q=>{for(let i=0;i<(hi?4:2);i++){const x=q*(.05+i*(hi?.055:.11));rope([[x*.5,top+.05,-hd+.07],[x+q*.03,top+.02,-hd-.012],[x+q*.075,hlY+.03,-hd-.03],[Math.sign(x)*Math.min(hw+.01,Math.abs(x)+.13),hlY-.07-i*.012,-hd-.018]],hi?.072:.12,T(.97+R()*.12),1)}})}
  else if(st==='combo'){base(.008,HY-.04,.6);comb({h:.11,j:.015,sw:.1,up:1});}
  else if(st==='slick'){base(.01,HY-.06,.2);const n=hi?9:5;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.02);rope([[x,hlY+.05,-hd-.012],[x,top+.03*(1-u*u),-hd+.03],[x*.98,top+.045*(1-.5*u*u),-.02],[x*.96,top+.015,hd-.06],[x*.94,top-.12,hd+.018],[x*.9,HY-.02,hd+.026]],W/n*1.2,T(.94+R()*.14),1)}}
  else if(st==='pomp'){base(.01,HY-.05,.45);comb({h:.1,j:.01,sw:0});const n=hi?7:5;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.04),e=1-.4*u*u;rope([[x*.95,hlY+.04,-hd-.014],[x,top+.05*e,-hd-.05],[x,top+.17*V*e,-hd-.02],[x*.97,top+.18*V*e,-hd+.1],[x*.95,top+.1*e,.06]],W/n*1.3,T(.96+R()*.12),1)}}
  else if(st==='quiff'){base(.01,HY-.05,.5);comb({h:.06,j:.03,sw:.02});const n=hi?8:5;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.04),e=(1-.45*u*u)*(.85+R()*.3);rope([[x*.95,hlY+.05,-hd-.01],[x+.01,top+.06*e,-hd-.015],[x+.04,top+.17*V*e,-hd+.02],[x+.07,top+.2*V*e,-hd+.09]],W/n*1.15,T(.95+R()*.15),1)}}
  else if(st==='under'){base(.002,HY-.03,.85,blend(hc,sk,.3));const n=hi?8:5;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.06),e=1-.3*u*u;rope([[x,hlY+.06,-hd-.01],[x+.02,top+.08*e*V,-hd+.03],[x+.04,top+.1*e*V,0],[x+.05,top+.05,hd-.06],[x+.05,top-.04,hd+.01]],W/n*1.1,T(.95+R()*.14),1)}}
  else if(st==='faux'){base(.008,HY-.04,.6);const n=hi?7:5;for(let k=0;k<n;k++)for(let i=-2;i<=2;i++){const z=-hd+.03+k*(HD-.08)/(n-1),x=i*.075,l=(.15-.045*Math.abs(i))*V*(.85+R()*.3)*(1-.35*k/n);rope([[x,top-.02,z],[x*.75,top+l*.6,z+.01],[x*.35,top+l,z+.02]],.085,T(.95+R()*.13),1)}}
  else if(st==='frohawk'){base(.003,HY-.03,.85,blend(hc,sk,.3));const n=hi?10:6,m=hi?4:3;for(let k=0;k<n;k++)for(let i=0;i<m;i++)for(let l=0;l<(FAR?1:3);l++){const t=k/(n-1),a=-.35+t*2.25,x=((i+.5)/m*2-1)*.14*(1-.18*l),ry=top-.02-HY+.06*l*V,y=t<.62?top+.02+l*.06*V:top+.02-(t-.62)*.95+l*.02,z=t<.62?-hd+.02+t/.62*(HD-.06):hd+.02+l*.05,q=hi?.1:.15;B(P,x+(R()-.5)*.02,y+(R()-.5)*.02,z+(R()-.5)*.02,q,q,q,h2&&l?shade(h2,1):T(1),{r:q*.32,k:kk,g:.05,rot:[R(),R(),R()]})}}
  else if(st==='mini'){base(.014,HY-.05,.15);puff(.012,.05+.03*V,HY+.24,hi?130:46,hi?.088:.17,HY+.02)}
  else if(st==='bigafro'){base(.012,HY-.06,0);puff(.11+.05*V,.17+.12*V,HY+.22,hi?190:62,hi?.15:.27,HY-.1)}
  else if(st==='sdread'||st==='htdread'){const ht=st==='htdread';base(.006,HY-.03,ht?.88:.3,ht?blend(hc,sk,.25):null);const n=hi?7:5;for(let i=0;i<n;i++)for(let k=0;k<n;k++){const u=(i+.5)/n*2-1,v=(k+.5)/n*2-1,x=u*(hw-.03),z=v*(hd-.03),l=(ht?.15:.1)*V*(.85+R()*.35),ou=ht?.035:.035,dr=ht?0:.06*Math.max(Math.abs(u),Math.abs(v));const a=u*ou+(R()-.5)*.05,b=v*ou+(R()-.5)*.05;rope([[x,top-.02,z],[x+a*.6,top+l*.7,z+b*.6],[x+a*1.4,top+l-dr*.4,z+b*1.4],ht?[x+a*1.7,top+l*1.22,z+b*1.7]:[x+a*2.2,top+l*.45-dr*1.5,z+b*2.2]],W/n*.66,T(1),0)}
   if(!ht){for(let i=0;i<n;i++){const u=(i+.5)/n*2-1;[-1,1].forEach(q=>rope([[q*(hw-.02),top-.02,u*(hd-.05)+.04],[q*(hw+.03),top-.07,u*(hd-.05)+.04],[q*(hw+.045),top-.2-R()*.06,u*(hd-.05)+.05]],W/n*.66,T(.98),0));rope([[u*(hw-.02),top-.02,hd-.02],[u*hw,top-.08,hd+.03],[u*hw,top-.24-R()*.05,hd+.04]],W/n*.66,T(.95),0)}}}
  else if(st==='locbun'){base(.008,HY-.05,.1);const n=hi?8:5;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.02);rope([[x,hlY+.03,-hd-.014],[x*.97,top,-hd+.03],[x*.65,top+.03,-.02],[x*.25,top+.07,hd-.14]],W/n*.95,T(1),1);[-1,1].forEach(q=>{const z=-hd+.1+(HD-.14)*(i+.5)/n;i%2||rope([[q*(hw+.01),HY+.04,z],[q*(hw+.012),top-.08,z],[q*(hw*.6),top+.02,mix(z,hd-.14,.5)],[q*.06,top+.06,hd-.14]],W/n*.95,T(.96),1)})}
   for(let i=0;i<(hi?11:6);i++){const a=i*2.4,r=.045+.02*(i%3),l=.15+R()*.1;rope([[0,top+.04,hd-.13],[Math.cos(a)*r,top+.16,hd-.13+Math.sin(a)*r],[Math.cos(a)*(r+.08),top+.13+l*.4,hd-.11+Math.sin(a)*(r+.08)],[Math.cos(a)*(r+.14),top+.1-l*.25,hd-.09+Math.sin(a)*(r+.14)]],.06,T(1),0)}B(P,0,top+.085,hd-.13,.15,.04,.15,[.1,.1,.11],{r:.015,g:0})}
  else if(st==='ltwist'){base(.008,HY-.05,0);const l=f.ln;f.ln=.16;locs2();f.ln=l}
  else if(st==='box'){base(.008,HY-.1,0);const n=hi?10:6,end=HY-.5,w=W/n*.82;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.02),z=-hd+.04+(HD-.03)*(i+.5)/n;rope([[x*.9,top+.016,-.02],[x,top+.01,hd-.06],[x,top-.1,hd+.026],[x,HY,hd+.034],[x*1.02,end-.04+R()*.05,hd+.04]],w,T(.97),1);rope([[x*.85,hlY+.05,-hd-.008],[x*.9,top+.012,-hd+.05],[x*.9,top+.024,0]],w,T(1.02),1);
    [-1,1].forEach(q=>{if(!i)return;rope([[q*.03,top+.016,z*.9],[q*(hw-.06),top+.014,z],[q*(hw+.018),top-.09,z],[q*(hw+.026),HY-.05,z],[q*(hw+.03),end+.03+R()*.05,z]],w,T(1),1);if(hi)B(P,q*(hw+.03),end+.06,z,w*1.25,.03,w*1.25,shade('#c9a227',1),{r:.008,g:0})})}}
  else if(st==='pony'){base(.01,HY-.06,.15);const n=hi?8:5;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.02);rope([[x,hlY+.04,-hd-.012],[x*.98,top+.012,-hd+.04],[x*.8,top+.026,.02],[x*.55,top-.03,hd+.02],[x*.12,HY+.18,hd+.045]],W/n*1.2,T(.94+R()*.13),1)}for(let i=0;i<(hi?7:4);i++){const a=(i/(hi?7:4)*2-1)*.06;rope([[0,HY+.18,hd+.03],[a*.8,HY+.16,hd+.12],[a*1.2,HY-.04,hd+.13],[a,HY-.28-R()*.05,hd+.1]],.075,T(.93+R()*.14),1)}B(P,0,HY+.18,hd+.075,.1,.1,.04,[.1,.1,.11],{r:.015,g:0})}
  else if(st==='knot'){base(.004,HY-.04,.8,blend(hc,sk,.3));const n=hi?8:5;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*(hw-.05);rope([[x,hlY+.05,-hd-.012],[x*.95,top+.02,-hd+.05],[x*.5,top+.04,.0],[x*.1,top+.06,.06]],W/n*1.1,T(.95+R()*.13),1);rope([[x,top-.05,hd+.008],[x*.9,top+.02,hd-.05],[x*.2,top+.05,.1]],W/n*1.1,T(.92+R()*.1),1)}B(P,0,top+.06,.07,.13,.03,.13,[.1,.1,.11],{r:.012,g:0});B(P,0,top+.135,.07,.17,.14,.17,T(1),{r:.055,g:.06,k:kk+1});if(hi)for(let i=0;i<5;i++){const a=i*1.257;rope([[Math.cos(a)*.07,top+.09,.07+Math.sin(a)*.07],[Math.cos(a+.5)*.09,top+.14,.07+Math.sin(a+.5)*.09],[Math.cos(a+1)*.05,top+.2,.07+Math.sin(a+1)*.05]],.05,T(.94+R()*.14),1)}}
  else if(st==='flow'||st==='surf'){const sf=st==='surf',end=sf?HY-.34:HY-.14;base(.012,HY-.07,0);comb({h:.09,j:.03,sw:.05,pt:sf?.1:-.3,up:sf?0:1});const n=hi?8:5,w=HD/n*1.25;[-1,1].forEach(q=>{for(let i=1;i<n;i++){const z=-hd+HD*(i+.5)/n,l=end+R()*.06+(i<3?.1:0);rope([[q*(hw-.06),top+.02,z],[q*(hw+.012),top-.08,z],[q*(hw+.022),HY+.08,z+.02+(R()-.5)*.03],[q*(hw+.012),HY-.06,z+.03+(R()-.5)*.03],[q*(hw+(sf?.04:.055)),l,z+.045]],w,h2&&R()<.5?shade(h2,1):T(.94+R()*.15),1)}});for(let i=0;i<n;i++){const x=-hw+W*(i+.5)/n;rope([[x*.9,top+.01,hd-.06],[x,top-.1,hd+.018],[x,HY+.02,hd+.03],[x*1.02,HY-.14,hd+.035],[x*1.08,end-.03+R()*.05,hd+.075]],W/n*1.25,T(.9+R()*.14),1)}}
  else if(st==='bowl'){base(.014,HY+.02,.3);const n=hi?10:6;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=u*hw,z=-hd+HD*(i+.5)/n;rope([[x*.4,top+.055,0],[x*.85,top+.045,-hd+.07],[x,top-.04,-hd-.02],[x,hlY+.0,-hd-.028]],W/n*1.25,T(.96+R()*.1),1);rope([[x*.4,top+.05,.05],[x*.85,top+.04,hd-.07],[x,top-.04,hd+.025],[x,HY+.1,hd+.03]],W/n*1.25,T(.92+R()*.1),1);[-1,1].forEach(q=>rope([[q*.1,top+.05,z*.5],[q*(hw-.06),top+.04,z],[q*(hw+.025),top-.05,z],[q*(hw+.03),hlY-.03,z]],W/n*1.25,T(.95+R()*.1),1))}}
  else if(st==='spiky'){base(.01,HY-.05,.35);const n=hi?7:5;for(let i=0;i<n;i++)for(let k=0;k<n;k++){const u=(i+.5)/n*2-1,v=(k+.5)/n*2-1,x=u*(hw-.03),z=v*(hd-.03),l=(.12+.07*R())*V*(1-.3*u*u)*(1-.2*v);B(P,x+u*.02,top+l/2-.02,z+v*.02-.01,W/n*.95,l+.04,W/n*.95,h2&&R()<.5?shade(h2,1):T(.93+R()*.16),{r:.012,tx:.3,tz:.3,g:.05,k:1,rot:[v*.35-.12+(R()-.5)*.2,0,-u*.4+(R()-.5)*.2]})}}
  else if(st==='cmullet'){base(.01,HY-.04,.6);fr(hi?.088:.14,2);puff(.008,.05+.05*V,top-.1,hi?120:44,hi?.09:.145,top-.07);const n=hi?7:4;for(let i=0;i<n;i++)for(let k=0;k<(hi?7:4);k++){const x=(-1+2*(i+.5)/n)*(hw-.02),y=top-.08-k*(hi?.095:.17),q=(hi?.095:.15)*(.85+R()*.3);B(P,x+(R()-.5)*.02,y,hd+.03+R()*.03+.006*k,q,q*1.1,q,h2&&R()<.35?shade(h2,1):T(.94+R()*.08),{r:q*.3,k:kk,g:.05,rot:[R(),R(),R()]})}}
  else if(st==='balding'){const c=blend(hc,sk,.3),y1=HY+.21,y0=HY-.07,z0=-hd+.2,e=.007;B(P,0,(y0+y1)/2,(z0+hd+e)/2,W+e*2,y1-y0,hd+e-z0,blend(c,sk,.55),{r:.05,ct:c,g:0,k:hi?4:2,flat:0});B(P,0,y1,(z0+hd+e)/2+.02,W+.02,.05,hd+e-z0-.02,blend(c,sk,.1),{r:.024,g:.05,k:kk})}
  if(A.hb){const c=col(A.hb),y=HY+.2,e=st==='locs'?.115:st==='long'?.1:.07;B(P,0,y,0,W+e,.07,HD+e,c,{r:.02})}};
 const beard=(P,f,A,hi)=>{const fh=A.fh||0;if(!fh)return 0;const hc=f.bc?col(f.bc):shade(A.hcl||'#2b1b12',.95),sk=f._sk,W=HW*f.w,hh=HH*f.h,jw=W*f.j,bot=HY-hh/2,d=cl(f.bd,0,1),c=blend(sk,hc,.4+.58*d);
  if(fh===2)return 0;if(fh===4||fh===5){if(f.bl>.12){const l=.1*f.bl;B(P,0,bot+.02-l/2,-HD/2+.018,.1,.05+l,.05,c,{r:.018,tx:1.2,k:hi?2:1,g:.06})}return 0}
  const st=fh===1,c2=f._bc=st?blend(sk,hc,.3):c,T=st?.002:.002+.016*f.bl,L=st?0:.13*f.bl,yc=HY-.085-f.cy,hj=HY-.07-bot,at=y=>mix(jw,W,cl((y-bot)/hj,0,1)),y0=bot-L-T,w0=at(bot)+T*2;
  B(P,0,(y0+yc)/2,-.04-T,w0,yc-y0,HD-.08+T*2,c2,{r:.058,flat:1,tx:(W+T*2)/w0,ct:st||d<.5?blend(c2,sk,.55):null,g:.06,k:hi?4:2});
  if(f.cy<.05)[-1,1].forEach(s=>B(P,s*(W/2-.004),HY-.03,-.085,.012+T*2,.13,.08,blend(c2,sk,st?.6:.1),{r:.005,ct:blend(c2,sk,st?.8:.35),g:0}));return 2*T};

 const FN=window.FN65=Symbol('fn'),CG={},lumC=c=>{c=col(c);return c[0]*.3+c[1]*.59+c[2]*.11};
 // the team this jersey belongs to (for the helmet logo): this game's teams first, then by colors
 const lgFor=j=>{try{if(!window.LG27)return null;let T=j.lt||null;const hx=c=>new T3.Color(c||'#fff').getHexString(),G_=typeof g!=='undefined'?g:null,me=typeof S!=='undefined'&&S?S:null;if(!T&&G_&&G_.mj===j&&G_.m)T=G_.m;if(!T&&G_&&G_.oj===j&&G_.o)T=G_.o;if(!T){const a=hx(j.c1),b=hx(j.c2),L_=me&&me.T||[];T=L_.find(t=>{const c=hx(t.c1),d=hx(t.c2);return a===c&&b===d||a===d&&b===c})||(a==='00338d'&&b==='c60c30'?{n:'Chills',c1:'#00338d',c2:'#c60c30'}:null)}return T?LG27(T,128):null}catch(e){return null}};
 // football helmet: rounded shell with a real face opening, center stripe, curved facemask, chin strap. a half width, b half depth, yb back bottom, yj jaw flap, yo brow, yt top
 const tube=(Q,P,w,c)=>{for(let i=0;i<P.length-1;i++){const [a,b]=[P[i],P[i+1]],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],h=Math.hypot(dx,dz),L=Math.hypot(h,dy);B(Q,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,w,L+w*.5,c,{r:w*.45,g:0,k:1,rot:[Math.atan2(-dy,dz),Math.asin(cl(dx/L,-1,1)),0]})}};
 const helmet=(Q,o)=>{const {a,b,zc,yb,yj,yo,yt,c,c2,c3,mk,hi}=o,E=.5,sg=v=>v<0?-1:1,pw=v=>sg(v)*Math.pow(Math.abs(v),E),pt=(t,s,y,k)=>[a*s*(k||1)*pw(Math.sin(t)),y,zc-b*s*(k||1)*pw(Math.cos(t))];
  const nb=hi?18:9,nf=hi?8:3,nu=hi?9:4,T0=.62,dome=t=>Math.pow(1-Math.pow(t,2.35),1/2.2);
  // columns: back part from one cheek round to the other, front part over the brow
  const th=(i,e)=>e+(2*PI-2*e)*i/nb,low=[[yo,1,T0],[mix(yo,yj,.3),1.012,T0+.13],[mix(yo,yj,.58),1.012,T0+.1],[mix(yo,yj,.84),.995,T0-.06],[yj,.94,T0-.02]];
  const lift=(t,y)=>{const k=cl((Math.abs(Math.abs(t-PI)-0)-1.15)/.75,0,1);return y<yb?mix(yb,y,k):y};
  const col3=(y)=>1-.13*cl((yt-y)/(yt-yj),0,1);
  const grid=(rows,flip,cc)=>{const m=rows[0].length,N=rows.map(r=>r.map(()=>[0,0,0])),q=(i,j,k,l,u,v)=>{const A=rows[i][j],B_=rows[k][l],C=rows[u][v],x=B_[0]-A[0],y=B_[1]-A[1],z=B_[2]-A[2],X=C[0]-A[0],Y=C[1]-A[1],Z=C[2]-A[2],n=[y*Z-z*Y,z*X-x*Z,x*Y-y*X];[[i,j],[k,l],[u,v]].forEach(([e,f])=>{for(let d=0;d<3;d++)N[e][f][d]+=n[d]})},F=[];
   for(let i=0;i<rows.length-1;i++)for(let j=0;j<m-1;j++){F.push(flip?[i,j,i,j+1,i+1,j]:[i,j,i+1,j,i,j+1],flip?[i,j+1,i+1,j+1,i+1,j]:[i,j+1,i+1,j,i+1,j+1])}
   F.forEach(f=>q(...f));if(Math.hypot(rows[0][0][0]-rows[0][m-1][0],rows[0][0][2]-rows[0][m-1][2])<1e-4)N.forEach(r=>{for(let d=0;d<3;d++)r[0][d]=r[m-1][d]=r[0][d]+r[m-1][d]});
   if(Q.rp)return;F.forEach(f=>{for(let e=0;e<6;e+=2){const P=rows[f[e]][f[e+1]],n=N[f[e]][f[e+1]],l=Math.hypot(...n)||1,u=col3(P[1]);Q.p.push(...P);Q.n.push(n[0]/l,n[1]/l,n[2]/l);Q.c.push(cc[0]*u,cc[1]*u,cc[2]*u)}})};
  const sideRow=([y,s,e],k)=>{const r=[];for(let i=0;i<=nb;i++){const t=th(i,e);r.push(pt(t,s,lift(t,y),k))}return r},L=low.map(r=>sideRow(r));grid(L,true,c);
  const up=[];for(let j=0;j<=nu;j++){const t=j/nu,tt=1-Math.pow(1-t,1.25),y=mix(yo,yt,tt),s=j===nu?.0001:dome(tt),r=[];for(let i=0;i<=nb;i++)r.push(pt(th(i,T0),s,y));for(let i=1;i<=nf;i++)r.push(pt(-T0+2*T0*i/nf,s,y));up.push(r)}grid(up,false,c);
  // rim: turns the edge inward so the shell looks thick
  const dk=c.map(v=>v*.42),In=low.map(r=>sideRow(r,.9));[0,nb].forEach(j=>grid([L.map(r=>r[j]),In.map(r=>r[j])],j===0,dk));grid([L[4],In[4]],true,dk);
  {const r=[],q=[];for(let i=0;i<=nf;i++){r.push(pt(T0-2*T0*i/nf,1,yo));q.push(pt(T0-2*T0*i/nf,.9,yo))}grid([r,q],false,dk)}
  // stripe from the brow over the top to the back: white edges, team color middle
  const W0=a*.2,lane=(x0,x1,up_,cc)=>{const r0=[],r1=[],put=(y,z,d)=>{const ny=cl((y-yo)/(yt-yo),0,1);y+=up_*ny;z+=d*up_*(1-ny*.7);r0.push([x0,y,z]);r1.push([x1,y,z])},Y=t=>1-Math.pow(1-t,1.25);
   for(let i=0;i<=nu;i++){const t=Y(i/nu);put(mix(yo,yt,t)+(i?0:.004),zc-b*(i===nu?0:dome(t)),i===nu?0:-1)}for(let i=nu-1;i>=0;i--){const t=Y(i/nu);put(mix(yo,yt,t),zc+b*dome(t),1)}put(mix(yo,yb,.75),zc+b*1.003,1);grid([r0,r1],true,cc)};
  if(c3)lane(-W0*1.0,W0*1.0,.006,c3);lane(-W0*(c3?.62:.8),W0*(c3?.62:.8),.01,c2);
  // team logo on both sides, bent to the shell
  if(o.lg&&!o.far){const t=new T3.CanvasTexture(o.lg),mt=new T3.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),p=[],uv=[],ix=[],R=a*(hi?.44:.47),yc=yo-.015,nn=hi?6:3;[-1,1].forEach(q=>{const k0=p.length/3;for(let i=0;i<=nn;i++)for(let k=0;k<=nn;k++){const u=k/nn,v=i/nn,y=yc+(v-.5)*2*R,z=zc+.045+(u-.5)*2*R,sc_=y>yo?dome((y-yo)/(yt-yo)):1.012,x=a*sc_*Math.pow(Math.max(0,1-Math.pow(Math.abs((z-zc)/(b*sc_)),4)),.25)+.012;p.push(q*x,y,z);uv.push(q>0?1-u:u,v)}for(let i=0;i<nn;i++)for(let k=0;k<nn;k++){const A=k0+i*(nn+1)+k,B_=A+1,C=A+nn+1,D=C+1;q>0?ix.push(A,C,B_,B_,C,D):ix.push(A,B_,C,B_,D,C)}});
   const gg=new T3.BufferGeometry();gg.setAttribute('position',new T3.Float32BufferAttribute(p,3));gg.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));gg.setIndex(ix);gg.userData.mg=1;const mm=new T3.Mesh(gg,o.lg._mt||(o.lg._mt=mt));mm.k27=1;mm.lg27=1;o.G.add(mm)}
  // vents and front bumper
  if(hi){[-1,1].forEach(q=>[.34,.6].forEach((t,i)=>B(Q,q*a*.42,mix(yo,yt,t),zc-b*dome(t)*(i?.9:.985),.085,.022,.03,[.06,.06,.07],{r:.008,g:0,rot:[i?.75:.3,q*-.18,0]})))}B(Q,0,yo+.03,zc-b-.004,a*.5,.05,.03,c3&&lumC(c3)<.3?c3:[.13,.13,.15],{r:.014,g:0});
  // tinted visor (some players)
  if(o.visor){const r=[],q=[],m=hi?8:4;for(let i=0;i<=m;i++){const t=T0+.06-2*(T0+.06)*i/m;r.push(pt(t,.985,yo-.005));q.push(pt(t,.975,mix(yo,yj,.43)))}grid([r,q],true,[.1,.13,.2]);}
  // ear hole and mask clips
  [-1,1].forEach(q=>{const x=q*(a*.992);if(hi){B(Q,x,mix(yo,yj,.72),zc-.06,.02,.07,.07,[.08,.08,.09],{r:.008,g:0});B(Q,q*(a*.93),yo-.035,zc-b*.63,.05,.05,.06,mk.map(v=>v*.8),{r:.014,g:0})}else B(Q,x,mix(yo,yj,.72),zc-.06,.02,.07,.07,[.08,.08,.09],{r:.006,g:0})});
  // facemask
  const zm=zc-b-.085,bar=(y,x1,w,dz)=>{const P=[],n=hi?8:4;for(let i=0;i<=n;i++){const u=-1+2*i/n;P.push([u*x1,y+u*u*.02,mix(zm+(dz||0),zc-b*.66,Math.pow(Math.abs(u),3))])}tube(Q,P,w,mk)},bw=hi?.03:.034;
  bar(mix(yo,yj,.56),a*.95,bw);bar(mix(yo,yj,.82),a*.94,bw);bar(yj-.03,a*.6,bw,.012);
  [-1,1].forEach(q=>tube(Q,[[q*a*.36,mix(yo,yj,.56)-.005,zm+.004],[q*a*.34,yj-.025,zm+.014]],bw*.95,mk));
  // chin strap
  const zk=zc-b+.012;B(Q,0,yj-.035,zk,.2,.075,.05,[.96,.96,.96],{r:.022,g:.04});[-1,1].forEach(q=>tube(Q,[[q*.09,yj-.03,zk],[q*a*.86,yj+.06,zc-b*.52]],.026,[.93,.93,.93]))};
 // o: {n name, hi, helmet, sleeve, glove, shoe, sock}
 window.blk27=function(j,s,ap,lb,o){return kept(['M',j.c1,j.c2,j.pc,j.d,j.tk,j.hc,j.hs,j.f,j.lt,j.nc,j.ss,j.aw,s,window.NORIG,JSON.stringify(ap||0),(o&&o.n)||(ap&&ap[FN])||'',lb?lb.num:'',JSON.stringify(o||0)].join('~'),()=>blk27_(j,s,ap,lb,o))};
 const blk27_=function(j,s,ap,lb,o){o=o||{};const G=new T3.Group(),A=ap||{sk:2,hr:1,fh:0,hcl:'#2b1b12'},hi=!!o.hi,lo=!hi&&!!o.lo,uni=o.civ?0:1,nm=o.n||A[FN],f=Object.assign(face(nm,A),{nm}),sk=col(A._c!=null?A._c:typeof skOf==='function'?skOf(A):0xc68642),key=[nm||'',A._c,A._s,A.sk,A.skx,A.hr,A.hcl,A.fh,A.hb,A.cf?JSON.stringify(A.cf):''].join('~'),hel=!!o.helmet,NP=()=>{const p=Part();p.k=hi?3:1;p.lo=o.far?(hel?.17:.34):lo?.095:0;return p};f._sk=sk;
  const c1=col(j.c1).map(v=>.035+v*.965),c2=col(j.c2||'#fff'),pc=col(j.pc||0xf3f2ef),mu=cl(f.mus,.85,1.25),lg=cl(f.leg,.9,1.12),black=[.09,.09,.1];
  const T=NP(),own=hi||(o.civ&&!o.far),TH=own?NP():T,TR=own?NP():T;
  // hips, belt, torso, pads, collar, neck
  B(T,0,1.055,0,.68,.17,.38,pc,{r:.05});B(T,0,1.148,0,.67,.05,.385,black,{r:.014,g:0});B(T,0,1.148,-.192,.08,.042,.02,[.78,.79,.81],{r:.008,g:0});
  B(T,0,1.5,0,.63,.68,.36,c1,{r:.05,tx:1.4,tz:1.16,g:.16});if(uni){B(T,0,1.84,0,1,.25,.46,c1,{r:.085,g:.05,tx:.9,tz:.9})}else B(T,0,1.835,0,1,.25,.45,c1,{r:.085,g:.06,tx:.94,tz:.94});
  if(j.tk)[-1,1].forEach(q=>B(T,q*.41,1.87,0,.19,.2,.455,sk,{r:.06,g:.04,rot:[0,0,-q*.1]}));else if(uni)[-1,1].forEach(q=>{B(T,q*.485,1.905,0,.46,.2,.53,c1,{r:.085,rot:[0,0,-q*.17],g:.1,tx:.9,tz:.9});B(T,q*.36,1.985,0,.06,.05,.36,c2,{r:.02,rot:[0,0,-q*.17],g:0})});else [-1,1].forEach(q=>B(T,q*.33,1.935,0,.3,.085,.4,shade(c1,1.06),{r:.036,rot:[0,0,-q*.16],g:0}));
  if(j.d>1)B(T,0,1.335,0,.716,.085,.39,c2,{r:.03,g:0});if(j.d==1&&uni)B(T,0,1.5,0,.648,.62,.15,c2,{r:.01,tx:1.37,g:.1});
  if(!uni){if(j.d==1){const a=.045;B(T,0,1.66,-.2,.3,.6,.03,[.96,.96,.95],{r:.01,g:0,tx:1.15,rot:[a,0,0]});B(T,0,1.68,-.22,.085,.5,.025,c2,{r:.01,g:.1,tx:.75,rot:[a,0,0]});B(T,0,1.915,-.236,.1,.07,.03,shade(c2,.9),{r:.012,g:0,rot:[a,0,0]});[-1,1].forEach(q=>B(T,q*.165,1.69,-.218,.085,.52,.03,shade(c1,lumC(c1)<.12?1.9:.82),{r:.012,g:0,rot:[a,0,q*-.16]}));[1.36,1.25].forEach(y=>B(T,0,y,-.2,.03,.03,.014,shade(c1,lumC(c1)<.12?2.6:.6),{r:.006,g:0}))}else B(T,0,1.5,-.196,.02,.5,.014,shade(c1,lumC(c1)<.12?1.6:.86),{r:.005,g:0,rot:[.045,0,0]});
   if(A.chn)[[.17,1.73],[.14,1.8]].forEach(([w,y])=>[-1,1].forEach(q=>{const h=1.95-y;B(T,q*w/2,(1.95+y)/2,-.245,.03,Math.hypot(w,h),.022,'#e6eaf0',{r:.008,g:0,rot:[0,0,-q*Math.atan2(w,h)]})}))}
  B(T,0,uni?1.985:1.965,0,.36,.05,.33,uni||j.d>1?c2:shade(c1,.9),{r:.02,g:0});if(uni&&!lo)[-1,1].forEach(q=>B(T,q*.065,1.925,-.222,.035,.15,.03,c2,{r:.01,g:0,rot:[-.1,0,-q*.75]}));B(T,0,2.03,.015,.25*f.nk,.16,.24*f.nk,shade(sk,.86),{r:.045});
  // head
  const W=HW*f.w,hh=HH*f.h;{const yj=HY-.07,yb=HY-hh/2,yt=hel?HY+.2:HY+hh/2;B(TH,0,(yj+yt)/2,0,W,yt-yj,HD,sk,{r:.06,g:0,flat:-1,k:hi?4:2});B(TH,0,(yj+yb)/2,-HD*.03,W*f.j,yj-yb,HD*.94,sk,{r:.06,flat:1,tx:1/f.j,tz:1/.94,oz:HD*.03,g:.07,k:hi?4:2})}
  if(!hel)[-1,1].forEach(q=>{B(TH,q*(W/2*mix(f.j,1,.5)+.014),HY-.015,.03,.05,.125,.085,sk,{r:.02});if(hi)B(TH,q*(W/2*mix(f.j,1,.5)+.036),HY-.012,.022,.012,.07,.04,shade(sk,.78),{r:.005})});
    if(window.F27R)B(TH,0,HY-.068,-HD/2-.01,.088*f.nw,.108*f.nl,.06,shade(sk,1.02),{r:.022,tx:.5,tz:.35,oz:.016,g:.06});else B(TH,0,HY-.082,-HD/2-.022,.096*f.nw,.088*f.nl,.075,shade(sk,1.05),{r:.018,tx:.74,tz:.72,oz:.01,g:.05});
  if(f.gls&&!hel&&(!lo||(o.civ&&!o.far))){const c=col(f.gls),z=-HD/2-.035;[-1,1].forEach(q=>{const x=q*.125*f.ex;[-1,1].forEach(e=>{B(TH,x,HY+.004+e*.066,z,.165,.02,.02,c,{r:.005,g:0});B(TH,x+e*.077,HY+.004,z,.02,.13,.02,c,{r:.005,g:0})});B(TH,q*(W/2+.008),HY+.03,-HD/4-.01,.016,.02,HD/2+.03,c,{r:.005,g:0});B(TH,q*(W/2+x*q+.075)/2,HY+.03,z,W/2-x*q-.07,.02,.02,c,{r:.005,g:0})});B(TH,0,HY+.03,z,.09,.02,.02,c,{r:.005,g:0})}
  hair(TR,f,A,hi,hel,key);f._bt=beard(TH,f,A,hi)||0;
  const fp=plane(.6,.6,faceTex(f,A,sk,key,hi?512:lo&&!o.near?128:256,hel&&hsh(key)%5<2?1:0));fp.position.set(0,HY,-HD/2-.007-f._bt);fp.rotation.y=PI;G.add(fp);G.fp27=fp;
  if(hel){const Q=hi?NP():T,h=col(j.hc||0xeeeeee),lm=lumC(h),far_=v=>Math.abs(lumC(v)-lm)>.2||Math.hypot(v[0]-h[0],v[1]-h[1],v[2]-h[2])>.45,wt=[.96,.96,.96],mk=far_(c2)?c2:far_(c1)?c1:[.6,.62,.66],st=far_(c2)?c2:far_(c1)?c1:[.5,.52,.56],ed=[wt,c1,[.1,.1,.11]].find(v=>far_(v)&&Math.hypot(v[0]-st[0],v[1]-st[1],v[2]-st[2])>.35)||null;
   helmet(Q,{a:W/2+.07,b:HD/2+.085,zc:.022,yb:HY-.225,yj:HY-.285,yo:HY+.15,yt:HY+hh/2+.12,c:h,c2:st,c3:ed,mk,hi,G,lg:lgFor(j),visor:!nm&&lb&&+lb.num>19&&hsh(String(lb.num)+(j.c1||''))%6===0});if(hi){const m=mesh(Q,MATS);G.add(m);G.hel=m}}
  G.add(mesh(T));if(own){const hm=mesh(TH);let rm=mesh0(TR);const cov=()=>G.children.some(c=>c.msk),hide=m=>m&&Object.defineProperty(m,'visible',{configurable:true,get:()=>!cov(),set(){}});[hm,rm,fp].forEach(m=>{if(m){if(m!==fp)G.add(m);hide(m)}});
   G.hatHair=()=>{if(G._hh||!rm)return;G._hh=1;const P=NP(),st=window.HSN65[A.hr],big=['afro','loose','curls','taper','hightop','mohawk','bun','twists','swept','part','short','wavy','crop','mullet','crew','ivy','caesar','frcrop','tfade','lfade','hfade','bfade','flat','spart','mpart','combo','slick','pomp','quiff','under','faux','frohawk','mini','bigafro','sdread','htdread','locbun','pony','knot','flow','surf','bowl','spiky','cmullet'];G.remove(rm);const a2={...A},f2={...f,hat:1,hv:Math.min(f.hv,.5),hd:f.hd};if(a2.hr){if(big.includes(st)||(f.hs&&big.includes(f.hs))){a2.hr=8;f2.hs=null}hair(P,f2,a2,hi,hel,key);rm=mesh(P);G.add(rm);hide(rm)}}}
  // arms
  const nU=uni&&lb?+lb.num:0,gl=o.glove?col(o.glove):uni&&nU>19&&nU%5?(nU%2?c2:[.95,.95,.95]):null,lng=!uni&&!(j.d==2)&&!o.short&&!j.ss&&!j.tk;
  G.A=[-1,1].map(q=>{const a=new T3.Group();a.position.set(q*.64,1.85,0);const U=NP(),aw=.2*mu;
   if(lng){const w=.245*Math.min(mu,1.08);B(U,-q*.02,-.24,0,w,.58,w*1.15,c1,{r:.055,tx:1.1,tz:1.1,g:.1})}
   else if(j.tk){B(U,-q*.03,-.03,0,.25,.3,.3,sk,{r:.08,g:.03});B(U,-q*.015,-.28,0,aw*1.05,.38,aw*1.18,sk,{r:.05,tx:1.08,g:.06})}
   else{if(uni){const c4=Math.abs(lumC(c1)-.95)<.2?c2:[.96,.96,.96];B(U,-q*.02,-.1,0,.262,.36,.315,c1,{r:.06,tx:1.06,tz:1.06,g:.1});[[-.2,c2],[-.243,c4],[-.286,c2]].forEach(([y,c])=>B(U,-q*.02,y,0,.272,.045,.325,c,{r:.012,g:0}));B(U,-q*.01,-.37,0,aw*1.04,.24,aw*1.16,sk,{r:.045,tx:1.06,g:.06})}else{B(U,-q*.02,-.055,0,.282,.36,.331,c1,{r:.06,tx:.93,tz:.96,g:.14});B(U,-q*.02,-.205,0,.29,.042,.337,c2,{r:.014,g:0});B(U,-q*.01,-.32,0,aw,.3,aw*1.12,sk,{r:.045,tx:1.06,g:.06})}}a.add(mesh(U));
   const E=new T3.Group();E.position.set(0,-.46,0);a.add(E);a.F=E;const V=NP();if(lng){B(V,0,-.14,0,.205,.4,.225,shade(c1,.97),{r:.045,tx:1.2,tz:1.18,g:.08});if(j.d==1)B(V,0,-.335,0,.19,.03,.21,[.95,.95,.94],{r:.01,g:0})}else B(V,0,-.125,0,aw*.82,.35,aw*.9,sk,{r:.045,tx:1.2,tz:1.2,g:.06});
   if(uni)B(V,0,-.255,0,aw*.9,.06,aw*.98,c2,{r:.016,g:0});const k=gl||sk;B(V,0,-.37,-.004,.135,.15,.2,k,{r:.035,g:.08});B(V,-q*.012,-.375,-.118,.07,.11,.055,k,{r:.022,rot:[-.25,0,0]});if(hi){for(let i=0;i<4;i++)B(V,-q*.01,-.462,-.078+i*.05,.105,.085,.047,k,{r:.019,rot:[0,0,-q*.16]})}else B(V,-q*.01,-.455,-.004,.105,.08,.19,k,{r:.03});E.add(mesh(V));G.add(a);return a});
  // legs
  G.L=[-1,1].map(q=>{const l=new T3.Group();l.lg27=1;l.position.set(q*.2,1.05,0);l.rotation.order='YXZ';const U=NP(),w=.285*lg,x0=-q*(.318-.318)+q*(w-.285)*.25;B(U,x0,-.235,0,w*.88,.6,.31*lg,pc,{r:.055,tx:1.16,tz:1.14,g:.1});if(uni){const cs=Math.hypot(c2[0]-pc[0],c2[1]-pc[1],c2[2]-pc[2])>.3?c2:c1,ci=Math.hypot(c1[0]-cs[0],c1[1]-cs[1],c1[2]-cs[2])>.3?c1:[.96,.96,.96];B(U,x0+q*w*.475,-.235,0,.022,.58,.115,cs,{r:.008,g:0,rot:[0,0,-q*.035]});B(U,x0+q*(w*.475+.006),-.235,0,.022,.575,.04,ci,{r:.006,g:0,rot:[0,0,-q*.035]})}else B(U,x0+q*w*.475,-.235,0,.022,.56,.075,pc,{r:.008,g:0,rot:[0,0,-q*.035]});l.add(mesh(U));
   const K=new T3.Group();K.position.set(0,-.52,0);l.add(K);l.S=K;const V=NP(),so=col(o.sock||j.c2||'#fff');if(!uni)B(V,0,-.2,0,.25,.5,.285,pc,{r:.045,tx:1.08,tz:1.06,g:.1});else{const ws=Math.min(lg,1.12);B(V,0,-.05,0,.25*ws,.24,.272,pc,{r:.05,g:.06,tx:1.02});B(V,0,-.02,-.125,.17,.15,.04,shade(pc,.96),{r:.018,g:.04});B(V,0,-.29,.004,.205*ws,.33,.232,so,{r:.035,tx:1.06,tz:1.03,g:.05});const s1=Math.hypot(so[0]-c1[0],so[1]-c1[1],so[2]-c1[2])>.3?c1:[.96,.96,.96];[[-.2,s1,.04],[-.25,[.96,.96,.96],.03]].forEach(([y,c,h])=>B(V,0,y,.004,.222*ws,h,.25,c,{r:.008,g:0}))}
   const sh=col(o.shoe||(uni?(nU%3===0?0xf4f4f4:nU%3===1?0x1b1c20:0xf4f4f4):0x1b1c20));if(uni){const sl=lumC(sh)>.5?[.12,.12,.13]:[.95,.95,.95];B(V,0,-.425,.03,.212,.13,.24,sh,{r:.05,tx:.94,tz:.86,g:.06});B(V,0,-.452,-.13,.212,.1,.23,sh,{r:.045,tx:.9,tz:.7,oz:.03,g:.06});B(V,0,-.503,-.05,.208,.03,.38,sl,{r:.012,g:0});[-1,1].forEach(e=>B(V,e*.103,-.445,-.02,.012,.04,.2,c2,{r:.004,g:0,rot:[.28,0,0]}));if(hi){[-.06,-.1,-.14].forEach((z,i)=>B(V,0,-.388-i*.014,z,.1,.014,.022,sl,{r:.005,g:0,rot:[.35,0,0]}));[-1,1].forEach(e=>[-.19,-.1,.02,.1].forEach(z=>B(V,e*.065,-.522,z,.035,.022,.035,[.1,.1,.11],{r:.006,g:0})))}}else B(V,0,-.445,-.055,.215,.115,.36,sh,{r:.045,tx:.95,tz:.84,oz:.03,g:.1});if(!uni)B(V,0,-.505,-.058,.225,.036,.375,[.95,.95,.95],{r:.014,g:0});if(0){B(V,0,-.398,-.1,.1,.02,.16,[.93,.93,.93],{r:.008,g:0,rot:[.22,0,0]});[-1,1].forEach(e=>B(V,e*.108,-.45,-.04,.008,.035,.14,[.93,.93,.93],{r:.003,g:0,rot:[.25,0,0]}))}K.add(mesh(V));G.add(l);return l});
  if(lb&&lb.num!==''&&lb.num!=null){const nc=j.nc||'#fff',NF=j.aw?.54:.74,NB=j.aw?.68:.82,/* away whites: smaller numbers so the white shows (Tyler, 2026-11) */Q4=(w,h,y,bk)=>{const q=new T3.PlaneGeometry(w,h),e=bk?1:-1,a=.068,E=new T3.Euler(a*.6,bk?0:PI,0,'YXZ');q.applyMatrix4(new T3.Matrix4().makeRotationFromEuler(E));q.translate(0,y,e*(.1905+(y-1.16)*.045+.012));return q},pp=(tx,w,h,y,bk)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));const e=bk?1:-1,a=.068;m.position.set(0,y,e*(.1905+(y-1.16)*.045+.012));if(!bk)m.rotation.set(0,PI,0);m.rotation.order='YXZ';m.rotation.x=a*.6;m.k27=1;G.add(m)},t=tex(String(lb.num),80,nc);
   if(!hi&&!window.NORIG){const a=Q4(NF,NF,1.475,0),b=Q4(NB,NB,1.45,1),q=new T3.BufferGeometry();for(const k of['position','normal','uv']){const x=a.attributes[k],y=b.attributes[k],z=new Float32Array(x.array.length+y.array.length);z.set(x.array);z.set(y.array,x.array.length);q.setAttribute(k,new T3.BufferAttribute(z,x.itemSize))}q.setIndex([...a.index.array,...[...b.index.array].map(i=>i+4)]);q.userData.mg=1;const m=new T3.Mesh(q,new T3.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.k27=1;m.numW=[NF,NB];G.add(m)}else{pp(t,NF,NF,1.475,0);pp(t,NB,NB,1.45,1);if(uni)G.A.forEach((a,i)=>{const q=i?1:-1,m=new T3.Mesh(new T3.PlaneGeometry(.3,.3),new T3.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(q*.121,-.075,0);m.rotation.y=q*PI/2;m.k27=1;a.add(m)})}if(hi||String(lb.nm||'')){const m=new T3.Mesh(new T3.PlaneGeometry(.8,.18),new T3.MeshBasicMaterial({map:texN(String(lb.nm||''),nc),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(0,1.79,.236);m.k27=1;G.add(m)}}
  {const q=new T3.Mesh(CG[hi?24:12]||(CG[hi?24:12]=new T3.CircleGeometry(.7,hi?24:12)),SHM);q.rotation.x=-PI/2;q.position.y=.04;G.add(q)}
  if(!hi)rig(G);const bs=A.bds||[.93,1,1.1][A.bd==null?1:A.bd];G.rotation.order='YXZ';G.scale.set(s*bs,s*(A.hts||[.94,1,1.07][A.ht==null?1:A.ht]),s*bs);if(o.far&&!hel&&!G.rg){let k=0;G.traverse(q=>{if(q.isMesh&&k++)q.castShadow=false})}G.ar=true;G.v27=1;return G};
// ---- women: slimmer build, own faces ----
 window.femN=(j,s,ap,opt)=>kept(['W',j.c1,j.c2,j.pc,s,JSON.stringify(ap||0),JSON.stringify(opt||0)].join('~'),()=>femN_(j,s,ap,opt));
 const femN_=(j,s,ap,opt)=>{const o=opt||{},G=new T3.Group(),A={...(ap||{}),fh:0},hi=s>=1.5,bd=A.bd==null?1:A.bd,key=['F',A.sk,A.skx,A.hr,A.hcl,o.lip].join('~'),sk=col(typeof A.sk==='string'?A.sk:typeof skOf==='function'?skOf(A):0xc68642);
  const f=Object.assign(face(null,A),{w:.93,h:.97,j:.76,es:1.12,eh:1.1,bt:.6,ba:-.05,nw:.78,nl:.85,lp:1.25,mw:.88,fem:1,lc:o.lip||'#b8505c',nk:.78});f._sk=sk;
  const NP=()=>{const p=Part();p.k=hi?3:1;p.lo=!hi;return p},T=NP(),top=col(j.c1),acc=col(j.c2||j.c1),bot=col(j.pc||'#2b2b2b'),hip=[.52,.6,.7][bd]||.6,W=HW*f.w,hh=HH*f.h,hc=col(A.hcl||'#3b2a1a'),R=rnd(hsh(key));
  B(T,0,1.07,0,hip,.2,.34,bot,{r:.06});if(o.skirt)B(T,0,.9,0,hip+.2,.44,.48,bot,{r:.05,tx:.72,tz:.75,g:.15});
  B(T,0,1.33,0,hip*.94,.36,.31,top,{r:.06,tx:.8,tz:.9,g:.1});B(T,0,1.64,0,.5,.42,.31,top,{r:.07,tx:1.22,g:.08});B(T,0,1.64,-.135,.44,.17,.1,top,{r:.045,g:.06});B(T,0,1.85,0,.64,.09,.27,top,{r:.04,g:0});
  B(T,0,1.9,-.02,.24,.05,.22,acc,{r:.018,g:0});B(T,0,1.99,.01,.17,.2,.17,shade(sk,.88),{r:.045});
  {const yj=HY-.07,yb=HY-hh/2,yt=HY+hh/2;B(T,0,(yj+yt)/2,0,W,yt-yj,HD*.95,sk,{r:.06,g:0,flat:-1,k:hi?4:2});B(T,0,(yj+yb)/2,-HD*.03,W*f.j,yj-yb,HD*.89,sk,{r:.06,flat:1,tx:1/f.j,tz:1/.94,oz:HD*.03,g:.05,k:hi?4:2})}
  const gz=-HD*.475;B(T,0,HY-.066,gz-.008,.066,.08,.045,shade(sk,1.02),{r:.018,tx:.5,tz:.4,oz:.012,g:.05});
  const fp=plane(.6,.6,faceTex(f,A,sk,key,hi?512:256,0));fp.position.set(0,HY,gz-.007);fp.rotation.y=PI;G.add(fp);G.fp27=fp;
  if(!o.noEar)[-1,1].forEach(q=>B(T,q*(W/2+.008),HY-.13,-.02,.03,.05,.03,'#d9b24a',{r:.012,g:0}));
  {const H=A.hr==null||A.hr>5?4:A.hr,y1=HY+hh/2,hw=W/2,zb=HD*.475,T2=k=>shade(hc,k*(.95+R()*.1)),cap=e=>{B(T,0,(HY+.17+y1+e)/2,.02,W+e*2,y1+e-HY-.17,HD*.95+e*2-.02,hc,{r:.07,g:.05,k:hi?4:2});B(T,0,HY+.03,.1,W+e*1.8,.42,HD*.72+e,shade(hc,.95),{r:.05,g:.08})};
   if(H===0)cap(.02);else{cap(.03);[-1,1].forEach(q=>B(T,q*W*.25,y1-.05,gz-.016,W*.54,.1,.04,T2(1.04),{r:.02,g:.04,rot:[0,0,q*-.3]}))}
   if(H===4){const n=hi?5:3;for(let i=0;i<n;i++)B(T,(i+.5)/n*(W+.08)-(W+.08)/2,HY-.2-R()*.04,zb+.05,(W+.08)/n*1.15,.86,.1,T2(.97),{r:.035,g:.14,tx:.96});[-1,1].forEach(q=>{B(T,q*(hw+.035),HY-.12,.03,.075,.66,.2,T2(1),{r:.03,g:.12});B(T,q*(hw+.03),HY-.05,-.13,.055,.5,.14,T2(1.03),{r:.025,g:.1})})}
   else if(H===2){const n=hi?6:4;for(let r=0;r<(hi?5:3);r++)for(let i=0;i<n;i++){const q=.17+R()*.03,y=y1+.03-r*(hi?.13:.22),O=()=>({r:.05,rot:[R()*.6,R()*.6,R()*.6]});[-1,1].forEach(e=>B(T,e*(hw+.07),y,-.16+(zb+.2)*(i+.5)/n,q*.9,q,q,T2(1),O()));B(T,((i+.5)/n*2-1)*(hw+.03),y,zb+.06,q,q,q*.9,T2(.96),O());if(!r)for(let k=0;k<3;k++)B(T,((i+.5)/n*2-1)*hw,y1+.07,-.16+k*.17,q,q*.9,q,T2(1.03),O())}}
   else if(H===1){[-1,1].forEach(q=>B(T,q*(hw+.03),HY-.06,.02,.07,.46,.38,T2(1),{r:.03,g:.12}));B(T,0,HY-.06,zb+.04,W+.1,.46,.1,T2(.97),{r:.04,g:.12})}
   else if(H===5){B(T,0,y1+.1,.12,.24,.22,.24,T2(1.02),{r:.08,k:hi?3:2});B(T,0,y1+.01,.11,.16,.06,.16,shade(hc,.6),{r:.02})}}
  G.add(mesh(T));
  const bare=!!o.bareArms,short=bare||!!o.shortSleeve;
  G.A=[-1,1].map(q=>{const a=new T3.Group();a.position.set(q*[.37,.4,.44][bd],1.8,0);const U=NP();B(U,0,-.13,0,.165,.34,.19,bare?sk:top,{r:.05,g:.08});B(U,0,-.43,0,.13,.36,.15,short?sk:shade(top,.96),{r:.04,tx:1.1,g:.08});B(U,0,-.66,0,.1,.17,.14,sk,{r:.035,g:.05});B(U,-q*.01,-.63,-.075,.05,.08,.05,sk,{r:.018});a.add(mesh(U));G.add(a);return a});
  G.L=[-1,1].map(q=>{const l=new T3.Group(),lw=[.19,.215,.25][bd],lc=o.skirt?sk:bot;l.position.set(q*.15*(hip/.6),1.02,0);const U=NP();B(U,0,-.24,0,lw*.86,.56,lw,lc,{r:.05,tx:1.2,tz:1.2,g:.08});B(U,0,-.7,0,lw*.72,.5,lw*.85,lc,{r:.045,tx:1.16,tz:1.14,g:.1});B(U,0,-.95,-.045,.17,.13,.32,col(o.shoe||0x1b1b1b),{r:.045,tx:.92,tz:.7,oz:.05});l.add(mesh(U));G.add(l);return l});
  {const q=new T3.Mesh(CG[12]||(CG[12]=new T3.CircleGeometry(.7,12)),SHM);q.scale.setScalar(.85);q.rotation.x=-PI/2;q.position.y=.04;G.add(q)}
  if(!hi)rig(G);G.rotation.order='YXZ';G.scale.set(s*[.95,1,1.04][bd],s*[.96,1,1.04][A.ht==null?0:A.ht],s*[.95,1,1.04][bd]);G.fem=1;G.v27=1;return G};
// ---- the game's builders hand over here. Any trouble: the old model is drawn instead, never a crash ----
 const safe=f=>function(){if(window.OLD27)return null;try{return f.apply(this,arguments)}catch(e){console.warn('m365 model',e);return null}};
 const anon=(sk,lb)=>{const r=rnd(hsh((lb?lb.nm+'|'+lb.num:'')+'|'+(typeof sk==='object'&&sk?JSON.stringify(sk):sk)));return{_c:sk==null||sk===0?0xc68642:sk,_s:1,hr:[1,1,1,5,2,6,0][r()*7|0],fh:[0,0,0,1,2,3,5][r()*7|0],hcl:col(sk)[0]<.72?'#17110e':['#2b1b12','#5a3825','#3b2414','#8a5a2b'][r()*4|0],ht:1,bd:1}};
 const GM=()=>{try{return !!(g&&(!LR||window.SIDE27))&&!window.HI27}catch(e){return false}};
 // the two sidelines go up while a game is still starting (the locker room is not closed yet): they are game people, never the close-up models (2027-01-02: 79 of them
 // at 11,000 shapes each made every game start slow and every frame 3 times longer)
 try{const _sb=slBuild;slBuild=window.slBuild=function(){const o=window.SIDE27;window.SIDE27=1;try{return _sb.apply(this,arguments)}finally{window.SIDE27=o}};slBuild.of=_sb}catch(e){console.warn(e)}
 // DETAIL BY DISTANCE (2027-01-02): street people and teammates in the locker room were full close-up bodies wherever they stood (7,500 to 15,000
 // shapes each, the street 3 times slower than before). A walking-around person now wears the full body near the camera, a lighter one across the
 // room and the in-game one far away. Only the body's shape is swapped; the joints, face, hat and animation are the same object. Levels are made the
 // first time they are needed, one per frame. The first three people of a screen start detailed, so a picture of one person is never the light one.
 const LVD=[5.5,15],Vp=new T3.Vector3(),Vc=new T3.Vector3();let nNew=0,tNew=0,busyF=-1;window.LOD27=function(make){const now=performance.now();if(now-tNew>600)nNew=0;tNew=now;const l0=window.NOLOD||nNew++<3?0:1,G=make(l0),m=G&&G.rg;if(!m||window.NOLOD)return G;
  const geo=[null,null,null];geo[l0]=m.geometry;G.lv=l0;
  m.onBeforeRender=(r,sc,cam)=>{try{if(!cam.isPerspectiveCamera)return;Vp.setFromMatrixPosition(G.matrixWorld);Vc.setFromMatrixPosition(cam.matrixWorld);const d=Vp.distanceTo(Vc)*Math.tan(cam.fov*Math.PI/360)/.52,L=G.lv,k=L===0?1.12:1,k2=L===2?.9:1,w=d<LVD[0]*k?0:d<LVD[1]*k2?1:2;if(w===L)return;
   if(!geo[w]){const fr=r.info.render.frame;if(busyF===fr)return;busyF=fr;const H=make(w);if(!H||!H.rg||H.rg.skeleton.bones.length!==m.skeleton.bones.length){geo[w]=m.geometry;G.lv=w;return}geo[w]=H.rg.geometry;const a=H.rg.geometry._sk;if(a){const i=a.indexOf(H.rg.skeleton);if(i>=0)a.splice(i,1);a.push(m.skeleton)}}
   m.geometry=geo[w];G.lv=w}catch(e){m.onBeforeRender=()=>{}}};return G};
 window.mk3N=safe((j,s,sk,lb,ap,nh,ar)=>{if(!ap&&sk&&typeof sk==='object'&&!Array.isArray(sk)&&sk.sk!=null){ap=sk;sk=0}
  if(ap&&(ap.fem||(ap.fem==null&&ap.hr==4&&ap.ht===0&&ap.fh!=3)))return null;
  const num=!!(lb&&lb.num!==''&&lb.num!=null),A=ap?{...ap}:anon(sk,lb),n=ap&&ap[FN];if(ap&&ap[FN])A[FN]=ap[FN];if(A.hr==null)A.hr=1;if(typeof A.sk==='string')A._c=A.sk;
  const S1=s==null?1:s,gm=GM(),plain=S1>=1.5||window.HI27||gm||!nh,G=plain?blk27(j,S1,A,lb,{n,helmet:!nh,civ:!!nh&&!num,hi:S1>=1.5||window.HI27,lo:S1<1.5&&(!nh||gm),far:S1<1.5&&gm}):LOD27(l=>blk27(j,S1,A,lb,l===2?{n,civ:!num,lo:1,far:1}:{n,civ:!num,lo:l===1,near:1}));G.ar=!!ar;G.scale.set(S1*(A.bds||[.93,1,1.1][A.bd==null?1:A.bd]),S1*(A.hts||[.92,1,1.1][A.ht==null?1:A.ht]),S1*(A.bds||[.93,1,1.1][A.bd==null?1:A.bd]));return G});
 window.mkLiteN=safe((j,ap,s,P)=>{const A={...(ap||{})};if(A.hr==null)A.hr=1;if(typeof A.sk==='string')A._c=A.sk;const k=s||1.15;let G;
  if(A.hr===4&&A.ht===0){G=femN({...j,pc:j.pc},k,typeof A.sk==='string'?{...A,sk:A.sk}:A,{skirt:j.pc===j.c1?1:0});if(!G)return null}
  else{if(ap&&ap[FN])A[FN]=ap[FN];G=GM()?blk27(j,k,A,null,{n:A[FN],civ:1,lo:1}):LOD27(l=>blk27(j,k,A,null,l===2?{n:A[FN],civ:1,lo:1,far:1}:{n:A[FN],civ:1,lo:1}));G.ar=false;const b=A.bds||[.9,1,1.12][A.bd==null?1:A.bd],h=A.hts||[.92,1,1.08][A.ht==null?1:A.ht];G.scale.set(k*b,k*h,k*b)}
  if(P)P.add(G);return G});
 {const _f=window.femN;window.femN=safe(_f)}
// names ride along on the look under a Symbol: copies keep it, saves never see it
 {const tag=(r,n)=>{if(!r||!n)return r;const o={...r};o[FN]=n;return o};
  if(typeof slLook==='function'){const _s=slLook;slLook=function(x){const r=_s.apply(this,arguments);try{if(S&&S.mp&&S.mp.pt&&x&&x.n===S.mp.pt.name)return r;return tag(r,x&&x.n)}catch(e){return r}};window.slLook=slLook}
  if(typeof plAp==='function'){const _p=plAp;plAp=function(n){return tag(_p.apply(this,arguments),n)};window.plAp=plAp}
  window.apN=S=>{try{if(S.ap&&typeof S.ap==='object'){const n=F[S.name]?S.name:'you';if(S.ap[FN]!==n)S.ap[FN]=n}}catch(e){}}}
 F.you={w:1,h:1,j:.86,es:1,ex:1,bt:1,nw:1,nl:1,lp:1,sm:.35,hv:1,bl:.15,bd:.85,mus:1.05,leg:1,nk:1.05};
// add-ons made for the old, thicker body (chains, glasses, ties, coats) sit on the new one instead of floating in front of it
 if(typeof bx==='function'){const _b=bx;bx=function(w,h,d,c,x,y,z,p){if(p&&p.lg27&&w>=.36){w*=.83;d*=.92}if(p&&p.v27&&!p.fem&&w>=.6&&h>=.55&&d>=.6&&y>2.2&&y<2.52){const m=_b.call(this,w,h,d,c,x,y,z,p),q=m&&m.isObject3D?m:p.children[p.children.length-1];if(q)q.msk=1;return m}if(p&&p.hatHair&&w>=.68&&h>=.14&&y>=2.66)p.hatHair();if(p&&p.v27&&typeof z==='number'&&!p.children.some(q=>q.msk)){if(y>2.08&&y<2.66&&Math.abs(z)>.27&&Math.abs(z)<.5&&d<.3)z=Math.sign(z)*(Math.abs(z)-.035);else if(y>1&&y<2&&Math.abs(z)>.2&&Math.abs(z)<.45&&d<.3)z=Math.sign(z)*(Math.abs(z)-.03)}return _b.call(this,w,h,d,c,x,y,z,p)}}
// a hat or mask put on through a holder group still has to press the hair down / hide the head under it
 if(typeof hatOn==='function'){const _h=hatOn;hatOn=function(m,k){const P=m&&!m.v27&&!m.camo&&m.parent;if(P&&P.v27&&!P.fem){m.v27=1;if(P.hatHair)m.hatHair=P.hatHair}if(k==='clown'&&m&&m.hatHair)m.hatHair();const r=_h.apply(this,arguments);if(P&&P.v27&&m.children.some(c=>c.msk))m.msk=1;return r};window.hatOn=hatOn}
 if(typeof jr==='function'){const _j=jr;jr=function(){try{let c=null;Object.keys(CFO).forEach(k=>{const e=document.querySelector('#cf_'+k);if(e){c=c||{...((S.ap||{}).cf||{})};c[k]=+e.value}});if(c&&S.ap)S.ap={...S.ap,cf:c}}catch(e){}return _j.apply(this,arguments)};window.jr=jr}
}catch(e){console.log('m365',e)}})();
