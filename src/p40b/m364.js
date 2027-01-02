// m364 (2027-01-02) NEW PLAYER MODELS, FROM ZERO. Tyler: "They look the exact same, not only that they look nothing like their counterpart, start over on
// the player models, none of that is worth keeping". No more boxes: a sculpted head (skull, brow, nose, lips, jaw, ears) with a painted face, hair with real
// volume, beards that follow the jaw, and a body with shoulders, arms, hands, thighs, calves and shoes. Each star has his own face shape (F27).
// The joints stay where they always were (hips 1.05, shoulders 1.85, elbows, knees, head 2.36), so every move in the game works the same.
(()=>{try{
 const cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)},gs=(x,s)=>Math.exp(-x*x/(2*s*s)),PI=Math.PI;
 const C3=new T3.Color(),col=c=>{C3.set(c==null?0xffffff:c);return [C3.r,C3.g,C3.b]},shade=(c,k)=>{const a=Array.isArray(c)?c:col(c);return a.map(v=>cl(v*k,0,1))},blend=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
 const hx=a=>'rgb('+a.map(v=>Math.round(cl(v,0,1)*255)).join()+')',rga=(a,o)=>'rgba('+a.map(v=>Math.round(cl(v,0,1)*255)).join()+','+o+')';
 const hsh=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0},rnd=s=>()=>{s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return((s^s>>>14)>>>0)/4294967296};
 const nz=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
 // ---- a part collects smooth shapes with crisp color edges into one mesh ----
 const MAT=new T3.MeshLambertMaterial({vertexColors:true}),MATS=new T3.MeshPhongMaterial({vertexColors:true,shininess:70,specular:0x555555});
 const Part=()=>({p:[],n:[],c:[]});
 const gridN=(P,nu,nv,wrap)=>{const N=new Float32Array(P.length);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=(j*(nu+1)+i)*3,b=a+3,c=a+(nu+1)*3,d=c+3;for(const [q,r,s] of [[a,c,b],[b,c,d]]){const ux=P[r]-P[q],uy=P[r+1]-P[q+1],uz=P[r+2]-P[q+2],vx=P[s]-P[q],vy=P[s+1]-P[q+1],vz=P[s+2]-P[q+2],X=uy*vz-uz*vy,Y=uz*vx-ux*vz,Z=ux*vy-uy*vx;for(const k of [q,r,s]){N[k]+=X;N[k+1]+=Y;N[k+2]+=Z}}}
  if(wrap)for(let j=0;j<=nv;j++){const a=j*(nu+1)*3,b=a+nu*3;for(let k=0;k<3;k++){const s=N[a+k]+N[b+k];N[a+k]=N[b+k]=s}}let dt=0;for(let j=0;j<=nv;j++){let cx=0,cy=0,cz=0;for(let i=0;i<=nu;i++){const k=(j*(nu+1)+i)*3;cx+=P[k];cy+=P[k+1];cz+=P[k+2]}cx/=nu+1;cy/=nu+1;cz/=nu+1;for(let i=0;i<=nu;i++){const k=(j*(nu+1)+i)*3;dt+=N[k]*(P[k]-cx)+N[k+1]*(P[k+1]-cy)+N[k+2]*(P[k+2]-cz)}}
  const fl=dt<0?-1:1;for(let i=0;i<N.length;i+=3){const l=(Math.hypot(N[i],N[i+1],N[i+2])||1)*fl;N[i]/=l;N[i+1]/=l;N[i+2]/=l}N.fl=fl;return N};
 // grid of points f(u,v)->[x,y,z] (u around, v down); color(u,v,x,y,z) may return null to leave a hole
 const grid=(pt,nu,nv,f,color,wrap=true,us)=>{const P=new Float32Array((nu+1)*(nv+1)*3);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=f(us?us[i]:i/nu,j/nv),k=(j*(nu+1)+i)*3;P[k]=q[0];P[k+1]=q[1];P[k+2]=q[2]}const N=gridN(P,nu,nv,wrap);
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=(j*(nu+1)+i)*3,b=a+3,c=a+(nu+1)*3,d=c+3,m=[(P[a]+P[d])/2,(P[a+1]+P[d+1])/2,(P[a+2]+P[d+2])/2],u=us?(us[i]+us[i+1])/2:(i+.5)/nu,K=typeof color==='function'?color(u,(j+.5)/nv,m[0],m[1],m[2]):color;if(!K)continue;
   for(const k of (N.fl<0?[a,b,c,b,d,c]:[a,c,b,b,c,d])){pt.p.push(P[k],P[k+1],P[k+2]);pt.n.push(N[k],N[k+1],N[k+2]);pt.c.push(K[0],K[1],K[2])}}};
 // stack of rounded rings [y,rx,rz,cx,cz,squareness]
 const loft=(pt,R,nu,color,caps=3,sub=1)=>{const nv=(R.length-1)*sub,at=v=>{const q=v*(R.length-1),i=Math.min(R.length-2,Math.floor(q)),t=q-i,a=R[Math.max(0,i-1)],b=R[i],c=R[i+1],d=R[Math.min(R.length-1,i+2)],o=[];for(let k=0;k<6;k++){const A=a[k]||0,B=b[k]||0,C=c[k]||0,D=d[k]||0;o.push(sub>1?.5*((2*B)+(-A+C)*t+(2*A-5*B+4*C-D)*t*t+(-A+3*B-3*C+D)*t*t*t):mix(B,C,t))}return o};
  const f=(u,v)=>{const r=at(v),a=u*2*PI,s=Math.sin(a),c=-Math.cos(a),n=2/(2+(r[5]||0)),x=Math.sign(s)*Math.pow(Math.abs(s),n)*r[1],z=Math.sign(c)*Math.pow(Math.abs(c),n)*r[2];return [x+(r[3]||0),r[0],z+(r[4]||0)]};grid(pt,nu,nv,f,color);
  const cap=(v,up)=>{const r=at(v);for(let i=0;i<nu;i++){const a=f(i/nu,v),b=f((i+1)/nu,v),m=[r[3]||0,r[0],r[4]||0],K=typeof color==='function'?color((i+.5)/nu,v,m[0],m[1],m[2]):color;if(!K)continue;const ny=(a[2]-m[2])*(b[0]-m[0])-(a[0]-m[0])*(b[2]-m[2]);for(const q of ((ny>0)===up?[m,a,b]:[m,b,a])){pt.p.push(...q);pt.n.push(0,up?1:-1,0);pt.c.push(...K)}}};if(caps&1)cap(0,R[0][0]>R[R.length-1][0]);if(caps&2)cap(1,R[0][0]<R[R.length-1][0])};
 const ball=(pt,x,y,z,rx,ry,rz,K,nu=10,nv=6)=>grid(pt,nu,nv,(u,v)=>{const a=u*2*PI,h=v*PI;return [x+Math.sin(h)*Math.sin(a)*rx,y+Math.cos(h)*ry,z-Math.sin(h)*Math.cos(a)*rz]},K);
 // a tube along points
 const tube=(pt,L,r,K,nu=6,taper)=>{const V=L.map(q=>new T3.Vector3(...q)),n=V.length-1,F=[];let up=new T3.Vector3(0,0,1);for(let i=0;i<=n;i++){const d=V[Math.min(n,i+1)].clone().sub(V[Math.max(0,i-1)]).normalize();if(Math.abs(d.dot(up))>.95)up=new T3.Vector3(1,0,0);const a=new T3.Vector3().crossVectors(d,up).normalize(),b=new T3.Vector3().crossVectors(a,d).normalize();F.push([a,b]);up=b}
  grid(pt,nu,n,(u,v)=>{const i=Math.round(v*n),a=u*2*PI,R=typeof r==='function'?r(v):r*(taper?1-v*taper:1),[A,B]=F[i],q=V[i];return [q.x+(A.x*Math.cos(a)+B.x*Math.sin(a))*R,q.y+(A.y*Math.cos(a)+B.y*Math.sin(a))*R,q.z+(A.z*Math.cos(a)+B.z*Math.sin(a))*R]},K)};
 const mesh=(pt,mat)=>{const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(pt.p,3));G.setAttribute('normal',new T3.Float32BufferAttribute(pt.n,3));G.setAttribute('color',new T3.Float32BufferAttribute(pt.c,3));const m=new T3.Mesh(G,mat||MAT);m.castShadow=true;m.k27=1;return m};

 // ---------------------------------------------------------------- THE FACES ----------------------------------------------------------------
 // w head width, l head length, j jaw width, ch chin size, nw nose width, nl nose length, np how far it sticks out, lp lips, bt brow thickness, by brow height,
 // ba brow slant, es eye size, ex eyes apart, et eye tilt, ec eye color, ck cheekbones, fd face fullness, hl hairline height, rc receding corners,
 // hv hair volume, hs hair shape, hd 2nd hair color, fade sides, bl beard length, bo beard strength, bc beard color, ear, neck, mus muscles, age
 const D={w:1,l:1,j:1,ch:1,nw:1,nl:1,np:1,lp:1,bt:1,by:0,ba:0,es:1,ex:1,et:0,ec:'#3a2414',ck:1,fd:1,hl:0,rc:0,hv:1,fade:.5,bl:1,bo:1,ear:1,neck:1,mus:1,age:0};
 const F27={
  'Jarsh Fallon':{w:1.05,l:1.06,j:1.12,ch:1.2,nw:1,nl:1.12,np:1.1,lp:.75,bt:1.1,by:-.005,es:.88,ec:'#4a7fae',ck:.95,hl:-.005,hv:1.1,hs:'short',bl:1.25,bo:.92,bc:'#6e4526',neck:1.18,mus:1.1},
  'Jah Sawyer':{w:.98,l:.98,j:.94,ch:.95,nw:1.15,lp:1.15,bt:1,es:1.05,ck:1.1,hv:1,hs:'locs',ln:.34,neck:1.05,mus:1.12},
  'James Smothers-Ninja':{w:.95,l:1.02,j:.9,fd:.95,nw:1.1,lp:1.1,bt:1.05,es:1.02,hs:'curls',hv:.95,neck:.95,mus:.95},
  'Christopher McCunningham':{w:.98,l:1.03,j:1.05,ch:1.1,nw:.9,nl:1.05,lp:.8,bt:1.05,es:.92,ec:'#5b7f9e',ck:1.15,fd:.95,hs:'swept',hv:.8,fade:.8,bo:.55,bl:.3,neck:1.15,mus:1.15},
  'Joseph Shiesty':{w:.95,l:1.05,j:.95,ch:1.05,nw:.9,nl:1.12,np:1.1,lp:.9,bt:.9,es:.92,ec:'#5f86a8',ck:1.2,fd:.94,hs:'swept',hv:1,hd:'#d9b46a',fade:.9,neck:1.02},
  'Fim Willie':{w:.98,l:1.02,j:.95,nw:1.08,lp:1.1,bt:1.15,es:1.08,ck:1,hs:'short',hv:.8,fade:.9,bl:.5,bo:.7,neck:1.05},
  'Eddie Pretty':{w:.98,l:1.02,j:.98,fd:.97,nw:.92,lp:.85,bt:.95,es:.95,ec:'#6d8a5a',ck:1,hs:'swept',hv:1,bo:.4,bl:.2,neck:1},
  'Jack Mascott':{w:1.02,l:1,j:1.02,nw:1.12,lp:1.1,bt:1.1,es:1,ck:1,hs:'short',hv:.55,fade:.95,bl:.7,bo:.95,neck:1.1},
  'Ferb Nandolorean':{w:.97,l:1.06,j:1,ch:1.1,nw:.98,nl:1.08,lp:.95,bt:1.25,es:.98,ec:'#3b2a1a',hs:'swept',hv:.75,bo:.25,bl:.2,neck:1.1},
  'JaQuon Barker':{w:1.04,l:.98,j:1.08,ch:1.05,nw:1.15,lp:1.15,bt:1.1,es:1,ck:1.05,hs:'short',hv:.45,fade:.9,bl:1.1,bo:1,neck:1.25,mus:1.25}
 };
 window.F27=F27;
 // everybody else: his look's hair and beard, with a face of his own that never changes (made from his name)
 window.face27=function(n,A){const k=n&&F27[n];const r=rnd(hsh(n||JSON.stringify([A.sk,A.hr,A.hcl,A.fh]))),v=(c,s)=>c+(r()+r()-1)*s,dark=(A.sk||0)>=3;const o={w:v(1,.07),l:v(1,.06),j:v(1,.12),ch:v(1,.18),nw:v(dark?1.12:.96,.12),nl:v(1,.1),np:v(1,.14),lp:v(dark?1.14:.86,.16),bt:v(1.03,.2),by:v(0,.01),ba:v(0,.1),es:v(1,.1),ex:v(1,.06),et:v(0,.05),ck:v(1,.12),hl:v(0,.018),rc:v(.1,.25),hv:v(1,.25),fade:r(),bl:v(.95,.35),bo:v(.85,.15),ear:v(1,.14),neck:v(1.05,.12),mus:v(1,.1),ec:dark||r()<.45?'#33200f':['#4a7fae','#5f86a8','#6d8a5a','#6b4a24'][r()*4|0]};
  return Object.assign({},D,o,k||{})};
 // head surface: a = angle from the nose (-PI..PI), h = 0 top .. PI bottom
 const HC=2.37;
 const headPt=(F,a,h,lift=0)=>{const rx=.238*F.w,ry=.345*F.l,rz=.308,sa=Math.sin(a),ca=Math.cos(a),sh=Math.sin(h),front=ca>0?ca:0;let y=Math.cos(h)*ry,x=Math.sign(sa)*Math.pow(Math.abs(sa),.86)*Math.pow(sh,.84)*rx,z=-Math.sign(ca)*Math.pow(Math.abs(ca),.86)*Math.pow(sh,.84)*rz;
  const dn=cl(-y/ry,0,1);{const jw=cl(.85*F.j,.66,1);x*=1-(1-jw)*sm((dn-.12)/.4)-(ca>0?.1*jw*sm((dn-.56)/.4):0);if(ca>0)x*=1-.02*gs(y+.1,.045)*(2-F.fd*1.0)}if(ca<0)z*=1-.42*sm(dn*1.15);else z*=1-.05*sm(dn);y+=ca<0?.1*sm(dn):0;x*=mix(1,F.fd,sm(dn*1.6));if(ca>0)x*=1+.06*F.j*gs(y+.185,.035)*sm((Math.abs(sa)-.5)/.4);if(y>.02)x*=1-.06*sm((y/ry-.45)*1.8);
  if(z<0)x*=1-.2*sm(-z/rz);
  const ax=Math.abs(x);
  if(front>.2){const q=(u,s)=>gs(u,s);let d=0;
   const nt=-.078*F.nl,br=.055;                                  // nose: bridge to tip
   if(y<br+.05&&y>nt-.05){const t=cl((br-y)/(br-nt),0,1),low=y<nt?gs(y-nt,.014):1,up=y>br?gs(y-br,.03):1,wd=mix(.021,.034,t)*F.nw;d+=(mix(.016,.094,Math.pow(t,1.2))*F.np)*q(x,wd)*low*up;d+=.033*F.np*q(ax-.037*F.nw,.014*F.nw)*q(y-nt-.006,.017)}
   d-=.026*q(ax-.09*F.ex,.044)*q(y-.032,.03);                    // eye sockets
   d+=.02*q(y-.088,.022)*q(ax-.08,.07);                        // brow bone
   d+=.018*F.ck*q(ax-.148,.04)*q(y+.045,.04);                    // cheekbones
   d+=.02*q(y+.155,.045)*q(x,.07);                                // mouth area
   d+=.017*F.lp*(q(y+.139,.011)*q(x,.048)+1.15*q(y+.168,.013)*q(x,.042))-.01*q(y+.153,.006)*q(x,.055);
   d-=.011*q(y+.2,.017)*q(x,.06);d+=.026*F.ch*q(y+.262,.04)*q(x,.062);   // under the lip, chin
   z-=d*cl((front-.2)*3,0,1)}
  if(lift){const l=Math.hypot(x,y*.9,z)||1;x+=x/l*lift;y+=y/l*lift;z+=z/l*lift}return [x,y+HC,z]};
 // texture space: the front of the face gets most of the pixels
 const KF=3,fw=t=>t*(1+KF)/(1+KF*t),uOf=a=>.5+.5*Math.sign(a)*fw(Math.abs(a)/PI),aOf=u=>{const s=(u-.5)*2,q=Math.abs(s);return Math.sign(s)*PI*q/(1+KF-KF*q)};
 const TC={};
 const paint=(F,A,skc,key,N,eb)=>{const kk=key+'|'+N+'|'+eb;if(TC[kk])return TC[kk];const cv=document.createElement('canvas');cv.width=N;cv.height=N;const t=cv.getContext('2d'),ry=.345*F.l,R=rnd(hsh(key)),lum=skc[0]*.3+skc[1]*.59+skc[2]*.11,dk=lum<.45;
  const NT=48,xt=new Float32Array((NT+1)*(NT+1));for(let j=0;j<=NT;j++){const h=Math.acos(cl(mix(-1,1,j/NT),-1,1));for(let i=0;i<=NT;i++)xt[j*(NT+1)+i]=Math.abs(headPt(F,i/NT*1.72,h)[0])}
  const xOf=(a,y)=>{const q=cl(Math.abs(a)/1.72,0,1)*NT,w=cl((y/ry+1)/2,0,1)*NT,i=Math.min(NT-1,q|0),j=Math.min(NT-1,w|0),f=q-i,g=w-j,k=j*(NT+1)+i;return mix(mix(xt[k],xt[k+1],f),mix(xt[k+NT+1],xt[k+NT+2],f),g)*(a<0?-1:1)};
  const X=(x,y)=>{const t=Math.abs(x);let a=0,b=1.72;for(let i=0;i<14;i++){const m=(a+b)/2;xOf(m,y||0)<t?a=m:b=m}return N*uOf((x<0?-1:1)*(a+b)/2)},XA=a=>N*uOf(a),Y=y=>N*Math.acos(cl(y/ry,-1,1))/PI,U=N/512;
  t.fillStyle=hx(skc);t.fillRect(0,0,N,N);
  const blob=(x,y,rx,rz,c,o)=>{const cx=X(x,y),cy=Y(y),w=Math.abs(X(x+rx,y)-X(x-rx,y))/2,h=Math.abs(Y(y+rz)-Y(y-rz))/2;t.save();t.translate(cx,cy);t.scale(w,h);const g=t.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,rga(c,o));g.addColorStop(1,rga(c,0));t.fillStyle=g;t.fillRect(-1,-1,2,2);t.restore()};
  const red=blend(skc,dk?[.45,.16,.1]:[.86,.38,.3],.5),drk=shade(skc,.62),lit=blend(skc,[1,.95,.88],.5);
  [-1,1].forEach(s=>{blob(s*.14,-.07,.075,.06,red,dk?.2:.16);blob(s*.17,-.15,.06,.1,drk,.34);blob(s*.1,.03,.075,.05,drk,.5);blob(s*.1,-.008,.05,.016,drk,.35+F.age*.3);blob(s*.16,-.16,.05,.1,drk,.25);blob(s*.045,-.07,.02,.05,drk,.42)});
  blob(0,.17,.13,.06,lit,.16);blob(0,-.03,.016,.06,lit,.4);blob(0,-.085,.05,.018,drk,.45);blob(0,-.118,.02,.016,drk,.3);blob(0,-.205,.06,.018,drk,.45);blob(0,-.262,.05,.03,lit,.18);
  for(let i=0;i<(dk?500:900)*U;i++){t.fillStyle=rga(R()<.5?drk:lit,.05);t.fillRect(R()*N,R()*N,2*U,2*U)}
  const hc=col(A.hcl||'#2b1b12'),bc=F.bc?col(F.bc):shade(hc,.95);
  // dots that build up hair: dens(a,y)=0..1 how strong
  const fur=(dens,c,n,len,o)=>{for(let i=0;i<n;i++){const a=(R()*2-1)*PI*.999,y=(R()*2-1)*ry;const q=dens(a,y);if(q<=0||R()>q)continue;const x=XA(a),yy=Y(y),k=.72+R()*.5;t.strokeStyle=rga(shade(c,k),o);t.lineWidth=1.3*U;t.beginPath();t.moveTo(x,yy);t.lineTo(x+(R()-.5)*2*U,yy+len*U*(.6+R()*.8));t.stroke()}};
  const fill=(dens,c,o)=>{const st=Math.max(2,2*U);for(let px=0;px<N;px+=st)for(let py=0;py<N;py+=st){const q=dens(aOf((px+st/2)/N),Math.cos((py+st/2)/N*PI)*ry);if(q>.02){t.fillStyle=rga(c,cl(q,0,1)*o);t.fillRect(px,py,st,st)}}};
  // the hairline: height at each angle
  const hln=hairline(F);const hairD=(a,y)=>{const e=y-hln(a),sd=Math.abs(a)>1;return A.hr===0?0:sm(e/(sd?mix(.02,.15,F.fade):.014)+.3)};
  if(A.hr!==0){fill(hairD,shade(hc,.8),.93);fur((a,y)=>hairD(a,y)*.9,hc,5200*U,5,.5)}else fill((a,y)=>sm((y-hln(a))/.03)*.2,blend(skc,hc,.6),.5);
  // beard: fh 1 stubble · 2 mustache · 3 full · 4 goatee · 5 mustache + goatee
  const fh=A.fh||0,bx_=(a,y)=>xOf(a,y);
  const must=(a,y)=>{const x=Math.abs(bx_(a,y)),top=-.1-.1*x,bot=-.131-.5*Math.max(0,x-.03);return Math.abs(a)<1?sm((top-y)/.012+.3)*sm((y-bot)/.01+.4)*sm((.088-x)/.02):0},
   mouth=(a,y)=>{const x=bx_(a,y);return Math.hypot(x/.07,(y+.155)/.03)<1},
   goat=(a,y)=>{const x=Math.abs(bx_(a,y));return mouth(a,y)?0:sm((-.182-y)/.014+.2)*sm((.078-x-Math.max(0,-.2-y)*.42)/.022)},
   conn=(a,y)=>{const x=Math.abs(bx_(a,y));const e=Math.hypot(x/.082,(y+.158)/.055);return y<-.1&&y>-.225&&x>.05?sm((e-.84)/.1)*sm((1.16-e)/.1):0},
   full=(a,y)=>{const q=Math.abs(a);if(q>1.72||mouth(a,y))return 0;const line=q<.3?-.205:mix(-.19,.02,Math.pow(cl((q-.3)/1.2,0,1),1.15));return sm((line-y)/.022+.45)*sm((1.72-q)/.12)},
   beard=fh===1||fh===3?(a,y)=>Math.max(full(a,y),must(a,y),conn(a,y)):fh===2?must:fh===4?goat:fh===5?(a,y)=>Math.max(must(a,y),goat(a,y),conn(a,y)):null;
  if(beard){const o=fh===1?.42:F.bo;fill(beard,bc,o*.86);fur(beard,bc,5200*U,fh===1?2.5:6,fh===1?.5:.62)}
  // brows
  [-1,1].forEach(s=>{const y0=.083+F.by,th=.0155*F.bt,n=260*U;for(let i=0;i<n;i++){const q=R(),x=mix(.03,.148,q)*F.ex,w=sm((q+.12)/.3)*(1-q*.62),y=y0+Math.sin(q*2.2)*.014-q*q*.01+F.ba*(q-.5)*.05+(R()+R()-1)*th*1.25*w;t.strokeStyle=rga(shade(blend(hc,[.1,.06,.04],dk?.7:.3),.75+R()*.4),.5);t.lineWidth=1*U;t.beginPath();t.moveTo(X(s*x,y),Y(y));t.lineTo(X(s*(x+mix(.005,.013,q)),y),Y(y+mix(.011,.001,q)));t.stroke()}});
  // eyes
  [-1,1].forEach(s=>{const ex=.09*F.ex,ey=.03,w=.047*F.es,h=.02*F.es,x0=X(s*(ex-w),ey),x1=X(s*(ex+w),ey),xc=X(s*ex,ey),yc=Y(ey),tl=F.et*.02,up=Y(ey+h*1.9)-yc,lo=Y(ey-h*1.7)-yc,yi=Y(ey-.003),yo=Y(ey+.004+tl);
   const sh=()=>{t.beginPath();t.moveTo(x0,yi);t.quadraticCurveTo(xc-(x1-x0)*.06,yc+up,x1,yo);t.quadraticCurveTo(xc+(x1-x0)*.06,yc+lo,x0,yi);t.closePath()};
   sh();t.fillStyle=dk?'#e9e2da':'#f4f1ee';t.fill();t.save();sh();t.clip();const ir=Math.abs(x1-x0)*.235,iy=yc-h*.08;const g=t.createRadialGradient(xc,iy,ir*.2,xc,iy,ir);const e=col(F.ec);g.addColorStop(0,hx(shade(e,1.25)));g.addColorStop(.75,hx(e));g.addColorStop(1,hx(shade(e,.4)));t.fillStyle=g;t.beginPath();t.arc(xc,iy,ir,0,7);t.fill();t.fillStyle='#050505';t.beginPath();t.arc(xc,iy,ir*.46,0,7);t.fill();t.fillStyle='rgba(20,10,5,.35)';t.fillRect(Math.min(x0,x1),yc+up,Math.abs(x1-x0),-up*.42);t.fillStyle='#fff';t.beginPath();t.arc(xc-ir*.35,iy-ir*.38,ir*.2,0,7);t.fill();t.restore();
   t.strokeStyle=hx(shade(skc,.22));t.lineWidth=2.6*U;t.beginPath();t.moveTo(x0,yi);t.quadraticCurveTo(xc-(x1-x0)*.06,yc+up,x1,yo);t.stroke();t.strokeStyle=rga(shade(skc,.5),.8);t.lineWidth=1.3*U;t.beginPath();t.moveTo(x0,yi);t.quadraticCurveTo(xc+(x1-x0)*.06,yc+lo,x1,yo);t.stroke();
   t.strokeStyle=rga(shade(skc,.55),.75);t.lineWidth=1.5*U;t.beginPath();t.moveTo(x0,yi+up*.6);t.quadraticCurveTo(xc,yc+up*1.75,x1,yo+up*.35);t.stroke();
   if(eb){t.fillStyle='rgba(12,12,14,.86)';const a=X(s*(ex-.036),-.04),b=X(s*(ex+.045),-.04);t.fillRect(Math.min(a,b),Y(-.032),Math.abs(b-a),Y(-.055)-Y(-.032))}});
  // nostrils, mouth
  [-1,1].forEach(s=>blob(s*.023*F.nw,-.087*F.nl,.013,.008,shade(skc,.18),.95));
  {const lw=.064*mix(.9,1.08,F.lp-.5),my=-.153,lc=dk?blend(skc,[.42,.16,.15],.45):blend(skc,[.72,.28,.28],.55),uh=.02*F.lp,lh=.028*F.lp,L=X(-lw,my),R_=X(lw,my),M=X(0,my),y0=Y(my);
   t.fillStyle=hx(shade(lc,.82));t.beginPath();t.moveTo(L,y0);t.quadraticCurveTo(X(-.03,my),Y(my+uh*1.1),X(-.011,my),Y(my+uh));t.lineTo(M,Y(my+uh*.76));t.lineTo(X(.011,my),Y(my+uh));t.quadraticCurveTo(X(.03,my),Y(my+uh*1.1),R_,y0);t.closePath();t.fill();
   t.fillStyle=hx(lc);t.beginPath();t.moveTo(L,y0);t.quadraticCurveTo(M,Y(my-lh*2),R_,y0);t.closePath();t.fill();blob(0,my-.013,.028,.007,blend(lc,[1,.85,.8],.5),.5);
   t.strokeStyle=hx(shade(lc,.34));t.lineWidth=2.2*U;t.beginPath();t.moveTo(X(-lw*1.04,my),Y(my+.002));t.quadraticCurveTo(M,Y(my-.003),X(lw*1.04,my),Y(my+.002));t.stroke()}
  const T=new T3.CanvasTexture(cv);T.anisotropy=2;T.generateMipmaps=true;return TC[kk]=T};
 const hairline=F=>a=>{const q=Math.abs(a);if(q<.62)return .212+F.hl-.004*gs(q,.16)+(.007+F.rc*.06)*gs(q-.48,.15);if(q<1.02)return mix(.212+F.hl+F.rc*.03,.06,sm((q-.62)/.4));if(q<1.42)return mix(.06,-.055,sm((q-1.02)/.25));if(q<1.72)return mix(-.055,.02,sm((q-1.42)/.12));return mix(.02,-.2,sm((q-1.72)/.5))};
 // ---- hair with volume ----
 const hair=(pt,F,A,hi,hel)=>{const H=A.hr;if(!H)return;const hc=col(A.hcl||'#2b1b12'),h2=F.hd?col(F.hd):null,hln=hairline(F),ry=.345*F.l;const nu=hi?56:26,nv=hi?26:12;
  const st=F.hs||{1:'short',2:'afro',3:'mohawk',4:'long',5:'swept',6:'locs',7:'locs'}[H]||'short';
  const shell=(lift,c)=>grid(pt,nu,nv,(u,v)=>{const a=(u*2-1)*PI,h=v*PI*.74,p0=headPt(F,a,h),y=p0[1]-HC,e=y-hln(a),k=sm(e/.06+.25);if(e<-.03)return headPt(F,a,h,-.03);let L=lift(a,y,k,p0)*k-.004;if(A.hb)L=mix(Math.min(L,.02),L,sm((Math.abs(h-.97)-.13)/.12));return headPt(F,a,h,L)},(u,v,x,y,z)=>{const a=(u*2-1)*PI;const q=y-HC-hln(a);if(q<-.012)return null;const s=.92+.05*Math.sin(x*95+Math.sin(z*40)*2)+.04*Math.sin(a*37)*sm((.2-(y-HC))/.1)+.14*sm((y-HC-.1)/.25);return shade(c?c(a,y-HC,x,z):hc,s)});
  if(hel){if(st!=='locs'&&st!=='long')return}
  else if(st==='short')shell((a,y,k)=>.007+.03*F.hv*sm((y-.1)/.12));
  else if(st==='swept')shell((a,y,k,p)=>{const top=sm((y-.13)/.1),fr=sm((-p[2]+.02)/.24);return .009+(.03+.05*fr+.016*Math.sin(p[0]*17+.9)+.006*Math.sin(p[0]*62+p[2]*9))*F.hv*top},h2?(a,y,x)=>blend(hc,h2,sm((y-.15)/.12)*(.6+.4*Math.sin(x*70))):null);
  else if(st==='curls')shell((a,y,k,p)=>{const t=sm((y-.02)/.16);return .012+(.055+.024*(Math.sin(p[0]*46)+Math.sin(p[1]*50+p[0]*8)*Math.cos(p[2]*44)))*F.hv*t});
  else if(st==='afro')shell((a,y,k,p)=>.04+(.1+.012*(Math.sin(p[0]*48)+Math.cos(p[2]*46+p[1]*30)))*F.hv*sm((y+.16)/.3));
  else if(st==='mohawk')shell((a,y,k,p)=>.006+(.13*gs(p[0],.055)+.008*Math.sin(p[2]*48)*gs(p[0],.055))*F.hv*sm((y-.03)/.16));
  else if(st==='long'||st==='locs')shell((a,y,k,p)=>.014+(st==='locs'?.022*Math.abs(Math.sin(a*12)):.03*F.hv)*sm((y-.02)/.12)+.008);
  const len=F.ln||.3;
  if(st==='locs'){const R=rnd(hsh('locs'+len)),n=hi?34:18;for(let i=0;i<n;i++){const q=(i+.5)/n,a=(q<.5?-1:1)*mix(1.28,PI,Math.abs(q-.5)*2<.999?1-Math.abs(q*2-1):0),row=i%2,hh=1.25+row*.35,p=headPt(F,a,hh,.012),o=[p[0],p[1],p[2]],out=.05+.03*R(),L=[];const nn=hi?6:4,ll=len*(.85+R()*.3);for(let k=0;k<=nn;k++){const t=k/nn;L.push([o[0]*(1+out*t*2.2)+(R()-.5)*.012,o[1]-ll*t*(1+.1*t)-.04*t,o[2]*(1+out*t)+.03*t+(a<0?0:0)])}tube(pt,L,.021,shade(hc,.8+R()*.45),hi?6:4,.35)}
   if(!hel&&!hi){}}
  if(st==='long'){loft(pt,[[HC+.1,.285,.2,0,.1],[HC-.05,.3,.2,0,.12],[HC-.25,.29,.16,0,.16],[HC-.4,.25,.1,0,.19]],hi?22:12,(u,v,x,y,z)=>z>.0?shade(hc,.75+.5*nz(Math.round(u*40),0,2)):null,2,2)}
  if(A.hb&&!hel)grid(pt,hi?40:20,2,(u,v)=>{const a=(u*2-1)*PI;return headPt(F,a,mix(.87,1.07,v),.034)},col(A.hb))};
 const beard3=(pt,F,A,hi)=>{const fh=A.fh||0;if(fh!==3&&fh!==4&&fh!==5)return;const bc=F.bc?col(F.bc):shade(col(A.hcl||'#2b1b12'),.92),L=.012+.026*F.bl,nu=hi?44:20,nv=hi?16:9;
  grid(pt,nu,nv,(u,v)=>{const a=mix(-1.7,1.7,u),h=mix(1.62,PI*.985,v),p=headPt(F,a,h),y=p[1]-HC,q=Math.abs(a),x=Math.abs(p[0]);let k;if(fh===3){const line=q<.3?-.205:mix(-.2,.02,Math.pow(cl((q-.3)/1.2,0,1),1.15));k=sm((line-y)/.035)*sm((1.7-q)/.14)}else k=sm((-.195-y)/.03)*sm((.08-x-Math.max(0,-.21-y)*.4)/.04);const r=headPt(F,a,h,mix(-.016,L*(fh===3?mix(1,.45,sm((q-.5)/.8)):.8),k));if(q<.9)r[1]-=.022*F.bl*k*sm((-.2-y)/.08);return r},(u,v,x,y,z)=>{const yy=y-HC,a=Math.atan2(x,-z),q=Math.abs(a);return shade(bc,.9+.12*Math.sin(x*120)+.06*Math.sin(yy*90+x*40))},false)};
 const HK=.91,HY=2.05,UPH=.055,bake=(P,k0)=>{for(let i=k0||0;i<P.length;i+=3){P[i]*=HK;P[i+1]=HY+UPH+(P[i+1]-HY)*HK;P[i+2]*=HK}};const KM={};
 const headM=(F,A,skc,key,hi,eb)=>{const nu=hi?60:26,nv=hi?56:24,us=[];for(let i=0;i<=nu;i++){const s=i/nu*2-1;us.push(Math.sign(s)*PI*(.55*Math.abs(s)+.45*Math.pow(Math.abs(s),2.4)))}
  const P=new Float32Array((nu+1)*(nv+1)*3),UV=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=j/nv*PI,q=headPt(F,us[i],h),k=(j*(nu+1)+i)*3;P[k]=q[0];P[k+1]=q[1];P[k+2]=q[2];UV.push(uOf(us[i]),1-j/nv)}
  const N=gridN(P,nu,nv,true);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,c=a+nu+1;N.fl<0?ix.push(a,a+1,c,a+1,c+1,c):ix.push(a,c,a+1,a+1,c,c+1)}bake(P);const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(P,3));G.setAttribute('normal',new T3.Float32BufferAttribute(N,3));G.setAttribute('uv',new T3.Float32BufferAttribute(UV,2));G.setIndex(ix);
  const T=paint(F,A,skc,key,hi?1024:256,eb);const m=new T3.Mesh(G,KM[T.uuid]||(KM[T.uuid]=new T3.MeshLambertMaterial({map:T})));m.castShadow=true;m.k27=1;return m};

 // ---------------------------------------------------------------- THE BODY ----------------------------------------------------------------
 const TOR=(F,pads,mus)=>pads?[[.935,.2*mus,.15],[.965,.262*mus,.19],[1.0,.285*mus,.205],[1.1,.29*mus,.2],[1.22,.295*mus,.2],[1.4,.345*mus,.225,0,0,.25],[1.58,.42*mus,.255,0,0,.5],[1.72,.5,.27,0,0,.6],[1.86,.585,.262,0,.005,.6],[1.95,.53,.225,0,.01,.5],[2.0,.36,.19,0,.012,.2],[2.025,.25,.165,0,.015],[2.05,.168,.145,0,.02]]:[[.935,.2*mus,.15],[.965,.262*mus,.185],[1.0,.285*mus,.2],[1.12,.27*mus,.185],[1.24,.275*mus,.185],[1.42,.325*mus,.21,0,0,.25],[1.6,.39*mus,.235,0,0,.4],[1.76,.44*mus,.225,0,0,.5],[1.88,.44*mus,.185,0,.01,.4],[1.96,.3,.15,0,.015],[2.02,.18,.135,0,.02],[2.05,.14,.125,0,.02]];
 const sideZ=(R,y,x)=>{let i=0;while(i<R.length-2&&R[i+1][0]<y)i++;const a=R[i],b=R[i+1],t=cl((y-a[0])/(b[0]-a[0]),0,1),rx=mix(a[1],b[1],t),rz=mix(a[2],b[2],t),n=2+mix(a[5]||0,b[5]||0,t);return rz*Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(x)/rx),n)),1/n)};
 // o: {n name, hi, pads, helmet}
 window.body27=function(j,s,ap,lb,o){o=o||{};const G=new T3.Group(),A=ap||{sk:2,hr:1,fh:0,hcl:'#2b1b12'},hi=!!o.hi,F=face27(o.n||A.fn,A),skc=(()=>{const v=typeof skOf==='function'?skOf(A):0xc68642;return col(v)})();
  const key=[o.n||A.fn||'',A.sk,A.skx,A.hr,A.hcl,A.fh,A.hb].join('~'),c1=col(j.c1),c2=col(j.c2||'#fff'),pc=col(j.pc||0xf2f2f2),pads=o.pads!==false,hel=!!o.helmet,mus=cl(F.mus,.85,1.3),nu=hi?28:12,sub=hi?2:1;
  const T=Part(),R=TOR(F,pads,mus),belt=[.07,.07,.08];
  loft(T,R,hi?40:18,(u,v,x,y,z)=>{if(y<1.1)return pc;if(y<1.14)return Math.abs(x)<.035&&z<0?[.75,.76,.78]:belt;if(y>2.035)return c2;if(j.d==1&&(u<.055||u>.945||Math.abs(u-.5)<.055)&&y<1.93)return c2;if(j.d>1&&y>1.3&&y<1.46)return c2;return c1},3,sub);
  // neck
  const nk=F.neck;loft(T,[[1.98,.15*nk,.14*nk,0,.03],[2.07,.125*nk,.122*nk,0,.035],[2.16,.112*nk,.115*nk,0,.03],[2.3,.11*nk,.112*nk,0,.03]],hi?20:10,shade(skc,.9),0,sub);
  // ears
  const k0=T.p.length;
  if(!hel)[-1,1].forEach(s=>{const e=F.ear;grid(T,hi?12:7,hi?8:5,(u,v)=>{const a=u*2*PI,h=v*PI;return [s*(.222*F.w+.02+Math.sin(h)*Math.cos(a)*.014),HC-.005+Math.cos(h)*.062*e,.025+Math.sin(h)*Math.sin(a)*.036*e+Math.cos(h)*.012]},skc)});
  hair(T,F,A,hi,hel);beard3(T,F,A,hi);bake(T.p,k0);
  G.add(mesh(T));const hm=headM(F,A,skc,key,hi,hel&&A.hr!=null&&(hsh(key)%5<2));G.add(hm);G.hd=hm;
  if(hel){const Q=Part(),hc=col(j.hc||0xeeeeee),g=[.62,.64,.67],hy=2.44,rx=.345,ry=.335,rz=.385;grid(Q,hi?48:22,hi?30:15,(u,v)=>{const a=(u*2-1)*PI,h=v*PI*.8,sh=Math.pow(Math.sin(h),.88);let y=Math.cos(h)*ry,x=Math.sin(a)*sh*rx,z=-Math.cos(a)*sh*rz+.015;if(y<-.05){x*=1-.05*sm((-.05-y)/.2);z*=Math.cos(a)<0?1-.16*sm((-.05-y)/.25):1}return [x,hy+y,z]},(u,v,x,y,z)=>{const a=Math.abs((u*2-1)*PI);if(a<1.12&&y<2.55)return null;if(a<1.32&&y<2.24)return null;if(Math.abs(x)<.045&&y>2.5)return c2;if(a<1.2&&y<2.575)return shade(hc,.7);return hc});
   // face mask
   const arc=(y,w,d,n)=>{const L=[];for(let i=0;i<=n;i++){const a=mix(-1.25,1.25,i/n);L.push([Math.sin(a)*w,y-.02*Math.cos(a),-Math.pow(Math.max(0,Math.cos(a)),.7)*d-.03])}return L},q=hi?14:7,r=hi?.0125:.014,nn=hi?7:4;tube(Q,arc(2.335,.335,.4,q),r,g,nn);tube(Q,arc(2.245,.325,.41,q),r,g,nn);tube(Q,arc(2.16,.27,.38,q),r,g,nn);[-1,1].forEach(s=>{tube(Q,[[s*.07,2.53,-.37],[s*.072,2.42,-.425],[s*.072,2.3,-.43],[s*.07,2.14,-.4]],r,g,nn);tube(Q,[[s*.3,2.36,-.13],[s*.325,2.26,-.14],[s*.28,2.15,-.1]],r,g,nn);
    tube(Q,[[s*.31,2.27,-.02],[s*.22,2.13,-.16],[s*.07,2.06,-.3]],.014,[.93,.93,.93],nn)});ball(Q,0,2.065,-.3,.075,.04,.045,[.93,.93,.93],hi?12:7,hi?6:4);bake(Q.p);const m=mesh(Q,hi?MATS:MAT);G.add(m);G.hel=m}
  // arms
  const sl=o.sleeve==null?1:o.sleeve,gl=o.glove?col(o.glove):null;
  G.A=[-1,1].map(s=>{const a=new T3.Group();a.position.set(s*.64,1.85,0);const U=Part(),m=mus*(pads?1:.95),x0=pads?-s*.05:-s*.13;
   loft(U,[[.115,.05*m,.08,x0*2.6],[.095,.115*m,.14,x0*2],[.03,.158*m,.175,x0*1.3],[-.1,.152*m,.165,x0*.8],[-.22,.14*m,.15,x0*.5],[-.265,.137*m,.147,x0*.4]],nu,(u,v,x,y)=>y<-.2&&y>-.245?c2:c1,3,sub);
   loft(U,[[-.2,.118*m,.128,x0*.45],[-.3,.116*m,.128,x0*.3],[-.4,.1*m,.108,x0*.1],[-.47,.09*m,.094,0]],nu,skc,2,sub);a.add(mesh(U));
   const E=new T3.Group();E.position.set(0,-.46,0);a.add(E);a.F=E;const W=Part(),hk=gl||skc;ball(W,0,0,0,.091*m,.085,.094,skc,nu,hi?8:5);loft(W,[[.01,.09*m,.094],[-.07,.099*m,.1,0,0],[-.16,.088*m,.088],[-.27,.064,.066],[-.33,.056,.06]],nu,(u,v,x,y)=>y<-.235&&y>-.31?(lb?c2:skc):skc,0,sub);
   // hand: palm, curled fingers, thumb
   loft(W,[[-.32,.052,.058],[-.37,.05,.082,0,-.005],[-.43,.046,.09,0,-.01],[-.475,.04,.082,-s*.006,-.012]],nu,hk,2,sub);for(let f=0;f<4;f++){const z=-.072+f*.041;tube(W,[[0,-.46,z],[-s*.006,-.515,z],[-s*.03,-.55,z]],.0215,hk,hi?7:4,.25)}tube(W,[[-s*.01,-.37,-.07],[-s*.03,-.42,-.115],[-s*.035,-.47,-.118]],.024,hk,hi?7:4,.25);E.add(mesh(W));G.add(a);return a});
  // legs
  G.L=[-1,1].map(s=>{const l=new T3.Group();l.position.set(s*.2,1.05,0);l.rotation.order='YXZ';const U=Part(),m=mus,sc=(u,v,x,y)=>{const a=u*2*PI,q=Math.sin(a)*s;return q>.965?c2:pc};
   loft(U,[[.05,.1,.15,-s*.05,0],[.0,.155*m,.19,-s*.03],[-.1,.168*m,.196,-s*.015],[-.25,.155*m,.175],[-.4,.128*m,.145],[-.53,.112*m,.125]],nu,sc,3,sub);l.add(mesh(U));const K=new T3.Group();K.position.set(0,-.52,0);l.add(K);l.S=K;const W=Part(),sk2=col(o.sock||j.c2||'#fff');
   ball(W,0,0,0,.114*m,.1,.127,pc,nu,hi?8:5);loft(W,[[.01,.113*m,.126],[-.07,.108*m,.118,0,.005],[-.14,.108*m,.118,0,.014],[-.155,.1*m,.11,0,.016]],nu,sc,2,sub);loft(W,[[-.12,.1*m,.112,0,.016],[-.2,.098*m,.112,0,.022],[-.3,.076,.086,0,.016],[-.4,.056,.064,0,.008],[-.45,.056,.066,0,.004]],nu,(u,v,x,y)=>y<-.2?(y<-.24&&y>-.285?[.95,.95,.95]:sk2):skc,0,sub);
   // shoe
   const sh=col(o.shoe||0x17181b),so=[.92,.92,.92],nS=hi?20:10;grid(W,nS,hi?10:6,(u,v)=>{const a=u*2*PI,h=v*PI*.5+.0,r=Math.sin(v*PI/2),c=-Math.cos(a),sA=Math.sin(a),len=c<0?.235:.1,wd=.083*(c<0?1-.12*Math.pow(-c,3):1);return [sA*wd*Math.pow(r,.7),-.525+Math.pow(Math.cos(v*PI/2),.9)*(c<0?mix(.115,.055,Math.pow(-c,1)*r):.12),c*len*Math.pow(r,.8)+(-.0)]},(u,v)=>v>.84?so:sh);loft(W,[[-.4,.064,.075,0,.004],[-.46,.07,.088,0,-.005]],nu,sh,0,1);K.add(mesh(W));G.add(l);return l});
  // number and name follow the chest
  if(lb&&lb.num!==''&&lb.num!=null){const nc=j.nc||'#fff',patch=(tx,y,w,h,back)=>{const n=8,P=[],U=[],I=[],q=back?1:-1;for(let b=0;b<=3;b++)for(let a=0;a<=n;a++){const x=(a/n-.5)*w,yy=y+(.5-b/3)*h;P.push(-q*-x*(back?1:-1)*(back?1:1),yy,0);const X=back?x:-x;P[P.length-3]=X;P[P.length-1]=q*(sideZ(R,yy,X)+.012)+(yy>1.9?.01:0);U.push(a/n,1-b/3);if(b<3&&a<n){const k=b*(n+1)+a;I.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)}}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setAttribute('uv',new T3.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const m=new T3.Mesh(g,new T3.MeshBasicMaterial({map:tx,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));m.k27=1;G.add(m)};
   const t=tex(String(lb.num),80,nc);patch(t,1.48,.66,.56,1);patch(texN(String(lb.nm||''),nc),1.83,.86,.2,1);patch(t,1.55,.56,.48,0)}
  {const q=new T3.Mesh(new T3.CircleGeometry(.7,hi?24:12),SHM);q.rotation.x=-PI/2;q.position.y=.04;G.add(q)}
  G.rotation.order='YXZ';G.scale.set(s*(A.bds||[.93,1,1.1][A.bd==null?1:A.bd]),s*(A.hts||[.94,1,1.07][A.ht==null?1:A.ht]),s*(A.bds||[.93,1,1.1][A.bd==null?1:A.bd]));G.ar=true;G.v27=1;return G};
}catch(e){console.log('m364',e)}})();
