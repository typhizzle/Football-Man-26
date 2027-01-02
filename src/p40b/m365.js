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
 // one soft-edged block. o: r edge size, tx/tz width and depth at the top (1 = same as the bottom), ox/oz top shift, rot, g how much darker the bottom is, k edge steps
 const B=(pt,x,y,z,w,h,d,c,o)=>{o=o||{};const H=[w/2,h/2,d/2],r=Math.min(o.r==null?.03:o.r,H[0]*.98,H[1]*.98,H[2]*.98),k=o.k||pt.k||2,K=col(c),g=o.g==null?.13:o.g;
  const cs=H.map(q=>{const L=[];for(let i=0;i<=k;i++)L.push(-q+r*(1-Math.cos(i/k*PI/2)));for(let i=k;i>=0;i--)L.push(q-r*(1-Math.cos(i/k*PI/2)));return L});
  const R=o.rot?M0.makeRotationFromEuler(E0.set(o.rot[0],o.rot[1]||0,o.rot[2]||0)):null;
  const vt=p=>{const q=[0,1,2].map(i=>cl(p[i],-H[i]+r,H[i]-r));if(o.flat&&p[1]>0)q[1]=p[1];const n=p.map((v,i)=>v-q[i]);let l=Math.hypot(n[0],n[1],n[2]);if(!l){l=1e9;n[1]=1e9}for(let i=0;i<3;i++){n[i]/=l;if(l<1e8)q[i]+=n[i]*r}const t=q[1]/h+.5,sx=mix(1,o.tx==null?1:o.tx,t),sz=mix(1,o.tz==null?1:o.tz,t);q[0]=q[0]*sx+(o.ox||0)*t;q[2]=q[2]*sz+(o.oz||0)*t;
   if(R){V0.set(q[0],q[1],q[2]).applyMatrix4(R);q[0]=V0.x;q[1]=V0.y;q[2]=V0.z;V0.set(n[0],n[1],n[2]).applyMatrix4(R);n[0]=V0.x;n[1]=V0.y;n[2]=V0.z}return [q[0]+x,q[1]+y,q[2]+z,n[0],n[1],n[2],1-g*(1-t)]};
  for(const [a,b,e,s] of AX){if(o.no&&o.no(e,s))continue;const A=cs[a],C=cs[b],m=A.length,G=[];for(let j=0;j<C.length;j++)for(let i=0;i<m;i++){const p=[0,0,0];p[a]=A[i];p[b]=C[j];p[e]=s*H[e];G.push(vt(p))}
   const fl=(a===0&&b===1?1:a===2&&b===1?-1:-1)*s>0;for(let j=0;j<C.length-1;j++)for(let i=0;i<m-1;i++){const q=j*m+i,T=fl?[q,q+1,q+m,q+1,q+m+1,q+m]:[q,q+m,q+1,q+1,q+m,q+m+1];for(const t of T){const v=G[t];pt.p.push(v[0],v[1],v[2]);pt.n.push(v[3],v[4],v[5]);const u=v[6];pt.c.push(cl(K[0]*u,0,1),cl(K[1]*u,0,1),cl(K[2]*u,0,1))}}}};
 const mesh=(pt,m)=>{const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(pt.p,3));G.setAttribute('normal',new T3.Float32BufferAttribute(pt.n,3));G.setAttribute('color',new T3.Float32BufferAttribute(pt.c,3));const q=new T3.Mesh(G,m||MAT);q.castShadow=true;q.k27=1;return q};

 // ---- each star: w head width, h head height, j jaw (1 = square), es eyes, ex eyes apart, et tilt, ec eye color, bt brow thickness, ba brow slant, nw/nl nose, lp lips,
 // sm smile, hs hair shape, hv hair size, hd 2nd hair color, hl hairline, bl beard length, bt2 beard thickness, bc beard color, mus arms, leg thighs, nk neck ----
 const D={w:1,h:1,j:.9,es:1,ex:1,et:0,ec:'#4a2c17',bt:1,ba:0,nw:1,nl:1,lp:1,sm:.3,hv:1,hl:0,bl:.5,bd:1,mus:1,leg:1,nk:1};
 const F={
  'Jarsh Fallon':{w:1.04,h:1.04,j:.95,ec:'#4f8fc4',es:.95,bt:1.15,nl:1.15,lp:.8,sm:.35,hs:'short',hv:.85,bl:.02,bd:.42,bc:'#7a5030',mus:1.1,nk:1.15},
  'Jah Sawyer':{w:.98,j:.88,es:1.08,nw:1.15,lp:1.2,sm:.45,hs:'locs',hv:1,ln:.34,bl:.35,mus:1.1,leg:1.06},
  'James Smothers-Ninja':{w:.96,j:.84,es:1.05,nw:1.1,lp:1.15,sm:.4,hs:'curls',hv:.95,mus:.95},
  'Christopher McCunningham':{w:.98,h:1.02,j:.92,ec:'#6c8fa8',es:.92,ba:.2,nw:.9,lp:.8,sm:.2,hs:'crop',hv:.8,bl:.02,bd:.35,mus:1.16,leg:1.1,nk:1.12},
  'Joseph Shiesty':{w:.95,h:1.05,j:.84,ec:'#5b93bd',es:.9,bt:.85,ba:.12,nw:.88,nl:1.12,lp:.9,sm:.1,hs:'swept',hv:1.15,hd:'#e3c27e'},
  'Fim Willie':{w:.98,j:.88,es:1.1,bt:1.15,nw:1.08,lp:1.15,sm:.5,hs:'twists',hv:.75,bl:.18,bd:.8},
  'Eddie Pretty':{w:1,h:.98,j:.9,ec:'#7d9a63',bt:.9,nw:.92,lp:.85,sm:.55,hs:'swept',hv:.75},
  'Jack Mascott':{w:1.02,j:.94,bt:1.15,nw:1.12,lp:1.1,sm:.3,hs:'buzz',hv:.8,bl:.1,bd:.85,nk:1.08},
  'Ferb Nandolorean':{w:1,h:1.04,j:.9,ec:'#3b2414',bt:1.4,nl:1.1,sm:.5,hs:'part',hv:.95},
  'JaQuon Barker':{w:1.06,h:.96,j:.92,es:.96,ex:1.04,bt:.95,nw:1.15,nl:.9,lp:1.1,sm:.75,hs:'buzz',hv:.5,hl:.01,bl:.02,bd:.3,mus:1.22,leg:1.12,nk:1.25}
 };
 window.F65=F;
 const face=(n,A)=>{const k=n&&F[n],r=rnd(hsh(n||[A.sk,A.hr,A.hcl,A.fh].join())),v=(c,s)=>c+(r()+r()-1)*s,dk=(A.sk||0)>=3;return Object.assign({},D,{w:v(1,.06),h:v(1,.05),j:v(.9,.08),es:v(1,.1),ex:v(1,.08),et:v(0,.06),bt:v(1.05,.3),ba:v(0,.2),nw:v(dk?1.1:.94,.14),nl:v(1,.15),lp:v(dk?1.15:.86,.16),sm:r()*.6,hv:v(.95,.25),hl:v(0,.015),bl:r()*.45,bd:v(.8,.25),mus:v(1,.1),leg:v(1,.07),nk:v(1,.1),ec:dk||r()<.45?'#4a2c17':['#4f8fc4','#6c8fa8','#7d9a63','#7a5230'][r()*4|0]},k||{})};
 const HY=2.365,HW=.56,HH=.6,HD=.54;
 // ---- painted face ----
 const TC={};
 const faceTex=(f,A,sk,key,N,eb,hc)=>{const kk=key+N+eb;if(TC[kk])return TC[kk];const cv=document.createElement('canvas');cv.width=cv.height=N;const t=cv.getContext('2d'),S=N/.6,X=x=>N/2+x*S,Y=y=>N/2-y*S,lum=sk[0]*.3+sk[1]*.59+sk[2]*.11,dk=lum<.45;
  const rr=(x,y,w,h,r)=>{t.beginPath();const x0=X(x-w/2),y0=Y(y+h/2),W=w*S,H=h*S,q=Math.min(r*S,W/2,H/2);t.moveTo(x0+q,y0);t.arcTo(x0+W,y0,x0+W,y0+H,q);t.arcTo(x0+W,y0+H,x0,y0+H,q);t.arcTo(x0,y0+H,x0,y0,q);t.arcTo(x0,y0,x0+W,y0,q);t.closePath()};
  const dr=shade(sk,.72),rd=blend(sk,dk?[.55,.2,.14]:[.93,.42,.36],.45);
  [-1,1].forEach(s=>{t.fillStyle=css(rd,dk?.16:.22);rr(s*.175,-.095,.09,.05,.02);t.fill();
   const ex=s*.128*f.ex,ey=-.005,w=.128*f.es,h=.098*f.es;
   t.fillStyle=css(dr,.55);rr(ex,ey-.004,w+.026,h+.03,.034);t.fill();                                  // socket
   t.fillStyle='#fbfaf7';rr(ex,ey,w,h,.026);t.fill();t.save();rr(ex,ey,w,h,.026);t.clip();
   const ix=ex-s*.008,iw=.07*f.es,ih=.082*f.es,g=t.createLinearGradient(0,Y(ey+ih/2),0,Y(ey-ih/2));g.addColorStop(0,css(shade(f.ec,.5)));g.addColorStop(1,css(shade(f.ec,1.35)));t.fillStyle=g;rr(ix,ey-.004,iw,ih,.024);t.fill();
   t.fillStyle='#0b0908';rr(ix,ey-.002,iw*.5,ih*.56,.014);t.fill();t.fillStyle='rgba(20,12,8,.28)';t.fillRect(X(ex-w),Y(ey+h/2),w*2*S,h*.24*S);t.fillStyle='#fff';rr(ix-.014,ey+.02*f.es,.02,.022,.006);t.fill();t.fillStyle='rgba(255,255,255,.55)';rr(ix+.015,ey-.024*f.es,.012,.012,.004);t.fill();t.restore();
   t.fillStyle=css(shade(sk,.3));t.save();t.translate(X(ex),Y(ey+h/2));t.rotate(-s*f.et);t.fillRect(-w*.53*S,-.009*S,w*1.06*S,.016*S);t.restore();
   if(eb){t.fillStyle='rgba(14,14,16,.9)';rr(s*.14,-.085,.11,.03,.008);t.fill()}});
  const my=-.178,mw=.15,lc=dk?blend(sk,[.5,.2,.18],.5):blend(sk,[.82,.36,.34],.6),b=f.sm*.022;t.lineCap='round';t.lineJoin='round';
  const arc=(y,lw,c,ww)=>{t.strokeStyle=css(c);t.lineWidth=lw*S;t.beginPath();t.moveTo(X(-mw/2*ww),Y(y+b));t.quadraticCurveTo(X(0),Y(y-b),X(mw/2*ww),Y(y+b));t.stroke()};arc(my-.011*f.lp,.02*f.lp,lc,.8);arc(my+.008*f.lp,.014*f.lp,shade(lc,.85),.8);arc(my,.0085,shade(lc,.33),1.02);
  const T=new T3.CanvasTexture(cv);T.anisotropy=4;return TC[kk]=T};
 const plane=(w,h,T)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshLambertMaterial({map:T,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.k27=1;return m};
 // ---- hair out of tiles ----
 const hair=(P,f,A,hi,hel,key)=>{const H=A.hr;if(!H)return;const hc=col(A.hcl||'#2b1b12'),h2=f.hd?col(f.hd):null,R=rnd(hsh(key+'h')),st=f.hs||{1:'short',2:'afro',3:'mohawk',4:'long',5:'swept',6:'locs',7:'locs'}[H]||'short';
  const W=HW*f.w,hh=HH*f.h,top=HY+hh/2,hw=W/2,hd=HD/2,T=k=>shade(hc,k*(.93+R()*.14)),V=f.hv,hlY=HY+.165+f.hl;
  // the cap: hairline strip, sides, back
  const cap=(t,fade,side)=>{{const n=hi?5:3,w=(W+t*1.2)/n;for(let i=0;i<n;i++){const d=(i===0||i===n-1?-.012:0)+R()*.016;B(P,-(W+t*1.2)/2+w*(i+.5),(hlY+top)/2+.012-d/2,-hd+.002,w*1.03,top-hlY+.03+d,t*1.5+R()*.006,T(1),{r:.016,k:hi?2:1})}}[-1,1].forEach(s=>{const sy=side==null?HY-.02:side;B(P,s*(hw+.002),(sy+top)/2+.01,.005,t*1.5,top-sy+.02,HD-.02,fade?blend(hc,f._sk,fade):T(.94),{r:.016});if(fade)B(P,s*(hw+.004),top-.075,.01,t*1.7,.17,HD-.02,T(.97),{r:.018})});B(P,0,(HY-.1+top)/2,hd,W+t*1.1,top-HY+.12,t*1.7,T(.9),{r:.02})};
  const tiles=(nx,nz,fn,o)=>{o=o||{};const w=(W+(o.w||.03))/nx,d=(HD+(o.d||.04))/nz;for(let i=0;i<nx;i++)for(let k=0;k<nz;k++){const u=nx>1?i/(nx-1)*2-1:0,v=nz>1?k/(nz-1)*2-1:0,q=fn(u,v,i,k);if(!q||q<=0)continue;const c=h2&&R()<(.35+.35*(v<0))?blend(h2,hc,R()*.3):T(1.04);B(P,u*(W+(o.w||.03)-w)/2+(o.sx?o.sx(u,v):0),top+q/2-.012,v*(HD+(o.d||.04)-d)/2+(o.sz?o.sz(u,v):0),w*1.02,q+.024,d*1.02,c,{r:.017,k:hi?2:1,rot:o.rot?o.rot(u,v):null})}};
  const nn=hi?1:0;
  if(hel){if(st==='locs'||st==='long')locs(.1);return}
  function locs(yt){const ln=f.ln||.3,n=hi?7:5,w=(HD+.02)/n;const one=(x,z,l)=>{const a=R()*.05;let y=HY+(yt==null?.2:yt);const c=T(1);const seg=hi?3:2;for(let q=0;q<seg;q++){const L=(y-(HY-.06)+l)/(seg-q)*1;B(P,x+(R()-.5)*.012,y-L/2,z+(R()-.5)*.01,w*(.88-.08*q),L+.014,w*(.88-.08*q),shade(c,1-.05*q),{r:.02,k:hi?2:1});y-=L;if(y<HY-l-.05)break}};
   [-1,1].forEach(s=>{for(let i=1;i<n;i++)one(s*(hw+.035),-hd-.01+w*(i+.5),ln*(.75+R()*.35)+(i<2?-.1:0))});for(let i=0;i<n+1;i++)one(-hw+(W)/(n)*i,hd+.03,ln*(.9+R()*.3))}
  if(st==='buzz'){const c=blend(hc,f._sk,.1+.12*(1-V)),e=.006+.014*V;B(P,0,(hlY+top)/2+.01,0,W+e*2,top-hlY+.02+e,HD+e*2,c,{r:.045});B(P,0,HY+.09,.07,W+e*1.6,.2,HD-.1,blend(c,f._sk,.16),{r:.02});B(P,0,HY+.02,hd-.05,W*.94,.28,.1+e*2,blend(c,f._sk,.12),{r:.03});[-1,1].forEach(q=>B(P,q*(hw+.001),HY+.05,-.085,.012,.16,.08,blend(c,f._sk,.3),{r:.005}))}
  else if(st==='short'){cap(.02,.0);tiles(4+nn,4+nn,(u,v)=>(.05+.035*R()+(v<0?.015:0))*V)}
  else if(st==='crop'){cap(.024,.25);tiles(4+nn,4+nn,(u,v)=>(.055+.03*R()+.035*(v<-.3))*V,{sz:(u,v)=>v<-.9?-.012:0})}
  else if(st==='swept'){cap(.026,.12);tiles(4+nn,4+nn,(u,v)=>(.075+.055*(1-(v+1)/2)+.018*R()+.02*Math.cos(u*2))*V,{sz:(u,v)=>v<-.8?-.018:0,rot:(u,v)=>[.16,0,-.05-.05*u]})}
  else if(st==='part'){cap(.028,.1);tiles(5,4+nn,(u,v,i)=>i===1?.012:(.065+.045*(1-(v+1)/2)+.02*R()+(i>1?.03*(1-Math.abs(u-.4)):0))*V,{sz:(u,v)=>v<-.8?-.02:0,rot:(u)=>[-.1,0,u>-.3?-.16:.12]})}
  else if(st==='mohawk'){cap(.012,.45);tiles(5,5,(u,v,i)=>i===2?(.15-.03*v+.02*R())*V:i===1||i===3?.022:0)}
  else if(st==='curls'||st==='twists'){const tw=st==='twists';cap(.03,tw?.35:0,tw?HY+.03:HY-.03);const n=hi?6:4,w=(W+.06)/n;for(let L=0;L<(tw?1:2);L++)for(let i=0;i<n;i++)for(let k=0;k<n;k++){const e=L*(hi?.5:.4);if(L&&(i<1||k<1||i>n-2||k>n-2))continue;const s=w*(.86+R()*.34);B(P,-W/2-.03+w*(i+.5)+(R()-.5)*.02,top+.03+L*.062*V+R()*.03*V,-HD/2-.03+(HD+.06)/n*(k+.5)+(R()-.5)*.02,s,s*(tw?1.1:1),s,T(1.05),{r:.022,k:hi?2:1,rot:[R()*.5-.25,R()*.8,R()*.5-.25]})}
   if(!tw)for(let r2=0;r2<2;r2++)for(let i=0;i<n;i++){const s=w*(.8+R()*.25),y=top-.05-r2*.085;[-1,1].forEach(q=>{if(r2&&i<1)return;B(P,q*(hw+.022),y,-HD/2+(HD)/n*(i+.5),s*.8,s,s,T(1),{r:.022,k:hi?2:1,rot:[R()*.5,0,R()*.4]})});B(P,-W/2+W/n*(i+.5),y,hd+.02,s,s,s*.8,T(.95),{r:.022,k:hi?2:1});if(!r2)B(P,-W/2+W/n*(i+.5),hlY+.075,-hd-.02,s,s*.95,s*.75,T(1.02),{r:.022,k:hi?2:1,rot:[0,0,R()*.4-.2]})}}
  else if(st==='afro'){const n=hi?6:4,RX=hw+.1*V,RY=.2*V;cap(.04,0,HY-.04);for(let i=0;i<n;i++)for(let k=0;k<n;k++){const u=(i+.5)/n*2-1,v=(k+.5)/n*2-1,q=1-.28*(u*u+v*v)/2,s=RX*2/n*1.16;B(P,u*RX,top-.02+RY*q*.62,v*(hd+.1*V),s,RY*q+.1,s,T(1.03),{r:.035,k:hi?2:1})}
   for(let r2=0;r2<2;r2++)for(let i=0;i<n;i++){const s=RX*2/n*1.12,y=top-.04-r2*.12;[-1,1].forEach(q=>B(P,q*(hw+.055),y,(i+.5)/n*(HD+.1)-hd-.03,.12,s,s,T(.98),{r:.03,k:hi?2:1}));B(P,((i+.5)/n*2-1)*RX*.95,y,hd+.055,s,s,.12,T(.94),{r:.03,k:hi?2:1});if(!r2)B(P,((i+.5)/n*2-1)*RX*.92,top-.025,-hd-.03,s,.1,.09,T(1.04),{r:.03,k:hi?2:1})}}
  else if(st==='locs'){cap(.032,0);tiles(hi?6:4,hi?5:3,()=>.035+.02*R());locs()}
  else if(st==='long'){cap(.036,0);tiles(4,4,()=>.05+.02*R());[-1,1].forEach(s=>B(P,s*(hw+.03),HY-.1,.07,.075,.52,HD-.14,T(.97),{r:.03}));for(let i=0;i<4;i++)B(P,(-1.5+i)*W/4,HY-.13-R()*.03,hd+.035,W/4*1.03,.62,.085,T(.94),{r:.028})}
  if(A.hb){const c=col(A.hb),y=HY+.2;B(P,0,y,0,W+.085,.075,HD+.085,c,{r:.02})}};
 const beard=(P,f,A,hi)=>{const fh=A.fh||0;if(!fh)return;const hc=f.bc?col(f.bc):shade(A.hcl||'#2b1b12',.95),m=(fh===1?.42:.28+.7*cl(f.bd,0,1)),c=blend(f._sk,hc,m),W=HW*f.w,jw=W*f.j,bot=HY-HH*f.h/2,zf=-HD/2,t=fh===1?.004:.004+.045*f.bl+.008*f.bd,o={r:.012,k:hi?2:1,g:.08};
  const mus=()=>{B(P,0,HY-.127,zf-t*.4,.19,.032,.02+t,c,o);[-1,1].forEach(s=>B(P,s*.096,HY-.142,zf-t*.4,.034,.04,.02+t,c,o))},
   conn=()=>[-1,1].forEach(s=>B(P,s*.1,HY-.18,zf-t*.4,.026,.1,.02+t,c,o)),
   chin=(w,l)=>{B(P,0,bot+.04-l/2,zf-t*.5+.02,w,.075+l,.06+t,c,Object.assign({},o,{r:.018}))};
  if(fh===2)mus();else if(fh===4)chin(.15,.03+.1*f.bl);else if(fh===5){mus();conn();chin(.18,.03+.1*f.bl)}
  else{const L=.16*f.bl,hh=HH*f.h,yt=HY-.112,w0=W*f.j,wt=mix(w0,W,(yt-bot)/hh),H=yt-bot+L+t*.6,zz=zf-t;   // one solid jaw block, the mouth set into it
   B(P,0,yt-H/2,-.06,w0+t*2,H,HD-.12+t*2,c,{r:.055+t*.4,flat:1,tx:wt/w0,g:.1,k:hi?3:1});[-1,1].forEach(s=>B(P,s*(W/2*mix(f.j,1,.68)-.008),HY-.045,-.09,.024+t*2,.17,.1,c,o));
   B(P,0,HY-.126,zz-.002,.2,.03,.014+t*.3,shade(c,.94),{r:.007,g:0,k:hi?2:1});B(P,0,HY-.178,zz+.006,.172,.062,.017,f._sk,{r:.007,g:0,k:hi?2:1});
   const dk=f._sk[0]*.3+f._sk[1]*.59+f._sk[2]*.11<.45,lc=dk?blend(f._sk,[.5,.2,.18],.5):blend(f._sk,[.82,.36,.34],.6);B(P,0,HY-.19,zz-.002,.118,.02*f.lp,.01,lc,{r:.004,g:0,k:1});B(P,0,HY-.168,zz-.002,.112,.014*f.lp,.01,shade(lc,.85),{r:.004,g:0,k:1});B(P,0,HY-.178,zz-.0035,.135,.007,.01,shade(lc,.33),{r:.002,g:0,k:1})}};

 // o: {n name, hi, helmet, sleeve, glove, shoe, sock}
 window.blk27=function(j,s,ap,lb,o){o=o||{};const G=new T3.Group(),A=ap||{sk:2,hr:1,fh:0,hcl:'#2b1b12'},hi=!!o.hi,nm=o.n||A.fn,f=face(nm,A),sk=col(typeof skOf==='function'?skOf(A):0xc68642),key=[nm||'',A.sk,A.skx,A.hr,A.hcl,A.fh,A.hb].join('~'),hel=!!o.helmet,NP=()=>{const p=Part();p.k=hi?3:1;return p};f._sk=sk;
  const c1=col(j.c1),c2=col(j.c2||'#fff'),pc=col(j.pc||0xf3f2ef),mu=cl(f.mus,.85,1.25),lg=cl(f.leg,.9,1.12),black=[.09,.09,.1];
  const T=NP();
  // hips, belt, torso, pads, collar, neck
  B(T,0,1.055,0,.68,.17,.38,pc,{r:.05});B(T,0,1.148,0,.67,.05,.385,black,{r:.014,g:0});B(T,0,1.148,-.192,.08,.042,.02,[.78,.79,.81],{r:.008,g:0});
  B(T,0,1.5,0,.665,.68,.38,c1,{r:.05,tx:1.36,tz:1.14,g:.2});B(T,0,1.835,0,1,.25,.46,c1,{r:.085,g:.06,tx:.94,tz:.94});
  [-1,1].forEach(q=>B(T,q*.33,1.935,0,.3,.085,.4,shade(c1,1.06),{r:.036,rot:[0,0,-q*.16],g:0}));
  if(j.d>1)B(T,0,1.335,0,.742,.085,.409,c2,{r:.03,g:0});if(j.d==1)B(T,0,1.5,0,.673,.6,.17,c2,{r:.01,tx:1.34,g:.1});
  B(T,0,1.965,0,.36,.05,.33,c2,{r:.02,g:0});B(T,0,2.03,.015,.25*f.nk,.16,.24*f.nk,shade(sk,.86),{r:.045});
  // head
  const W=HW*f.w,hh=HH*f.h;B(T,0,HY,0,W*f.j,hh,HD,sk,{r:.06,tx:1/f.j,g:.1,k:hi?4:2});
  if(!hel)[-1,1].forEach(q=>{B(T,q*(W/2*mix(f.j,1,.5)+.014),HY-.015,.03,.05,.125,.085,sk,{r:.02});if(hi)B(T,q*(W/2*mix(f.j,1,.5)+.036),HY-.012,.022,.012,.07,.04,shade(sk,.78),{r:.005})});
  const hc=col(A.hcl||'#2b1b12'),bc=blend(hc,[.07,.05,.04],.35);
  [-1,1].forEach(q=>B(T,q*.13*f.ex,HY+.078+.01*f.es,-HD/2-.004,.145,.03*f.bt,.03,bc,{r:.01,g:0,rot:[0,0,q*(-.07+f.ba*.5)]}));
  B(T,0,HY-.066,-HD/2-.012,.082*f.nw,.088*f.nl,.06,shade(sk,1.02),{r:.02,tx:.62,tz:.5,oz:.012});
  if(!hel||!(A.hr===1||A.hr===5))hair(T,f,A,hi,hel,key);else 0;beard(T,f,A,hi);
  G.add(mesh(T));const fp=plane(.6,.6,faceTex(f,A,sk,key,hi?512:128,hel&&hsh(key)%5<2?1:0));fp.position.set(0,HY,-HD/2-.0025);fp.rotation.y=PI;G.add(fp);G.hd=fp;
  if(hel){const Q=NP(),h=col(j.hc||0xeeeeee),g=[.66,.68,.71],hw=W/2+.055,y1=HY+hh/2+.07,y0=HY-.2,zb=HD/2+.085,zf=-HD/2-.05;
   const ym=(y1+y0)/2,zc=(zb+zf)/2,hk=hi?4:2;B(Q,0,ym,zc,hw*2,y1-y0,zb-zf,h,{r:.075,g:.12,k:hk,no:(e,s)=>s<0&&e!==0});B(Q,0,ym-.01,.035,hw*2-.03,y1-y0-.05,zb-.01+HD/2-.05,[.11,.11,.12],{r:.05,g:0});
   B(Q,0,HY+.25,zf+.05,hw*2-.006,.2,.09,h,{r:.044,g:0,k:hk});[-1,1].forEach(q=>{B(Q,q*(hw-.038),HY-.13,zf+.12,.07,.25,.2,h,{r:.034,g:.1,k:hk});B(Q,q*(hw-.03),HY+.1,zf+.1,.05,.3,.1,h,{r:.024,g:0,k:hk});B(Q,q*(hw+.002),HY-.02,.075,.014,.075,.075,[.1,.1,.11],{r:.006,g:0})});
   B(Q,0,y1+.001,(zb+zf)/2,.1,.016,zb-zf-.12,c2,{r:.007,g:0});B(Q,0,HY+.24,zf-.002,.1,.11,.014,c2,{r:.006,g:0});B(Q,0,HY+.12,zb+.002,.1,.3,.014,c2,{r:.006,g:0});
   const br=(x,y,z,w,hh2,d)=>B(Q,x,y,z,w,hh2,d,g,{r:.011,g:0,k:hi?2:1}),zm=zf-.09;[-.075,-.165,-.255].forEach((y,i)=>{const w=i===2?.34:.5;br(0,HY+y,zm,w,.024,.024);[-1,1].forEach(q=>{const x0=q*w/2,x1=q*(hw-.03),dx=x1-x0,dz=zf+.06-zm,L=Math.hypot(dx,dz);B(Q,(x0+x1)/2,HY+y,(zm+zf+.06)/2,.024,.024,L+.02,g,{r:.011,g:0,k:hi?2:1,rot:[0,Math.atan2(dx,dz),0]})})});[-1,1].forEach(q=>{br(q*.085,HY+.02,zm,.022,.57,.022);B(Q,q*.085,HY+.245+.02,zf-.04,.022,.022,.11,g,{r:.01,g:0,k:1})});br(0,HY-.255,zm,.19,.024,.024);
   B(Q,0,HY-hh/2-.01,zf+.03,.17,.07,.05,[.95,.95,.95],{r:.02});[-1,1].forEach(q=>B(Q,q*.19,HY-hh/2+.035,zf+.06,.26,.022,.016,[.9,.9,.9],{r:.006,rot:[0,q*-.35,q*.35],g:0,k:1}));const m=mesh(Q,hi?MATS:MAT);G.add(m);G.hel=m}
  // arms
  const gl=o.glove?col(o.glove):null;
  G.A=[-1,1].map(q=>{const a=new T3.Group();a.position.set(q*.64,1.85,0);const U=NP(),aw=.235*mu;B(U,-q*.02,-.055,0,.3,.36,.36,c1,{r:.06,tx:.93,tz:.96,g:.14});B(U,-q*.02,-.205,0,.308,.042,.366,c2,{r:.014,g:0});B(U,-q*.01,-.32,0,aw,.3,aw*1.12,sk,{r:.045,tx:1.06,g:.06});a.add(mesh(U));
   const E=new T3.Group();E.position.set(0,-.46,0);a.add(E);a.F=E;const V=NP();B(V,0,-.125,0,aw*.82,.35,aw*.9,sk,{r:.045,tx:1.2,tz:1.2,g:.06});if(lb)B(V,0,-.255,0,aw*.9,.06,aw*.98,c2,{r:.016,g:0});const k=gl||sk;B(V,0,-.37,-.004,.135,.15,.2,k,{r:.035,g:.08});B(V,-q*.012,-.375,-.118,.07,.11,.055,k,{r:.022,rot:[-.25,0,0]});if(hi){for(let i=0;i<4;i++)B(V,-q*.01,-.462,-.078+i*.05,.105,.085,.047,k,{r:.019,rot:[0,0,-q*.16]})}else B(V,-q*.01,-.455,-.004,.105,.08,.19,k,{r:.03});E.add(mesh(V));G.add(a);return a});
  // legs
  G.L=[-1,1].map(q=>{const l=new T3.Group();l.position.set(q*.2,1.05,0);l.rotation.order='YXZ';const U=NP(),w=.285*lg,x0=-q*(.318-.318)+q*(w-.285)*.25;B(U,x0,-.235,0,w*.88,.6,.31*lg,pc,{r:.055,tx:1.16,tz:1.14,g:.1});B(U,x0+q*w*.475,-.235,0,.022,.56,.075,c2,{r:.008,g:0,rot:[0,0,-q*.035]});if(hi)B(U,x0*.7,-.2,-.158*lg,w*.5,.24,.03,shade(pc,1),{r:.014,g:.03,rot:[.04,0,0]});l.add(mesh(U));
   const K=new T3.Group();K.position.set(0,-.52,0);l.add(K);l.S=K;const V=NP(),so=col(o.sock||j.c2||'#fff');B(V,0,-.035,0,.245*Math.min(lg,1.12),.21,.27,pc,{r:.05,g:.05});if(hi)B(V,0,-.015,-.128,.165,.13,.035,shade(pc,.97),{r:.016,g:.05});B(V,0,-.16,.004,.19,.06,.215,sk,{r:.02,g:0});B(V,0,-.305,.004,.195,.27,.225,so,{r:.035,tx:1.06,g:.06});[-.225,-.275].forEach((y,i)=>B(V,0,y,.004,.212,.024,.242,i?c1:[.97,.97,.97],{r:.008,g:0}));
   const sh=col(o.shoe||0x1b1c20);B(V,0,-.445,-.055,.215,.115,.36,sh,{r:.045,tx:.95,tz:.84,oz:.03,g:.1});B(V,0,-.505,-.058,.225,.036,.375,[.95,.95,.95],{r:.014,g:0});if(hi){B(V,0,-.398,-.1,.1,.02,.16,[.93,.93,.93],{r:.008,g:0,rot:[.22,0,0]});[-1,1].forEach(e=>B(V,e*.108,-.45,-.04,.008,.035,.14,[.93,.93,.93],{r:.003,g:0,rot:[.25,0,0]}))}K.add(mesh(V));G.add(l);return l});
  if(lb&&lb.num!==''&&lb.num!=null){const nc=j.nc||'#fff',pp=(tx,w,h,y,bk)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));const e=bk?1:-1,a=.068;m.position.set(0,y,e*(.1905+(y-1.16)*.045+.012));if(!bk)m.rotation.set(0,PI,0);m.rotation.order='YXZ';m.rotation.x=a*.6;m.k27=1;G.add(m)},t=tex(String(lb.num),80,nc);
   pp(t,.44,.44,1.53,0);pp(t,.5,.5,1.44,1);const m=new T3.Mesh(new T3.PlaneGeometry(.8,.18),new T3.MeshBasicMaterial({map:texN(String(lb.nm||''),nc),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(0,1.79,.236);m.k27=1;G.add(m)}
  {const q=new T3.Mesh(new T3.CircleGeometry(.7,hi?24:12),SHM);q.rotation.x=-PI/2;q.position.y=.04;G.add(q)}
  const bs=A.bds||[.93,1,1.1][A.bd==null?1:A.bd];G.rotation.order='YXZ';G.scale.set(s*bs,s*(A.hts||[.94,1,1.07][A.ht==null?1:A.ht]),s*bs);G.ar=true;G.v27=1;return G};
}catch(e){console.log('m365',e)}})();
