// ===== 🏙️ THE CITY — first street (Tyler 2026-12-12, full spec in docs/city-street-spec.md, look from docs/city-street-reference.png) =====
// One continuous two-way street, third-person camera behind you, both sides visible.
// LEFT, front to back: Smoke Shop · Goaty's Plus · Nyk · Jorton · Home Store, then the TEAM FACILITIES plaza (stadium), the practice field and
// the training facility. RIGHT, front to back: Weapon Store · Tattoo Shop · Pet Store · Nightclub · Car Dealership · Auto Repair · Gas Station (last).
// Built on the houses engine (HV): the same walking, collisions, doors and cutaway camera inside the two walk-in buildings (nightclub, training
// facility). Every storefront has a door and a prompt; what each one does lives in m317 (stores) and m318 (traffic, people, driving).
(()=>{
const CY=window.CY=window.CY||{};
const RW=6,SWO=13,BODY=30,Z_N=44,Z_F=-205;          // road half width, facade line, building depth, walkable ends
CY.RW=RW;CY.SWO=SWO;
// road centre line: straight through town, bending gently left behind you (toward home) and right past the gas station (out of town)
CY.cx=z=>z>30?-((z-30)*(z-30))/90:z<Z_F?((Z_F-z)*(Z_F-z))/90:0;
CY.Z_N=Z_N;CY.Z_F=Z_F;
// ---- the businesses, in Tyler's order (never rearranged, never duplicated) ----
CY.SHOPS=[
 {id:'smoke', side:-1,z0:0,   z1:-16, n:'Smoke Shop',      bg:'#5b21a8',fg:'#ffffff',logo:'leaf',  wall:0xb58b6a,h:8.5},
 {id:'goaty', side:-1,z0:-18, z1:-44, n:"Goaty's Plus",    bg:'#111111',fg:'#ffffff',logo:'goat',  wall:0x8d6e63,h:10},
 {id:'nyk',   side:-1,z0:-46, z1:-64, n:'Nyk',             bg:'#151515',fg:'#ffffff',logo:'nyk',   wall:0x9e9e9e,h:9},
 {id:'jorton',side:-1,z0:-66, z1:-84, n:'Jorton',          bg:'#1a1a1a',fg:'#ffffff',logo:'jorton',wall:0xa1887f,h:9},
 {id:'home',  side:-1,z0:-86, z1:-113,n:'Home Store',      bg:'#1d4ed8',fg:'#ffffff',logo:'house', wall:0xd7ccc8,h:9.5},
 {id:'weapon',side:1, z0:0,   z1:-16, n:'Weapon Store',    bg:'#111111',fg:'#ffffff',logo:'cross', wall:0x8d4b3c,h:8.5},
 {id:'tattoo',side:1, z0:-18, z1:-32, n:'Tattoo Shop',     bg:'#1b1b1b',fg:'#f5f5f5',logo:'ink',   wall:0x6d4c41,h:8.5},
 {id:'pet',   side:1, z0:-34, z1:-52, n:'Pet Store',       bg:'#1b1b1b',fg:'#ffffff',logo:'paw',   wall:0xbcaaa4,h:8.5},
 {id:'club',  side:1, z0:-54, z1:-76, n:'Nightclub',       bg:'#3b0a57',fg:'#ff5cf4',logo:'glass', wall:0x2b2140,h:10,walkIn:1},
 {id:'cars',  side:1, z0:-78, z1:-118,n:'Car Dealership',  bg:'#0d2b6b',fg:'#ffffff',logo:'car',   wall:0xeceff1,h:9},
 {id:'repair',side:1, z0:-120,z1:-144,n:'Auto Repair Shop',     bg:'#3e2723',fg:'#ffffff',logo:'wrench',wall:0x8d8d8d,h:8.5},
 {id:'gas',   side:1, z0:-146,z1:-178,n:'Gas Station',     bg:'#0d3b8c',fg:'#ffffff',logo:'pump',  wall:0xfafafa,h:6}];
CY.byId=id=>CY.SHOPS.find(s=>s.id==id);
CY.door=s=>{const zc=(s.z0+s.z1)/2;return {x:s.side*(SWO-1.3),z:s.id=='cars'?-87:s.id=='gas'?-162:zc}};
// ---- canvas signs and logos (our own made-up logos; no real brand marks) ----
function logo(t,k,x,y,r,fg){t.save();t.translate(x,y);t.fillStyle=fg;t.strokeStyle=fg;t.lineWidth=r*.12;t.lineCap='round';t.lineJoin='round';
 if(k=='leaf'){t.fillStyle='#3ddc4a';for(let i=-3;i<=3;i++){t.save();t.rotate(i*.38);t.beginPath();t.ellipse(0,-r*.45,r*.16,r*.52,0,0,7);t.fill();t.restore()}t.fillRect(-r*.04,0,r*.08,r*.8)}
 else if(k=='goat'){t.beginPath();t.moveTo(-r*.45,-r*.2);t.lineTo(0,r*.75);t.lineTo(r*.45,-r*.2);t.closePath();t.fill();t.lineWidth=r*.14;t.beginPath();t.arc(-r*.55,-r*.55,r*.38,-.2,1.6);t.stroke();t.beginPath();t.arc(r*.55,-r*.55,r*.38,1.5,3.3);t.stroke();t.fillStyle='#111';t.beginPath();t.arc(-r*.16,0,r*.07,0,7);t.arc(r*.16,0,r*.07,0,7);t.fill();t.fillStyle=fg;t.beginPath();t.moveTo(-r*.08,r*.75);t.lineTo(0,r*1.05);t.lineTo(r*.08,r*.75);t.fill()}
 else if(k=='nyk'){t.lineWidth=r*.2;t.beginPath();t.moveTo(-r*.6,r*.5);t.lineTo(-r*.6,-r*.5);t.lineTo(r*.05,r*.25);t.lineTo(r*.05,-r*.5);t.lineTo(r*.65,-r*.05);t.stroke()}   // the Nyk zig: a lightning N, ours
 else if(k=='jorton'){t.lineWidth=r*.2;t.beginPath();t.moveTo(r*.25,-r*.7);t.lineTo(r*.25,r*.25);t.arc(-r*.1,r*.25,r*.35,0,Math.PI);t.stroke();t.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*4*Math.PI/5;t.lineTo(-r*.35+Math.cos(a)*r*.26,-r*.38+Math.sin(a)*r*.26)}t.closePath();t.fill()}   // the Jorton J with a star, ours
 else if(k=='house'){t.beginPath();t.moveTo(-r*.7,0);t.lineTo(0,-r*.7);t.lineTo(r*.7,0);t.closePath();t.fill();t.fillRect(-r*.5,0,r,r*.6)}
 else if(k=='cross'){t.strokeStyle='#e53935';t.lineWidth=r*.13;t.beginPath();t.arc(0,0,r*.55,0,7);t.stroke();t.beginPath();t.moveTo(-r*.85,0);t.lineTo(r*.85,0);t.moveTo(0,-r*.85);t.lineTo(0,r*.85);t.stroke()}
 else if(k=='ink'){t.rotate(-.7);t.fillRect(-r*.15,-r*.75,r*.3,r*.9);t.fillRect(-r*.28,-r*.05,r*.56,r*.25);t.beginPath();t.moveTo(-r*.06,r*.2);t.lineTo(0,r*.85);t.lineTo(r*.06,r*.2);t.fill()}
 else if(k=='paw'){t.beginPath();t.ellipse(0,r*.2,r*.32,r*.28,0,0,7);t.fill();[[-.42,-.18],[-.15,-.45],[.15,-.45],[.42,-.18]].forEach(([a,b])=>{t.beginPath();t.ellipse(a*r,b*r,r*.12,r*.16,0,0,7);t.fill()})}
 else if(k=='glass'){t.strokeStyle='#ff5cf4';t.lineWidth=r*.1;t.beginPath();t.moveTo(-r*.55,-r*.6);t.lineTo(r*.55,-r*.6);t.lineTo(0,r*.05);t.closePath();t.stroke();t.beginPath();t.moveTo(0,r*.05);t.lineTo(0,r*.6);t.moveTo(-r*.3,r*.62);t.lineTo(r*.3,r*.62);t.stroke()}
 else if(k=='car'){t.fillRect(-r*.8,-r*.05,r*1.6,r*.4);t.beginPath();t.moveTo(-r*.5,-r*.05);t.lineTo(-r*.3,-r*.4);t.lineTo(r*.35,-r*.4);t.lineTo(r*.55,-r*.05);t.fill();t.fillStyle='#0d2b6b';t.beginPath();t.arc(-r*.45,r*.38,r*.17,0,7);t.arc(r*.45,r*.38,r*.17,0,7);t.fill()}
 else if(k=='wrench'){t.rotate(.7);t.fillRect(-r*.1,-r*.45,r*.2,r*1.1);t.beginPath();t.arc(0,-r*.55,r*.3,0,7);t.fill();t.fillStyle='#3e2723';t.fillRect(-r*.1,-r*.95,r*.2,r*.4)}
 else if(k=='pump'){t.fillRect(-r*.45,-r*.6,r*.6,r*1.2);t.fillStyle='#0d3b8c';t.fillRect(-r*.35,-r*.45,r*.4,r*.3);t.fillStyle=fg;t.lineWidth=r*.1;t.beginPath();t.moveTo(r*.15,-r*.3);t.lineTo(r*.5,-r*.3);t.lineTo(r*.5,r*.4);t.stroke()}
 else if(k=='ball'){t.fillStyle='#8d4b2a';t.beginPath();t.ellipse(0,0,r*.8,r*.48,0,0,7);t.fill();t.strokeStyle='#fff';t.lineWidth=r*.07;t.beginPath();t.moveTo(-r*.3,0);t.lineTo(r*.3,0);for(let i=-2;i<=2;i++){t.moveTo(i*r*.12,-r*.1);t.lineTo(i*r*.12,r*.1)}t.stroke()}
 t.restore()}
CY.logo=logo;
const TXC={};
CY.sign=function(text,lg,w,h,bg,fg,x,y,z,ry,o){o=o||{};const key=[text,lg,w,h,bg,fg,o.sub||''].join('|');let tx=TXC[key];
 if(!tx){const c=document.createElement('canvas'),S2=o.hi?2:1;c.width=Math.round(512*S2);c.height=Math.max(64,Math.round(512*S2*h/w));const t=c.getContext('2d'),W_=c.width,H_=c.height;
  t.fillStyle=bg;t.fillRect(0,0,W_,H_);t.strokeStyle='rgba(255,255,255,.18)';t.lineWidth=Math.max(4,H_*.04);t.strokeRect(t.lineWidth/2,t.lineWidth/2,W_-t.lineWidth,H_-t.lineWidth);
  const lr=lg?H_*.36:0;if(lg)logo(t,lg,H_*.5,H_*.5,lr,fg);
  t.fillStyle=fg;t.textBaseline='middle';t.textAlign=lg?'left':'center';let f=Math.round(H_*(o.sub?.36:.46));const x0=lg?H_*.98:W_/2,mw=W_-(lg?H_*1.1:H_*.3);
  const fit=()=>{t.font='900 '+f+'px Impact,"Arial Black",system-ui,sans-serif';while(f>10&&t.measureText(text).width>mw){f-=2;t.font='900 '+f+'px Impact,"Arial Black",system-ui,sans-serif'}};fit();
  t.fillText(text,x0,o.sub?H_*.4:H_*.53);if(o.sub){t.font='700 '+Math.round(H_*.17)+'px system-ui,sans-serif';t.globalAlpha=.85;t.fillText(o.sub,x0,H_*.76);t.globalAlpha=1}
  tx=TXC[key]=new T3.CanvasTexture(c);tx.anisotropy=4}
 const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:tx,side:o.two?T3.DoubleSide:T3.FrontSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));m.position.set(x,y,z);m.rotation.y=ry||0;PL.add(m);return m};
