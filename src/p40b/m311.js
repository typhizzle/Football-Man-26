// ===== 🏠 HOUSES v2 — plans: Beach house =====
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX;
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
// surfboards leaning on a wall: n storey, x z, r rotation, k how many
const BOARDS=(n,x,z,r,k)=>{const P=HV.pen(n,x,z,r||0);const C_=[0x29b6f6,0xffca28,0xef5350,0x66bb6a];for(let i=0;i<(k||3);i++)P.b(.6,2.6,.1,C_[i%4],-((k||3)-1)*.4+i*.8,1.35,.1).b(.62,.12,.12,0xffffff,-((k||3)-1)*.4+i*.8,1.35,.14);P.col((k||3)*.8,.4,0,.1);return P};

// =============== BEACH HOUSE: a white modern coastal house on the sand. The street side is quiet; the ocean side is all glass.
// Ground: entrance, a great room open to the coastal kitchen and dining (glass along the whole back), a guest suite, a powder room,
// a beach mudroom with an outdoor-style shower and the laundry, a two-car garage. Upstairs: the main suite (walk-in closet, spa bath),
// two ocean bedrooms, a fourth bedroom, a bathroom and a family lounge; a long balcony runs the width of the house over the ocean.
// The roof: a glass stair house and a roof terrace. Out back: the deck, the pool, loungers, outdoor dining, palms, a boardwalk to the
// sand and the ocean. ===============
function beach(C){const x=X(),EX=0xfafafa,IN=0xfbfaf7,TR=0xffffff,OAK=0xd7b98e,TILE=0xe8e4dc,CPT=0xd9d4c7,BATH=0xe6f0f2,DK=0x5d7a8a,SAND=0xf0dca8,DECK=0xb08d6a;
 const WATER=0x2b9fd8;
 x.site(240,118,0x7cb342,0,9);x.street(46,{nb:[[-70,-6,24,22,0xfff3e0,0x5d7a8a],[70,-6,24,22,0xe0f7fa,0x5d7a8a]]});
 x.site(240,64,SAND,0,-82);HV.site(0,-330,0).b(900,.04,440,WATER,0,-.06,0);HV.site(0,-114.6,0).b(240,.05,1.2,0xffffff,0,-.02,0);   // sand, the ocean, the foam line
 x.site(6,28,0xd7ccc8,17,32,x.G_PATH);x.site(4,24,0xd7ccc8,0,14,x.G_PATH);
 const b=HV.bld('Your beach house',-22,-26,22,0,1);const G={n:'glass'};
 const g=[R_('foy',b,-4,-8,4,0,TILE,'Entrance',{doors:[['s','double',0,3.4]]}),R_('gst',b,-22,-8,-12,0,CPT,'Guest bedroom'),R_('gba',b,-12,-8,-4,0,BATH,'Powder room',{win:'none'}),
  R_('mud',b,4,-8,12,0,TILE,'Beach mudroom & laundry',{win:'none'}),R_('gar',b,12,-8,22,0,0x9e9e9e,'Garage',{doors:[['s','open',14.8,4.2,0,4.0],['s','open',19.4,4.2,0,4.0]],win:'none'}),
  R_('hal',b,-4,-14,22,-8,OAK,'Hall'),R_('grt',b,-22,-26,-4,-8,OAK,'Great room',{win:{n:'glass',w:'glass'},doors:[['n','slide',-13,4]]}),
  R_('kit',b,-4,-26,10,-14,TILE,'Coastal kitchen',{win:G,doors:[['n','slide',3,3.4]]}),R_('din',b,10,-26,22,-14,OAK,'Dining room',{win:{n:'glass',e:'glass'},doors:[['n','slide',16,3.4]]})];
 A.storey(0,g,[['foy','hal','open',0,4],['foy','gba','door',-4],['hal','grt','open',-11,5],['grt','kit','open',-20,10],['hal','kit','open',8,3],['hal','din','open',11.5,2.4],['kit','din','open',-20,8],
  ['grt','gst','door',-20],['hal','mud','door',6],['mud','gar','door',-4]],{inC:IN,extC:EX,trim:TR,plinth:DK,door:0xd7ccc8,edoor:0x5d7a8a,win:'win',frame:DK,ww:3,gap:1.4});
 HV.stairs(0,14,-13.6,20,-11.2,'+x',OAK,{rail:DK,float:1,glassRail:1});
 const u=[R_('uh',b,-6,-14,22,-8,OAK,'Upstairs hall',{win:'none'}),R_('mst',b,-22,-20,-6,-8,CPT,'Main suite',{win:{w:'glass',n:'glass'}}),R_('mba',b,-6,-20,4,-14,BATH,'Spa bathroom'),
  R_('mcl',b,-22,-8,-12,0,0xc8b89a,'Walk-in closet',{win:'none'}),R_('b4',b,-12,-8,-1,0,CPT,'Bedroom 4'),R_('ba2',b,-1,-8,5,0,BATH,'Bathroom',{win:'none'}),R_('lng',b,5,-8,22,0,OAK,'Family lounge'),
  R_('b2',b,4,-20,13,-14,CPT,'Ocean bedroom 2',{win:G}),R_('b3',b,13,-20,22,-14,CPT,'Ocean bedroom 3',{win:{n:'glass',e:'glass'}}),R_('bal',b,-22,-26,22,-20,DECK,'Ocean balcony',{out:1})];
 A.storey(1,u,[['uh','mst','door',-11],['mst','mba','door',-17],['mst','mcl','open',-19.5,2.4],['uh','b4','door',-3.5],['uh','ba2','door',2],['uh','lng','open',12,3],
  ['uh','b2','door',8],['uh','b3','door',21,1.6],['mst','bal','slide',-14,4],['b2','bal','slide',8.5,3],['b3','bal','slide',17.5,3]],{inC:IN,extC:EX,trim:TR,door:0xd7ccc8,win:'win',frame:DK,ww:3,gap:1.4,railC:DK,railGlass:1});
 HV.stairs(1,8,-2.8,14,-.45,'+x',OAK,{rail:DK,float:1,glassRail:1});
 const t=[R_('sh',b,6,-8,18,0,OAK,'Stair house',{win:{n:'glass',w:'glass',s:'glass',e:'glass'}}),R_('dk',b,-22,-20,22,-8,DECK,'Roof terrace',{out:1}),R_('dk2',b,-22,-8,6,0,DECK,'Sun deck',{out:1})];
 A.storey(2,t,[['sh','dk','slide',12,3],['sh','dk2','slide',-4,2]],{inC:IN,extC:EX,trim:TR,win:'glass',frame:DK,railC:DK,railGlass:1});
 HV.roof(b,6,-8,18,0,3*ST,'flat',0xeceff1,{trim:DK});HV.roof(b,18,-8,22,0,2*ST,'flat',0xeceff1,{trim:DK});
 // ---- ground floor ----
 HF.rug(0,0,-4,3.4,4.4,0x90caf9);HF.plant(0,-3.1,-.9,{s:1.1});HF.plant(0,3.1,-.9,{s:1.1});HF.art(0,3.73,-4.4,3,{w:2.2,h:1.5,c:[0x4fc3f7,0xfff59d,0x0288d1]});
 A.lounge(C,0,g[6],'s',{mainTv:1,sectional:1,len:6,c:0xf5f5f5,dist:8.5,rug:0x80cbc4,rw:7,t:3});HF.plant(0,-21,-25,{s:1.3});HF.armchair(0,-19.5,-21.5,1,{c:0x4fc3f7});HF.armchair(0,-19.5,-18.5,1,{c:0x4fc3f7});
 C.kitchen(0,1.5,-14.6,2,{len:7.5,c:0xffffff,top:0x90a4ae});HF.island(0,2.5,-20.5,0,{w:4.4,c:0x4fc3f7,top:0xfafafa});
 HF.dining(0,16,-20.5,1,{seats:8,c:0xd7b98e});HF.chandelier(0,16,-20.5,{});HF.art(0,21.73,-17,3,{w:2.4,h:1.6,c:[0x0288d1,0xffffff,0xffb74d]});
 A.bedroom(C,0,g[1],'w',{c:0x80deea});HF.dresser(0,-17,-.6,2,{w:2});A.bath(0,g[2],'s',{});
 HF.washer(0,10.6,-.7,2);HF.shelf(0,4.6,-4,1,{w:3});BOARDS(0,8.5,-7.75,0,4);HF.shower(0,11,-6.9,0);
 HF.car(14.8,-4,0,{c:TC()});HF.car(19.4,-4,0,{c:0xfafafa});
 A.lights(0,g[5],'flat',{sp:8});A.lights(0,g[7],'flat',{sp:7});
 // ---- upstairs ----
 A.bedroom(C,1,u[1],'s',{main:1,king:1,art:[0x4fc3f7,0xffffff,0x0288d1]});HF.sofa(1,-18,-18.6,0,{len:3,c:0xeceff1});C.trophies(1,5.6,-4,2.4);
 A.bath(1,u[2],'s',{tub:1,lux:1});HF.closetRack(1,-21.4,-4,1,{w:6});HF.closetRack(1,-12.6,-4,3,{w:6});HF.dresser(1,-17,-.6,2,{w:2.4,mirror:1});
 A.bedroom(C,1,u[7],'e',{c:0x4dd0e1});A.bedroom(C,1,u[8],'e',{c:0xffb74d});A.bedroom(C,1,u[4],'w',{single:1,c:0x81c784});A.bath(1,u[5],'s',{});
 HF.sectional(1,18,-4,3,{len:4.4,c:0x80cbc4});C.tv(1,21.6,-4,3,{d:3});HF.bookshelf(1,15.5,-.6,2,{w:2.4});
 [-16,-10,-2,4].forEach(q=>HF.lounger(q,-23.6,0,{n:1}));HF.armchair(1,12.6,-22.8,2,{c:0xeceff1});HF.armchair(1,16.4,-22.8,2,{c:0xeceff1});HF.coffee(1,14.5,-22.6,0,{});HF.plant(1,21,-25,{s:1});
 // ---- the roof ----
 HF.sectional(2,-8,-14,0,{len:5,c:0xfafafa});HF.coffee(2,-8,-11.4,0,{});HF.armchair(2,2.4,-16,1,{c:0xfafafa});HF.armchair(2,5.6,-16,3,{c:0xfafafa});[-18,-15,-12].forEach(q=>HF.lounger(q,-3,2,{n:2}));HF.plant(2,-20,-18,{s:1});
 // ---- the back: deck, pool, loungers, outdoor dining, the boardwalk to the beach ----
 HV.site(0,-31,0).b(44,.1,10,DECK,0,.05,0);C.pool(0,0,-41,18,7,{built:1});[-8,-4,0,4,8].forEach(q=>HF.lounger(q,-47.5,0));
 HF.dining(0,-16,-31.5,0,{seats:6,c:0x8d6e63});HF.grill(19,-30,3);HF.patio(15,-33);HF.hottub(-15,-41,{});
 HV.site(0,-56,0).b(4,.12,14,DECK,0,.06,0);[-1.8,1.8].forEach(q=>HV.site(q,-56,0).b(.12,1,14,DECK,0,.6,0));
 [[-28,-30],[-30,-44],[28,-30],[30,-44],[-24,-52],[24,-52],[-40,-20],[40,-20],[-34,8],[34,8]].forEach(([p,q])=>HF.palm(p,q));
 [-30,-26,26,30].forEach(q=>HF.bush(q,1.8));HF.hedge(-60,-50,-26,-50,{h:1});HF.hedge(26,-50,60,-50,{h:1});
 HF.lounger(-10,-80,0);HF.lounger(-6,-80,0);HV.site(-8,-84,0).cyl(.08,.08,3,0xeeeeee,0,1.5,0,6).cyl(1.8,1.8,.3,0xef5350,0,3,0,12);
 HF.boat(30,-122,1,{len:10,c:0xffffff});
 return {spawn:{x:0,z:22,ry:0},leave:[0,26],front:[0,0],liv:[-12,-14],fam:[-14,-12],guest:[-10,-12],dog:[-24,-34],cr:[19.4,-4],pkg:[-2.6,-1.4],bd:[-70,70,-112,50],lv0:0,plv:0}}
HVP.beach=beach;
})();
