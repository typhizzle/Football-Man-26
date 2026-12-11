// ===== 🏠 HOUSES v2 — plans: City condo · Starter house · Townhouse =====
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX,NPC=(...a)=>window.HVNPC(...a),SIGN=(...a)=>window.HVSIGN(...a);
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
// tall building shell: the storeys you never visit, drawn as a facade with window bands (hidden while you are inside, like a roof)
const shell=(b,x0,z0,x1,z1,y0,y1,c,wc)=>{const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;HV.roofBox(b,w+.4,y1-y0,d+.4,c,cx,(y0+y1)/2,cz);
 for(let y=y0+ST*.5;y<y1-1;y+=ST){HV.roofBox(b,w+.56,1.7,.08,wc||'e8fb8d0',cx,y,z1+.24);HV.roofBox(b,w+.56,1.7,.08,wc||'e8fb8d0',cx,y,z0-.24);HV.roofBox(b,.08,1.7,d+.56,wc||'e8fb8d0',x1+.24,y,cz);HV.roofBox(b,.08,1.7,d+.56,wc||'e8fb8d0',x0-.24,y,cz)}};
window.HVSHELL=shell;

// =============== CITY CONDO: a glass high-rise. Street level: a marble lobby with the doorman at his desk, the mail room, a residents' lounge
// and a residents' gym; the elevator goes up to the 7th floor. Your condo: an entry, a big living room and a kitchen with premium appliances
// behind floor-to-ceiling glass, a hallway to the guest bedroom and its bathroom, and on the other side the bedroom with a walk-in closet and
// its own bathroom. ===============
function condo(C){const x=X(),EX=0x9fb3c2,IN=0xf4f2ee,TR=0xffffff,MAR=0xe8e4dc,WOOD=0xa47551,TILE=0xd6d6d6,CPT=0x8e9aaf,BATH=0xdfe7ec,DK=0x263238,FL=6;
 x.site(190,150,0x6fbf5a,0,-15);x.street(16,{nb:[[-46,-14,24,24,0xb0bec5,0x37474f],[46,-14,24,24,0xa1887f,0x37474f]]});x.city(0,-12,84,{k:48,h:46,hv:90});
 x.site(6,15.5,0xd6d6d6,0,7.75,x.G_PATH);
 const b=HV.bld('Condo tower',-21,-24,21,0,FL);
 // street level
 const g=[R_('lob',b,-9,-12,9,0,MAR,'Lobby',{doors:[['s','double',0,3.2]],win:{s:'glass'}}),R_('elv',b,-9,-24,9,-12,MAR,'Elevator lobby',{win:'none'}),R_('mail',b,-21,-12,-9,0,TILE,'Mail room'),
  R_('lng',b,-21,-24,-9,-12,0x8d6e63,'Residents\' lounge'),R_('gym',b,9,-24,21,0,0x37474f,'Residents\' gym',{win:{s:'glass',e:'glass'}})];
 A.storey(0,g,[['lob','elv','open',0,8],['lob','mail','door',-6],['elv','lng','open',-18,4],['lob','gym','double',-6]],{inC:IN,extC:EX,trim:TR,plinth:0x455a64,win:'win',frame:DK});
 HV.roof(b,-21,-24,21,0,ST,'flat',0x546e7a,{trim:0xeceff1});
 shell(b,-21,-24,21,0,ST+.5,FL*ST-.4,EX);
 // your floor (the 7th)
 const u=[R_('vst',b,-4,-24,4,-18,MAR,'Elevator hall',{win:'none'}),R_('ent',b,-4,-18,4,-12,WOOD,'Entry'),R_('liv',b,-9,-12,9,0,WOOD,'Living room'),R_('kit',b,-21,-12,-9,0,TILE,'Kitchen & dining'),
  R_('hw',b,-21,-18,-4,-12,WOOD,'Hallway'),R_('gst',b,-21,-24,-12,-18,CPT,'Guest bedroom'),R_('gba',b,-12,-24,-4,-18,BATH,'Guest bathroom',{win:'none'}),
  R_('he',b,4,-18,21,-12,WOOD,'Bedroom hallway'),R_('bed',b,9,-12,21,0,CPT,'Bedroom'),R_('clo',b,4,-24,12,-18,0x8d7b6a,'Walk-in closet',{win:'none'}),R_('mba',b,12,-24,21,-18,BATH,'Bedroom bathroom',{win:'none'})];
 A.storey(FL,u,[['vst','ent','door',0],['ent','liv','open',0,4],['liv','kit','open',-6,9],['ent','hw','open',-15,3.4],['ent','he','open',-15,3.4],['hw','gst','door',-15],['hw','gba','door',-8],
  ['he','bed','door',15],['he','clo','door',8],['he','mba','door',17]],{inC:IN,extC:EX,trim:TR,door:0x4e342e,win:'glass',frame:DK});
 HV.roof(b,-21,-24,21,0,(FL+1)*ST,'flat',0x546e7a,{trim:0xeceff1});
 shell(b,-21,-24,21,0,(FL+1)*ST+.5,(FL+7)*ST,EX);HV.roofBox(b,43.2,.5,25.2,0xeceff1,0,(FL+7)*ST+.25,-12);
 HV.lift('Elevator',[{n:0,x:0,z:-23.4,r:0,name:'Lobby & gym'},{n:FL,x:0,z:-23.4,r:0,name:'Floor 7 (your condo)'}]);
 // the entrance: canopy, the building name, planters
 HV.roofBox(b,8,.25,3,DK,0,ST-.2,1.6);SIGN('ONE PARK PLACE',10,1.3,0,ST+1.2,.32,0,'#263238','#ffffff');
 // lobby: doorman + desk, seating, art
 HF.counterDesk(0,-4.2,-7.5,1,{w:3.6,c:0x3e2723});NPC(0,-5.4,-7.5,Math.PI/2,{c1:'#1b1b1b',c2:'#c9a227',sk:2,hr:0,pc:'#1b1b1b'},'Doorman','"Evening. Package came for you, I sent it up. Gym\'s open all night."',2.6);
 HF.sofa(0,4.5,-2,3,{len:3.4,c:0x37474f});HF.armchair(0,1.6,-4.6,1,{c:0x5d4037});HF.plant(0,-8.2,-1);HF.plant(0,8.2,-11.2);HF.art(0,-8.73,-2.6,1,{w:2.4,h:1.6,y:2.4});
HF.plant(0,-8,-22.8,{s:.9});HF.plant(0,8,-22.8,{s:.9});HF.art(0,-6,-23.73,0,{w:2.4,h:1.4});HF.art(0,6,-23.73,0,{w:2.4,h:1.4});
 // mail room: a wall of boxes
 {const P=HV.pen(0,-15,-.6,2);for(let i=0;i<3;i++)for(let j=0;j<8;j++)P.b(.6,.4,.08,0xb0b7bf,-2.4+j*.68,1.4+i*.46,.02);P.b(5.8,1.5,.14,0x8d6e63,0,1.86,-.05);P.col(5.8,.4,0,0)}HF.plant(0,-20,-11);
 // residents' lounge
 HF.sectional(0,-17,-20,0,{len:4.4,c:0x6d4c41});HF.coffee(0,-18.2,-17.4,0,{});HF.bookshelf(0,-20.4,-15,1,{w:2.6});HF.plant(0,-10,-23,{s:.9});
 // residents' gym (two full stations + mats)
 C.gym(0,15,-21.4,0,{room:1});HF.gym(0,15,-9,0,{pro:1});HF.rug(0,18,-3.4,3.4,2.4,0x263238);HF.plant(0,10,-1);
 // ---- your condo ----
 const L_=u[2];A.lounge(C,FL,L_,'e',{mainTv:1,sectional:1,len:5,c:0x37474f,dist:8,rug:0xbcaaa4,rw:5});HF.plant(FL,8.2,-.9,{s:1.1});
 C.kitchen(FL,-20.3,-6,1,{len:6,c:0xfafafa,top:0x424242});HF.island(FL,-15.6,-8.2,0,{w:3.8,c:DK,top:0xeeeeee});HF.dining(FL,-15,-2.6,1,{seats:4,c:0x5d4037});HF.pendant(FL,-15,-2.6,{drop:1.1,c:DK});
 HF.art(FL,-3,-17.73,0,{w:1.8,h:1.2});HF.plant(FL,3.2,-12.8,{s:.8});
 // guest room + bath
 A.bedroom(C,FL,u[5],'w',{c:0x8d6e63,rug:0x90a4ae});A.bath(FL,u[6],'n',{flip:1});
 // bedroom wing
 A.bedroom(C,FL,u[8],'e',{main:1,king:1,dresser:'n',dt:-2,dw:2.4,art:[0x26a69a,0xffffff,0x37474f]});C.trophies(FL,11.6,-11.6,2.4);
 HF.closetRack(FL,5,-21,1,{w:4});HF.closetRack(FL,11,-21,3,{w:4});HF.dresser(FL,8,-23.4,0,{w:2});
 A.bath(FL,u[10],'n',{tub:1,lux:1});
 A.lights(FL,L_,'flat',{sp:8});A.lights(FL,u[3],'flat',{sp:8});A.lights(FL,u[8],'flat',{sp:8});A.lights(0,g[0],'flat',{sp:8});
 // street
 [[-26,6],[26,6],[-34,-30],[34,-30]].forEach(([p,q])=>HF.tree(p,q));HF.lampPost(-12,13.5);HF.lampPost(12,13.5);HF.car(8,10.4,1,{c:0x212121});HF.car(-14,10.4,1,{c:0xeceff1});
 HF.bush(-6,1.4);HF.bush(6,1.4);
 C.dogPark(26,-36,36,-26);
 return {spawn:{x:0,z:9,ry:0},leave:[0,14.8],front:[0,0],liv:[0,-3],fam:[-4,-9],guest:[4,-9],dog:[-2,-9.6],cr:[-6,-14.6],pkg:[2.6,-15.4],bd:[-40,40,-42,16],lv0:0,plv:FL}}
