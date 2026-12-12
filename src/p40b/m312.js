// ===== 🏠 HOUSES v2 — plans: Texas ranch =====
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX;
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
// a stepped roof over one wing whose steps never reach past lo/hi (so no roof pokes into a taller part of the house). ridge along z ('z') or x ('x')
const WING=(b,x0,z0,x1,z1,y,rise,c,ridge,clip)=>{clip=clip||{};const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,K_=9;
 HV.roofBox(b,w-.1,.06,d-.1,0xf3ece0,cx,y-.06,cz);   // the ceiling of the rooms below
 for(let i=0;i<K_;i++){const f=i/K_;let a0,a1,c0,c1;
  if(ridge==='z'){const ww=w*(1-f)+.8;a0=cx-ww/2;a1=cx+ww/2;c0=z0-.4;c1=z1+.4}else{const dd=d*(1-f)+.8;a0=x0-.4;a1=x1+.4;c0=cz-dd/2;c1=cz+dd/2}
  if(ridge==='z'){if(clip.x0!=null)a0=Math.max(a0,clip.x0);if(clip.x1!=null)a1=Math.min(a1,clip.x1)}else{if(clip.x0!=null)a0=Math.max(a0,clip.x0);if(clip.x1!=null)a1=Math.min(a1,clip.x1)}
  if(clip.z0!=null)c0=Math.max(c0,clip.z0);if(clip.z1!=null)c1=Math.min(c1,clip.z1);
  if(ridge==='z'){if(a1-a0<.2)continue;HV.roofBox(b,a1-a0,rise/K_,c1-c0,c,(a0+a1)/2,y+.02+rise*(i+.5)/K_,(c0+c1)/2)}
  else{if(c1-c0<.2)continue;HV.roofBox(b,a1-a0,rise/K_,c1-c0,c,(a0+a1)/2,y+.02+rise*(i+.5)/K_,(c0+c1)/2)}}};
// a saddle on a stand (tack room)
const SADDLE=(n,x,z,r,c)=>{const P=HV.pen(n,x,z,r||0);P.b(.12,1.1,.12,0x5d4037,0,.55,0).b(.9,.1,.5,0x5d4037,0,1.1,0).b(.8,.35,1,c||0x8d5524,0,1.3,0).b(.3,.3,.3,c||0x8d5524,0,1.55,.4).b(.06,.7,.06,0x3e2723,.45,.95,0).b(.06,.7,.06,0x3e2723,-.45,.95,0);P.col(1,1.1,0,0);return P};
// a stack of hay bales on an upper floor
const BALES=(n,x,z,k,h)=>{const P=HV.pen(n,x,z,0);for(let i=0;i<k;i++)for(let j=0;j<(h||1);j++)P.b(1.4,.9,1,0xe6c35c,-(k-1)*.75+i*1.5,.45+j*.92,0).b(1.42,.06,1.02,0xc9a640,-(k-1)*.75+i*1.5,.6+j*.92,0);P.col(k*1.5,1.1,0,0);return P};

