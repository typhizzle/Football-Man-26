// ===== 🏠 HOUSES v2 — plans: Studio apartment =====
// Tyler's spec (2): "Small, affordable apartment. One main living area combining bedroom, living room, and kitchen. Small bathroom.
// Compact kitchenette with refrigerator, stove, and cabinets. Bed, couch, television, and small dining table. Basic decorations.
// Apartment building hallway outside the entrance. Should feel modest but comfortable."
// A four-storey brick walk-up on a city street. You come in through the glass doors into the lobby (mailboxes, a bench), walk down the
// hallway to your door, and your studio is one room (bed corner, couch facing the TV, kitchenette and a little table) with its own
// bathroom. The building has a small gym / laundry room off the hallway. Windows on two outside walls look out at the city.
(()=>{
const ST=HV.ST,W=HV.wall,RM=HV.room;
const BRICK=0x9c5b47,IN=0xefe6d8,TR=0xf4f1ea,WOOD=0xa47148,TILE=0xd9d4cc,CARPET=0x7d8a99,BATH=0xd5dde2,RUB=0x37474f;
function studio(C){const X=window.HVX,E={ext:1,trim:TR};
 X.site(150,130,0x6fbf5a,0,-15);X.street(12,{nb:[[-34,-8,18,16,0xb0a090],[34,-8,18,16,0x8d9db0,0x37474f]]});X.city(0,-10,72,{k:40,h:26,hv:60});
 X.site(3,12,0xbdbdbd,-9,6,X.G_PATH);
 // ---- the building ----
 const b=HV.bld('Your apartment building',-12,-16,12,0,0);
 RM(0,-12,-16,-6,0,TILE,'Lobby');RM(0,-6,-4,12,0,CARPET,'Hallway');RM(0,-6,-16,-2,-4,RUB,'Gym & laundry');
 RM(0,-2,-11.5,2.5,-4,WOOD,'Your studio');RM(0,2.5,-16,12,-4,WOOD,'Your studio');RM(0,-2,-16,2.5,-11.5,BATH,'Bathroom');
 // outside walls
 W(0,-12,0,12,0,BRICK,[[3,2.6,'double'],[10,2.4,'win'],[16,2.4,'win'],[21,2.4,'win']],{...E,door:0x37474f});
 W(0,-12,-16,12,-16,BRICK,[[3,2.4,'win'],[8,1.4,'win',2.4],[12,1.1,'win',2.6],[18,2.6,'win',1.5]],E);
 W(0,-12,-16,-12,0,BRICK,[[8,2.4,'win']],E);
 W(0,12,-16,12,0,BRICK,[[2.5,2.2,'win'],[10.6,1.8,'win'],[14,1.8,'win']],E);
 // inside walls
 W(0,-6,-16,-6,-4,IN,[]);
 W(0,-6,-4,12,-4,IN,[[2,2.2,'door'],[7,2.2,'door']],{door:0x5d4037});
 W(0,-2,-16,-2,-4,IN,[]);
 W(0,2.5,-16,2.5,-11.5,IN,[[3.1,2,'door']]);W(0,-2,-11.5,2.5,-11.5,IN,[]);
 HV.roof(b,-12,-16,12,0,ST,'flat',0x6d4c41,{trim:0xd7ccc8});
 // the three storeys above (neighbours' floors, seen from the street) and the roof line
 HV.roofBox(b,24.4,3*ST-.48,16.4,BRICK,0,ST+.48+(3*ST-.48)/2,-8);HV.roofBox(b,24.9,.4,16.9,0xd7ccc8,0,4*ST+.2,-8);
 for(let f=1;f<4;f++){const y=f*ST+2.2;[-9,-4,1,6,10].forEach(x=>{HV.roofBox(b,2.2,1.8,.1,'e9fd3ff',x,y,.28);HV.roofBox(b,2.2,1.8,.1,'e9fd3ff',x,y,-16.28)});[-12,-6,-1].forEach(z=>{HV.roofBox(b,.1,1.8,2.2,'e9fd3ff',-12.28,y,z);HV.roofBox(b,.1,1.8,2.2,'e9fd3ff',12.28,y,z)})}
 HV.roofBox(b,4,.25,1.8,0x37474f,-9,ST-.2,1.1);    // the entrance canopy
 // ---- lobby ----
 {const P=HV.pen(0,-11.7,-9,1);for(let i=0;i<3;i++)for(let j=0;j<4;j++)P.b(.5,.36,.08,0xb0b7bf,-.84+j*.56,1.5+i*.42,.02);P.b(2.4,1.4,.12,0x8d6e63,0,1.92,-.04);P.col(2.4,.4,0,0)}   // mailboxes
 HF.sofa(0,-8.4,-15.0,0,{len:3,c:0x5d6d7e});HF.plant(0,-11.2,-15.2);HF.plant(0,-11.3,-1);HF.art(0,-9,-15.8,0,{w:1.6,h:1.1,c:[0x455a64,0xffb74d,0xeeeeee]});HF.rug(0,-9,-7,4,5,0x8d6e63);
 // ---- hallway ----
 HF.art(0,4,-.4,2,{w:1.4,h:1,c:[0x1e88e5,0xffffff,0x43a047]});HF.plant(0,11.2,-.8,{s:.7});
 HV.pen(0,11.6,-3.4,3).b(.3,.55,.22,0xc62828,0,1.4,0).b(.5,.4,.06,0xffffff,0,2.1,.06);        // fire extinguisher
 HV.label(0,'Apt 1B',1,-3.6,3.0,.6);HV.label(0,'Gym · Laundry',-4,-3.6,3.0,.6);
 // ---- building gym & laundry ----
 C.gym(0,-4,-13.2,0,{compact:1,room:1});HF.washer(0,-5.3,-7.5,1);HV.pen(0,-2.6,-8.2,3).b(1,.08,.6,0xeeeeee,0,1.05,0).b(.08,1,.08,0x9e9e9e,-.4,.5,-.22).b(.08,1,.08,0x9e9e9e,.4,.5,-.22).col(1,.6,0,0);
 // ---- your studio ----
 C.bed(0,.3,-8.4,0,{});HF.dresser(0,-1.1,-4.75,2,{w:1.2});HF.floorLamp(0,1.9,-10.8);
 C.kitchen(0,6,-15.2,0,{len:5,c:0xfafafa,top:0x8d6e63});HF.dining(0,10,-11.4,0,{seats:2});C.trophies(0,10.6,-15.7,1.8);
 C.tv(0,11.4,-7.6,3,{d:3});HF.sofa(0,6,-7.6,1,{len:3,c:0x546e7a});HF.rug(0,8.8,-7.6,3,3.6,0xb0bec5);
 C.gaming(0,9.8,-4.8,2);HF.art(0,-1.73,-8.4,1,{w:1.8,h:1.1,c:[0x6d4c41,0xffcc80,0x26a69a]});
 // bathroom
 HF.shower(0,-1.05,-14.95,0);HF.toilet(0,-1.45,-12.4,1);HF.vanity(0,.9,-15.4,0,{w:1.3});
 C.dogPark(15,-14,25,-3);
 return {spawn:{x:-9,z:7,ry:0},leave:[-9,12.8],front:[-9,0],liv:[3.4,-8.6],guest:[3.8,-10.6],dog:[7.4,-11.6],cr:[4.6,-5],pkg:[1,-2.6],bd:[-32,32,-30,14],plv:0}}
HVP.studio=studio;
})();