// ---- road: one continuous ribbon (bends included), double yellow centre line, white edge lines ----
function strip(z0,z1,step,off0,off1,y,mat){const P=[],I=[];let i=0;for(let z=z0;z>=z1-1e-6;z-=step){const zc=z,x=CY.cx(zc),dx=(CY.cx(zc-.5)-CY.cx(zc+.5)),nx=1,nz=dx/1;const nl=Math.hypot(nx,nz);const ux=nx/nl,uz=nz/nl;   // across the road
  P.push(x+ux*off0,y,zc+uz*off0,x+ux*off1,y,zc+uz*off1);if(i)I.push((i-1)*2,(i-1)*2+1,i*2,(i-1)*2+1,i*2+1,i*2);i++}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const m=new T3.Mesh(g,mat);
 // the strip winds the other way round if needed: make it face up
 const nrm=g.attributes.normal;if(nrm&&nrm.getY(0)<0){const ix=g.index.array;for(let k=0;k<ix.length;k+=3){const a=ix[k+1];ix[k+1]=ix[k+2];ix[k+2]=a}g.computeVertexNormals()}
 PL.add(m);return m}
CY.strip=strip;
const LM=k=>new T3.MeshLambertMaterial({color:k});
// a straight-street piece of the site, any colour
const B=(w,h,d,c,x,y,z)=>HV.site(x,z,0).b(w,h,d,c,0,y,0);
const COL=(x0,x1,z0,z1)=>{const P=HV.site((x0+x1)/2,(z0+z1)/2,0).col(Math.abs(x1-x0),Math.abs(z1-z0),0,0);P.top=99;return P};   /* a solid block, full height: the camera never goes through it */
CY.COL=COL;CY.B=B;
// ---- one storefront: a lit display room behind big windows, sign band, door, the building behind ----
function shopFront(s){const sd=s.side,z0=s.z0,z1=s.z1,len=z0-z1,zc=(z0+z1)/2,F=sd*SWO,h=s.h,wc=s.wall;
 const X=d=>sd*(SWO+d);   // distance back from the facade
 // body behind the display room + roof parapet
 B(BODY-17.5,h,len,wc,X((17.5+BODY)/2-SWO),h/2,zc);B(BODY-SWO+.4,.5,len+.4,0x5d5d5d,X((BODY-SWO)/2),h+.25,zc);
 // display room: floor, back wall (warm lit), ceiling with lights, side walls
 B(4.5,.12,len-.6,'ebcaaa4',X(2.25),.06,zc);B(.3,4.4,len-.6,'efff3e0',X(4.5),2.2,zc);B(4.5,.2,len-.6,0xf5f5f5,X(2.25),4.5,zc);
 for(let z=z0-2.5;z>z1+1.5;z-=4)B(1.6,.08,.5,'efff8e1',X(2.2),4.36,z);
 B(4.5,4.4,.28,wc,X(2.25),2.2,z0-.16);B(4.5,4.4,.28,wc,X(2.25),2.2,z1+.16);   /* (no shared faces with the pillars: no flicker) */
 // facade: plinth, pillars, header band, upper wall with windows, glass
 B(.56,.5,len-.04,0x6b6b6b,X(.1),.25,zc);B(.7,h-4.6,len,wc,X(.15),4.6+(h-4.6)/2,zc);
 const door=CY.door(s);const pills=[z0-.3,z1+.3];const dz=door.z;pills.push(dz+1.6,dz-1.6);
 pills.forEach(z=>B(.7,4.6,.64,0x3b3b3b,X(.15),2.3,z));
 B(.12,3.7,len-.8,'glass',X(.05),2.35,zc);   // the shop window
 B(.16,3.6,2.9,0x263238,X(.02),1.85,dz);B(.18,.1,2.9,0xb0bec5,X(-.02),3.7,dz);B(.2,.22,.06,0xcfd8dc,X(-.06),1.8,dz+.7);   // the door
 // awning + sign
 if(s.id!='gas'&&s.id!='cars')B(1.6,.18,len-1,s.awn||0x263238,X(-.7),4.85,zc);
 const sw=Math.min(len-2,14),sh=Math.min(3.2,sw*.24);
 if(s.id!='gas'){const sg=CY.sign(s.n.toUpperCase(),s.logo,sw,sh,s.bg,s.fg,X(-.3),4.9+sh/2+.35,zc,sd<0?Math.PI/2:-Math.PI/2);sg.userData.cy=s.id}
 // upper windows
 if(h>8)for(let z=z0-2.5;z>z1+2;z-=4.2)B(.1,1.6,2.2,'eb3e5fc',X(-.07),h-1.8,z);
 // you can't walk into the building, only through the door prompt (and into the two walk-in places)
 COL(Math.min(F,X(BODY-SWO)),Math.max(F,X(BODY-SWO)),z1,z0);
 // the door
 return door}