HVP.condo=condo;

// =============== STARTER HOUSE: a real single-storey suburban ranch house. Front lawn, a walk up to the covered front porch, a driveway to the
// attached garage. Inside: an entry hall, the living room, a hallway running the length of the house to three bedrooms and two bathrooms, a
// kitchen with an island opening to the dining room, a sliding door out to the back patio with the grill and the outdoor seating. ===============
function house1(C){const x=X(),EX=0xdcc9a6,IN=0xf3ede2,TR=0xffffff,WOOD=0xb08458,TILE=0xd9d4cb,CPT=0x9fa8b5,BATH=0xdfe7ec,CON=0x9e9e9e,RF=0x5d4037;
 x.site(170,150,0x6fbf5a,0,-15);x.street(22,{nb:[[-46,-8,22,18,0xc5b39a,0x4e342e],[54,-8,22,18,0xb0bec5,0x37474f]]});
 x.site(6,20.5,0xbdbdbd,20,10.25,x.G_PATH);x.site(2.4,16.75,0xcfc8b8,-1,11.85,x.G_PATH);
 const b=HV.bld('Your house',-16,-20,24,0,0);
 const g=[R_('liv',b,-16,-11,-4,0,WOOD,'Living room'),R_('ent',b,-4,-7,2,0,WOOD,'Entry',{doors:[['s','door',-1,2]]}),R_('b2',b,2,-7,9,0,CPT,'Bedroom 2'),R_('b3',b,9,-7,16,0,CPT,'Bedroom 3'),
  R_('hal',b,-4,-11,16,-7,WOOD,'Hallway'),R_('kit',b,-16,-20,-7,-11,TILE,'Kitchen',{doors:[['w','door',-15.5]]}),R_('din',b,-7,-20,0,-11,WOOD,'Dining room',{doors:[['n','slide',-3.5,3.4]]}),
  R_('ba1',b,0,-20,4,-11,BATH,'Bathroom'),R_('b1',b,4,-20,12,-11,CPT,'Main bedroom'),R_('ba2',b,12,-20,16,-11,BATH,'Main bathroom',{win:'none'}),
  R_('gar',b,16,-12,24,0,CON,'Garage',{doors:[['s','open',20,5.6,0,4.0]],win:'none'})];
 A.storey(0,g,[['liv','ent','open',-3.5,3],['ent','hal','open',-1,3],['hal','b2','door',5.5],['hal','b3','door',12.5],['liv','kit','open',-11.5,4],['hal','din','open',-2,3],['kit','din','open',-15.5,5],
  ['hal','ba1','door',2],['hal','b1','door',8],['b1','ba2','door',-15.5],['hal','gar','door',-9]],{inC:IN,extC:EX,trim:TR,plinth:0x6d4c41,door:0x6d4c41,edoor:0x1b5e20,win:'win'});
 HV.roof(b,-16,-20,16,0,ST,'gableX',RF,{rise:4.2});HV.roof(b,16,-12,24,0,ST,'gableZ',RF,{rise:2.6});
 // the front porch: deck, posts, its own little roof, a bench and two chairs
 HV.site(-1,1.75,0).b(9,.08,3.3,0xa1887f,0,.04,0);[-5.2,3.2].forEach(q=>HV.site(q,3.1,0).b(.3,ST-.3,.3,0xffffff,0,(ST-.3)/2,0).col(.4,.4,0,0));HV.roofBox(b,9.4,.3,3.8,RF,-1,ST-.2,1.7);
 HV.site(-4.2,1.6,2).b(2,.5,.7,0x8d6e63,0,.45,0).b(2,.6,.12,0x8d6e63,0,.95,-.3).col(2,.7,0,0);HF.plant(0,2.4,.9,{s:.7});
 // living room: the TV wall, a couch, a fireplace corner, bookshelf
 const L_=g[0];A.lounge(C,0,L_,'w',{mainTv:1,len:4.4,c:0x6d4c41,dist:6.4,rug:0xa1887f});HF.bookshelf(0,-5.6,-10.6,0,{w:2});HF.plant(0,-4.8,-.9);
 // entry
 HV.pen(0,1.55,-3.5,3).b(1.8,.5,.6,0x8d6e63,0,.25,0).col(1.8,.6,0,0);HF.art(0,1.73,-5.6,3,{w:1.4,h:1});
 // kitchen + dining
 C.kitchen(0,-11.5,-19.4,0,{len:6,c:0xfafafa,top:0x8d6e63});HF.island(0,-11.5,-15.2,0,{w:3,c:0x6d4c41,top:0xeeeeee});
 HF.dining(0,-3.5,-15.4,0,{seats:6,c:0x8d6e63});HF.pendant(0,-3.5,-15.4,{drop:1.2,c:0x5d4037});
 // bedrooms + baths
 A.bedroom(C,0,g[8],'n',{main:1,art:[0x8d6e63,0xffffff,0x26a69a]});C.trophies(0,5.2,-11.6,1.6);A.bath(0,g[9],'e',{tub:1});A.bath(0,g[7],'w',{});
 A.bedroom(C,0,g[2],'e',{c:0x5c6bc0,rug:0x9fa8da});
 HF.bed(0,13.85,-3.5,3,{single:1,c:0x43a047});C.gaming(0,10.8,-.6,2,{room:1});HF.art(0,9.27,-3.6,1,{w:1.4,h:1});
 // hallway art + lights
 HF.art(0,7.9,-7.27,0,{w:1.4,h:1});A.lights(0,g[4],'flat',{sp:6});A.lights(0,L_,'flat',{sp:7});A.lights(0,g[5],'flat',{sp:7});
 // garage: your car, a workbench, shelves, boxes
 HF.car(20,-5.2,0,{c:TC()});HF.workbench(0,20,-11.4,0);HF.shelf(0,23.4,-8,3,{w:3});HF.boxes(0,17.4,-1.6,{k:3});
 // back patio: the grill, a table, loungers; the lawn and a fence with a gate
 HV.site(-3.5,-24,0).b(13,.08,8,0xbcaaa4,0,.04,0);HF.grill(4.2,-23,0);HF.patio(-6.5,-25);HF.patio(-1.5,-25.6);HF.lounger(-9,-29.5,2);HF.lounger(-6,-29.5,2);
 HF.fence(-24,-44,32,-44,{h:1.6});HF.fence(-24,-44,-24,-20,{h:1.6});HF.fence(32,-44,32,-12,{h:1.6,gap:[18,3]});HF.fence(-24,-20,-16.45,-20,{h:1.6,gap:[4,2.4]});
 [[-18,-38],[10,-40],[24,-34]].forEach(([p,q])=>HF.tree(p,q,{s:1.1}));HF.bush(-12,-21.5);HF.bush(10,-21.5);
 // front yard
 [[-11,9],[9,12],[-20,16]].forEach(([p,q])=>HF.tree(p,q));[-14,-9.5,7.5,12].forEach(q=>HF.bush(q,1.5));HF.mailbox(-3,19);HF.lampPost(-24,19.5);HF.lampPost(26,19.5);
 HF.hedge(-16,20,-4,20,{h:.8});
 C.dogPark(-22,-42,-12,-34);
 return {spawn:{x:-1,z:14,ry:0},leave:[-1,19.6],front:[-1,0],liv:[-9,-3],fam:[-8,-7],guest:[-10,-8.6],dog:[-12,-8],cr:[17.6,-9.6],pkg:[-2.6,-1.6],bd:[-42,48,-50,24],lv0:0,plv:0}}
