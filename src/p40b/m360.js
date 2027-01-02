// m360 (2027-01-01) '27 GRAPHICS, PART 1: THE FIELD. Tyler: "Graphics too if you want, you can make a graphics update too". The grass was neon because the
// two lights added up to 165%: every green clipped. Games now have their own light (natural sun, soft blue sky), real turf with mowing stripes, and a
// stadium that fits the level: high school bleachers with trees, a college bowl, a pro stadium with an upper deck. Nothing the game measures moves:
// yard lines, hashes, pylons, posts, the yellow and blue lines and every camera stay exactly where they were. Only looks live here.
(()=>{try{
 const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const cnv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const x=new T3.CanvasTexture(c);try{x.anisotropy=Math.min(2,rd.capabilities.getMaxAnisotropy())}catch(e){}return x};
 const rgb=c=>{const k=new T3.Color(c);return[k.r*255,k.g*255,k.b*255]},css=a=>'rgb('+a.map(v=>v|0).join(',')+')';
 // ---- turf: blades in many shades of the same green, no white specks ----
 const TURF=cnv(256,256,(t,w,h)=>{const r=rng(27);t.fillStyle='#e4e4e4';t.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=185+r()*70|0;t.fillStyle='rgba('+(v-8)+','+v+','+(v-22)+',.55)';t.fillRect(r()*w,r()*h,1,2+r()*4)}
  for(let i=0;i<26;i++){const x=r()*w,y=r()*h,q=14+r()*34,g_=t.createRadialGradient(x,y,0,x,y,q),d=r()<.5;g_.addColorStop(0,d?'rgba(120,130,90,.13)':'rgba(255,255,235,.14)');g_.addColorStop(1,'rgba(200,200,180,0)');t.fillStyle=g_;t.fillRect(x-q,y-q,q*2,q*2)}});
 TURF.wrapS=TURF.wrapT=T3.RepeatWrapping;
 const turf=(w,d,c,x,y,z,P)=>{const G=new T3.PlaneGeometry(w,d),uv=G.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/9,uv.getY(i)*d/9);const m=new T3.Mesh(G,new T3.MeshLambertMaterial({color:c,map:TURF}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;P.add(m);return m};
 // the original is built out of colored boxes merged into one mesh, so the new one is written out here with the same numbers
 const turfs=(L,P)=>{const pos=[],nor=[],uv=[],col=[],ix=[],C=new T3.Color();L.forEach(([w,d,c,x,y,z],k)=>{C.set(c);[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b])=>{pos.push(x+a*w/2,y,z-b*d/2);nor.push(0,1,0);uv.push((x+a*w/2)/9,-(z-b*d/2)/9);col.push(C.r,C.g,C.b)});const i=k*4;ix.push(i,i+2,i+1,i+2,i+3,i+1)});
  const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T3.Float32BufferAttribute(nor,3));G.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));G.setAttribute('color',new T3.Float32BufferAttribute(col,3));G.setIndex(ix);const m=new T3.Mesh(G,new T3.MeshLambertMaterial({map:TURF,vertexColors:true}));m.receiveShadow=true;P.add(m);return m};
 buildField=function(){const P=FLD,GR=0x35602c,T=[];
  // ground all around (not under the field: nobody can see it there), the striped field, the sidelines
  T.push([307.7,700,GR,-196.15,-.03,-55],[307.7,700,GR,196.15,-.03,-55],[84.6,277,GR,0,-.03,156.5],[84.6,277,GR,0,-.03,-256.5]);
  T.push([53.3,8,GR,0,-.03,14],[53.3,8,GR,0,-.03,-114]);
  for(let a=0;a<100;a+=5)T.push([53.3,5,(a/5&1)?0x3b7631:0x468639,0,0,-(a+2.5)]);[-1,1].forEach(s=>T.push([15.65,136,0x2f5d29,s*34.475,-.02,-50]));turfs(T,P);
  {const hz=document.createElement('canvas');hz.width=512;hz.height=1024;const t=hz.getContext('2d');t.fillStyle='rgba(255,255,255,.85)';for(let y=1;y<100;y++){const Y=(100-y)*10.24;t.fillRect(224,Y-1,6,2);t.fillRect(282,Y-1,6,2);t.fillRect(2,Y-1,10,2);t.fillRect(500,Y-1,10,2)}
   const hm=new T3.Mesh(new T3.PlaneGeometry(53.3,100),new T3.MeshBasicMaterial({map:new T3.CanvasTexture(hz),transparent:true}));hm.rotation.x=-Math.PI/2;hm.position.set(0,.07,-50);hm.material.depthWrite=false;hm.renderOrder=-4;P.add(hm)}
  for(let a=0;a<=100;a+=5)bx(53.3,.05,a%10?.12:.22,0xf4f6f2,0,.02,-a,P);
  // sidelines: a wide white border, then darker turf out to the wall
  [-1,1].forEach(s=>{bx(1.5,.1,121.5,0xf4f6f2,s*27.4,.04,-50,P)});bx(56.3,.1,1,0xf4f6f2,0,.05,-110.5,P);bx(56.3,.1,1,0xf4f6f2,0,.05,10.5,P);
  LOSm=bx(53.3,.08,.3,0x3b8bff,0,.08,0,P);FDm=bx(53.3,.08,.3,0xffd83b,0,.08,0,P);
  [[-26.6,0],[26.6,0],[-26.6,-10],[26.6,-10],[-26.6,-100],[26.6,-100],[-26.6,-110],[26.6,-110]].forEach(q=>bx(.35,.9,.35,0xff6a00,q[0],.45,q[1],P));
  [-1,1].forEach(s=>{bx(1.2,.5,30,0x8d98a6,s*36.4,.55,-50,P);bx(.25,1,30,0x5b6675,s*37.1,1.1,-50,P);for(let z=-36;z>=-64;z-=7)bx(1,.35,.3,0x394350,s*36.4,.15,z,P)});
  P.ch1=bx(.25,3,.25,0xff6a00,27.6,1.5,0,P);P.ch2=bx(.25,3,.25,0xff6a00,27.6,1.5,0,P);
  for(let a=10;a<=90;a+=10){const n=Math.min(a,100-a);[-18,18].forEach(x=>{const m=new T3.Mesh(new T3.PlaneGeometry(4,4),new T3.MeshBasicMaterial({map:tex(String(n),64,'#fff'),transparent:true}));m.rotation.x=-Math.PI/2;m.position.set(x,.06,-a);m.material.depthWrite=false;m.renderOrder=-3;P.add(m)})}
  [10,-110].forEach(z=>{bx(.34,4,.34,0xf2c31d,0,2,z,P);bx(6.6,.3,.3,0xf2c31d,0,4.1,z,P);bx(.26,7,.26,0xf2c31d,-3.3,7.6,z,P);bx(.26,7,.26,0xf2c31d,3.3,7.6,z,P);bx(.9,1.9,.9,0x2b4f9e,0,.95,z,P)});
  const sk=[LOSm,FDm,P.ch1,P.ch2];P.children.forEach(m=>{const y=m.position.y;if(m.geometry&&y>=8)m.castShadow=false});mrg(P,sk);frz(P,sk)};
 while(FLD.children.length)FLD.remove(FLD.children[0]);buildField();try{LOSm.visible=FDm.visible=M==='game'}catch(e){}

 // ---- the stadium ----
 const ST=new T3.Group();ST.name='st27';FLD.add(ST);let SK='';
 const CROWD={};const crowd=(a,b)=>{const k=a+b;if(CROWD[k])return CROWD[k];const ks=Object.keys(CROWD);if(ks.length>5){CROWD[ks[0]].dispose();delete CROWD[ks[0]]}
  const r=rng(77),A=rgb(a),B=rgb(b),N=[[232,234,238],[60,66,78],[120,128,142],[176,150,112],[92,46,40],[40,60,110]],SKN_=['#f0c9a4','#d9a577','#a8744a','#7a4c2c','#5a3820'];
  const x=cnv(512,256,(t,w,h)=>{t.fillStyle='#4a515d';t.fillRect(0,0,w,h);for(let row=0;row<16;row++){const y=row*16;t.fillStyle=row&1?'#565e6b':'#4f5764';t.fillRect(0,y,w,16);t.fillStyle='rgba(0,0,0,.28)';t.fillRect(0,y+14,w,2);
    for(let i=0;i<51;i++){const X=i*10+2;if(i===16||i===17||i===42||i===43){t.fillStyle='#8a919c';t.fillRect(X-2,y,10,14);continue}if(r()<.07)continue;const q=r(),c=(q<.6?A:q<.68?B:N[r()*N.length|0]).map(v=>Math.max(0,Math.min(255,v*(.72+r()*.4)+8)));
     t.fillStyle=css(c);t.fillRect(X,y+6,7,8);t.fillStyle=SKN_[r()*5|0];t.fillRect(X+1.5,y+1.5,4,5);if(r()<.45){t.fillStyle=r()<.5?css(A):'#2a211b';t.fillRect(X+1.5,y+1,4,2)}if(r()<.1){t.fillStyle=SKN_[r()*5|0];t.fillRect(X-.5,y,1.6,6);t.fillRect(X+5.9,y,1.6,6)}}}});
  x.wrapS=x.wrapT=T3.RepeatWrapping;return CROWD[k]=x};
 // walk around the field: a rounded rectangle; off = how far out from the front wall
 const PATH=(()=>{const X=42.6,Z=77,R=17,o=[],add=(x,z,nx,nz)=>{const q=o[o.length-1];o.push({x,z:z-50,nx,nz,s:q?q.s+Math.hypot(x-q.x,z-50-q.z):0})};
  const cor=(cx,cz,a0)=>{for(let i=0;i<=6;i++){const a=a0+i/6*Math.PI/2;add(cx+Math.cos(a)*R,cz+Math.sin(a)*R,Math.cos(a),Math.sin(a))}};
  cor(X-R,Z-R,0);cor(R-X,Z-R,Math.PI/2);cor(R-X,R-Z,Math.PI);cor(X-R,R-Z,Math.PI*1.5);add(X,Z-R,1,0);return o})();
 // a band that follows the path between two (distance out, height) edges
 const band=(d0,y0,d1,y1,mat,from,to,uS,vS,base)=>{const A=PATH.filter((p,i)=>i>=(from||0)&&i<=(to==null?PATH.length-1:to)),pos=[],nor=[],uv=[],ix=[];const L=Math.hypot(d1-d0,y1-y0)||1,ny=(d1-d0)/L,nh=(y1-y0)/L;
  A.forEach((p,i)=>{pos.push(p.x+p.nx*d0,y0,p.z+p.nz*d0,p.x+p.nx*d1,y1,p.z+p.nz*d1);for(let k=0;k<2;k++)nor.push(-p.nx*nh,ny,-p.nz*nh);const u=p.s/(uS||30);uv.push(u,0,u,vS||1);if(i){const a=i*2-2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}});
  if(mat.fc!=null){const o=FB.p.length/3,C=new T3.Color(mat.fc);FB.p.push(...pos);for(let i=0;i<pos.length/3;i++)FB.c.push(C.r,C.g,C.b);ix.forEach(i=>FB.i.push(i+o));return}
  const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T3.Float32BufferAttribute(nor,3));G.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));G.setIndex(ix);const m=new T3.Mesh(G,mat);m.castShadow=false;m.receiveShadow=false;ST.add(m);return m};
 let FB=null;const flat=c=>({fc:c}),img=(t,c)=>new T3.MeshBasicMaterial({map:t,color:c||0xffffff,side:T3.DoubleSide});
 const box=(w,h,d,c,x,y,z)=>{const m=bx(w,h,d,c,x,y,z,ST);m.castShadow=m.receiveShadow=false;return m};
 const lights=(pts,h)=>pts.forEach(([x,z])=>{box(.9,h,.9,0x6b7684,x,h/2,z);box(7.5,3.4,1,0x39424e,x,h+1,z);for(let i=0;i<4;i++)for(let j=0;j<2;j++)box(1.3,1.1,1.2,0xfffbe6,x-2.6+i*1.75,h+.2+j*1.6,z)});
 const trees=(r,n)=>{const C=[0x2f5a2a,0x3a6a31,0x274d25,0x477a38];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=Math.cos(a)*(92+r()*26),z=-50+Math.sin(a)*(112+r()*26),h=7+r()*7;box(1.1,h*.5,1.1,0x5b4230,x,h*.25,z);box(5+r()*3,h*.55,5+r()*3,C[r()*4|0],x,h*.62,z);box(3.4+r()*2,h*.35,3.4+r()*2,C[r()*4|0],x+r()-.5,h*.95,z)}};
 const SB={c:null,t:null,k:''};const board=(x,y,z,w,h)=>{SB.c=document.createElement('canvas');SB.c.width=512;SB.c.height=256;SB.t=new T3.CanvasTexture(SB.c);SB.k='';const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:SB.t,fog:false}));m.position.set(x,y,z+.7);ST.add(m);box(w+1.4,h+1.4,1,0x1b222c,x,y,z);box(1.4,y,1.2,0x4a5462,x-w*.32,y/2,z-.4);box(1.4,y,1.2,0x4a5462,x+w*.32,y/2,z-.4)};
 window.st27Board=function(){try{if(!SB.c||!g||!g.s||!g.m||!g.o)return;const ab=t=>String(t.ab||t.sh||t.n.split(' ').pop()).toUpperCase().slice(0,10),q=g.q||1,k=[ab(g.m),ab(g.o),g.s[0],g.s[1],q].join('|');if(k===SB.k)return;SB.k=k;
  const t=SB.c.getContext('2d');t.fillStyle='#0b1018';t.fillRect(0,0,512,256);const half=(x,n,s,c)=>{t.fillStyle=c;t.fillRect(x+12,14,232,58);t.fillStyle='rgba(0,0,0,.35)';t.fillRect(x+12,14,232,58);t.fillStyle='#fff';t.textAlign='center';t.font='700 38px Impact,sans-serif';t.fillText(n,x+128,57,216);t.font='700 124px Impact,sans-serif';t.fillStyle='#ffd34d';t.fillText(String(s),x+128,190)};
  half(0,ab(g.m),g.s[0],css(rgb(g.m.c1)));half(256,ab(g.o),g.s[1],css(rgb(g.o.c1)));t.fillStyle='#9fd0ff';t.font='700 36px Impact,sans-serif';t.fillText(q>4?'OVERTIME':'QUARTER '+q,256,238);SB.t.needsUpdate=true}catch(e){}};
 const kill=()=>{while(ST.children.length){const c=ST.children[0];ST.remove(c);if(c.isMesh&&c.geometry&&!Object.values(GC).includes(c.geometry)){c.geometry.dispose();if(c.material&&!Object.values(MC).includes(c.material)&&c.material.dispose)c.material.dispose()}}};
 window.st27=function(a,b,lv){try{const k=[a,b,lv].join('|');if(k===SK)return;SK=k;kill();ST.matrixAutoUpdate=true;FB={p:[],c:[],i:[]};const r=rng(9),T_=crowd(a,b),c1=new T3.Color(a).getHex(),n=PATH.length-1;
  if(lv==='hs'){   // two sets of aluminum bleachers, a chain fence, trees and a small scoreboard
   [-1,1].forEach(s=>{const rows=s<0?9:6,L=s<0?74:52;for(let i=0;i<rows;i++)box(1.5,.35,L,i&1?0xaab2bc:0x9aa3ae,s*(45+i*1.5),1.1+i*.95,-50);
     const G=new T3.PlaneGeometry(L,Math.hypot(rows*1.5,rows*.95)),uv=G.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*L/30,uv.getY(i)*rows/16);const m=new T3.Mesh(G,img(T_,0xe8e8e8));m.rotation.order='YXZ';m.rotation.y=s<0?Math.PI/2:-Math.PI/2;m.rotation.x=-Math.atan2(rows*1.5,rows*.95);m.position.set(s*(45+rows*.75-.9),1.9+rows*.475,-50);ST.add(m);
     for(let z=-50-L/2;z<=-50+L/2;z+=L/8)box(.25,rows*.95+1,.25,0x6b7684,s*(45+rows*1.5),(rows*.95+1)/2,z);box(.2,1.3,140,0x77818d,s*42.9,.6,-50);if(s<0){box(5,4.4,16,c1,-62.5,11,-50);box(.3,1.9,13,0x1e2b38,-59.9,11.4,-50)}});
   [24,-124].forEach(z=>box(86,1.3,.2,0x77818d,0,.6,z));trees(r,46);lights([[-52,2],[-52,-102],[52,2],[52,-102]],22);board(0,11,-131,17,8.5)}
  else{const pro=lv==='pro',wall=flat(c1),con=flat(0x767f8c),dark=flat(0x39414d);
   band(0,0,0,1.9,wall);band(0,1.9,.8,1.9,con);band(.8,1.7,23.5,15.5,img(T_),0,n,30,2);band(23.5,15.5,23.5,17.6,wall);band(23.5,0,23.5,17.6,dark);
   // the upper deck: behind both end zones and the far sideline; the near sideline stays low for the TV camera
   const a0=3,a1=n-4;band(23.5,17.6,23.5,21.5,dark,a0,a1);band(21,21.5,21,23.2,flat(0xf2f4f7),a0,a1);band(21,21.5,23.5,21.5,con,a0,a1);band(21,23.2,pro?46:40,pro?40:35,img(T_,0xdfe3ea),a0,a1,30,2);band(pro?46:40,pro?40:35,pro?46:40,pro?43:37,wall,a0,a1);
   if(pro){band(46,43,34,46.5,flat(0xe9edf2),a0,a1);band(34,46.5,34,45.6,flat(0xfff7cf),a0,a1)}
   lights(pro?[[58,26],[58,-126]]:[[-74,20],[-74,-120],[58,26],[58,-126]],pro?30:44);board(0,pro?34:30,-149.5,pro?44:30,pro?17:14)}
  if(FB.i.length){const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(FB.p,3));G.setAttribute('color',new T3.Float32BufferAttribute(FB.c,3));G.setIndex(FB.i);ST.add(new T3.Mesh(G,new T3.MeshBasicMaterial({vertexColors:true,side:T3.DoubleSide})))}
  const L=ST.children.filter(c=>c.isMesh&&Object.values(MC).includes(c.material));mrg(ST,ST.children.filter(c=>!L.includes(c)));ST.children.forEach(c=>{c.castShadow=c.receiveShadow=false});frz(ST);st27Board()}catch(e){console.log('m360 stadium',e)}};
 const lvl=()=>{try{const t=S&&S.stage;return t==='col'?'col':!t||t==='hs'?'hs':'pro'}catch(e){return 'col'}};window.st27Lv=lvl;
 const _ez=buildEZ;buildEZ=function(a,b){const r=_ez.apply(this,arguments);try{[0,1].forEach(i=>{const m=EZ.children[i];if(!m||!m.material||!m.material.color)return;const c=m.material.color.clone();m.visible=false;const q=turf(53.3,10,c,0,.03,i?-105:5,EZ);q.material.color.multiplyScalar(.86)});
   // painted things never fight each other for the same spot (the logo flickered against the hash marks)
   EZ.children.forEach(m=>{if(m.material&&m.material.map&&m.material.transparent){m.material.depthWrite=false;m.renderOrder=-2}});
   // a white team's midfield logo had a white letter on a white circle
   const lum_=c=>{const q=rgb(c);return(q[0]*.3+q[1]*.59+q[2]*.11)/255};
   const ow=arguments[2];EZ.children.forEach(m=>{const t=m.geometry&&m.geometry.parameters;if(!t||t.width!==13||t.height!==13||!m.material.map)return;const c=m.material.map.image,x=c.getContext('2d'),nm=String(((ow?g&&g.o:g&&g.m)||{}).sh||((ow?g&&g.o:g&&g.m)||{n:'H'}).n.split(' ').pop()).toUpperCase(),lt=lum_(a)>.72;
    x.clearRect(0,0,256,256);x.fillStyle=a;x.beginPath();x.arc(128,128,120,0,7);x.fill();x.lineWidth=12;x.strokeStyle=lt?'#1c2430':'#fff';x.stroke();x.fillStyle=lt?'#1c2430':'#fff';x.font='700 150px Impact,sans-serif';x.textAlign='center';const T_=(ow?g&&g.o:g&&g.m)||null,lg=T_&&window.LG27&&LG27({n:T_.n,ab:T_.ab,c1:T_.c1,c2:T_.c2},512);if(lg){c.width=c.height=512;x.clearRect(0,0,512,512);x.drawImage(lg,0,0,512,512);m.material.map.dispose()}else x.fillText(nm[0],128,182);m.material.map.needsUpdate=true});
   const h=g&&g.sw!=null&&arguments[2]?b:a,o=h===a?b:a;st27(h,o,lvl())}catch(e){console.log('m360 ez',e)}return r};
 const _dr=draw;draw=function(){const r=_dr.apply(this,arguments);st27Board();return r};window.draw=draw;

 // ---- light and sky, only while a field is on screen (homes, the street and the locker room keep their own) ----
 const hm=scn.children.find(c=>c.isHemisphereLight),H0={c:hm.color.getHex(),g:hm.groundColor.getHex(),s:sun.color.getHex()};
 const DAY=cnv(4,512,(t,w,h)=>{const q=t.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2d6fb5');q.addColorStop(.45,'#6ba6d8');q.addColorStop(.8,'#b7d6ea');q.addColorStop(1,'#dfeaf0');t.fillStyle=q;t.fillRect(0,0,w,h)});
 window.fldLight=function(on){if(on){hm.color.setHex(0xe6f0ff);hm.groundColor.setHex(0x7d8a68);hm.intensity=.74;sun.color.setHex(0xfff1d0);sun.intensity=.62;scn.background=DAY;scn.fog=new T3.Fog(0xc9deec,120,330)}else{hm.color.setHex(H0.c);hm.groundColor.setHex(H0.g);sun.color.setHex(H0.s)}};
 const _sc=scene;scene=function(m){fldLight(0);const r=_sc.apply(this,arguments);ST.visible=m!=='cover';if(m==='game')fldLight(1);else if(m==='field')Promise.resolve().then(()=>{try{if(FLD.visible&&M!=='cover'&&M!=='lock'){if(!SK&&typeof S!=='undefined'&&S&&S.jy)st27(S.jy.c1,S.jy.c2,lvl());fldLight(1)}}catch(e){}});return r};window.scene=scene;
}catch(e){console.log('m360',e)}})();