CY.shopFront=shopFront;
// ---- what's behind each window (so every shop looks like what it is) ----
function dressWindow(s,o){const sd=s.side,X=d=>sd*(SWO+d),z0=s.z0,z1=s.z1,P=(x,z)=>HV.site(x,z,0);
 const span=(fn,step,pad)=>{for(let z=z0-(pad||2);z>z1+(pad||2)-.01;z-=step)if(!(o&&o.skip&&o.skip(z)))fn(z)};
 if(s.id=='smoke')span(z=>{P(X(3.6),z,0).b(.6,3,2.6,0x4e342e,0,1.5,0);for(let k=0;k<4;k++)P(X(3.3),z,0).b(.3,.35,.35,[0x80deea,0xff8a65,0xaed581,0xce93d8][k],0,.9+k*.6,(k%2?-.6:.6));P(X(1.6),z,0).b(1,1.2,2.2,0x5d4037,0,.6,0).b(1,.08,2.2,'glass',0,1.24,0)},4);
 if(s.id=='goaty')span(z=>{P(X(2.6),z,0).b(.1,2.4,.1,0x9e9e9e,0,1.6,-.9).b(.1,2.4,.1,0x9e9e9e,0,1.6,.9).b(.1,.1,1.9,0x9e9e9e,0,2.8,0);[0xff3d00,0x00e5ff,0xffd600,0x76ff03,0xd500f9].forEach((c,i)=>P(X(2.6),z-.75+i*.38,0).b(.5,1.1,.12,c,0,2.15,0));P(X(1.2),z,0).b(.7,.8,1.6,0xeeeeee,0,.4,0)},4.2);
 if(s.id=='nyk'||s.id=='jorton'){const cs=s.id=='nyk'?[0x1b1b1b,0x8cff3a,0xffffff,0x2962ff,0xff1744]:[0xe8e8e8,0xd0001e,0x111111,0x00b0ff,0xffab00];span(z=>{P(X(4.2),z,0).b(.3,3.4,3.2,0xfafafa,0,1.9,0);for(let r=0;r<4;r++)for(let c=0;c<3;c++)P(X(4),z-1+c,0).b(.4,.22,.6,cs[(r+c)%5],0,1+r*.8,0);P(X(1.4),z,0).b(.9,.9,.9,0x9e9e9e,0,.45,0).b(.4,.22,.6,cs[1],0,1.02,0)},3.6)}
 if(s.id=='home')span(z=>{P(X(2.7),z,0).b(1.6,.8,2.8,0x6d8b9b,0,.55,0).b(.5,.8,2.8,0x6d8b9b,-.6,1.2,0);P(X(1.2),z+1,0).b(.9,.7,.9,0x8d6e63,0,.35,0);P(X(3.8),z-1,0).b(.2,1.6,.2,0x212121,0,.8,0).sph(.45,'efff3c4',0,1.9,0)},5);
 if(s.id=='weapon')span(z=>{P(X(4.1),z,0).b(.2,2.6,3.2,0x37474f,0,2,0);for(let k=0;k<3;k++)P(X(3.95),z,0).b(.15,.18,2.2,0x212121,0,1.3+k*.7,0);P(X(1.5),z,0).b(1,1.1,2.4,0x263238,0,.55,0).b(1,.06,2.4,'glass',0,1.12,0)},4);
 if(s.id=='tattoo')span(z=>{P(X(4.3),z,0).b(.1,2.4,3.2,0xf5f5f5,0,2.2,0);for(let k=0;k<6;k++)P(X(4.2),z-1.2+(k%3)*1.2,0).b(.06,.8,.8,[0x212121,0xb71c1c,0x1a237e,0x1b5e20,0x4a148c,0xe65100][k],0,1.7+(k/3|0)*1.1,0);P(X(2),z,0).b(2,.6,.9,0x212121,0,.8,0).b(.2,.8,.2,0x9e9e9e,-.6,.4,0)},4.4);
 if(s.id=='pet')span(z=>{P(X(3.4),z,0).b(1.6,1.2,2.6,0xeeeeee,0,.6,0).b(.05,1,2.4,0x90a4ae,-.8,.6,0);P(X(1.4),z,0).b(.8,.3,1.6,0x8d6e63,0,.15,0)},4.2);
 if(s.id=='repair')span(z=>{P(X(3.6),z,0).b(1.2,1.8,.6,0xc62828,0,.9,0);P(X(2),z,0).b(.6,.5,.6,0x212121,0,.25,0)},4);}