// =============== TEXAS RANCH: a long, low limestone-and-cedar ranch house under a tin roof, with a deep front porch across the whole
// front, on a big spread of dry Texas grass. Inside: a wide entrance, a country living room with a stone fireplace and beams, a big ranch
// kitchen with an island, a dining room, an office, the main bedroom (bath, walk-in closet), two more bedrooms, a guest room, two baths.
// Up the stairs: a game loft and a bunk room. Out back: a stone patio with the barbecue and a fire pit. Off to the side: the barn (five
// stalls with horses, a tack room, a hayloft up the stairs), a detached three-truck garage, fenced pastures with more horses, a windmill,
// a stock tank, live oaks, and a long gravel drive under the ranch gate. ===============
function ranch(C){const x=X(),LIME=0xe9dcc0,CEDAR=0x8d5a3b,IN=0xf3ead8,TR=0xf5efe4,TIN=0x78909c,WOOD=0xa0703f,DKW=0x6d4c33,STONE=0xb8a98f,
  TILE=0xd9c7a8,CPT=0xc9b79a,BATH=0xe3e9e6,DRY=0x9c9a55,GRV=0xcdbfa6,RED=0xa8322a,BARNW=0xb88b5a;
 // the land: dry grass to the horizon, greener near the house, the gravel drive from the county road, the ranch gate
 x.site(420,330,DRY,0,-45);x.site(120,70,0x7f9a45,0,-6,x.G0+.005);x.street(84,{});
 HV.site(46,40,0).b(9,.05,74,GRV,0,.03,0);HV.site(22,8,0).b(40,.05,8,GRV,0,.035,0);HV.site(0,9,0).b(4,.05,10,0xd8cbb0,0,.04,0);
 {const P=HV.site(46,74,0);[-6,6].forEach(q=>P.b(.8,7,.8,DKW,q,3.5,0).col(1,1,q,0));P.b(13.6,.7,.7,DKW,0,6.6,0).b(7,1.4,.2,0x3e2723,0,5.4,.36).b(5.6,.5,.22,0xd7ccc8,0,5.4,.4)}
 // ---- the house ----
 const b=HV.bld('Your ranch house',-30,-24,30,0,1);
 const g=[R_('gst',b,-30,-8,-20,0,CPT,'Guest bedroom'),R_('gba',b,-20,-8,-15,0,BATH,'Guest bathroom',{win:'none'}),R_('off',b,-15,-8,-6,0,WOOD,'Office'),
  R_('foy',b,-6,-8,6,0,STONE,'Entrance',{doors:[['s','double',0,3.4]]}),R_('b2',b,6,-8,16,0,CPT,'Bedroom 2'),R_('ba2',b,16,-8,21,0,BATH,'Bathroom',{win:'none'}),R_('b3',b,21,-8,30,0,CPT,'Bedroom 3'),
  R_('hal',b,-30,-13,30,-8,WOOD,'Hall'),
  R_('liv',b,-30,-24,-12,-13,WOOD,'Country living room',{win:{n:'none',w:'win'},doors:[['n','slide',-16,3.4],['n','win',-28.4,2.2],['n','win',-20.3,2]]}),R_('kit',b,-12,-24,4,-13,TILE,'Ranch kitchen',{win:'none',doors:[['n','door',1.5]]}),
  R_('din',b,4,-24,14,-13,WOOD,'Dining room'),R_('mst',b,14,-24,24,-13,CPT,'Main bedroom',{win:{n:'none'}}),
  R_('mba',b,24,-24,30,-18,BATH,'Main bathroom',{win:{e:'none',n:'win'}}),R_('mcl',b,24,-18,30,-13,0xcbb89a,'Walk-in closet',{win:'none'})];
 A.storey(0,g,[['foy','hal','open',0,6],['hal','gst','door',-25],['hal','gba','door',-17.5],['hal','off','door',-10.5],['hal','b2','door',14.8],['hal','ba2','door',18.5],['hal','b3','door',25.5],
  ['hal','liv','open',-21,6],['hal','kit','open',-4,5],['hal','din','open',9,4],['liv','kit','open',-22.4,2.6],['kit','din','open',-18,6],['hal','mst','door',19],['mst','mba','door',-21],['mst','mcl','open',-15.5,2.4]],
  {inC:IN,extC:LIME,trim:TR,plinth:STONE,door:DKW,edoor:CEDAR,win:'win',frame:CEDAR,ww:2.4,gap:2.2});
 HV.stairs(0,6.5,-10.6,12.5,-8.3,'+x',WOOD,{rail:DKW});
 const u=[R_('up',b,-12,-13,18,-8,WOOD,'Upstairs landing'),R_('gl',b,-12,-24,4,-13,WOOD,'Game loft',{win:{w:'none'}}),R_('bk',b,4,-24,18,-13,CPT,'Bunk room',{win:{n:'none'}})];
 A.storey(1,u,[['up','gl','door',-2],['up','bk','door',15.5]],{inC:IN,extC:CEDAR,trim:TR,door:DKW,win:'win',frame:TR,ww:2.4,gap:2.2,railC:DKW});
 // tin roofs: the two wings, the strip in front of the loft, and the loft (none of them reaches into a room)
 WING(b,-30,-24,-12,0,ST,2.8,TIN,'z',{x1:-12.25});WING(b,18,-24,30,0,ST,2.8,TIN,'z',{x0:18.25});
 HV.roofBox(b,30.1,.06,7.9,0xf3ece0,3,ST-.06,-4);HV.roofBox(b,30.2,.45,8.1,TIN,3,ST+.27,-3.7);
 WING(b,-12,-24,18,-8,2*ST,3.2,TIN,'x',{x0:-12.6,x1:18.6});
 // the porch across the whole front: cedar posts, a tin roof, rocking chairs, a swing
 HV.site(0,2.6,0).b(61,.14,5.2,0x8d6e4f,0,.07,0);[-29.6,-21,-12.5,-4,4,12.5,21,29.6].forEach(q=>HV.site(q,4.8,0).b(.45,ST-.3,.45,CEDAR,0,(ST-.3)/2,0).col(.55,.55,0,0));
 HV.roofBox(b,61.4,.3,5.4,TIN,0,ST-.15,2.9);HV.site(0,5.85,0).b(10,.16,1.2,0x8d6e4f,0,.08,0);
 [-26,-23.5,23.5,26].forEach(q=>HF.armchair(0,q,2.2,0,{c:0x6d4c41}));{const P=HV.pen(0,-14,1.6,0);P.b(3,.14,1,DKW,0,.8,0).b(3,.9,.12,DKW,0,1.3,-.45).b(.05,2.6,.05,0x333333,-1.4,2.6,0).b(.05,2.6,.05,0x333333,1.4,2.6,0);P.col(3.1,1.2,0,0)}
 HF.plant(0,-7.6,1.4,{s:1});HF.plant(0,7.6,1.4,{s:1});
 // ---- ground floor ----
 HF.rug(0,0,-4,4,4.4,0x8d5524);HF.art(0,-5.73,-4,1,{w:2,h:1.4,c:[0x8d6e63,0xfff3e0,0x5d4037]});HF.art(0,5.73,-4,3,{w:2,h:1.4,c:[0xbf360c,0xffcc80,0x3e2723]});
 HF.dresser(0,-4.4,-.6,2,{w:1.8,c:DKW});HF.plant(0,4.9,-.9,{s:.9});
 HF.fireplace(0,-24,-23.35,0,{c:STONE,c2:DKW});C.tv(0,-12.6,-17.5,3,{d:3.2});HF.sectional(0,-20.5,-17.5,1,{len:6,c:0x795548});HF.coffee(0,-17.9,-17.5,1,{});HF.rug(0,-18.2,-17.5,4.6,7,0x8d5524);
 HF.armchair(0,-24.5,-20.5,0,{c:0x8d6e63});HF.armchair(0,-27,-15,1,{c:0x8d6e63});HF.bookshelf(0,-29.5,-21,1,{w:2.6});HF.plant(0,-13,-23,{s:1.1});
 [-27,-21,-15].forEach(q=>HV.pen(0,q,-18.5,0).b(.4,.35,10.6,DKW,0,ST-.3,0));
 C.kitchen(0,-6,-23.4,0,{len:9,c:0x8d6e63,top:0xe0d6c2});HF.island(0,-5.5,-18.2,0,{w:4.6,c:CEDAR,top:0xe0d6c2});HF.pendant(0,-7,-18.2,{c:0x3e2723});HF.pendant(0,-4,-18.2,{c:0x3e2723});
 HF.shelf(0,3.4,-17,3,{w:2.6});HF.plant(0,3.3,-23.2,{s:.8});
 HF.dining(0,9,-18,1,{seats:8,c:DKW});HF.chandelier(0,9,-18,{s:.9});HF.dresser(0,13.4,-18,3,{w:2.4,c:DKW});HF.art(0,9,-23.73,0,{w:2.6,h:1.6,c:[0xff8f00,0x4e342e,0xffe0b2]});
 A.bedroom(C,0,g[11],'n',{main:1,king:1,art:[0x8d6e63,0xfff3e0,0x5d4037],dresser:'w',dt:2.5});HF.armchair(0,22.6,-14.6,3,{c:0x6d4c41});
 A.bath(0,g[12],'e',{});HF.closetRack(0,29.4,-15.5,3,{w:3});HF.closetRack(0,27.2,-13.6,2,{w:3});HF.dresser(0,25.4,-17.4,0,{w:1.6});
 HF.desk(0,-8.6,-4,3,{w:2.2});HF.bookshelf(0,-14.5,-4,1,{w:2.6});C.trophies(0,-13.3,-7.6,2.4);HF.armchair(0,-12.6,-1.4,2,{c:0x6d4c41});
 A.bedroom(C,0,g[0],'w',{c:0xa1887f});HF.dresser(0,-25,-.6,2,{w:2});A.bath(0,g[1],'s',{});
 A.bedroom(C,0,g[4],'w',{c:0x7cb342,dresser:'s',dt:-2.5});A.bath(0,g[5],'s',{});A.bedroom(C,0,g[6],'e',{c:0xffb74d,dresser:'s',dt:2});
 A.lights(0,g[7],'flat',{sp:9});HF.rug(0,-20,-10.5,8,1.6,0x8d5524);HF.rug(0,24,-10.5,8,1.6,0x8d5524);HF.art(0,-9.5,-12.73,0,{w:1.6,h:1.1,c:[0x5d4037,0xffcc80,0x2e7d32]});
 // ---- upstairs: the game loft and the bunk room ----
 HF.rug(1,0,-11.4,4,1.4,0x8d5524);HF.plant(1,-11,-9,{s:.8});HF.plant(1,17,-11,{s:.8});
 C.tv(1,-11.4,-18,1,{d:3});HF.sectional(1,-5,-18,3,{len:5,c:0x6d4c41});HF.coffee(1,-7.4,-18,1,{});HF.rug(1,-7.6,-18,4,6,0x795548);
 HF.poolTable(1,0,-20.5,0);HF.bar(1,3.4,-16.4,3,{w:3.4});C.gaming(1,-9,-13.6,2);HF.chandelier(1,0,-20.5,{s:.7});
 A.bedroom(C,1,u[2],'n',{single:1,t:-3.6,c:0x1565c0});A.bedroom(C,1,u[2],'n',{single:1,t:3.6,c:0xc62828});HF.dresser(1,17.4,-18,3,{w:2});HF.desk(1,6.5,-13.75,2,{w:2});
 // ---- out back: the stone patio, the barbecue, the fire pit, the long table ----
 HV.site(-6,-31,0).b(30,.1,14,STONE,0,.05,0);HF.grill(4,-26.6,2);HV.pen(0,8.4,-26.4,2).b(3.6,1,.9,STONE,0,.5,0).b(3.8,.1,1,0x6d4c41,0,1.02,0).col(3.6,.9,0,0);
 HF.dining(0,-6,-31,0,{seats:8,c:DKW});HF.patio(9,-33);
 HV.site(-16,-33,0).cyl(1.3,1.5,.6,STONE,0,.3,0,12).cyl(1,1,.1,0x3e2723,0,.62,0,12).b(.8,.3,.8,'eff7a1a',0,.75,0).col(2.6,2.6,0,0);
 [[-19.6,-33,1],[-16,-36.8,0],[-12.4,-33,3]].forEach(([p,q,r])=>HF.armchair(0,p,q,r,{c:0x8d6e63}));
 // ---- the detached garage: three bays, the trucks, the workbench ----
 const gg=HV.bld('Garage',38,-14,54,0,0);
 A.storey(0,[R_('gar',gg,38,-14,54,0,0x9e9e9e,'Garage',{doors:[['s','open',41.5,4,0,4],['s','open',46,4,0,4],['s','open',50.5,4,0,4],['w','door',-10]],win:{s:'none',n:'win',e:'win',w:'none'}})],[],
  {inC:IN,extC:CEDAR,trim:TR,plinth:STONE,door:DKW,edoor:DKW,win:'win',frame:TR});
 HV.roof(gg,38,-14,54,0,ST,'gableX',TIN,{rise:2.4});
 HF.car(41.5,-6.6,0,{c:TC()});HF.car(46,-6.6,0,{c:0xb71c1c});HF.car(50.5,-6.6,0,{c:0x37474f});HF.workbench(0,46,-13.4,0);HF.shelf(0,53.4,-11,3,{w:2.4});HF.boxes(0,39,-13,{k:2});
 // ---- the barn: five stalls with horses, a tack room, the hayloft up the stairs ----
 const bn=HV.bld('Barn',-78,-40,-54,-16,1);
 const bg=[R_('ais',bn,-69,-40,-63,-16,0x8d7b63,'Barn aisle',{doors:[['s','open',-66,4.4,0,4.2],['n','open',-66,4.4,0,4.2]],win:'none'}),
  R_('s1',bn,-78,-24,-69,-16,0xb39b74,'Stall 1'),R_('s2',bn,-78,-32,-69,-24,0xb39b74,'Stall 2'),R_('s3',bn,-78,-40,-69,-32,0xb39b74,'Stall 3'),
  R_('tk',bn,-63,-24,-54,-16,WOOD,'Tack room'),R_('s4',bn,-63,-32,-54,-24,0xb39b74,'Stall 4'),R_('s5',bn,-63,-40,-54,-32,0xb39b74,'Stall 5')];
 A.storey(0,bg,[['ais','s1','open',-20,3],['ais','s2','open',-28,3],['ais','s3','open',-36,3],['ais','tk','door',-18.4],['ais','s4','open',-28,3],['ais','s5','open',-36,3]],
  {inC:BARNW,extC:RED,trim:0xffffff,plinth:STONE,door:DKW,edoor:DKW,win:'win',frame:0xffffff,ww:2,gap:2.6});
 HV.stairs(0,-62.5,-23.6,-56.5,-21.2,'-x',WOOD,{rail:DKW});
 A.storey(1,[R_('hl',bn,-78,-40,-54,-16,0xc9a640,'Hayloft')],[],{inC:BARNW,extC:RED,trim:0xffffff,win:'win',frame:0xffffff,ww:2,gap:3});
 HV.roof(bn,-78,-40,-54,-16,2*ST,'gableZ',0x5d4037,{rise:6});
  [[-73.5,-20,0x6d4c41],[-73.5,-28,0x3e2723],[-73.5,-36,0xd7ccc8],[-58.5,-28,0x8d6e63],[-58.5,-36,0x212121]].forEach(([p,q,c])=>HF.horse(p,q,p<-66?3:1,{c}));
 [[-76.4,-17.6],[-76.4,-25.6],[-76.4,-38.4],[-55.6,-25.6],[-55.6,-38.4]].forEach(([p,q])=>HF.hay(p,q));
 SADDLE(0,-61.6,-17.2,0,0x8d5524);SADDLE(0,-59.6,-17.2,0,0x5d4037);SADDLE(0,-57.6,-17.2,0,0x3e2723);HF.workbench(0,-55,-19.6,3);
 A.lights(0,bg[0],'flat',{sp:8,w:.9});
 BALES(1,-74,-36,3,2);BALES(1,-74,-20,3,2);BALES(1,-58,-36,3,1);BALES(1,-58,-30,2,2);BALES(1,-70,-28,2,1);
 // ---- pastures, horses, the windmill and stock tank, the live oaks ----
 const FC=0x8d6e63;
 HF.fence(-130,-10,-84,-10,{c:FC});HF.fence(-130,-120,-130,-10,{c:FC});HF.fence(-130,-120,-84,-120,{c:FC});HF.fence(-84,-120,-84,-60,{c:FC});HF.fence(-84,-50,-84,-10,{c:FC});
 HF.fence(-40,-130,60,-130,{c:FC});HF.fence(-40,-130,-40,-60,{c:FC});HF.fence(60,-130,60,-60,{c:FC});HF.fence(-40,-60,0,-60,{c:FC});HF.fence(10,-60,60,-60,{c:FC});
 [[-110,-40,0,0x6d4c41],[-100,-80,2,0xd7ccc8],[-118,-95,1,0x3e2723],[-20,-90,1,0x8d6e63],[20,-105,3,0x212121],[40,-80,2,0xa1887f]].forEach(([p,q,r,c])=>HF.horse(p,q,r,{c}));
 [[-104,-60],[-96,-100],[0,-100],[30,-115]].forEach(([p,q])=>HF.hay(p,q));
 {const P=HV.site(-60,-95,0);[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]].forEach(([a,c])=>P.b(.2,16,.2,0x9e9e9e,a*.5,8,c*.5));P.b(1.4,.2,1.4,0x9e9e9e,0,16,0).cyl(.3,.3,.6,0x9e9e9e,0,16.4,.8,8);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;P.b(.3,3.4,.06,0xeceff1,Math.sin(a)*1.7,16.4+Math.cos(a)*1.7,1.2)}P.b(.1,1.6,2.4,0xeceff1,0,16.4,-1).col(1.8,1.8,0,0)}
 HV.site(-54,-95,0).cyl(2.4,2.4,1,0x90a4ae,0,.5,0,16).cyl(2.25,2.25,.06,0x4fc3f7,0,.95,0,16).col(4.8,4.8,0,0);
 [[-40,10],[-56,4],[34,-36],[70,-30],[-20,-50],[90,20],[-100,30],[110,-60],[-140,-140],[80,-150]].forEach(([p,q],i)=>HF.tree(p,q,{s:1.2+(i%3)*.25}));
 [-34,-32,32,34].forEach(q=>HF.bush(q,1.6));HF.mailbox(40,80);
 return {spawn:{x:0,z:14,ry:0},leave:[0,18],front:[0,0],liv:[-20,-14],fam:[-22,-20],guest:[-25,-4],dog:[-8,-40],cr:[41.5,-6.6],pkg:[-2.6,-1.4],bd:[-140,120,-150,90],lv0:0,plv:0,sky:0xa9d6f5}}
HVP.ranch=ranch;
})();
