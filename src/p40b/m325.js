// ===== 🏪 WALK-IN STORES (Tyler 2026-12-13: "every place is supposed to be an actual building you can enter, so you can talk to people
// in a store or talk to the cashier" / "there should be a cashier for each") =====
// The eight street stores (Smoke Shop, Goaty's Plus, Nyk, Jorton, Home Store, Weapon Store, Tattoo Shop, Pet Store) get a real shop floor
// behind an open door: window displays up front, shelves along the back wall, a counter with a cashier you talk to (that opens the store,
// the same menu the old door prompt opened) and a shopper you can talk to. The nightclub and dealership keep their own
// buildings; the repair shop and gas station mart are built by CY.garage / CY.mini below. One 'cyshop' prompt per store, still.
(()=>{const CY=window.CY;if(!CY||!CY.shopFront)return;
const SWO=CY.SWO,BODY=30,D=9,B=(...a)=>CY.B(...a),COL=(...a)=>CY.COL(...a);
CY.shopFront0=CY.shopFront0||CY.shopFront;CY.dressWindow0=CY.dressWindow0||CY.dressWindow;
const WALK={smoke:1,goaty:1,nyk:1,jorton:1,home:1,weapon:1,tattoo:1,pet:1};
CY.WALKIN=WALK;CY.SHOP_D=D;
const PAL={smoke:[0x80deea,0xff8a65,0xaed581,0xce93d8],goaty:[0xff3d00,0x00e5ff,0xffd600,0x76ff03,0xd500f9],nyk:[0x1b1b1b,0x8cff3a,0xffffff,0x2962ff],
 jorton:[0xd0001e,0x111111,0xe8e8e8,0x00b0ff],home:[0x8d6e63,0x6d8b9b,0xd7ccc8,0x4e342e],weapon:[0x212121,0x37474f,0x546e7a,0x263238],
 tattoo:[0x212121,0xb71c1c,0x1a237e,0x4a148c],pet:[0x8d6e63,0xffb300,0x43a047,0x1e88e5]};
// the whole storefront, rebuilt as a room you can walk into
CY.shopFront=function(s){if(!WALK[s.id])return CY.shopFront0(s);
 const sd=s.side,z0=s.z0,z1=s.z1,len=z0-z1,zc=(z0+z1)/2,F=sd*SWO,h=s.h,wc=s.wall,X=d=>sd*(SWO+d),door=CY.door(s),dz=door.z,W2=1.28;
 // building behind the shop floor + roof
 B(BODY-SWO-D,h,len,wc,X((D+BODY-SWO)/2),h/2,zc);B(BODY-SWO+.4,.5,len+.4,0x5d5d5d,X((BODY-SWO)/2),h+.25,zc);
 // shop floor, back wall, side walls (full height, open up to the roof: no low ceiling for the camera to hit)
 B(D,.12,len-.6,'ebcaaa4',X(D/2),.06,zc);B(.3,h-.06,len-.6,'efff3e0',X(D-.15),(h-.06)/2,zc);
 B(D,h-.06,.28,wc,X(D/2),(h-.06)/2,z0-.17);B(D,h-.06,.28,wc,X(D/2),(h-.06)/2,z1+.17);
 // hanging lights
 for(let z=z0-3;z>z1+2;z-=5){B(.06,1.4,.06,0x424242,X(3),h-.8,z);B(1.4,.14,.5,'efff8e1',X(3),h-1.55,z);B(.06,1.4,.06,0x424242,X(6.6),h-.8,z);B(1.4,.14,.5,'efff8e1',X(6.6),h-1.55,z)}
 // facade: plinth and glass split around the open doorway, pillars, transom, upper wall
 const seg=(a,b,f)=>{if(a-b>.05)f((a+b)/2,a-b)};
 seg(z0-.02,dz+1.5,(c,l)=>B(.56,.5,l,0x6b6b6b,X(.1),.25,c));seg(dz-1.5,z1+.02,(c,l)=>B(.56,.5,l,0x6b6b6b,X(.1),.25,c));
 B(.7,h-4.6,len,wc,X(.15),4.6+(h-4.6)/2,zc);B(.3,.4,len-.04,0x3b3b3b,X(.15),4.38,zc);
 [z0-.3,z1+.3,dz+1.6,dz-1.6].forEach(z=>B(.7,4.6,.64,0x3b3b3b,X(.15),2.3,z));
 seg(z0-.4,dz+1.3,(c,l)=>B(.12,3.66,l,'glass',X(.05),2.35,c));seg(dz-1.3,z1+.4,(c,l)=>B(.12,3.66,l,'glass',X(.05),2.35,c));
 // the door stands open against the wall inside, under its frame
 B(2.3,3.5,.08,0x263238,X(1.3),1.85,dz+1.18);B(.2,.22,.06,0xcfd8dc,X(2.2),1.8,dz+1.1);B(.18,.1,2.5,0xb0bec5,X(-.02),3.85,dz);
 // awning + sign + upper windows
 B(1.6,.18,len-1,s.awn||0x263238,X(-.7),4.85,zc);
 const sw=Math.min(len-2,14),sh=Math.min(3.2,sw*.24);const sg=CY.sign(s.n.toUpperCase(),s.logo,sw,sh,s.bg,s.fg,X(-.3),4.9+sh/2+.35,zc,sd<0?Math.PI/2:-Math.PI/2);sg.userData.cy=s.id;
 if(h>8)for(let z=z0-2.5;z>z1+2;z-=4.2)B(.1,1.6,2.2,'eb3e5fc',X(-.07),h-1.8,z);
 // what you bump into: the building behind, the side walls, the front wall either side of the door
 const xs=(a,b)=>[Math.min(X(a),X(b)),Math.max(X(a),X(b))];
 {const [a,b]=xs(D-.3,BODY-SWO);COL(a,b,z1,z0)}
 {const [a,b]=xs(-.2,D);COL(a,b,z0-.31,z0);COL(a,b,z1,z1+.31)}
 {const [a,b]=xs(-.25,.5);COL(a,b,dz+W2,z0);COL(a,b,z1,dz-W2)}
 return door};
// the window displays stay up front (not in the doorway); shelves along the back wall, the counter and the cashier at the back
CY.dressWindow=function(s){if(!WALK[s.id])return CY.dressWindow0(s);
 const sd=s.side,z0=s.z0,z1=s.z1,zc=(z0+z1)/2,X=d=>sd*(SWO+d),dz=CY.door(s).z,P=(x,z)=>HV.site(x,z,0),pal=PAL[s.id]||[0x9e9e9e];
 // window displays: the old layout, minus anything that would stand in the doorway
 const xs=(a,b)=>[Math.min(X(a),X(b)),Math.max(X(a),X(b))];
 if(s.id=='pet')kennels(s,X,dz,xs);else CY.dressWindow0(s,{skip:z=>Math.abs(z-dz)<3.05});
 {const [a,b]=xs(.5,4.45);if(z0-.31>dz+1.45)COL(a,b,dz+1.45,z0-.31);if(dz-1.45>z1+.31)COL(a,b,z1+.31,dz-1.45)}
 // back wall shelves (left and right of the counter)
 const cw=Math.min(5,(z0-z1)-9);
 if(s.id!='pet')for(let z=z0-1.9;z>z1+1.8;z-=3.3){if(Math.abs(z-zc)<cw/2+1.7)continue;
  B(.6,3.4,3,0xfafafa,X(D-.62),1.82,z);for(let r=0;r<3;r++)for(let c=0;c<3;c++)B(.44,.5,.7,pal[(r+c+Math.abs(z|0))%pal.length],X(D-.8),.9+r*1.1,z-.95+c*.95);
  {const [a,b]=xs(D-1,D-.3);COL(a,b,z-1.55,z+1.55)}}
 // the counter + register + the cashier behind it
 B(.9,1.25,cw,0x4e342e,X(D-2.25),.68,zc);B(1.06,.08,cw+.16,0xd7ccc8,X(D-2.25),1.34,zc);B(.5,.4,.6,0x263238,X(D-2.35),1.58,zc+cw/2-1);B(.08,.3,.5,0x90caf9,X(D-2.6),1.66,zc+cw/2-1);
 {const [a,b]=xs(D-2.75,D-.3);COL(a,b,zc-cw/2,zc+cw/2)}
 (CY.shopSpots=CY.shopSpots||{})[s.id]={cash:{x:X(D-1.1),z:zc},talk:{x:X(D-3.35),z:zc},shopper:{x:X(6.1),z:zc+(z0-zc)*.6,ry:-sd*Math.PI/2},sd,zc,lab:'🛒 Talk to '+CY.cashierName(s.id)+' (cashier)'}};
// 🐶 the pet store: every dog for sale in a kennel (Tyler 2026-12-13: "you should see the pet options ... in a cage or kennel ... until you buy them")
function kennels(s,X,dz,xs){const z0=s.z0,z1=s.z1,zc=(z0+z1)/2,sd=s.side,BR=Object.keys(CY.DOGP||{});let k=0;
 const one=(d,z,y,w,dp,face)=>{const br=BR[k++];if(!br)return;
  B(dp,.12,w,0x9e9e9e,X(d),y+.06,z);[-1,1].forEach(o=>B(dp-.1,.06,.06,0x78909c,X(d),y+1.9,z+o*(w/2-.07)));for(let i=0;i<4;i++)B(.05,.05,w-.11,0xb0bec5,X(d-dp/2+.15+i*(dp-.3)/3),y+1.91,z);   /* wire top: you can see the dog from above */B(.06,1.84,w-.08,0x78909c,X(d+face*dp/2*-1),y+1.0,z);
  [-1,1].forEach(o=>B(dp-.05,1.84,.05,0x90a4ae,X(d),y+1.0,z+o*w/2));
  for(let i=0;i<=6;i++)B(.04,1.84,.04,0xb0bec5,X(d+face*dp/2),y+.98,z-w/2+.1+i*(w-.2)/6);
  B(dp*.6,.05,w*.5,0x8d6e63,X(d),y+.15,z);
  try{const g=dogM(br,X(d),z);g.position.y=y+.12;g.rotation.y=face*sd*Math.PI/2;const DC=typeof DOGC!='undefined'?DOGC:{},sc=Math.min(1.2,1.5/Math.max(.5,DC[br]?DC[br][1]:.8));g.scale.setScalar(sc);g.userData.cyDog=br;(CY.dogs=CY.dogs||[]).push(g)}catch(e){}};
 // front, either side of the door: 3 low kennels each, facing the aisle
 [[z0-.45,dz+1.6],[dz-1.6,z1+.45]].forEach(([a,b])=>{const n=3,w=(a-b)/n;for(let i=0;i<n;i++)one(2.6,a-w*(i+.5),.12,w-.12,2.8,1)});
 {const [a,b]=xs(.9,4.1);COL(a,b,dz+1.5,z0-.31);COL(a,b,z1+.31,dz-1.5)}
 // back wall: two rows, stacked, facing the street
 const cw=Math.min(5,(z0-z1)-9),zs=[];for(let z=z0-1.5;z>z1+1.4;z-=2.3)if(Math.abs(z-zc)>cw/2+1.25)zs.push(z);
 zs.forEach(z=>{one(D-1.3,z,.12,2.15,2,-1);one(D-1.3,z,2.15,2.15,2,-1)});
 zs.forEach(z=>{const [a,b]=xs(D-2.35,D-.3);COL(a,b,z-1.1,z+1.1)});
 CY.kennelN=k}
// 🚗 the dealership showroom: cars on display, a sales desk with a salesman
CY.showroom=function(s,x0,z0,z1,dz){const P=[[x0+5.5,z1-3.3,0],[x0+5.5,z0+3.3,0],[x0+11.8,z1-3.3,0]];   /* along the side walls: the middle stays open from the door to the desk */
 P.forEach(([x,z,r],i)=>{B(4.6,.1,4.6,0x263238,x,.2,z);try{const M=CY.CARS[[2,4,6][i]]||CY.CARS[i],c={m:M[0],c:[0xc62828,0x212121,0xf5f5f5][i],rim:'std',tint:0};const g=CY.carModel(c);g.position.set(x,.25,z);g.rotation.y=r;PL.add(g)}catch(e){}COL(x-2.2,x+2.2,z-2.2,z+2.2)});
 // desk, chairs, the brand wall
 B(1.2,1.15,4,0xfafafa,x0+13.2,.62,dz);B(1.3,.08,4.2,0x0d2b6b,x0+13.2,1.24,dz);B(.5,.45,.7,0x263238,x0+13.4,1.5,dz-1);
 [-1,1].forEach(o=>{B(.7,.5,.7,0x37474f,x0+11.9,.35,dz+o*1.1);B(.15,.6,.7,0x37474f,x0+11.6,.85,dz+o*1.1)});
 B(.12,1.6,9,0x0d2b6b,x0+17.42,4.3,dz);B(.12,.5,6,0xffffff,x0+17.36,4.3,dz);
 COL(x0+12.5,x0+17.4,dz-2.1,dz+2.1);
 (CY.shopSpots=CY.shopSpots||{}).cars={cash:{x:x0+14.6,z:dz},talk:{x:x0+11.3,z:dz},sd:1,zc:dz,lab:'🚗 Talk to Sal (salesman)'}};
// 🔧⛽ the repair shop and the gas station mart (Tyler 2026-12-27: walk in, cashier inside, like every other store). One room builder for both:
// F = the front wall's x, D = room depth, BD = whole building depth, dz = doorway, bays = garage doors drawn in the front wall.
CY.ROOMS={};
function room(s,o){const {F,D,BD,z0,z1,h,wc,fl,dz}=o,len=z0-z1,zc=(z0+z1)/2,X=d=>F+d;CY.ROOMS[s.id]={F,D,z0,z1,h};
 if(BD>D+.1)B(BD-D,h,len,wc,X((D+BD)/2),h/2,zc);B(BD+.4,.5,len+.4,o.rf||0x5d5d5d,X(BD/2),h+.25,zc);
 B(D,.12,len-.6,fl,X(D/2),.06,zc);B(.3,h-.06,len-.6,o.bw||'efff3e0',X(D-.15),(h-.06)/2,zc);
 B(D,h-.06,.28,wc,X(D/2),(h-.06)/2,z0-.17);B(D,h-.06,.28,wc,X(D/2),(h-.06)/2,z1+.17);
 for(let z=z0-3.4;z>z1+2;z-=5.6)[3.4,D-3].forEach(d=>{B(.06,1,.06,0x424242,X(d),h-.5,z);B(1.6,.14,.5,'efff8e1',X(d),h-1.05,z)});
 // front wall: glass either side of the doorway (or garage doors), a beam on top
 const seg=(a,b,f)=>{if(a-b>.05)f((a+b)/2,a-b)};
 B(.7,h-4.6,len,wc,X(.15),4.6+(h-4.6)/2,zc);[z0-.3,z1+.3,dz+1.6,dz-1.6].forEach(z=>B(.7,4.6,.64,o.pc||0x3b3b3b,X(.15),2.3,z));
 [[z0-.62,dz+1.92],[dz-1.92,z1+.62]].forEach(([a,b])=>seg(a,b,(c,l)=>{if(o.bays){   // a sectional garage door: window panels in a steel frame
   for(let r=0;r<4;r++){B(.16,.16,l,0xb0bec5,X(.12),.2+r*1.12,c);B(.08,.96,l,r==1||r==2?'glass':0xcfd8dc,X(.12),.76+r*1.12,c)}B(.3,.24,l,0x616161,X(.12),4.55,c);
   for(let i=1;i<4;i++)B(.18,4.4,.1,0xb0bec5,X(.12),2.3,a-l*i/4)}
  else{B(.56,.5,l,0x6b6b6b,X(.1),.25,c);B(.12,3.9,l,'glass',X(.05),2.45,c);B(.3,.2,l,0x3b3b3b,X(.15),4.5,c)}}));
 B(2.3,3.5,.08,0x263238,X(1.3),1.85,dz+1.18);B(.2,.22,.06,0xcfd8dc,X(2.2),1.8,dz+1.1);B(.18,.1,2.5,0xb0bec5,X(-.02),3.85,dz);
 COL(X(D-.3),X(BD),z1,z0);COL(X(-.2),X(D),z0-.31,z0);COL(X(-.2),X(D),z1,z1+.31);COL(X(-.25),X(.5),dz+1.28,z0);COL(X(-.25),X(.5),z1,dz-1.28);
 return X}
function till(s,X,D,cz,cw,lab,shop){B(.9,1.25,cw,0x4e342e,X(D-2.25),.68,cz);B(1.06,.08,cw+.16,0xd7ccc8,X(D-2.25),1.34,cz);B(.5,.4,.6,0x263238,X(D-2.35),1.58,cz+cw/2-1);B(.08,.3,.5,0x90caf9,X(D-2.64),1.66,cz+cw/2-1);
 COL(X(D-2.75),X(D-.3),cz-cw/2,cz+cw/2);
 return (CY.shopSpots=CY.shopSpots||{})[s.id]={cash:{x:X(D-1.1),z:cz},talk:{x:X(D-3.35),z:cz},shopper:shop,sd:1,zc:cz,lab}}
CY.garage=function(s){const z0=s.z0,z1=s.z1,zc=(z0+z1)/2,dz=CY.door(s).z,D=13;
 const X=room(s,{F:SWO,D,BD:24,z0,z1,h:8.5,wc:0x8d8d8d,bw:'ecfd8dc',fl:'e9e9e9e',dz,bays:1});
 CY.sign('AUTO REPAIR','wrench',12,2.6,'#3e2723','#ffffff',SWO-.24,6.75,zc,-Math.PI/2,{hi:1});
 // two service bays, one each side of the walkway: a car up on the lift, a car on the floor
 [[zc+6.6,1.75,0],[zc-6.6,.12,1]].forEach(([z,y,i])=>{[-3.1,3.1].forEach(o=>B(7.4,.03,.14,0xffd600,X(5),.14,z+o));
  if(!i){[-2.5,2.5].forEach(o=>{B(.4,3.6,.4,0xc62828,X(5),1.9,z+o);B(.5,.16,1.6,0x455a64,X(5),1.66,z+o*.62)});}
  try{const g=CY.carModel({m:(CY.CARS[i?3:1]||CY.CARS[0])[0],c:i?0x1565c0:0xe0e0e0,rim:'std',tint:0});g.position.set(X(5),y,z);g.rotation.y=Math.PI/2;PL.add(g)}catch(e){}
  COL(X(1.6),X(8.4),z-2.8,z+2.8)});
 // back wall: tool chests, tyre racks, pegboard
 [zc+5.4,zc-5.4].forEach((z,i)=>{B(1,1.7,2.4,0xc62828,X(D-.85),.97,z);for(let r=0;r<4;r++)B(.05,.06,1.9,0xeeeeee,X(D-1.38),.45+r*.4,z);B(.1,1.8,3.4,0x8d6e63,X(D-.36),3.5,z);for(let k=0;k<5;k++)B(.08,.9,.14,k%2?0xb0bec5:0x37474f,X(D-.46),3.5,z-1.2+k*.6);COL(X(D-1.4),X(D-.3),z-1.25,z+1.25)});
 [zc+9.2,zc-9.2].forEach(z=>{for(let r=0;r<2;r++){B(1.1,.1,3,0x455a64,X(D-.95),.7+r*1.4,z);for(let k=0;k<5;k++)B(.9,.9,.34,0x212121,X(D-.95),1.21+r*1.4,z-1.1+k*.55)}[-1.45,1.45].forEach(o=>B(1,3,.1,0x455a64,X(D-.95),1.62,z+o));COL(X(D-1.55),X(D-.3),z-1.55,z+1.55)});
 till(s,X,D,zc,4,'🔧 Talk to '+CY.cashierName('repair')+' (mechanic)',{x:X(8.9),z:zc+4.2,ry:Math.PI/2})};
CY.mini=function(s){const z0=s.z0-3,z1=s.z1+1,F=38,D=13,h=7.4,dz=z0-6.4,cz=dz;
 const X=room(s,{F,D,BD:18,z0,z1,h,wc:0xfafafa,fl:'eeceff1',dz,pc:0x0d3b8c,rf:0x0d3b8c});
 CY.sign('MINI MART','',9,1.5,'#0d3b8c','#ffffff',F-.26,5.75,(z0+z1)/2,-Math.PI/2);
 // three aisles of snacks, stocked both sides, low enough to see over; the lane from the door to the till stays clear
 const C=[0xe53935,0xffb300,0x43a047,0x1e88e5,0x8e24aa,0xfdd835,0xf4511e,0x00acc1];
 for(let a=0;a<3;a++){const z=dz-5-a*4.4;if(z<z1+2)break;B(5.6,.3,1.1,0x90a4ae,X(6),.27,z);B(5.6,1.7,.14,0xcfd8dc,X(6),1.2,z);
  [-1,1].forEach(o=>{for(let r=0;r<2;r++){B(5.6,.06,.46,0xeceff1,X(6),.98+r*.72,z+o*.3);for(let k=0;k<8;k++)B(.5,.4,.3,C[(k+r*3+a*2+(o>0?4:0))%8],X(6-2.4+k*.68),1.21+r*.72,z+o*.32)}});COL(X(3.1),X(8.9),z-.6,z+.6)}
 // drink coolers along the back wall
 for(let z=dz-4.4;z>z1+1.6;z-=2.6){B(1,3.6,2.5,0x37474f,X(D-.8),1.92,z);B(.06,3,2.2,'eb3e5fc',X(D-1.32),1.95,z);for(let r=0;r<4;r++)for(let k=0;k<5;k++)B(.05,.5,.26,C[(r*2+k)%8],X(D-1.38),.85+r*.72,z-.84+k*.42);B(.1,1.2,.08,0xeeeeee,X(D-1.42),1.95,z+1.02);COL(X(D-1.45),X(D-.3),z-1.25,z+1.25)}
 // hot dog roller and slush machine by the window, a rack of chips next to the door
 B(1,1.2,3,0x5d4037,X(1.4),.72,z0-2.3);B(.7,.5,1,0xb0bec5,X(1.4),1.57,z0-1.6);for(let k=0;k<3;k++)B(.1,.1,.8,0xb5502b,X(1.2+k*.2),1.87,z0-1.6);B(.7,1.1,.4,0xe53935,X(1.4),1.87,z0-2.8);B(.7,1.1,.4,0x1e88e5,X(1.4),1.87,z0-3.3);COL(X(.5),X(2),z0-3.9,z0-.7);
 const t=till(s,X,D,cz,4.6,'🏪 Talk to '+CY.cashierName('gas')+' (cashier)',{x:X(6),z:dz-17.6,ry:Math.PI/2});
 return {door:{x:F-1.4,z:dz},talk:t.talk}};
// the cashier: same people as on the street, in the store's colours, behind the counter facing you
const CASH={cars:'Sal',smoke:'Dez',goaty:'Brielle',nyk:'Marcus',jorton:'Tasha',home:'Linda',weapon:'Hank',tattoo:'Raven',pet:'Ellie',repair:'Earl',gas:'Wanda'};
CY.cashiers=function(){const out=[];CY.SHOPS.forEach((s,i)=>{const sp=CY.shopSpots&&CY.shopSpots[s.id];if(!sp)return;
  const fem=/Brielle|Tasha|Linda|Raven|Ellie|Wanda/.test(CASH[s.id]),ap={sk:[1,2,3,4,5,0,2,4][i%8],hr:fem?[4,2,5][i%3]:[1,0,3,5][i%4],hcl:['#1b1b1b','#3b2412','#5a3825','#c9a227'][i%4],fh:fem?0:[0,2,1][i%3],ht:1,bd:1,fem};
  let m;try{m=mk3({c1:s.bg,c2:s.bg,pc:'#37474f'},CY.PSC||1.2,0,{nm:'',num:''},ap,1)}catch(e){m=mk3({c1:s.bg,c2:s.bg},CY.PSC||1.2,0,{nm:'',num:''},null,1)}
  m.position.set(sp.cash.x,.12,sp.cash.z);m.rotation.y=sp.sd*Math.PI/2;PL.add(m);out.push({id:s.id,n:CASH[s.id],m})});return out};
CY.cashierName=id=>CASH[id]||'Cashier';
// one shopper in each store, someone from town you can talk to (same talk menu as on the street)
CY.shopPeds=function(mkPed){const out=[];CY.SHOPS.forEach((s,k)=>{const sp=CY.shopSpots&&CY.shopSpots[s.id];if(!sp||!sp.shopper)return;
  const q=mkPed(300+k);q.club=1;q.shopIn=s.id;q.dance=0;q.x=sp.shopper.x;q.z=sp.shopper.z;q.hx=q.x;q.hz=q.z;q.m.position.set(q.x,.12,q.z);q.m.rotation.y=sp.shopper.ry;out.push(q)});return out};
})();
// ---- the camera inside a store: up by the front window looking in, following you along the shop (the street camera sat 9 behind you
// and got jammed into the window displays and walls) ----
(()=>{const CY=window.CY;if(!CY||!CY.cam)return;const D=CY.SHOP_D||9;
 CY.inShop=function(p){for(const s of CY.SHOPS){if(s.id=='cars'){const x0=CY.SWO;if(p.x>x0+.3&&p.x<x0+17.4&&p.z>-95.4&&p.z<s.z0-.6)return {s,a:x0+.9,lo:-93.2,hi:s.z0-2.8,yy:5.7,sd:1}}
   else if(CY.ROOMS&&CY.ROOMS[s.id]){const r=CY.ROOMS[s.id];if(p.x>r.F+.3&&p.x<r.F+r.D&&p.z<r.z0-.3&&p.z>r.z1+.3)return {s,a:r.F+.75,lo:r.z1+2.2,hi:r.z0-2.2,yy:Math.min(6.2,r.h-1.5),sd:1}}
   else if(CY.WALKIN&&CY.WALKIN[s.id]){const d=(p.x*s.side)-CY.SWO;if(d>.3&&d<D&&p.z<s.z0-.3&&p.z>s.z1+.3)return {s,a:s.side*(CY.SWO+.75),lo:s.z1+2.2,hi:s.z0-2.2,yy:Math.min(6.2,s.h-1.6),sd:s.side}}}return null};
 const _c=CY.cam;CY.cam=function(L,dt){if(L.drive||CY.shOpen)return _c.apply(this,arguments);const p=L.p,q=CY.inShop(p);if(!q)return _c.apply(this,arguments);
  const tx=q.sd>0?Math.max(q.a,p.x-4.2):Math.min(q.a,p.x+4.2),tz=Math.max(q.lo,Math.min(q.hi,p.z)),ty=q.yy;   /* 4 back and high: looks down past the display cars */const C=CY.cp||(CY.cp={x:tx,y:ty,z:tz});const k=Math.min(1,dt*5);C.x+=(tx-C.x)*k;C.y+=(ty-C.y)*k;C.z+=(tz-C.z)*k;
  cm.position.set(C.x,C.y,C.z);cm.lookAt(p.x,1.5,p.z);const fv=W<H?72:58;if(cm.fov!==fv){cm.fov=fv;cm.updateProjectionMatrix()}
  // the stick walks "away from the camera" in here
  const yw=-q.sd*Math.PI/2;let d=yw-(L.yaw||0);d=Math.atan2(Math.sin(d),Math.cos(d));L.yaw=(L.yaw||0)+d*Math.min(1,dt*6)}})();