HVP.house1=house1;

// =============== TOWNHOUSE: a modern three-level row house between its neighbours. Street level: the garage and the entry with the staircase;
// behind it the living room, the kitchen, a dining area and a bathroom, a back door to a small yard. Upstairs (a real flight): a hallway to
// three bedrooms, the main bedroom with its own bathroom, and a second bathroom. A second flight climbs to a glass stair house and the
// rooftop deck: an outdoor sofa, a table, a grill, loungers, and the whole neighbourhood around you. ===============
function town(C){const x=X(),EX=0x37474f,EX2=0xd7ccc8,IN=0xf4f1ec,TR=0xeceff1,WOOD=0xb08458,TILE=0xd9d9d9,CPT=0x9aa5b1,BATH=0xdfe7ec,CON=0x9e9e9e,DK=0x212121,DECK=0x8d6e63;
 x.site(170,150,0x6fbf5a,0,-15);x.street(16,{});x.city(0,-20,90,{k:30,h:22,hv:30});
 x.site(5.4,14.5,0xbdbdbd,-3.5,7.25,x.G_PATH);x.site(2.2,14.5,0xcfc8b8,2.3,7.25,x.G_PATH);
 // the row: neighbouring townhouses on both sides (their own homes, walled off)
 [[-14.45,0x8d6e63],[-28.6,0x546e7a],[14.45,0xa1887f],[28.6,0x455a64]].forEach(([cx,c],i)=>{const P=HV.site(cx,-17,0);P.col(13.9,34,0,0).b(13.9,2*ST+.6,34,c,0,ST+.3,0).b(13.9,.5,34.4,DK,0,2*ST+.85,0);
  [-3.5,3.5].forEach(q=>P.b(2.6,2,.1,'e9fd3ff',q,ST+2.4,17.06));P.b(1.8,HV.DH,.1,0x3e2723,3.5,HV.DH/2,17.06).b(5,3.6,.1,0x616161,-3.5,1.8,17.06)});
 const b=HV.bld('Your townhouse',-7,-34,7,0,2);const XW={e:'none',w:'none'},W2={e:'none',w:'none',n:'win',s:'win'};
 const g=[R_('gar',b,-7,-12,0,0,CON,'Garage',{doors:[['s','open',-3.5,5,0,4.0]],win:'none'}),R_('ent',b,0,-12,7,0,WOOD,'Entry',{doors:[['s','door',2.3,1.8]],win:XW}),
  R_('liv',b,-7,-22,7,-12,WOOD,'Living room',{win:XW}),R_('kit',b,-7,-34,1,-22,TILE,'Kitchen',{doors:[['n','door',-3]],win:W2}),R_('din',b,1,-28,7,-22,WOOD,'Dining area',{win:XW}),
  R_('pwd',b,1,-34,7,-28,BATH,'Bathroom',{win:'none'})];
 A.storey(0,g,[['gar','ent','door',-9],['ent','liv','open',3.5,7],['liv','kit','open',-3,6],['liv','din','open',4,4],['kit','din','open',-25,3],['din','pwd','door',4]],{inC:IN,extC:EX,trim:TR,plinth:DK,door:0x4e342e,edoor:0xbf360c,win:'win',frame:DK});
 HV.stairs(0,4.4,-11.6,6.8,-5.6,'-z',0x6d4c41,{rail:DK,float:1});
 const u=[R_('b2',b,-7,-12,0,0,CPT,'Bedroom 2',{win:W2}),R_('hal',b,0,-22,7,0,WOOD,'Upstairs hallway',{win:W2}),R_('b3',b,-7,-22,0,-12,CPT,'Bedroom 3',{win:XW}),
  R_('b1',b,-7,-34,3,-22,CPT,'Main bedroom',{win:W2}),R_('mba',b,3,-34,7,-28,BATH,'Main bathroom',{win:'none'}),R_('ba',b,3,-28,7,-22,BATH,'Bathroom 2',{win:'none'})];
 A.storey(1,u,[['hal','b2','door',-9],['hal','b3','door',-17],['hal','b1','door',1.5],['b1','mba','door',-31],['hal','ba','door',4.4,1.6]],{inC:IN,extC:EX,trim:TR,door:0x4e342e,win:'win',frame:DK,railC:DK});
 HV.stairs(1,4.4,-20,6.8,-14.4,'-z',0x6d4c41,{rail:DK,float:1});
 const r=[R_('bh',b,0,-22,7,-12,WOOD,'Stair house',{win:{n:'glass',s:'glass',w:'glass',e:'none'}}),R_('dk',b,-7,-34,7,-22,DECK,'Rooftop deck',{out:1})];
 A.storey(2,r,[['bh','dk','slide',5.6,2]],{inC:IN,extC:EX,trim:TR,win:'glass',frame:DK,railC:DK,railGlass:1});
 HV.roof(b,-7,-22,0,0,2*ST,'flat',DK,{trim:0x616161});HV.roof(b,0,-12,7,0,2*ST,'flat',DK,{trim:0x616161});HV.roof(b,0,-22,7,-12,3*ST,'flat',DK,{trim:0x616161});
 // the modern front: a wood-clad panel, the house number, a canopy, planters
 HV.roofBox(b,.5,2*ST-.4,.3,EX2,-.0,ST-.2,.45);HV.roofBox(b,3.4,.2,1.8,DK,2.3,ST-.3,.95);SIGN('27',1.2,.9,4.6,2.8,.3,0,'#212121','#ffffff');
 HV.site(5.6,.9,0).b(1.6,.8,.8,0x616161,0,.4,0).sph(.6,0x43a047,0,1,0).col(1.6,.8,0,0);
 // ground floor
 HV.pen(0,1.1,-3.2,1).b(2,.5,.6,0x6d4c41,0,.25,0).col(2,.6,0,0);HF.art(0,.27,-4.4,1,{w:1.4,h:1});
 const L_=g[2];A.lounge(C,0,L_,'w',{mainTv:1,sectional:1,len:4.6,c:0x455a64,dist:7.4,rug:0x8d6e63});HF.plant(0,6.2,-21.2);
 C.kitchen(0,-6.4,-28,1,{len:7,c:DK,top:0xeeeeee});HF.island(0,-2.4,-28.6,1,{w:3.2,c:0x5d4037,top:0xeeeeee});
 HF.dining(0,4,-25,0,{seats:4,c:0x5d4037});HF.pendant(0,4,-25,{drop:1.2,c:DK});A.bath(0,g[5],'e',{});
 HF.car(-3.5,-5.6,0,{c:TC()});HF.shelf(0,-6.4,-9,1,{w:3});HF.boxes(0,-1.7,-10.9,{k:2});
 A.lights(0,L_,'flat',{sp:7});A.lights(0,g[3],'flat',{sp:7});
 // upstairs
 A.bedroom(C,1,u[3],'w',{main:1,king:1,art:[0x26a69a,0xffffff,0x455a64]});HF.dresser(1,2.4,-26,3,{w:2.2,mirror:1});A.bath(1,u[4],'e',{});A.bath(1,u[5],'e',{flip:1});
 A.bedroom(C,1,u[0],'w',{c:0x5c6bc0,rug:0x9fa8da});C.gaming(1,-3.5,-21.4,0,{room:1});HF.bed(1,-3.5,-14.5,0,{single:1,noStands:1,c:0xef6c00});C.trophies(1,-6.6,-17.5,1.6);
 HF.art(1,.27,-3.8,1,{w:1.4,h:1});A.lights(1,u[1],'flat',{sp:6});
 // the rooftop deck
 HF.sectional(2,-4.2,-25.6,0,{len:4.4,c:0x455a64});HF.coffee(2,-4,-28.8,0,{});HF.grill(6.3,-28,3,{n:2});HF.dining(2,2.8,-31,0,{seats:4,c:0x6d4c41,ch:0x212121});HF.lounger(-5.4,-31.6,2,{n:2});HF.lounger(-2.6,-31.6,2,{n:2});
 // back yard
 HV.site(0,-38,0).b(14,.06,8,0xbcaaa4,0,.04,0);HF.fence(-6.8,-42,6.8,-42,{h:1.8});HF.fence(-6.8,-42,-6.8,-34.5,{h:1.8});HF.fence(6.8,-42,6.8,-34.5,{h:1.8});HF.tree(-4.4,-39.6,{s:.8});HF.patio(3,-38);
 // street
 [[-24,10],[0,11],[24,10]].forEach(([p,q])=>HF.tree(p,q));HF.lampPost(-10,13.5);HF.lampPost(12,13.5);HF.car(-16,10.4,1,{c:0x90a4ae});
 C.dogPark(40,-30,50,-20);
 return {spawn:{x:2.3,z:10,ry:0},leave:[2.3,14.6],front:[2.3,0],liv:[0,-17],fam:[-2,-14],guest:[2,-15],dog:[-4,-14],cr:[-1.4,-8.4],pkg:[1.4,-1.4],bd:[-44,54,-46,16],lv0:0,plv:0}}
HVP.town=town;
})();
