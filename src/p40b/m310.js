// ===== 🏠 HOUSES v2 — plans: Luxury home =====
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX,NPC=(...a)=>window.HVNPC(...a),SIGN=(...a)=>window.HVSIGN(...a);
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
// a driveway gate: two stone piers and two iron leaves standing open
const GATE=window.HVGATE=function(x,z,w,c){const P=HV.site(x,z,0);[-1,1].forEach(s=>{P.b(1.2,3.4,1.2,c||0xd7ccc8,s*(w/2+.6),1.7,0).b(1.5,.3,1.5,0x9e9e9e,s*(w/2+.6),3.55,0).col(1.2,1.2,s*(w/2+.6),0);P.col(.4,w/2+.2,s*(w/2-.1),-w/4-.2);
 for(let i=0;i<6;i++)P.b(.08,2.6,.08,0x212121,s*(w/2-.1),1.4,-.25-i*w/12);P.b(.1,.12,w/2,0x212121,s*(w/2-.1),2.6,-w/4-.2).b(.1,.12,w/2,0x212121,s*(w/2-.1),.5,-w/4-.2)})};

// =============== LUXURY HOME: a modern two-storey villa behind a gate. A landscaped drive to the entrance and a three-car garage; a glass foyer
// with a floating staircase; a huge double-height living room under a gallery; formal dining; a gourmet kitchen with two islands; a home theater,
// a gaming room and a private gym off the main hall. Upstairs: the gallery, the main suite (walk-in closet, a spa bathroom), three more
// bedrooms, a lounge and a laundry. Out back: a terrace, the pool, loungers and an outdoor lounge. ===============
function lux(C){const x=X(),EX=0xf5f5f2,EX2=0x37474f,IN=0xf7f6f2,TR=0xffffff,OAK=0xc19a6b,STN=0xe6e1d8,DK=0x263238,CPT=0xa9a39a,BATH=0xe8ecee,CON=0x9e9e9e;
 x.site(240,200,0x66bb6a,0,-30);x.street(44,{nb:[[-80,-10,30,24,0xeeeeee,0x37474f],[86,-10,30,24,0xd7ccc8,0x37474f]]});
 x.site(10,30,0xbdbdbd,30,28,x.G_PATH);x.site(4,26,0xd7ccc8,0,13.2,x.G_PATH);x.site(40,4,0xbdbdbd,10,41.2,x.G_PATH);
 const b=HV.bld('Your villa',-24,-26,36,0,1);const G={s:'glass'};
 const g=[R_('foy',b,-5,-10,5,0,STN,'Entrance foyer',{doors:[['s','double',0,3.4]],win:G}),R_('liv',b,-24,-16,-5,0,OAK,'Living room',{win:{s:'glass',w:'glass'}}),
  R_('hal',b,-5,-14,24,-10,STN,'Main hall'),R_('kit',b,-5,-26,9,-14,STN,'Gourmet kitchen',{doors:[['n','slide',2,4]]}),R_('din',b,5,-10,15,0,OAK,'Formal dining room',{win:G}),
  R_('gym',b,15,-10,24,0,0x37474f,'Private gym',{win:G}),R_('th',b,9,-26,24,-14,0x4a148c,'Home theater',{win:'none'}),R_('gam',b,-24,-26,-12,-16,0x37474f,'Gaming room',{doors:[['n','slide',-18,3.4]],win:{w:'none'}}),
  R_('ba',b,-12,-26,-5,-16,BATH,'Bathroom',{win:'none'}),R_('sto',b,24,-26,36,-14,0x8d6e63,'Wine room & storage',{win:'none'}),R_('gar',b,24,-14,36,0,CON,'Three-car garage',{doors:[['s','open',26.4,3.8,0,4.0],['s','open',30.2,3.4,0,4.0],['s','open',33.8,3.4,0,4.0]],win:'none'})];
 A.storey(0,g,[['foy','liv','open',-5,5],['foy','hal','open',-.8,4],['liv','hal','open',-12,3],['hal','kit','open',2,5],['hal','din','open',10,4],['hal','gym','door',16.3],['hal','th','double',16.5],
  ['liv','gam','door',-18],['liv','ba','door',-8.5],['hal','gar','door',-12,1.6],['gar','sto','door',30,1.6]],{inC:IN,extC:EX,trim:TR,plinth:DK,door:0x4e342e,edoor:0x212121,win:'win',frame:DK,ww:3,gap:1.4});
 HV.stairs(0,2.4,-9.8,4.8,-3.8,'-z',OAK,{rail:DK,float:1,glassRail:1});
 const u=[R_('vl',b,-24,-13,-5,0,0,'',{void:1}),R_('vf',b,-5,-10,5,0,0,'',{void:1}),R_('gal',b,-24,-16,-5,-13,OAK,'Gallery'),R_('uh',b,-5,-16,12,-10,OAK,'Upstairs hall'),
  R_('lng',b,5,-10,12,0,CPT,'Upstairs lounge',{win:G}),R_('mst',b,12,-12,24,0,CPT,'Main suite',{win:G}),R_('mclo',b,12,-26,18,-12,0x8d7b6a,'Walk-in closet',{win:'none'}),R_('mba',b,18,-26,24,-12,BATH,'Spa bathroom',{win:{e:'glass',n:'none'}}),
  R_('b2',b,2,-26,12,-16,CPT,'Bedroom 2'),R_('ba2',b,-5,-26,2,-21,BATH,'Bathroom 2',{win:'none'}),R_('lau',b,-5,-21,2,-16,0xd7dde0,'Laundry',{win:'none'}),
  R_('b3',b,-24,-26,-12,-16,CPT,'Bedroom 3'),R_('b4',b,-12,-26,-5,-16,CPT,'Bedroom 4')];
 A.storey(1,u,[['vf','uh','open',3.6,2.4],['vf','lng','wall'],['gal','uh','none'],['uh','lng','door',8.5],['uh','mst','door',-11,1.6],['mst','mclo','open',15,3],['mst','mba','door',21],['mclo','mba','door',-19],
  ['uh','b2','door',7],['b2','ba2','door',-23.5],['uh','lau','door',.6],['gal','b3','door',-18],['gal','b4','door',-8.5]],{inC:IN,extC:EX,trim:TR,door:0x4e342e,win:'win',frame:DK,ww:3,gap:1.4,railC:DK,railGlass:1});
 HV.roof(b,-24,-26,24,0,2*ST,'flat',DK,{trim:0x455a64});HV.roof(b,24,-26,36,0,ST,'flat',DK,{trim:0x455a64});
 // the modern front: a dark frame round the glass, a cantilevered canopy, a water feature, the gate and the drive
 HV.roofBox(b,12.6,.35,4.6,DK,0,ST-.2,2.3);
 GATE(30,42,8.4);HF.fence(-60,42.6,24.6,42.6,{h:2.2});HF.fence(35.4,42.6,60,42.6,{h:2.2});HF.hedge(-24,38,22,38,{h:1});
 HV.site(-12,6,0).b(10,.5,3,0x90a4ae,0,.25,0).b(9.4,.06,2.4,'water',0,.52,0).col(10,3,0,0);
 [[-36,10],[-30,28],[16,24],[46,20],[-46,-8]].forEach(([p,q])=>HF.tree(p,q,{s:1.2}));[-20,-16,8,12,16,20].forEach(q=>HF.bush(q,1.8));HF.lampPost(26,36);HF.lampPost(34,36);
 // foyer
 HF.statue(0,-3.2,-5.6,{});HF.plant(0,-4.2,-.9,{s:1.1});HF.chandelier(1,0,-5,{});HF.rug(0,0,-5,3.4,5,0xbcaaa4);
 // living room (double height under the gallery)
 A.lounge(C,0,g[1],'w',{mainTv:1,sectional:1,len:6,c:0xeeeeee,dist:9,rug:0x8d6e63,rw:7});HF.fireplace(0,-14.5,-15.3,0,{w:3});HF.piano(0,-8.6,-3.6,3);HF.plant(0,-23,-.9,{s:1.3});HF.plant(0,-6,-15,{s:1.1});
 // dining
 HF.dining(0,10,-5,1,{seats:10,c:0x3e2723});HF.chandelier(0,10,-5,{});HF.art(0,14.73,-5,3,{w:3,h:2});HF.bookshelf(0,5.4,-1.5,1,{w:2.4,c:0x3e2723});
 // gourmet kitchen: wall run, two islands
 C.kitchen(0,2,-25.4,0,{len:9,c:DK,top:0xfafafa});HF.island(0,-.5,-19.6,0,{w:4.4,c:DK,top:0xfafafa});HF.island(0,5.6,-19.6,0,{w:3.2,c:OAK,top:0xfafafa});
 // theater, gaming room, gym, bathroom
 HF.theater(0,16.5,-20,0,{w:11,d:11});C.gaming(0,-18,-16.6,2,{room:1});HF.sofa(0,-18,-21,0,{len:3.6,c:0x263238});HF.poolTable(0,-14.6,-21,0);HF.bar(0,-22.15,-21,1,{w:4});
 C.gym(0,21,-9.4,2,{room:1});HF.gym(0,19.5,-3.4,0,{pro:1});A.bath(0,g[8],'e',{});
 // garage: cars
 HF.car(26.4,-6,0,{c:TC()});HF.car(30.2,-6,0,{c:0x212121});HF.car(33.8,-6,0,{c:0xb71c1c});[25.6,28,30.4,32.8].forEach(q=>HF.bookshelf(0,q,-25.4,0,{w:2.2,c:0x4e342e}));HF.dining(0,30,-19.5,0,{seats:4,c:0x3e2723});
 // upstairs
 A.bedroom(C,1,u[5],'e',{main:1,king:1,art:[0x8d6e63,0xffffff,0x263238]});HF.sofa(1,14,-2,1,{len:3,c:0xbcaaa4});C.trophies(1,18.6,-11.4,2.4);
 HF.closetRack(1,12.6,-19,1,{w:6});HF.closetRack(1,17.4,-19,3,{w:6});HF.dresser(1,15,-25.4,0,{w:2.4,mirror:1});A.bath(1,u[7],'w',{tub:1,lux:1});
 A.bedroom(C,1,u[8],'n',{c:0x5c6bc0});A.bedroom(C,1,u[11],'w',{c:0x8d6e63});A.bedroom(C,1,u[12],'n',{single:1,c:0x43a047});A.bath(1,u[9],'w',{});
 HF.washer(1,-3.8,-20.4,0);HV.pen(1,-4.2,-18.5,1).b(2.4,.08,.7,0xeeeeee,0,1.05,0).col(2.4,.7,0,0);
 HF.sectional(1,8.5,-7,0,{len:4,c:0x6d4c41});C.tv(1,8.5,-.6,2,{d:4});HF.bookshelf(1,11.6,-5,3,{w:2.4});
 HF.art(1,-14,-15.73,2,{w:2.6,h:1.6});A.lights(1,u[3],'flat',{sp:7});A.lights(0,g[2],'flat',{sp:8});A.lights(0,g[3],'flat',{sp:8});
 // the back: terrace, pool, loungers, outdoor lounge
 HV.site(0,-30,0).b(48,.08,8,0xd7ccc8,0,.04,0);HF.pool(0,-40,18,7,{built:1});[-6,-3,0,3,6].forEach(q=>HF.lounger(q,-46,0));
 HF.sectional(0,-16,-31,0,{len:5,c:0xeeeeee});HF.grill(12,-29.6,0);HF.patio(18,-31);
 HF.hedge(-30,-56,40,-56,{h:2});[[-28,-50],[28,-50],[-34,-36],[36,-30]].forEach(([p,q])=>HF.palm(p,q));
 C.dogPark(-40,-52,-30,-42);
 return {spawn:{x:0,z:22,ry:0},leave:[0,26],front:[0,0],liv:[-14,-5],fam:[-12,-9],guest:[-10,-10],dog:[-16,-11],cr:[34,-12.4],pkg:[-2.6,-1.4],bd:[-62,66,-60,48],lv0:0,plv:0}}
HVP.lux=lux;
})();