CY.dressWindow=dressWindow;
})();
// ================= the scene =================
(()=>{
const CY=window.CY,RW=CY.RW,SWO=CY.SWO,B=(...a)=>CY.B(...a),COL=(...a)=>CY.COL(...a);
const LM=k=>new T3.MeshLambertMaterial({color:k});
const PS=()=>window.HVS||.9;
// ---- the big pieces ----
function ground(){
 B(420,.1,340,0x45742f,-30,-.06,-80);                                   // grass everywhere
 CY.strip(CY.Z_N+70,CY.Z_F-70,2,-RW,RW,.02,LM(0x46474d));               // the road: one continuous ribbon, both bends included
 const YL=new T3.MeshBasicMaterial({color:0xffc400}),WL=new T3.MeshBasicMaterial({color:0xf2f2f2});
 CY.strip(CY.Z_N+70,CY.Z_F-70,2,-.36,-.16,.045,YL);CY.strip(CY.Z_N+70,CY.Z_F-70,2,.16,.36,.045,YL);   // double yellow
 CY.strip(CY.Z_N+70,CY.Z_F-70,2,-RW+.25,-RW+.5,.04,WL);CY.strip(CY.Z_N+70,CY.Z_F-70,2,RW-.5,RW-.25,.04,WL);
 // sidewalks + curbs along the straight (the bends run off into the trees)
 const zA=34,zB=-200,len=zA-zB,zc=(zA+zB)/2;
 [-1,1].forEach(s=>{B(6.6,.26,len,0xd9d5cc,s*(RW+3.7),.13,zc);B(.4,.3,len+.04,0xb7b3aa,s*(RW+.2),.15,zc);for(let z=zA-3;z>zB;z-=6)B(6.5,.02,.06,0xc4c0b6,s*(RW+3.7),.27,z)});
 // crosswalks
 [6,-114,-148].forEach(z=>{for(let x=-RW+.8;x<RW;x+=1.6)B(.9,.03,3.4,0xf5f5f5,x,.05,z)});
 // plaza in front of the stadium + the practice-field apron
 B(33,.2,35.96,0xcfc6b8,-29.6,.1,-131.98);for(let x=-44;x<-14;x+=4)B(.08,.02,36,0xbdb3a3,x,.21,-132);
 // dealership lot, repair forecourt, gas apron: driveways off the street
 B(27,.18,20,0x55575c,26.5,.09,-108);B(23,.18,6,0x5b5d62,24.5,.09,-139);B(42,.18,32,0x55575c,34,.09,-162);
 for(let x=16;x<40;x+=4.4)B(.15,.02,7,0xf2f2f2,x,.19,-113);
}
// ---- the stadium (landmark), its TEAM FACILITIES gate on the plaza ----
function stadium(){const x0=-150,x1=-46,z0=-150,z1=4,cx=(x0+x1)/2,cz=(z0+z1)/2,T=16;
 B(x1-x0-2*T,.2,z1-z0-2*T,0x3fa34d,cx,.1,cz);for(let z=z1-T-4;z>z0+T;z-=9)B(x1-x0-2*T-6,.03,.25,0xffffff,cx,.22,z);
 // stands: stepped rings, concourse walls outside, blue cladding
 for(let i=0;i<6;i++){const h=4+i*3.4,inset=T-i*2.6;const c=i%2?0x274690:0x1f3a7a;
  B(2.6,h,z1-z0-2*inset,c,x0+inset-1.3,h/2,cz);B(2.6,h,z1-z0-2*inset,c,x1-inset+1.3,h/2,cz);B(x1-x0-2*inset+5.2,h,2.6,c,cx,h/2,z0+inset-1.3);B(x1-x0-2*inset+5.2,h,2.6,c,cx,h/2,z1-inset+1.3)}
 B(1.2,22,z1-z0,0x9ea7b3,x1-.6,11,cz);B(1.2,22,z1-z0,0x9ea7b3,x0+.6,11,cz);B(x1-x0,22,1.2,0x9ea7b3,cx,11,z0+.6);B(x1-x0,22,1.2,0x9ea7b3,cx,11,z1-.6);
 for(let z=z1-6;z>z0;z-=8)B(.3,14,4.6,0x1d3264,x1+.05,12,z);   // cladding fins
 for(let z=z1-6;z>z0;z-=8)B(.2,1.4,5.8,'ebbdefb',x1+.1,19.8,z);
 B(1.4,1.2,z1-z0+1,0xeeeeee,x1+.1,22.6,cz);
 // light towers
 [[x0+4,z0+4],[x0+4,z1-4],[x1-4,z0+4],[x1-4,z1-4]].forEach(([x,z])=>{B(1,34,1,0x9e9e9e,x,17,z);B(6,3.6,1.04,0x37474f,x,35,z);for(let a=-2;a<=2;a+=1.3)for(let b=0;b<2;b++)B(1,.8,.2,'efffde7',x+a,34.4+b*1.2,z+(z<cz?.6:-.6))});
 // goalposts peeking over the stands
 [z1-T-3,z0+T+3].forEach(z=>{B(.3,9,.3,0xffd600,cx,4.5,z);B(7,.3,.3,0xffd600,cx,9,z);B(.3,7,.3,0xffd600,cx-3.4,12.3,z);B(.3,7,.3,0xffd600,cx+3.4,12.3,z)});
 CY.sign('STADIUM','ball',30,6,'#1e3f8f','#ffffff',x1+.9,21,-50,Math.PI/2,{hi:1});
 // the TEAM FACILITIES gate: a two-storey entrance block on the plaza with big doors
 B(3,12,24,0x1f3a7a,x1+1.5,6,-132);B(.2,6,8,0x263238,x1+3.1,3,-132);B(.25,.25,8.4,0xb0bec5,x1+3.15,6.1,-132);
 for(let k=-1;k<=1;k+=2)B(.3,6.4,.3,0xb0bec5,x1+3.2,3.2,-132+k*4.2);
 CY.sign('TEAM FACILITIES',null,14,3.4,'#1e3f8f','#ffffff',x1+3.25,8.8,-132,Math.PI/2,{hi:1});
 COL(x0,x1+3,z0,z1);
 // keep you out of the alley behind the shops
 COL(-46,-29.5,-114,-112.6);B(16.5,3,.4,0x8d8d8d,-37.75,1.5,-113.3);
 // flags + planters on the plaza
 [-122,-142].forEach(z=>{B(.25,11,.25,0xcfd8dc,-20,5.5,z);B(.1,2,3,0x1e3f8f,-20,9.6,z+1.6);HV.site(-20,z,0).col(.8,.8,0,0)});
 [[-26,-120],[-26,-144],[-36,-120],[-36,-144]].forEach(([x,z])=>{B(2.4,.9,2.4,0x9e9e9e,x,.45,z);HF.bush(x,z,{s:.8});COL(x-1.2,x+1.2,z-1.2,z+1.2)});
 return {x:x1+4.4,z:-132}}
// ---- practice field (outside, fenced, separate) + the training facility building ----
function practice(){const x0=-88,x1=-15.5,z0=-182,z1=-152,cx=(x0+x1)/2,cz=(z0+z1)/2;
 const c=document.createElement('canvas');c.width=1024;c.height=420;const t=c.getContext('2d');t.fillStyle='#3d9a45';t.fillRect(0,0,1024,420);
 for(let i=0;i<10;i++){t.fillStyle=i%2?'#43a24b':'#3a9442';t.fillRect(62+i*90,0,90,420)}t.fillStyle='#fff';for(let i=0;i<=10;i++)t.fillRect(60+i*90,10,4,400);t.fillRect(60,10,904,4);t.fillRect(60,406,904,4);
 t.font='bold 26px sans-serif';t.textAlign='center';['G','10','20','30','40','50','40','30','20','10','G'].forEach((s,i)=>t.fillText(s,62+i*90,60));
 const m=new T3.Mesh(new T3.PlaneGeometry(x1-x0-2,z1-z0-2),new T3.MeshLambertMaterial({map:new T3.CanvasTexture(c)}));m.rotation.x=-Math.PI/2;m.position.set(cx,.13,cz);PL.add(m);
 [x0+5,x1-5].forEach(x=>{B(.3,6,.3,0xffd600,x,3,cz);B(.3,.3,6,0xffd600,x,6,cz);B(.3,5,.3,0xffd600,x,8.5,cz-2.9);B(.3,5,.3,0xffd600,x,8.5,cz+2.9)});
 // sleds, dummies, cones
 HV.site(-36,-160,0).b(5,.4,1.4,0x37474f,0,.4,0).b(.9,2.2,.9,0xc62828,-1.6,1.5,0).b(.9,2.2,.9,0xc62828,1.6,1.5,0).col(5,1.4,0,0);
 [[-50,-170],[-53,-170],[-56,-170]].forEach(([x,z])=>HV.site(x,z,0).cyl(.45,.5,2.4,0x1565c0,0,1.2,0).col(1,1,0,0));
 for(let i=0;i<6;i++)HV.site(-64-i*2.5,-160+(i%2)*2,0).cyl(.05,.3,.6,0xff6d00,0,.3,0);
 // fence with a gate onto the sidewalk
 const fen=(ax,az,bx,bz)=>{HF.fence(ax,az,bx,bz,{h:2.2});COL(Math.min(ax,bx)-.15,Math.max(ax,bx)+.15,Math.min(az,bz)-.15,Math.max(az,bz)+.15)};
 fen(x1,z1,x1,-163);fen(x1,-169,x1,z0);fen(x0,z1,x1,z1);fen(x0,z0,x1,z0);
 CY.sign('PRACTICE FIELD',null,8,1.6,'#2e7d32','#ffffff',x1+.2,3.4,-161,Math.PI/2);
 HV.site(x1+.2,-161,0).b(.15,2.6,.15,0x424242,0,1.3,0);
 return {x:cx,z:cz}}
function training(){const x0=-130,x1=-90,z0=-184,z1=-150;HV.bld('Training Facility',x0,z0,x1,z1,0);
 HV.room(0,-100,z0,x1,z1,0x9e9e9e,'Training facility lobby');HV.room(0,x0,-166,-100,z1,0x5d5d5d,'Weight room');HV.room(0,x0,z0,-100,-168,0x2e7d32,'Indoor turf');
 const WC=0xe3e6ea,ext={ext:true};
 HV.wall(0,x1,z1,x1,z0,WC,[[17,3.2,'double'],[5,4,'glass',.8,3.6],[29,4,'glass',.8,3.6]],ext);   // east: front doors onto the practice field
 HV.wall(0,x0,z1,x1,z1,WC,[[10,5,'win',1.2,3.4],[28,5,'win',1.2,3.4]],ext);HV.wall(0,x0,z0,x1,z0,WC,[[10,5,'win',1.2,3.4],[28,5,'win',1.2,3.4]],ext);HV.wall(0,x0,z1,x0,z0,WC,[],ext);
 HV.wall(0,-100,z1,-100,z0,0xd0d5db,[[8,3,'open'],[26,3,'open']]);HV.wall(0,x0,-167,-100,-167,0xd0d5db,[[24,4,'open']]);
 const b=HV.cur().cb;HV.roof(b,x0,z0,x1,z1,HV.ST,'flat',0x546e7a);
 // weight room: racks, benches, dumbbells
 for(let i=0;i<3;i++)HV.pen(0,-124+i*7.5,-157,0).b(3.2,.15,.15,0x9e9e9e,0,2.9,0).b(.2,3.2,.2,0x37474f,-1.5,1.6,0).b(.2,3.2,.2,0x37474f,1.5,1.6,0).b(.5,.5,.5,0x212121,-1.7,2.9,0).b(.5,.5,.5,0x212121,1.7,2.9,0).b(.9,.5,2.4,0x263238,0,.4,1.4).col(3.6,3.4,0,.6);
 HV.pen(0,-126,-163.6,0).b(8,1.1,.8,0x37474f,0,.55,0).col(8,.9,0,0);for(let i=0;i<8;i++)HV.pen(0,-129.5+i,-163.6,0).b(.3,.3,.6,0x111111,0,1.25,0);
 HV.pen(0,-106,-156,0).b(2.4,.2,4,0x263238,0,.6,0).b(.2,1.2,.2,0x9e9e9e,0,1.3,-1.6).col(2.4,4,0,0);
 // indoor turf: sled, ladders, cones
 for(let i=0;i<8;i++)HV.pen(0,-126+i*2.6,-176,0).b(2,.02,.15,0xffd600,0,.08,0);
 HV.pen(0,-108,-180,0).b(4,.4,1.2,0x37474f,0,.3,0).b(.8,2,.8,0xc62828,-1.4,1.3,0).b(.8,2,.8,0xc62828,1.4,1.3,0).col(4.2,1.4,0,0);
 // lobby: film corner + trophy case + front desk
 HV.pen(0,-98.8,-178,1).b(.2,2.6,4.6,0x111111,0,2.6,0).b(.1,2.3,4.3,'e1e88e5',.12,2.6,0).col(.5,4.8,0,0);
 for(let i=0;i<3;i++)HV.pen(0,-94.5,-180+i*2,3).b(1,.6,1,0x37474f,0,.45,0).b(.2,.8,1,0x37474f,-.4,1.1,0).col(1,1,0,0);
 HV.pen(0,-98.8,-158,1).b(.8,3,6,0x5d4037,0,1.5,0).b(.6,2.2,5.6,'glass',.15,2,0).col(1,6,0,0);for(let i=0;i<4;i++)HV.pen(0,-98.4,-160.2+i*1.5,0).b(.25,.5,.25,0xffd54f,0,2.1,0);
 CY.sign('TRAINING FACILITY',null,14,3,'#1e3f8f','#ffffff',x1+.35,5.4,(z0+z1)/2,Math.PI/2,{hi:1});
 return {door:{x:x1+1.6,z:-167},weights:{x:-117,z:-159.8},turf:{x:-115,z:-176},film:{x:-96,z:-178},lobby:{x:-94,z:-160}}}
// ---- the nightclub: walk in (dance floor, bar, DJ, booths) ----
function club(s){const x0=SWO,x1=36,z0=s.z1,z1=s.z0;HV.bld('Nightclub',x0,z0,x1,z1,0);
 HV.room(0,x0,z0,19,z1,0x151018,'Club entrance');HV.room(0,19,z0,x1,z1,0x100c16,'Dance hall');
 const WC=0x2b2140;HV.wall(0,x0,z1,x0,z0,WC,[[11,3.2,'double']],{ext:true,osd:-1});HV.wall(0,x0,z1,x1,z1,WC,[],{ext:true});HV.wall(0,x0,z0,x1,z0,WC,[],{ext:true});HV.wall(0,x1,z1,x1,z0,WC,[],{ext:true});
 HV.wall(0,19,z1,19,z0,0x1d1628,[[11,5,'open']]);
 const b=HV.cur().cb;HV.roof(b,x0,z0,x1,z1,HV.ST,'flat',0x1b1b1b,{ceil:0x0b0910});
 // facade above the door: tall dark front with neon
 B(.6,6,z1-z0,0x221a30,x0-.2,7.6,(z0+z1)/2);B(.2,.2,z1-z0-1,'eff2bd6',x0-.55,4.75,(z0+z1)/2);B(.2,.2,z1-z0-1,'e00e5ff',x0-.55,10.4,(z0+z1)/2);
 CY.sign('NIGHTCLUB','glass',14,3.2,'#2a0a3d','#ff5cf4',x0-.6,7.6,(z0+z1)/2,-Math.PI/2,{hi:1});
 // velvet rope + bouncer spot outside
 HV.site(x0-1.6,z1-7,0).cyl(.08,.08,1.2,0xd4af37,0,.6,0);HV.site(x0-1.6,z1-15,0).cyl(.08,.08,1.2,0xd4af37,0,.6,0);
 // inside: bar along the north wall, DJ booth on the back wall, booths along the south, dance floor in the middle
 HV.pen(0,27,z1-1.6,0).b(12,2.2,1.4,0x3e2723,0,1.1,0).b(12.2,.15,1.7,0x212121,0,2.25,0).col(12,1.5,0,0);
 for(let i=0;i<6;i++)HV.pen(0,22.5+i*1.8,z1-.5,0).b(.6,.4,.3,[0xffca28,0x80cbc4,0xef5350,0xce93d8,0xaed581,0x4fc3f7][i],0,2.7,0);
 for(let i=0;i<5;i++)HV.pen(0,23+i*2.2,z1-3.4,0).cyl(.35,.35,.15,0xc62828,0,1.15,0).cyl(.06,.06,1.1,0x9e9e9e,0,.55,0);
 HV.pen(0,x1-1.6,(z0+z1)/2,3).b(7,1.4,2,0x111111,0,.7,0).b(1.4,.25,1,0x37474f,-1.6,1.5,0).b(1.4,.25,1,0x37474f,1.6,1.5,0).b(4.4,.15,.2,'eff2bd6',0,1.45,-1.05).col(7,2.2,0,0);
 HV.pen(0,x1-.4,(z0+z1)/2,3).b(1.6,2.6,.6,0x111111,-4.6,1.3,0).b(1.6,2.6,.6,0x111111,4.6,1.3,0);
 for(let i=0;i<3;i++)HV.pen(0,22+i*4.6,z0+1.4,2).b(3.4,.7,1.4,0x6a1b9a,0,.4,0).b(3.4,1.4,.4,0x6a1b9a,0,1.1,-.6).b(1.6,.1,1,0x212121,0,1,-2).col(3.4,1.5,0,0);
 // the dance floor: its own tiles so they can light up in time
 const F=new T3.Group(),tiles=[];const fx0=21.5,fz=(z0+z1)/2;for(let i=0;i<6;i++)for(let j=0;j<5;j++){const m=new T3.Mesh(new T3.BoxGeometry(1.75,.06,1.75),new T3.MeshBasicMaterial({color:0x222222}));m.position.set(fx0+i*1.85,.1,fz-3.7+j*1.85);F.add(m);tiles.push(m)}PL.add(F);
 const ball=new T3.Mesh(new T3.SphereGeometry(.55,10,8),new T3.MeshBasicMaterial({color:0xdddddd}));ball.position.set(fx0+4.6,3.5,fz);PL.add(ball);
 return {door:{x:x0-1.3,z:(z0+z1)/2},floor:{x:fx0+4.6,z:fz},bar:{x:26,z:z1-3.4},dj:{x:x1-4,z:fz},booth:{x:26.6,z:z0+3},tiles,ball,ent:{x:16,z:fz}}}
// ---- car dealership: glass showroom + the lot ----
function dealer(s){const x0=SWO,z0=-96,z1=s.z0;
 B(.2,.6,z1-z0,0x9e9e9e,x0+.11,.3,(z0+z1)/2);B(17.96,.15,z1-z0-.04,0xeceff1,x0+9,.08,(z0+z1)/2);
 {const dz=CY.door(s).z;B(.15,6,dz-1.3-(z0+.3),'glass',x0+.1,3.3,(z0+.3+dz-1.3)/2);B(.15,6,(z1-.3)-(dz+1.3),'glass',x0+.1,3.3,(z1-.3+dz+1.3)/2);
  B(.15,1.9,2.6,0x0d2b6b,x0+.1,5.2,dz);B(.3,4.2,.2,0x90a4ae,x0+.12,2.1,dz-1.35);B(.3,4.2,.2,0x90a4ae,x0+.12,2.1,dz+1.35)}   /* open doorway (Tyler 2026-12-13: "dealership should look like a real dealership on the inside") */
 B(18,.5,z1-z0+.4,0xfafafa,x0+9,6.4,(z0+z1)/2);B(.42,6,.42,0x90a4ae,x0+.2,3,z1-.2);B(.42,6,.42,0x90a4ae,x0+.2,3,z0+.2);
 B(1,6.6,z1-z0,0xcfd8dc,x0+18,3.3,(z0+z1)/2);
 CY.sign('CAR DEALERSHIP','car',14,2.8,'#0d2b6b','#ffffff',x0-.17,8.2,(z0+z1)/2,-Math.PI/2,{hi:1});B(.4,2.6,15,0x0d2b6b,x0+.1,8.2,(z0+z1)/2);
 {const dz=CY.door(s).z;B(17.4,6.1,.3,0xeceff1,x0+8.9,3.05,z0+.45);B(17.4,6.1,.3,0xeceff1,x0+8.9,3.05,z1-.45);
  COL(x0-.2,x0+.5,z0,dz-1.3);COL(x0-.2,x0+.5,dz+1.3,z1);COL(x0,x0+18.5,z0,z0+.62);COL(x0,x0+18.5,z1-.62,z1);COL(x0+17.4,x0+18.5,z0,z1);
  CY.showroom&&CY.showroom(s,x0,z0,z1,dz)}
 // lot fence on the far sides
 HF.fence(40,-98,40,-118,{h:1.4});COL(39.8,40.2,-118,-98);HF.fence(x0+18.5,-97.6,40,-97.6,{h:1.4});COL(x0+18.5,40,-98,-97.2);HF.fence(SWO+.2,-118.4,40,-118.4,{h:1.4});
 COL(SWO,40,-118.8,-118);
 return {door:CY.door(s),lot:{x:26,z:-108}}}
function repair(s){const x0=SWO,z0=s.z1,z1=s.z0,zc=(z0+z1)/2;
 if(CY.garage){CY.garage(s);return {door:CY.door(s)}}   /* walk-in garage: m325 */
 B(23,8.5,z1-z0,0x8d8d8d,x0+11.5+.5,4.25,zc);B(.3,.5,z1-z0,0x5d5d5d,x0,8.6,zc);
 [-5.5,5.5].forEach(o=>{B(.2,5,8,0x2a2a2a,x0-.05,2.5,zc+o);B(.25,.8,8.4,0x9e9e9e,x0-.06,5.4,zc+o)});   // two open bays
 // a car up on the lift in the first bay (seen through the opening)
 HV.site(x0-.1,zc-5.5,0).b(.1,.1,.1,0x2a2a2a,0,0,0);
 CY.sign('AUTO REPAIR','wrench',12,2.6,'#3e2723','#ffffff',x0-.2,7.1,zc,-Math.PI/2,{hi:1});
 COL(x0,x0+24,z0,z1);
 return {door:CY.door(s)}}
// ---- gas station: canopy over two pump islands, a walk-in mini-mart behind ----
function gas(s){const z0=s.z1,z1=s.z0,cz=(z0+z1)/2;
 const cx0=16.5,cx1=34;[[cx0+1,z1-3],[cx0+1,z0+7],[cx1-1,z1-3],[cx1-1,z0+7]].forEach(([x,z])=>{B(.6,6,.6,0xeeeeee,x,3,z);COL(x-.3,x+.3,z-.3,z+.3)});
 B(cx1-cx0+1,.7,24,0xfafafa,(cx0+cx1)/2,6.3,cz+2);B(cx1-cx0+1.1,.5,24.1,0xd32f2f,(cx0+cx1)/2,6.05,cz+2);B(cx1-cx0-2,.05,22,'efffde7',(cx0+cx1)/2,5.94,cz+2);
 CY.sign('GAS STATION','pump',12,2.2,'#0d3b8c','#ffffff',cx0-.62,6.5,cz+2,-Math.PI/2,{hi:1});
 const pumps=[];[21,29].forEach(x=>{HV.site(x,cz+2,0).b(1.4,.3,12,0x9e9e9e,0,.15,0).col(1.4,12,0,0);[-3,3].forEach(o=>{HV.site(x,cz+2+o,0).b(.9,2.6,1.4,0xeeeeee,0,1.6,0).b(.92,.5,1.42,0x0d3b8c,0,2.6,0).b(.1,.6,.5,'e263238',-.47,2,0).b(.1,.6,.5,'e263238',.47,2,0);pumps.push({x:x+(x<25?-1.6:1.6),z:cz+2+o,px:x})})});
 // price pylon by the street
 HV.site(SWO+1.2,z0+2,0).b(.5,9,.5,0x9e9e9e,0,4.5,0).col(.6,.6,0,0);CY.sign('GAS','pump',3.4,2.2,'#0d3b8c','#ffffff',SWO+.92,9.6,z0+2,-Math.PI/2);
 {const c=document.createElement('canvas');c.width=256;c.height=200;const t=c.getContext('2d');t.fillStyle='#111';t.fillRect(0,0,256,200);t.fillStyle='#ffd600';t.font='bold 44px monospace';t.fillText('REG 3.49',14,60);t.fillText('PLS 3.89',14,115);t.fillText('PRM 4.29',14,170);const m=new T3.Mesh(new T3.PlaneGeometry(3.2,2.5),new T3.MeshBasicMaterial({map:new T3.CanvasTexture(c)}));m.position.set(SWO+.92,7,z0+2);m.rotation.y=-Math.PI/2;PL.add(m)}
 // the mini-mart (walk in)
 if(CY.mini){const c=CY.mini(s);return {pumps,door:c.door,counter:c.talk,cx:(cx0+cx1)/2,cz}}   /* m325 */
 const mx0=38,mx1=56,mz0=z0+1,mz1=z1-3;HV.bld('Gas station mart',mx0,mz0,mx1,mz1,0);HV.room(0,mx0,mz0,mx1,mz1,0xe0e0e0,'Gas station mart');
 HV.wall(0,mx0,mz1,mx0,mz0,0xfafafa,[[5,2.4,'door'],[12,8,'glass',.9,3.6]],{ext:true});HV.wall(0,mx0,mz1,mx1,mz1,0xfafafa,[],{ext:true});HV.wall(0,mx0,mz0,mx1,mz0,0xfafafa,[],{ext:true});HV.wall(0,mx1,mz1,mx1,mz0,0xfafafa,[],{ext:true});
 HV.roof(HV.cur().cb,mx0,mz0,mx1,mz1,HV.ST,'flat',0x0d3b8c);
 for(let i=0;i<3;i++)HV.pen(0,45+i*3.6,(mz0+mz1)/2+1,1).b(8,2.2,1,0xb0bec5,0,1.1,0).b(8.04,.2,1.1,0xeceff1,0,2.25,0).col(8,1.1,0,0);
 for(let i=0;i<3;i++)for(let k=0;k<4;k++)HV.pen(0,45+i*3.6,(mz0+mz1)/2-2+k*2,1).b(.5,.4,.9,[0xe53935,0xffb300,0x43a047,0x1e88e5][(i+k)%4],-.4,1.6,0).b(.5,.4,.9,[0x8e24aa,0xfdd835,0xf4511e,0x00acc1][(i+k)%4],.4,.9,0);
 HV.pen(0,mx1-1,mz1-4,3).b(8,1.2,.8,0x90caf9,0,1.6,0).b(8.2,3.4,.2,0xeceff1,0,1.7,-.5).col(8,1,0,0);   // fridges along the back
 HV.pen(0,41.5,mz0+3,0).b(5,1.3,1.4,0x5d4037,0,.65,0).b(5.2,.1,1.6,0x212121,0,1.35,0).b(.7,.5,.4,0x212121,-1.5,1.65,0).col(5,1.5,0,0);   // the counter
 return {pumps,door:{x:mx0-1.4,z:mz1-5},counter:{x:41.5,z:mz0+5.2},cx:(cx0+cx1)/2,cz}}
// ---- trees, lamps, benches, bins, the bus stop home, background skyline, clouds ----
// the street runs on under a building at each end: traffic comes and goes through these, you stop at the mouth
function tunnel(za,zb,dir){const z0=Math.max(za,zb),z1=Math.min(za,zb),zc=(z0+z1)/2,len=z0-z1,x0=CY.cx(zc),hw=8.2,H_=7.2;
 const c=0x8d8f94,dk='e050505';
 B(16,H_+6,len,c,x0-hw-8,(H_+6)/2,zc);B(16,H_+6,len,c,x0+hw+8,(H_+6)/2,zc);B(hw*2,6,len,0x9ea2a8,x0,H_+3,zc);
 for(let y=H_+1.4;y<H_+5.6;y+=2)for(let x=-20;x<=20;x+=3.4)B(2.2,1.1,.1,'e9fd3ff',x0+x,y,dir<0?z0+.06:z1-.06);
 B(hw*2,.4,.3,0xffc400,x0,H_-.2,dir<0?z0:z1);
 // dark inside: the walls and roof of the bore, then a black curtain cars pass behind
 B(.2,H_,len,dk,x0-hw+.1,H_/2,zc);B(.2,H_,len,dk,x0+hw-.1,H_/2,zc);B(hw*2,.2,len,dk,x0,H_-.1,zc);
 B(hw*2,H_,.2,dk,x0,H_/2,zc);
 for(let z=z1+1;z<z0;z+=3)B(.3,.12,.9,'effe082',x0-hw+.3,H_-.6,z);
 COL(x0-hw-16,x0-hw,z1,z0);COL(x0+hw,x0+hw+16,z1,z0);
 // you stop at the mouth (cars don't use colliders)
 COL(x0-hw,x0+hw,dir<0?z0-.4:z1,dir<0?z0:z1+.4).tun=1}
function dress(){CY.trees=[];
 for(let z=30;z>-200;z-=16){[-1,1].forEach(s=>{const x=s*(RW+1.2);HF.lampPost(x,z);COL(x-.25,x+.25,z-.25,z+.25)})}
 for(let z=22;z>-200;z-=16){[-1,1].forEach(s=>{const x=s*(RW+1.5);if((s<0&&z<-110&&z>-152)||(s>0&&z<-76&&z>-180))return;B(1.8,.6,1.8,0x8d6e63,x,.55,z);HF.tree(x,z,{s:.72,noCol:1});(CY.trees=CY.trees||[]).push([x,z]);COL(x-.9,x+.9,z-.9,z+.9)})}
 for(let z=14;z>-200;z-=32){[-1,1].forEach(s=>{const x=s*(RW+1.1);if(s>0&&z<-76&&z>-180)return;HV.site(x,z-5,0).cyl(.45,.4,1.2,0x263238,0,.6,0).col(.9,.9,0,0)})}
 // the near end: hedges along the bend, the bus stop that takes you home
 [-1,1].forEach(s=>{HF.hedge(s*14,34,s*14,0,{h:1.6});COL(s*14-.6,s*14+.6,0,34)});
 HV.site(-10.6,26,0).b(.15,3,4,0xb0bec5,0,1.5,0).b(1.8,.12,4.4,0x37474f,-.8,3.05,0).b(1.2,.5,3,0x5d4037,-.7,.6,0).col(1.6,4.4,-.6,0);
 CY.sign('🏠 HOME',null,3,.9,'#2e7d32','#ffffff',-9.9,3.6,26,Math.PI/2);
 // the far end: barrier across the street, "more city coming" sign
 tunnel(-206,-222,-1);tunnel(38,54,1);
 CY.sign('MORE CITY COMING SOON',null,12,1.4,'#e65100','#ffffff',CY.cx(-206),8.6,-205.8,0);
 [-1,1].forEach(s=>{for(let x=6.6;x<=12.6;x+=2)B(1.8,1,.4,[0xffffff,0xe53935][(Math.round(x))%2],s*x,.8,-200.2)});COL(-14,-6.3,-200.6,-199.8);COL(6.3,14,-200.6,-199.8);
 [-1,1].forEach(s=>{HF.hedge(s*14,-182,s*14,-200,{h:1.6});COL(s*14-.6,s*14+.6,-200,-180)});
 // skyline behind the right-hand row and past the end
 const BLD=[0x90a4ae,0xb0bec5,0x78909c,0xa1887f,0xbcaaa4,0x8d99ae];let k=0;
 for(let z=20;z>-200;z-=14){const h=14+((k*37)%5)*6,c=BLD[k%6];B(12,h,11,c,66+(k%3)*4,h/2,z);for(let y=3;y<h-1;y+=3.2)B(.1,1.2,8,'eb3e5fc',59.9+(k%3)*4,y,z);k++}
 for(let x=-40;x<80;x+=16){const h=20+((k*29)%4)*8;B(12,h,12,BLD[k%6],x,h/2,-262);k++}
 for(let i=0;i<22;i++){const x=-160+((i*71)%320),z=60-((i*53)%340),y=70+(i%4)*6;B(14+(i%3)*6,3,8+(i%2)*5,'effffff',x,y,z);B(8,3,6,'effffff',x+5,y+2.4,z+1)}
}
// ================= walking into town =================
window.cityWalk=function(o){o=o||{};try{ovHide()}catch(e){}
 ui.style.display='none';cv.style.display=hud.style.display='none';['#lb','#camb','#pb','#spk'].forEach(s=>{const e=$(s);if(e)e.style.display='none'});
 scene('field');M='walk';clr(PL);CHR.visible=false;FLD.visible=EZ.visible=false;scn.background=new T3.Color(0x8ecdf7);scn.fog=new T3.Fog(0x8ecdf7,140,360);
 const K=HV.begin('city',{bd:[-130,60,CY.Z_F+3,CY.Z_N]});
 ground();const st=stadium(),pf=practice(),tr=training();
 const pl={};CY.SHOPS.forEach(s=>{if(s.id=='club')pl.club=club(s);else if(s.id=='cars')pl.cars=dealer(s);else if(s.id=='repair')pl.repair=repair(s);else if(s.id=='gas')pl.gas=gas(s);else{CY.shopFront(s);CY.dressWindow(s)}});
 dress();HV.finish();
 const O=K.O;const A=(k,x,z,lab,ex)=>{const a={k,x,z,n:lab,lab,lv:0,...(ex||{})};O.push(a);return a};
 CY.SHOPS.forEach(s=>{if(s.id=='club'||s.id=='gas')return;const sp=CY.shopSpots&&CY.shopSpots[s.id],d=sp?sp.talk:CY.door(s);A('cyshop',d.x,d.z,sp?sp.lab:'🚪 Enter '+s.n,{id:s.id})});   // walk-in stores: the prompt is the cashier at the counter
 A('cyshop',pl.club.door.x,pl.club.door.z,'🎶 Nightclub door',{id:'club'});
 A('cyclub',pl.club.floor.x,pl.club.floor.z,'💃 Dance',{w:'dance'});A('cyclub',pl.club.bar.x,pl.club.bar.z,'🍹 Bar',{w:'bar'});A('cyclub',pl.club.dj.x,pl.club.dj.z,'🎧 Talk to the DJ',{w:'dj'});A('cyclub',pl.club.booth.x,pl.club.booth.z,'🛋️ VIP booth',{w:'booth'});
 pl.gas.pumps.forEach((p,i)=>A('cypump',p.x,p.z,'⛽ Pump '+(i+1),{i}));A('cyshop',pl.gas.counter.x,pl.gas.counter.z,CY.shopSpots&&CY.shopSpots.gas?CY.shopSpots.gas.lab:'🏪 Gas station counter',{id:'gas'});
 A('cyhome',-8.6,26,'🏠 Go home');A('cytf',st.x,st.z,'🏟️ Team Facilities');A('cyprac',pf.x,pf.z,'🏈 Practice field');
 A('weights',tr.weights.x,tr.weights.z,'🏋️ Weight room');A('film',tr.film.x,tr.film.z,'🎬 Film room');A('cydrill',tr.turf.x,tr.turf.z,'🏃 Agility drills');
 CY.pl=pl;CY.tr=tr;CY.st=st;CY.pf=pf;
 // you
 const ps=PS();let pm=mk3({...DJ(),c1:'#2b2b2b',c2:'#ffffff'},ps,0,{nm:'',num:''},AP(),1);PL.add(pm);
 const sp=o.at||{x:-9.4,z:21,ry:0};
 LR={p:{x:sp.x,z:sp.z,ry:sp.ry||0},pm,O,all:[...O],walls:[],bd:K.bd,field:1,city:1,near:null,tg:null,pend:null,joy:null,pd:null,hv2:K,lv:0,propLv:0,yaw:sp.ry||0,pitch:.3,dist:-1.4};
 HV.wire(LR);
 const el=$('#lrw');el.innerHTML=`<div class=top><button onclick="cyLeave()">Leave</button><div id=lrs></div></div><div id=lrj><div id=lrk></div></div><div id=lra></div><div id=lrh>🏙️ Downtown. Walk up to a door to go in.</div><div id=hvloc style="position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 62px);max-width:110px;background:rgba(0,0,0,.6);color:#fff;font:600 11px/1.3 sans-serif;padding:4px 7px;border-radius:10px;pointer-events:none;z-index:6"></div><div id=lrcap></div><div id=cyhud></div>`;el.style.display='block';
 lrPtr();lrStat();
 try{lrOutfit('cas')}catch(e){}
 CY.t0=performance.now();CY.min=CY.min||((S.cyMin!=null?S.cyMin:18*60));
 try{CY.hud&&CY.hud()}catch(e){}
 try{CY.onEnter&&CY.onEnter(o)}catch(e){console.warn('city enter',e)}
 save()};
window.cyLeave=function(){try{CY.onExit&&CY.onExit()}catch(e){}const w=$('#lrw');w.style.display='none';w.innerHTML='';LR=null;FLD.visible=EZ.visible=true;scn.fog=null;ui.style.display='block';try{save()}catch(e){}try{hub()}catch(e){}};
window.cyHome=function(){try{CY.onExit&&CY.onExit()}catch(e){}const w=$('#lrw');w.style.display='none';w.innerHTML='';LR=null;FLD.visible=EZ.visible=true;scn.fog=null;ui.style.display='block';try{save()}catch(e){}homeWalk()};
// ---- camera: behind you, low, looking down the street ----
(()=>{const _t=lrTick;lrTick=function(dt){const L=LR;if(!L||!L.city)return _t.apply(this,arguments);
 const p=L.p,ox=p.x,oz=p.z;let r;
 // following you: the camera swings round behind the way you walk (unless you are turning it yourself)
 const look=L.pts&&Object.values(L.pts).some(d=>d.look);if(look)L.lookT=performance.now();
 const fwd=(L.joy&&L.joy.z<-.3&&Math.abs(L.joy.x)<.65)||(kb.y>0&&!kb.x)||L.tg;
 r=_t.apply(this,arguments);
 if(LR!==L)return r;
 const moved=Math.hypot(p.x-ox,p.z-oz);
 if(CY.sprint&&moved>0&&!L.drive){const k=.65;p.x+=(p.x-ox)*k;p.z+=(p.z-oz)*k;try{lrWall(p,.5)}catch(e){}p.x=cl(p.x,L.bd[0],L.bd[1]);p.z=cl(p.z,L.bd[2],L.bd[3])}
 if(moved>.001&&fwd&&!(L.lookT&&performance.now()-L.lookT<1500)){let d=p.ry-L.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));L.yaw+=d*Math.min(1,dt*2.4)}
 try{CY.tick&&CY.tick(L,dt)}catch(e){console.warn('city tick',e)}
 if(!L.hcamIn)CY.cam(L,dt);
 return r};window.lrTick=lrTick})();
