// m365 (2027-01-02) BLOCK PLAYERS, '27 EDITION. Tyler: "take the models we have and make them better ... a better graphics version of Minecraft. Because it's already
// blocky, right? Make better blocky characters ... stick to a similar style so it looks like the same game, just updated in a new year, new version."
// Every piece is a block with soft edges: chunky hair tiles, block beards, 3D brows and nose, big painted eyes, pads, trim, gloves, socks and cleats.
// Joints stay where they always were (hips 1.05, shoulders 1.85, elbows, knees, head 2.36), so every move in the game works the same.
(()=>{try{
 const cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,PI=Math.PI,C3=new T3.Color();
 const col=c=>{if(Array.isArray(c))return c;C3.set(c==null?0xffffff:c);return [C3.r,C3.g,C3.b]},shade=(c,k)=>col(c).map(v=>cl(v*k,0,1)),blend=(a,b,t)=>{a=col(a);b=col(b);return a.map((v,i)=>mix(v,b[i],t))};
 const css=(c,o)=>'rgba('+col(c).map(v=>Math.round(cl(v,0,1)*255)).join()+','+(o==null?1:o)+')';
 const hsh=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0},rnd=s=>()=>{s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return((s^s>>>14)>>>0)/4294967296};
 const MAT=new T3.MeshLambertMaterial({vertexColors:true}),MATS=new T3.MeshPhongMaterial({vertexColors:true,shininess:60,specular:0x4a4a4a});
 const Part=()=>({p:[],n:[],c:[]}),E0=new T3.Euler(),M0=new T3.Matrix4(),V0=new T3.Vector3();
 const AX=[[2,1,0,1],[2,1,0,-1],[0,2,1,1],[0,2,1,-1],[0,1,2,1],[0,1,2,-1]];
 // plain box for tiny pieces on far-away players: 12 triangles, same shape and shift
 const BX=(pt,x,y,z,w,h,d,c,o)=>{const K=col(c),g=o.g==null?.13:o.g,R=o.rot?M0.makeRotationFromEuler(E0.set(o.rot[0],o.rot[1]||0,o.rot[2]||0)):null,t1=o.tx==null?1:o.tx,t2=o.tz==null?1:o.tz;for(const [a,b,e,s] of AX){if(o.no&&o.no(e,s))continue;const fl=(a===0&&b===1?1:a===2&&b===1?-1:-1)*s>0,n=[0,0,0];n[e]=s;const G=[[-1,-1],[1,-1],[-1,1],[1,1]].map(q=>{const p=[0,0,0];p[a]=q[0]*.5;p[b]=q[1]*.5;p[e]=s*.5;const t=p[1]+.5;p[0]=p[0]*w*mix(1,t1,t)+(o.ox||0)*t;p[1]*=h;p[2]=p[2]*d*mix(1,t2,t)+(o.oz||0)*t;let N=n;if(R){V0.set(p[0],p[1],p[2]).applyMatrix4(R);p[0]=V0.x;p[1]=V0.y;p[2]=V0.z;V0.set(n[0],n[1],n[2]).applyMatrix4(R);N=[V0.x,V0.y,V0.z]}return [p[0]+x,p[1]+y,p[2]+z,N[0],N[1],N[2],1-g*(1-t)]});for(const t of fl?[0,1,2,1,3,2]:[0,2,1,1,2,3]){const v=G[t],u=v[6];pt.p.push(v[0],v[1],v[2]);pt.n.push(v[3],v[4],v[5]);pt.c.push(cl(K[0]*u,0,1),cl(K[1]*u,0,1),cl(K[2]*u,0,1))}}};
 // one soft-edged block. o: r edge size, tx/tz width and depth at the top (1 = same as the bottom), ox/oz top shift, rot, g how much darker the bottom is, k edge steps
 const B=(pt,x,y,z,w,h,d,c,o)=>{o=o||{};if(pt.lo&&Math.min(w,h,d)<.075&&!o.keep)return BX(pt,x,y,z,w,h,d,c,o);const H=[w/2,h/2,d/2],r=Math.min(o.r==null?.03:o.r,H[0]*.98,H[1]*.98,H[2]*.98),k=o.k||pt.k||2,K=col(c),g=o.g==null?.13:o.g;
  const cs=H.map(q=>{const L=[];for(let i=0;i<=k;i++)L.push(-q+r*(1-Math.cos(i/k*PI/2)));for(let i=k;i>=0;i--)L.push(q-r*(1-Math.cos(i/k*PI/2)));return L});
  const R=o.rot?M0.makeRotationFromEuler(E0.set(o.rot[0],o.rot[1]||0,o.rot[2]||0)):null;
  const vt=p=>{const q=[0,1,2].map(i=>cl(p[i],-H[i]+r,H[i]-r));if(o.flat&&p[1]*o.flat>0)q[1]=p[1];const n=p.map((v,i)=>v-q[i]);let l=Math.hypot(n[0],n[1],n[2]);if(!l){l=1e9;n[1]=1e9}for(let i=0;i<3;i++){n[i]/=l;if(l<1e8)q[i]+=n[i]*r}const t=q[1]/h+.5,sx=mix(1,o.tx==null?1:o.tx,t),sz=mix(1,o.tz==null?1:o.tz,t);q[0]=q[0]*sx+(o.ox||0)*t;q[2]=q[2]*sz+(o.oz||0)*t;
   if(R){V0.set(q[0],q[1],q[2]).applyMatrix4(R);q[0]=V0.x;q[1]=V0.y;q[2]=V0.z;V0.set(n[0],n[1],n[2]).applyMatrix4(R);n[0]=V0.x;n[1]=V0.y;n[2]=V0.z}return [q[0]+x,q[1]+y,q[2]+z,n[0],n[1],n[2],1-g*(1-t),t]},CT=o.ct?col(o.ct):null;
  for(const [a,b,e,s] of AX){if(o.no&&o.no(e,s))continue;const A=cs[a],C=cs[b],m=A.length,G=[];for(let j=0;j<C.length;j++)for(let i=0;i<m;i++){const p=[0,0,0];p[a]=A[i];p[b]=C[j];p[e]=s*H[e];G.push(vt(p))}
   const fl=(a===0&&b===1?1:a===2&&b===1?-1:-1)*s>0;for(let j=0;j<C.length-1;j++)for(let i=0;i<m-1;i++){const q=j*m+i,T=fl?[q,q+1,q+m,q+1,q+m+1,q+m]:[q,q+m,q+1,q+1,q+m,q+m+1];for(const t of T){const v=G[t];pt.p.push(v[0],v[1],v[2]);pt.n.push(v[3],v[4],v[5]);const u=v[6],m=CT?cl(v[7],0,1):0;pt.c.push(...[0,1,2].map(q=>cl((CT?mix(K[q],CT[q],m):K[q])*u,0,1)))}}}};
 const mesh=(pt,m)=>{const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(pt.p,3));G.setAttribute('normal',new T3.Float32BufferAttribute(pt.n,3));G.setAttribute('color',new T3.Float32BufferAttribute(pt.c,3));const q=new T3.Mesh(G,m||MAT);q.castShadow=true;q.k27=1;G.userData.mg=1;return q};

 // ---- each star: w head width, h head height, j jaw (1 = square), es eyes, ex eyes apart, et tilt, ec eye color, bt brow thickness, ba brow slant, nw/nl nose, lp lips,
 // sm smile, hs hair shape, hv hair size, hd 2nd hair color, hl hairline, bl beard length, bt2 beard thickness, bc beard color, mus arms, leg thighs, nk neck ----
 const D={w:1,h:1,j:.9,es:1,ex:1,et:0,ec:'#4a2c17',bt:1,ba:0,nw:1,nl:1,lp:1,sm:.3,hv:1,hl:0,bl:.5,bd:1,mus:1,leg:1,nk:1,eh:1,mw:1};
 const F={
  'Jarsh Fallon':{w:1.03,h:1.03,j:.9,ec:'#4f8fc4',es:.95,eh:.92,bt:1.1,nl:1.15,lp:.8,sm:.35,hs:'short',hv:.8,bl:0,bd:.4,bc:'#7a5030',mus:1.1,nk:1.15},
  'Jah Sawyer':{w:.98,j:.84,es:1.05,nw:1.15,lp:1.2,sm:.45,hs:'locs',hv:1,ln:.34,bl:.3,bd:.9,mus:1.1,leg:1.06},
  'James Smothers-Ninja':{w:.96,h:1.03,j:.78,es:1,nw:1.1,lp:1.1,sm:.6,hs:'curls',hv:.85,bd:.5,mus:.95},
  'Christopher McCunningham':{w:.98,h:1.02,j:.88,ec:'#6c8fa8',es:.92,eh:.88,ba:.2,nw:.9,lp:.8,sm:.2,hs:'crop',hv:.75,mus:1.16,leg:1.1,nk:1.12},
  'Joseph Shiesty':{w:.95,h:1.05,j:.78,ec:'#5b93bd',es:.9,eh:.85,bt:.85,ba:.12,nw:.88,nl:1.12,lp:.9,sm:.15,hs:'swept',hv:.9},
  'Fim Willie':{w:.96,h:1.03,j:.8,es:1.02,bt:1.1,nw:1.08,lp:1.15,sm:.55,hs:'taper',hv:.9,bl:0,bd:.45},
  'Eddie Pretty':{w:1,h:.98,j:.86,ec:'#7d9a63',bt:.9,nw:.92,lp:.85,sm:.55,hs:'swept',hv:.75},
  'Jack Mascott':{w:1.02,j:.9,bt:1.1,nw:1.12,lp:1.1,sm:.4,hs:'waves',hv:.3,bl:.05,bd:.75,nk:1.08},
  'Ferb Nandolorean':{w:1,h:1.03,j:.84,ec:'#3b2414',bt:1.3,nl:1.1,sm:.5,hs:'part',hv:.85},
  'JaQuon Barker':{w:1.03,h:.99,j:.86,es:.94,eh:.95,ex:1.04,bt:.95,nw:1.15,nl:.95,lp:1.1,sm:.75,mw:1.1,hs:'waves',hv:.5,hl:.01,bl:0,bd:.35,mus:1.22,leg:1.12,nk:1.25}
 };
 window.F65=F;
 const face=(n,A)=>{const k=n&&F[n],r=rnd(hsh(n||[A.sk,A.hr,A.hcl,A.fh].join())),v=(c,s)=>c+(r()+r()-1)*s,sq=col(typeof skOf==='function'?(A._c!=null?A._c:skOf(A)):0xc68642),dk=sq[0]*.3+sq[1]*.59+sq[2]*.11<.5;return Object.assign({},D,{w:v(1,.06),h:v(1,.05),j:v(.84,.1),es:v(1,.1),ex:v(1,.08),et:v(0,.06),bt:v(1.05,.3),ba:v(0,.2),nw:v(dk?1.1:.94,.14),nl:v(1,.15),eh:v(.95,.12),mw:v(1,.14),lp:v(dk?1.15:.86,.16),sm:r()*.6,hv:v(.95,.25),hl:v(0,.015),bl:r()*.45,bd:v(.8,.25),mus:v(1,.1),leg:v(1,.07),nk:v(1,.1),ec:dk||r()<.45?'#4a2c17':['#4f8fc4','#6c8fa8','#7d9a63','#7a5230'][r()*4|0]},k||{})};
 const HY=2.365,HW=.535,HH=.63,HD=.53;
 // ---- painted face ----
 const TC={},TK=[];
 const faceTex=(f,A,sk,key,N,eb,hc)=>{const kk=key+N+eb;if(TC[kk])return TC[kk];const cv=document.createElement('canvas');cv.width=cv.height=N;const t=cv.getContext('2d'),S=N/.6,X=x=>N/2+x*S,Y=y=>N/2-y*S,lum=sk[0]*.3+sk[1]*.59+sk[2]*.11,dk=lum<.45;
  const rr=(x,y,w,h,r)=>{t.beginPath();const x0=X(x-w/2),y0=Y(y+h/2),W=w*S,H=h*S,q=Math.min(r*S,W/2,H/2);t.moveTo(x0+q,y0);t.arcTo(x0+W,y0,x0+W,y0+H,q);t.arcTo(x0+W,y0+H,x0,y0+H,q);t.arcTo(x0,y0+H,x0,y0,q);t.arcTo(x0,y0,x0+W,y0,q);t.closePath()};
  const dr=shade(sk,.72),rd=blend(sk,dk?[.55,.2,.14]:[.93,.42,.36],.45);
  [-1,1].forEach(s=>{t.fillStyle=css(rd,dk?.16:.22);rr(s*.175,-.095,.09,.05,.02);t.fill();
   const ex=s*.121*f.ex,ey=.004,w=.112*f.es,h=.082*f.es*f.eh;
   t.fillStyle=css(dr,.3);rr(ex,ey-.006,w+.012,h+.016,.03);t.fill();                                  // socket
   t.fillStyle='#fbfaf7';rr(ex,ey,w,h,.026);t.fill();t.save();rr(ex,ey,w,h,.026);t.clip();
   const ix=ex-s*.008,iw=.066*f.es,ih=.078*f.es,g=t.createLinearGradient(0,Y(ey+ih/2),0,Y(ey-ih/2));g.addColorStop(0,css(shade(f.ec,.5)));g.addColorStop(1,css(shade(f.ec,1.35)));t.fillStyle=g;rr(ix,ey-.004,iw,ih,.024);t.fill();
   t.fillStyle='#0b0908';rr(ix,ey-.002,iw*.5,ih*.56,.014);t.fill();t.fillStyle='rgba(20,12,8,.28)';t.fillRect(X(ex-w),Y(ey+h/2),w*2*S,h*.24*S);t.fillStyle='#fff';rr(ix-.014,ey+.02*f.es,.02,.022,.006);t.fill();t.fillStyle='rgba(255,255,255,.55)';rr(ix+.015,ey-.024*f.es,.012,.012,.004);t.fill();t.restore();
   if(f.fem){t.fillStyle='#120c0a';[[.072,.03,.5],[.066,.012,.15]].forEach(q=>{t.save();t.translate(X(ex+s*q[0]*f.es),Y(ey+q[1]));t.rotate(-s*q[2]);t.fillRect(-.018*S,-.005*S,.036*S,.011*S);t.restore()})}
   t.fillStyle=css(shade(sk,.3));t.save();t.translate(X(ex),Y(ey+h/2));t.rotate(-s*f.et);t.fillRect(-w*.53*S,-.009*S,w*1.06*S,.016*S);t.restore();
   if(eb){t.fillStyle='rgba(14,14,16,.9)';rr(s*.14,-.085,.11,.03,.008);t.fill()}});
  const P2=(pts,cl_)=>{t.beginPath();pts.forEach((p,i)=>{const x=X(p[0]),y=Y(p[1]);if(!i)t.moveTo(x,y);else if(p.length===4)t.quadraticCurveTo(x,y,X(p[2]),Y(p[3]));else t.lineTo(x,y)});if(cl_!==0)t.closePath()};
  const hcl=col(A.hcl||'#2b1b12'),fhc=f.bc?col(f.bc):shade(hcl,.95),bwc=css(blend(hcl,[.07,.05,.04],.35),.95);
  // eyebrows: thick toward the nose, thin at the end
  [-1,1].forEach(s=>{const c=.121*f.ex,y=.072+.012*f.es,th=.026*f.bt,a=f.ba*.05,x0=c-.066,x1=c+.07;t.fillStyle=bwc;P2([[s*x0,y-a*.9-th*.5],[s*(x0+.003),y-a*.9+th*.5],[s*(c+.02),y+.014+a*.5+th*.5,s*x1,y-.008+a],[s*(c+.02),y+.008+a*.5-th*.3,s*x0,y-a*.9-th*.5]]);t.fill()});
  // facial hair
  {const fh=A.fh||0,MY=-.19,m2=.17*f.mw/2,d=cl(f.bd,0,1),c=blend(sk,fhc,.4+.58*d),al=.55+.45*d;
   const mus=(w,ends)=>{t.fillStyle=css(c,al);const th=.016+.016*d;P2([[0,MY+.034],[-w*.5,MY+.036,-w,MY+(ends?-.004:.016)],[-w-.012,MY+(ends?-.004:.018)],[-w*.75,MY+.036+th*1.5,-.012,MY+.036+th],[0,MY+.03+th],[.012,MY+.036+th],[w*.75,MY+.036+th*1.5,w+.012,MY+(ends?-.004:.018)],[w,MY+(ends?-.004:.016)],[w*.5,MY+.036,0,MY+.034]]);t.fill()};
   const conn=()=>{t.strokeStyle=css(c,al);t.lineWidth=(.012+.008*d)*S;[-1,1].forEach(s=>{P2([[s*(m2+.01),MY],[s*(m2+.016),MY-.045,s*.055,MY-.078]],0);t.stroke()})};
   const chin=w=>{t.fillStyle=css(c,al);P2([[-w,MY-.072],[0,MY-.05,w,MY-.072],[w*1.02,MY-.14],[0,MY-.16,-w*1.02,MY-.14]]);t.fill();rr(0,MY-.043,.035,.022,.008);t.fill()};
   if(fh===2)mus(m2+.006,0);else if(fh===4)chin(.05);else if(fh===5){mus(m2+.006,1);conn();chin(.06)}
   else if(fh===3||fh===1){const st=fh===1||d<.5,yc=-.085,g=t.createLinearGradient(0,Y(yc),0,Y(yc-.09));   // the shell behind is beard colored all over: paint the skin back in above the cheek line and around the mouth
    t.save();t.filter='none';t.fillStyle=css(sk);P2([[-.212,yc+.03],[-.212,yc-.004],[-.15,yc-.012,-.118,yc-.055],[-.105,MY+.045,-m2-.02,MY+.03],[-m2-.012,MY+.01,-m2-.006,MY-.01],[-m2*.9,MY-.05,-.035,MY-.055],[0,MY-.046,.035,MY-.055],[m2*.9,MY-.05,m2+.006,MY-.01],[m2+.012,MY+.01,m2+.02,MY+.03],[.105,MY+.045,.118,yc-.055],[.15,yc-.012,.212,yc-.004],[.212,yc+.03]]);t.fill();t.restore();
    mus(m2+.014,1);if(d>.3&&fh===3){t.fillStyle=css(f._bc);rr(0,MY-.053,.032,.026,.008);t.fill()}}}
  const my=-.19,mw=.17*f.mw,lc=f.lc?col(f.lc):dk?blend(sk,[.5,.2,.18],.5):blend(sk,[.82,.36,.34],.6),b=f.sm*.022;t.lineCap='round';t.lineJoin='round';
  const arc=(y,lw,c,ww)=>{t.strokeStyle=css(c);t.lineWidth=lw*S;t.beginPath();t.moveTo(X(-mw/2*ww),Y(y+b));t.quadraticCurveTo(X(0),Y(y-b),X(mw/2*ww),Y(y+b));t.stroke()};arc(my-.011*f.lp,.02*f.lp,lc,.8);arc(my+.008*f.lp,.014*f.lp,shade(lc,.85),.8);arc(my,.0085,shade(lc,.33),1.02);
  const T=new T3.CanvasTexture(cv);T.anisotropy=4;T.premultiplyAlpha=true;TK.push(kk);if(TK.length>260){const o=TK.shift();try{TC[o].dispose()}catch(e){}delete TC[o]}return TC[kk]=T};
 const plane=(w,h,T)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshLambertMaterial({map:T,transparent:true,premultipliedAlpha:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.k27=1;return m};
 // ---- hair ----
 const HSN={1:'short',2:'afro',3:'mohawk',4:'long',5:'swept',6:'locs',7:'locs',8:'waves',9:'taper',10:'curls',11:'corn',12:'hightop',13:'bun',14:'mullet',15:'twists'};window.HSN65=HSN;
 const hair=(P,f,A,hi,hel,key)=>{const H=A.hr;if(!H)return;const hc=col(A.hcl||'#2b1b12'),h2=f.hd?col(f.hd):null,R=rnd(hsh(key+'h')),st=(H<=3||H===5)&&f.hs?f.hs:H===4&&f.hs==='long'?'long':HSN[H]||'short';
  const W=HW*f.w,hh=HH*f.h,top=HY+hh/2,hw=W/2,hd=HD/2,T=k=>shade(hc,k*(.96+R()*.08)),V=f.hv,hlY=HY+.185+f.hl,sk=f._sk,kk=hi?2:1;
  if(hel){if(st==='locs'||st==='long')locs(.1);else if(st==='mullet')B(P,0,HY-.24,hd+.03,W*.8,.2,.08,T(.95),{r:.03});return}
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
  function locs(yt){const ln=f.ln||.3,n=hi?7:5,w=(HD+.02)/n;const one=(x,z,l)=>{const a=R()*.05;let y=HY+(yt==null?.2:yt);const c=T(1);const seg=hi?3:2;for(let q=0;q<seg;q++){const L=(y-(HY-.06)+l)/(seg-q)*1;B(P,x+(R()-.5)*.012,y-L/2,z+(R()-.5)*.01,w*(.88-.08*q),L+.014,w*(.88-.08*q),shade(c,1-.05*q),{r:.02,k:kk});y-=L;if(y<HY-l-.05)break}};
   [-1,1].forEach(s=>{for(let i=1;i<n;i++)one(s*(hw+.035),-hd-.01+w*(i+.5),ln*(.75+R()*.35)+(i<2?-.1:0))});for(let i=0;i<n+1;i++)one(-hw+(W)/(n)*i,hd+.03,ln*(.9+R()*.3))}
  const balls=(n,rows,sz,lift,o)=>{o=o||{};const w=(W+.02)/n;for(let L=0;L<rows;L++)for(let i=0;i<n;i++)for(let k=0;k<n;k++){const u=(i+.5)/n*2-1,v=(k+.5)/n*2-1;if(L&&Math.hypot(u,v)>1.05-.2*L)continue;const q=w*sz*(.85+R()*.35);B(P,u*(hw+.01-w*.1)+(R()-.5)*.016,top+.012+lift*V*(1-.35*(u*u+v*v)/2)+L*.055*V+(R()-.5)*.016,v*(hd+.01-w*.1)+(R()-.5)*.016,q,q*(o.tall||1),q,T(1.03),{r:q*.3,k:kk,g:.06,rot:[(R()-.5)*.9,R()*1.2,(R()-.5)*.9]})}};
  if(st==='waves')base(.004+.008*V,HY-.03,.3+.35*(1-V),blend(hc,sk,.08+.18*(1-V)));
  else if(st==='buzz')base(.01+.006*V,HY-.05,.15);
  else if(st==='corn'){base(.006,HY-.06,.35,blend(hc,sk,.22));const n=hi?7:5;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=u*(hw-.03);for(let k=0;k<(hi?6:3);k++){const m=hi?6:3,z=-hd+.02+(HD-.04)*(k+.5)/m;B(P,x,top+.012-.012*u*u,z,W/n*.66,.036,(HD)/m*1.05,T(1),{r:.016,k:kk})}B(P,x,top-.05,-hd-.008,W/n*.62,.1,.03,T(1),{r:.013,k:kk});B(P,x*.96,HY-.0,hd+.018,W/n*.62,.5,.036,T(.95),{r:.016,k:kk})}}
  else if(st==='short'){base(.014,HY-.06,.18);tiles(5,4,(u,v)=>(.05+.025*R()+(v<0?.018:0))*V);fringe(6,.115*V+.03,.03,{tilt:.05})}
  else if(st==='crop'){base(.01,HY-.05,.45);tiles(5,4,(u,v)=>(.05+.02*R()+.03*(v<-.3))*V);fringe(6,.1,.03,{tilt:.1,arc:.25})}
  else if(st==='swept'){base(.014,HY-.07,.2);tiles(5,4,(u,v)=>(.07+.05*(1-(v+1)/2)+.02*R()+.02*(u+1)/2)*V,{rot:(u,v)=>[.14,0,-.08]});fringe(6,.085,.034,{tilt:-.22,lean:-.25})}
  else if(st==='part'){base(.014,HY-.07,.16);tiles(5,4,(u,v,i)=>i===1?.03:(.07+.045*(1-(v+1)/2)+.02*R()+(i>1?.02:0))*V,{rot:(u)=>[.08,0,u>-.3?-.13:.12]});fringe(6,.09,.032,{tilt:-.18,lean:-.2})}
  else if(st==='mullet'){base(.014,HY-.05,.2);tiles(5,4,(u,v)=>(.06+.03*R())*V);fringe(6,.11,.03,{});for(let i=0;i<4;i++)B(P,(-1.5+i)*W/4.2,HY-.17,hd+.03,W/4*1.05,.5+R()*.05,.07,T(.95),{r:.028,k:kk})}
  else if(st==='mohawk'){base(.006,HY-.04,.55);tiles(5,5,(u,v,i)=>i===2?(.16-.03*v+.02*R())*V:i===1||i===3?.02:0)}
  else if(st==='hightop'){base(.01,HY-.05,.5);B(P,0,top+.09*V,0,W*.98,.2*V+.03,HD*.98,T(1),{r:.045,tx:1.05,tz:1.04,g:.1,k:hi?3:2});}
  else if(st==='taper'){base(.012,HY-.03,.5);balls(hi?7:5,hi?2:1,1.35,.012,{});if(hi)for(let i=0;i<7;i++)B(P,((i+.5)/7*2-1)*(hw-.02),top-.018-R()*.02,-hd-.012,W/7*1.05,.07+R()*.02,.05,T(1.02),{r:.02,k:2,rot:[R()*.5,0,(R()-.5)*.9]});else fringe(5,.07,.04,{})}
  else if(st==='twists'){base(.012,HY-.02,.55);balls(hi?6:4,1,1.05,.03,{tall:1.7})}
  else if(st==='curls'){base(.022,HY-.04,.1);const n=hi?7:5;balls(n,hi?3:2,1.45,.02,{});for(let r2=0;r2<(hi?3:2);r2++)for(let i=0;i<n;i++){const q=W/n*(1.25+R()*.3),y=top-.045-r2*(hi?.075:.11),o=()=>({r:q*.3,k:kk,rot:[R()*.8,R()*.8,R()*.8]});if(!(r2>0&&i<1))[-1,1].forEach(e=>B(P,e*(hw+.014),y,-hd+HD/n*(i+.5),q*.8,q,q,T(1),o()));B(P,-W/2+W/n*(i+.5),y-.03,hd+.014,q,q,q*.8,T(.95),o());if(!r2)B(P,-W/2+W/n*(i+.5),top-.03,-hd-.014,q,q*.9,q*.7,T(1.02),o())}}
  else if(st==='afro'){const RX=hw+.09*V,RY=.17*V;base(.03,HY-.07,0);const n=hi?7:5;for(let i=0;i<n;i++)for(let k=0;k<n;k++){const u=(i+.5)/n*2-1,v=(k+.5)/n*2-1,d=(u*u+v*v)/2,q=RX*2/n*1.35;if(d>.86)continue;B(P,u*RX,top+RY*(1-.75*d)-.05,v*(hd+.09*V),q,q*1.2+.05,q,T(1.03),{r:q*.28,k:kk,rot:[R()*.4,R(),R()*.4]})}
   for(let r2=0;r2<(hi?4:2);r2++)for(let i=0;i<n;i++){const q=RX*2/n*1.25,y=top+.01-r2*(hi?.075:.14),o={r:.035,k:kk,rot:[R()*.4,0,R()*.4]};[-1,1].forEach(e=>B(P,e*(hw+.05*V),y,((i+.7)/n*2-1)*(hd+.03)+.02,.12,q,q,T(.98),o));B(P,((i+.5)/n*2-1)*RX*.93,y,hd+.05*V,q,q,.12,T(.94),o)}}
  else if(st==='locs'){base(.03,HY-.05,0);tiles(hi?6:4,hi?5:3,()=>.045+.02*R());locs()}
  else if(st==='bun'){base(.02,HY-.06,0);B(P,0,top+.03,hd-.02,.2,.19,.2,T(1.02),{r:.07,k:hi?3:2});B(P,0,top-.045,hd-.005,.13,.05,.13,shade(hc,.6),{r:.02})}
  else if(st==='long'){base(.024,HY-.02,0);tiles(5,4,()=>.045+.02*R());fringe(6,.07,.03,{arc:.5});[-1,1].forEach(s=>{for(let i=0;i<3;i++)B(P,s*(hw+.022),HY-.06-R()*.04,-.1+i*.145,.06,.56,.155,T(.98),{r:.026,k:kk})});for(let i=0;i<4;i++)B(P,(-1.5+i)*W/4,HY-.1-R()*.04,hd+.028,W/4*1.1,.64,.07,T(.94),{r:.028,k:kk})}
  if(A.hb){const c=col(A.hb),y=HY+.2,e=st==='locs'||st==='long'?.1:.07;B(P,0,y,0,W+e,.07,HD+e,c,{r:.02})}};
 const beard=(P,f,A,hi)=>{const fh=A.fh||0;if(!fh)return 0;const hc=f.bc?col(f.bc):shade(A.hcl||'#2b1b12',.95),sk=f._sk,W=HW*f.w,hh=HH*f.h,jw=W*f.j,bot=HY-hh/2,d=cl(f.bd,0,1),c=blend(sk,hc,.4+.58*d);
  if(fh===2)return 0;if(fh===4||fh===5){if(f.bl>.12){const l=.1*f.bl;B(P,0,bot+.02-l/2,-HD/2+.018,.1,.05+l,.05,c,{r:.018,tx:1.2,k:hi?2:1,g:.06})}return 0}
  const st=fh===1,c2=f._bc=st?blend(sk,hc,.3):c,T=st?.002:.002+.016*f.bl,L=st?0:.13*f.bl,yc=HY-.085,hj=HY-.07-bot,at=y=>mix(jw,W,cl((y-bot)/hj,0,1)),y0=bot-L-T,w0=at(bot)+T*2;
  B(P,0,(y0+yc)/2,-.04-T,w0,yc-y0,HD-.08+T*2,c2,{r:.058,flat:1,tx:(W+T*2)/w0,ct:st||d<.5?blend(c2,sk,.55):null,g:.06,k:hi?4:2});
  [-1,1].forEach(s=>B(P,s*(W/2-.004),HY-.03,-.085,.012+T*2,.13,.08,blend(c2,sk,st?.6:.1),{r:.005,ct:blend(c2,sk,st?.8:.35),g:0}));return T};

 const FN=window.FN65=Symbol('fn'),CG={},lumC=c=>{c=col(c);return c[0]*.3+c[1]*.59+c[2]*.11};
 // o: {n name, hi, helmet, sleeve, glove, shoe, sock}
 window.blk27=function(j,s,ap,lb,o){o=o||{};const G=new T3.Group(),A=ap||{sk:2,hr:1,fh:0,hcl:'#2b1b12'},hi=!!o.hi,lo=!hi&&!!o.lo,uni=o.civ?0:1,nm=o.n||A[FN],f=face(nm,A),sk=col(A._c!=null?A._c:typeof skOf==='function'?skOf(A):0xc68642),key=[nm||'',A._c,A._s,A.sk,A.skx,A.hr,A.hcl,A.fh,A.hb].join('~'),hel=!!o.helmet,NP=()=>{const p=Part();p.k=hi?3:1;p.lo=lo;return p};f._sk=sk;
  const c1=col(j.c1).map(v=>.035+v*.965),c2=col(j.c2||'#fff'),pc=col(j.pc||0xf3f2ef),mu=cl(f.mus,.85,1.25),lg=cl(f.leg,.9,1.12),black=[.09,.09,.1];
  const T=NP();
  // hips, belt, torso, pads, collar, neck
  B(T,0,1.055,0,.68,.17,.38,pc,{r:.05});B(T,0,1.148,0,.67,.05,.385,black,{r:.014,g:0});B(T,0,1.148,-.192,.08,.042,.02,[.78,.79,.81],{r:.008,g:0});
  B(T,0,1.5,0,.63,.68,.36,c1,{r:.05,tx:1.4,tz:1.16,g:.16});B(T,0,1.835,0,1,.25,.45,c1,{r:.085,g:.06,tx:.94,tz:.94});
  [-1,1].forEach(q=>B(T,q*.33,1.935,0,.3,.085,.4,shade(c1,1.06),{r:.036,rot:[0,0,-q*.16],g:0}));
  if(j.d>1)B(T,0,1.335,0,.716,.085,.39,c2,{r:.03,g:0});if(j.d==1&&uni)B(T,0,1.5,0,.648,.62,.15,c2,{r:.01,tx:1.37,g:.1});
  if(!uni){if(j.d==1){const a=.045;B(T,0,1.66,-.2,.3,.6,.03,[.96,.96,.95],{r:.01,g:0,tx:1.15,rot:[a,0,0]});B(T,0,1.68,-.22,.085,.5,.025,c2,{r:.01,g:.1,tx:.75,rot:[a,0,0]});B(T,0,1.915,-.236,.1,.07,.03,shade(c2,.9),{r:.012,g:0,rot:[a,0,0]});[-1,1].forEach(q=>B(T,q*.165,1.69,-.218,.085,.52,.03,shade(c1,lumC(c1)<.12?1.9:.82),{r:.012,g:0,rot:[a,0,q*-.16]}));[1.36,1.25].forEach(y=>B(T,0,y,-.2,.03,.03,.014,shade(c1,lumC(c1)<.12?2.6:.6),{r:.006,g:0}))}else B(T,0,1.5,-.196,.02,.5,.014,shade(c1,lumC(c1)<.12?1.6:.86),{r:.005,g:0,rot:[.045,0,0]});
   if(A.chn)[[.17,1.73],[.14,1.8]].forEach(([w,y])=>[-1,1].forEach(q=>{const h=1.95-y;B(T,q*w/2,(1.95+y)/2,-.245,.03,Math.hypot(w,h),.022,'#e6eaf0',{r:.008,g:0,rot:[0,0,-q*Math.atan2(w,h)]})}))}
  B(T,0,1.965,0,.36,.05,.33,uni||j.d>1?c2:shade(c1,.9),{r:.02,g:0});B(T,0,2.03,.015,.25*f.nk,.16,.24*f.nk,shade(sk,.86),{r:.045});
  // head
  const W=HW*f.w,hh=HH*f.h;{const yj=HY-.07,yb=HY-hh/2,yt=HY+hh/2;B(T,0,(yj+yt)/2,0,W,yt-yj,HD,sk,{r:.06,g:0,flat:-1,k:hi?4:2});B(T,0,(yj+yb)/2,-HD*.03,W*f.j,yj-yb,HD*.94,sk,{r:.06,flat:1,tx:1/f.j,tz:1/.94,oz:HD*.03,g:.07,k:hi?4:2})}
  if(!hel)[-1,1].forEach(q=>{B(T,q*(W/2*mix(f.j,1,.5)+.014),HY-.015,.03,.05,.125,.085,sk,{r:.02});if(hi)B(T,q*(W/2*mix(f.j,1,.5)+.036),HY-.012,.022,.012,.07,.04,shade(sk,.78),{r:.005})});
    B(T,0,HY-.068,-HD/2-.01,.088*f.nw,.108*f.nl,.06,shade(sk,1.02),{r:.022,tx:.5,tz:.35,oz:.016,g:.06});
  hair(T,f,A,hi,hel,key);f._bt=beard(T,f,A,hi)||0;
  const fp=plane(.6,.6,faceTex(f,A,sk,key,hi?512:lo?128:256,hel&&hsh(key)%5<2?1:0));fp.position.set(0,HY,-HD/2-.0025-f._bt);fp.rotation.y=PI;G.add(fp);G.hd=fp;
  if(hel){const Q=hi?NP():T,h=col(j.hc||0xeeeeee),g=[.66,.68,.71],hw=W/2+.055,y1=HY+hh/2+.07,y0=HY-.2,zb=HD/2+.085,zf=-HD/2-.05;
   const ym=(y1+y0)/2,zc=(zb+zf)/2,hk=hi?4:2;B(Q,0,ym,zc,hw*2,y1-y0,zb-zf,h,{r:.075,g:.12,k:hk,no:(e,s)=>s<0&&e!==0});B(Q,0,ym-.01,.035,hw*2-.03,y1-y0-.05,zb-.01+HD/2-.05,[.11,.11,.12],{r:.05,g:0});
   B(Q,0,HY+.25,zf+.05,hw*2-.006,.2,.09,h,{r:.044,g:0,k:hk});[-1,1].forEach(q=>{B(Q,q*(hw-.038),HY-.13,zf+.12,.07,.25,.2,h,{r:.034,g:.1,k:hk});B(Q,q*(hw-.03),HY+.1,zf+.1,.05,.3,.1,h,{r:.024,g:0,k:hk});B(Q,q*(hw+.002),HY-.02,.075,.014,.075,.075,[.1,.1,.11],{r:.006,g:0})});
   B(Q,0,y1+.001,(zb+zf)/2,.1,.016,zb-zf-.12,c2,{r:.007,g:0});B(Q,0,HY+.24,zf-.002,.1,.11,.014,c2,{r:.006,g:0});B(Q,0,HY+.12,zb+.002,.1,.3,.014,c2,{r:.006,g:0});
   const br=(x,y,z,w,hh2,d)=>B(Q,x,y,z,w,hh2,d,g,{r:.011,g:0,k:hi?2:1}),zm=zf-.09;[-.075,-.165,-.255].forEach((y,i)=>{const w=i===2?.34:.5;br(0,HY+y,zm,w,.024,.024);[-1,1].forEach(q=>{const x0=q*w/2,x1=q*(hw-.03),dx=x1-x0,dz=zf+.06-zm,L=Math.hypot(dx,dz);B(Q,(x0+x1)/2,HY+y,(zm+zf+.06)/2,.024,.024,L+.02,g,{r:.011,g:0,k:hi?2:1,rot:[0,Math.atan2(dx,dz),0]})})});[-1,1].forEach(q=>{br(q*.085,HY+.02,zm,.022,.57,.022);B(Q,q*.085,HY+.245+.02,zf-.04,.022,.022,.11,g,{r:.01,g:0,k:1})});br(0,HY-.255,zm,.19,.024,.024);
   B(Q,0,HY-hh/2-.01,zf+.03,.17,.07,.05,[.95,.95,.95],{r:.02});[-1,1].forEach(q=>B(Q,q*.19,HY-hh/2+.035,zf+.06,.26,.022,.016,[.9,.9,.9],{r:.006,rot:[0,q*-.35,q*.35],g:0,k:1}));if(hi){const m=mesh(Q,MATS);G.add(m);G.hel=m}}
  G.add(mesh(T));
  // arms
  const gl=o.glove?col(o.glove):null,lng=!uni&&!(j.d==2)&&!o.short;
  G.A=[-1,1].map(q=>{const a=new T3.Group();a.position.set(q*.64,1.85,0);const U=NP(),aw=.2*mu;
   if(lng){const w=.245*Math.min(mu,1.08);B(U,-q*.02,-.24,0,w,.58,w*1.15,c1,{r:.055,tx:1.1,tz:1.1,g:.1})}
   else{B(U,-q*.02,-.055,0,.3*(uni?1:.94),.36,.36*(uni?1:.92),c1,{r:.06,tx:.93,tz:.96,g:.14});B(U,-q*.02,-.205,0,.308*(uni?1:.94),.042,.366*(uni?1:.92),c2,{r:.014,g:0});B(U,-q*.01,-.32,0,aw,.3,aw*1.12,sk,{r:.045,tx:1.06,g:.06})}a.add(mesh(U));
   const E=new T3.Group();E.position.set(0,-.46,0);a.add(E);a.F=E;const V=NP();if(lng){B(V,0,-.14,0,.205,.4,.225,shade(c1,.97),{r:.045,tx:1.2,tz:1.18,g:.08});if(j.d==1)B(V,0,-.335,0,.19,.03,.21,[.95,.95,.94],{r:.01,g:0})}else B(V,0,-.125,0,aw*.82,.35,aw*.9,sk,{r:.045,tx:1.2,tz:1.2,g:.06});
   if(uni)B(V,0,-.255,0,aw*.9,.06,aw*.98,c2,{r:.016,g:0});const k=gl||sk;B(V,0,-.37,-.004,.135,.15,.2,k,{r:.035,g:.08});B(V,-q*.012,-.375,-.118,.07,.11,.055,k,{r:.022,rot:[-.25,0,0]});if(hi){for(let i=0;i<4;i++)B(V,-q*.01,-.462,-.078+i*.05,.105,.085,.047,k,{r:.019,rot:[0,0,-q*.16]})}else B(V,-q*.01,-.455,-.004,.105,.08,.19,k,{r:.03});E.add(mesh(V));G.add(a);return a});
  // legs
  G.L=[-1,1].map(q=>{const l=new T3.Group();l.position.set(q*.2,1.05,0);l.rotation.order='YXZ';const U=NP(),w=.285*lg,x0=-q*(.318-.318)+q*(w-.285)*.25;B(U,x0,-.235,0,w*.88,.6,.31*lg,pc,{r:.055,tx:1.16,tz:1.14,g:.1});B(U,x0+q*w*.475,-.235,0,.022,.56,.075,uni?c2:pc,{r:.008,g:0,rot:[0,0,-q*.035]});if(hi&&uni)B(U,x0*.7,-.2,-.158*lg,w*.5,.24,.03,shade(pc,1),{r:.014,g:.03,rot:[.04,0,0]});l.add(mesh(U));
   const K=new T3.Group();K.position.set(0,-.52,0);l.add(K);l.S=K;const V=NP(),so=col(o.sock||j.c2||'#fff');if(!uni)B(V,0,-.2,0,.25,.5,.285,pc,{r:.045,tx:1.08,tz:1.06,g:.1});else{B(V,0,-.035,0,.245*Math.min(lg,1.12),.21,.27,pc,{r:.05,g:.05});if(hi)B(V,0,-.015,-.128,.165,.13,.035,shade(pc,.97),{r:.016,g:.05});B(V,0,-.16,.004,.19,.06,.215,sk,{r:.02,g:0});B(V,0,-.305,.004,.195,.27,.225,so,{r:.035,tx:1.06,g:.06});[-.225,-.275].forEach((y,i)=>B(V,0,y,.004,.212,.024,.242,i?c1:[.97,.97,.97],{r:.008,g:0}))}
   const sh=col(o.shoe||0x1b1c20);B(V,0,-.445,-.055,.215,.115,.36,sh,{r:.045,tx:.95,tz:.84,oz:.03,g:.1});B(V,0,-.505,-.058,.225,.036,.375,[.95,.95,.95],{r:.014,g:0});if(hi&&uni){B(V,0,-.398,-.1,.1,.02,.16,[.93,.93,.93],{r:.008,g:0,rot:[.22,0,0]});[-1,1].forEach(e=>B(V,e*.108,-.45,-.04,.008,.035,.14,[.93,.93,.93],{r:.003,g:0,rot:[.25,0,0]}))}K.add(mesh(V));G.add(l);return l});
  if(lb&&lb.num!==''&&lb.num!=null){const nc=j.nc||'#fff',pp=(tx,w,h,y,bk)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));const e=bk?1:-1,a=.068;m.position.set(0,y,e*(.1905+(y-1.16)*.045+.012));if(!bk)m.rotation.set(0,PI,0);m.rotation.order='YXZ';m.rotation.x=a*.6;m.k27=1;G.add(m)},t=tex(String(lb.num),80,nc);
   pp(t,.44,.44,1.53,0);pp(t,.5,.5,1.44,1);const m=new T3.Mesh(new T3.PlaneGeometry(.8,.18),new T3.MeshBasicMaterial({map:texN(String(lb.nm||''),nc),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(0,1.79,.236);m.k27=1;G.add(m)}
  {const q=new T3.Mesh(CG[hi?24:12]||(CG[hi?24:12]=new T3.CircleGeometry(.7,hi?24:12)),SHM);q.rotation.x=-PI/2;q.position.y=.04;G.add(q)}
  const bs=A.bds||[.93,1,1.1][A.bd==null?1:A.bd];G.rotation.order='YXZ';G.scale.set(s*bs,s*(A.hts||[.94,1,1.07][A.ht==null?1:A.ht]),s*bs);G.ar=true;G.v27=1;return G};
//WOMEN
}catch(e){console.log('m365',e)}})();