CY.cam=function(L,dt){const p0=L.drive?L.drive.p:L.p,por0=W<H;
 // a store is open: the camera comes round to your front and frames you above the menu (you see what you try on)
 if(CY.shOpen&&!L.drive){const r=p0.ry||0,D=por0?6.6:5.4,ty=por0?1.2:1.5,off=por0?0:3.33,ly=por0?-.25:1.1;const cols=(LR.hv2.lv[0]||{cols:[]}).cols,TR=CY.trees||[];
  // look for a clear spot in front of you: nothing solid there, no tree between the camera and you
  const clear=(x,z)=>!cols.some(c=>x>c[0]-.5&&x<c[1]+.5&&z>c[2]-.5&&z<c[3]+.5)&&![.25,.5,.75,1].some(k=>{const sx=p0.x+(x-p0.x)*k,sz=p0.z+(z-p0.z)*k;return TR.some(t=>Math.hypot(t[0]-sx,t[1]-sz)<1.9)||cols.some(c=>c.P&&c.P.top>.9&&sx>c[0]-.2&&sx<c[1]+.2&&sz>c[2]-.2&&sz<c[3]+.2)});
  let tx=null,tz=null;if(CY.pvk&&CY.pvk.r===r&&Math.hypot(CY.pvk.px-p0.x,CY.pvk.pz-p0.z)<.01){tx=CY.pvk.x;tz=CY.pvk.z}else{for(const sh of [0,1.6,-1.6,3.2,-3.2,4.8,-4.8,6.4,-6.4])for(const dd of [D,D*.82]){const x=p0.x-Math.sin(r)*dd+Math.cos(r)*sh,z=p0.z-Math.cos(r)*dd-Math.sin(r)*sh;if(tx==null&&clear(x,z)){tx=x;tz=z}}CY.pvk={r,px:p0.x,pz:p0.z,x:tx,z:tz}}
  if(tx!=null){const C=CY.cp||(CY.cp={x:tx,y:ty,z:tz});const k=Math.min(1,dt*5);C.x+=(tx-C.x)*k;C.y+=(ty-C.y)*k;C.z+=(tz-C.z)*k;cm.position.set(C.x,C.y,C.z);{const vx=p0.x-C.x,vz=p0.z-C.z,vl=Math.hypot(vx,vz)||1,rx=-vz/vl,rz=vx/vl;cm.lookAt(p0.x+rx*off,ly,p0.z+rz*off)}const fv=por0?74:60;if(cm.fov!==fv){cm.fov=fv;cm.updateProjectionMatrix()}CY.cpf=1;return}}
 if(CY.cpf){CY.cpf=0;CY.cp=null}
 const p=p0,yw=L.yaw||0,por=por0;let D=L.drive?(por?13:11.5):(por?10.5:8.8),Hc=L.drive?5.4:4.4;
 const cols=(LR.hv2.lv[0]||{cols:[]}).cols;
 const hit=(x,z,y,m)=>(m=m==null?.6:m,cols.some(c=>x>c[0]-m&&x<c[1]+m&&z>c[2]-m&&z<c[3]+m&&(!c.P||c.P.top==null||c.P.top+.2>y-.1||c.P.top>2.4)));
 let f=1;for(let s=1;s<=20;s++){const k=s/20,x=p.x+Math.sin(yw)*D*k,z=p.z+Math.cos(yw)*D*k,y=1.6+(Hc-1.6)*k;if(hit(x,z,y)){f=Math.max(.18,(s-1.6)/20);break}}
 const tx=p.x+Math.sin(yw)*D*f,tz=p.z+Math.cos(yw)*D*f,ty=f<1?2.3+(Hc-2.3)*f:Hc;
 const C=CY.cp||(CY.cp={x:tx,y:ty,z:tz});const k=Math.min(1,dt*7);C.x+=(tx-C.x)*k;C.y+=(ty-C.y)*k;C.z+=(tz-C.z)*k;
 if(hit(C.x,C.z,C.y,.3)){C.x=tx;C.y=ty;C.z=tz}
 if(hit(C.x,C.z,C.y,.15)){const tops=cols.filter(c=>C.x>c[0]-.15&&C.x<c[1]+.15&&C.z>c[2]-.15&&C.z<c[3]+.15).map(c=>c.P&&c.P.top!=null?c.P.top:99);const mt=Math.max(...tops);if(mt<5)C.y=mt+.9;else{C.x=p.x+Math.sin(yw)*.4;C.z=p.z+Math.cos(yw)*.4;C.y=Hc+2.6}}
 cm.position.set(C.x,C.y,C.z);const ah=L.drive?9:6;cm.lookAt(p.x-Math.sin(yw)*ah,L.drive?2:2.5,p.z-Math.cos(yw)*ah);
 const fv=por?74:60;if(cm.fov!==fv){cm.fov=fv;cm.updateProjectionMatrix()}};
// ---- actions route ----
(()=>{const _a=lrAct;lrAct=function(o){const L=LR;if(L&&L.city&&o){if(String(o.k).startsWith('cy')){L.cur=o;try{return CY.act(o)}catch(e){console.warn('city act',e);return}}
  if(o.k=='weights'||o.k=='film'){const f=L.field;L.field=0;try{return _a.apply(this,arguments)}finally{L.field=f}}}
 return _a.apply(this,arguments)};window.lrAct=lrAct})();
(()=>{const _l=lrLabel;lrLabel=function(o){if(LR&&LR.city&&o&&o.lab)return o.lab;return _l.apply(this,arguments)};window.lrLabel=lrLabel})();
CY.act=CY.act||function(o){if(o.k=='cyhome')return cyHome();talk('mate','Downtown',o.n+' — coming soon.','happy',[['OK','ovHide()']])};
})();
