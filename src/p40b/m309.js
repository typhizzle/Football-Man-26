// ===== 🏠 HOUSES v2 — plans: Family house =====
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX,NPC=(...a)=>window.HVNPC(...a),SIGN=(...a)=>window.HVSIGN(...a);
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};

// =============== FAMILY HOUSE: a big two-storey colonial. Columned front porch, a landscaped walk, a two-car garage. A double-height foyer with
// the staircase; the living room and the formal dining room either side; a hallway back to the big kitchen with an island, the family room
// with a fireplace, the breakfast nook, a powder room and the mudroom to the garage. Upstairs a gallery looks down into the foyer; four
// bedrooms (each laid out differently, one with the gaming setup), the main suite with a walk-in closet and its own bathroom, a second
// bathroom. Out back: a stone patio, outdoor sofas, the grill, a big fenced lawn with trees and flower beds. ===============
function house2(C){const x=X(),EX=0xf5f0e6,IN=0xf3ede2,TR=0xffffff,WOOD=0xa8794e,TILE=0xdedbd3,CPT=0x9fa8b5,BATH=0xdfe7ec,CON=0x9e9e9e,RF=0x37474f,SH=0x263238;
 x.site(200,170,0x6fbf5a,0,-20);x.street(26,{nb:[[-58,-10,26,22,0xd7ccc8,0x4e342e],[66,-10,26,22,0xcfd8dc,0x37474f]]});
 x.site(12,22.5,0xbdbdbd,24,12.25,x.G_PATH);x.site(3,20.4,0xcfc8b8,0,13.3,x.G_PATH);
 const b=HV.bld('Your family house',-18,-22,30,0,1);
 const g=[R_('foy',b,-4,-10,4,0,0xe8e4dc,'Foyer',{doors:[['s','double',0,3]]}),R_('liv',b,-18,-12,-4,0,WOOD,'Living room'),R_('din',b,4,-10,18,0,WOOD,'Formal dining room'),
  R_('hal',b,-4,-14,4,-10,WOOD,'Hallway'),R_('kit',b,-4,-22,10,-14,TILE,'Kitchen'),R_('fam',b,-18,-22,-4,-12,WOOD,'Family room',{doors:[['n','slide',-11,3.4]],win:{w:'none'}}),
  R_('pwd',b,4,-14,8,-10,BATH,'Powder room',{win:'none'}),R_('mud',b,8,-14,18,-10,TILE,'Mudroom',{win:'none'}),R_('brk',b,10,-22,18,-14,TILE,'Breakfast nook',{doors:[['n','slide',14,3.4]]}),
  R_('gar',b,18,-12,30,0,CON,'Two-car garage',{doors:[['s','open',21,5,0,4.0],['s','open',27,5,0,4.0]],win:'none'})];
 A.storey(0,g,[['foy','liv','open',-5,4],['foy','din','open',-2.5,2.4],['foy','hal','open',-1.2,4],['hal','kit','open',0,4],['liv','fam','open',-11,4],['fam','kit','open',-18,5],
  ['hal','pwd','door',-12],['kit','mud','door',9],['mud','gar','door',-11,1.6],['kit','brk','open',-18,5]],{inC:IN,extC:EX,trim:TR,plinth:0x8d6e63,door:0x5d4037,edoor:0x7f0000,win:'win',frame:SH});
 HV.stairs(0,1.3,-9.8,3.7,-3.8,'-z',0x6d4c41,{rail:0xffffff});
 const u=[R_('vf',b,-4,-10,4,0,0,'',{void:1}),R_('uh',b,-18,-14,18,-10,CPT,'Upstairs hallway'),R_('b2',b,-18,-10,-10,0,CPT,'Bedroom 2'),R_('b3',b,-10,-10,-4,0,CPT,'Bedroom 3'),
  R_('b4',b,4,-10,18,0,CPT,'Bedroom 4 & gaming room'),R_('mst',b,-18,-22,-4,-14,CPT,'Main bedroom'),R_('clo',b,-4,-22,2,-14,0x8d7b6a,'Walk-in closet',{win:'none'}),
  R_('mba',b,2,-22,10,-14,BATH,'Main bathroom',{win:'none'}),R_('ba',b,10,-22,18,-14,BATH,'Bathroom',{win:'none'})];
 A.storey(1,u,[['vf','uh','open',2.5,2.4],['vf','b3','wall'],['vf','b4','wall'],['uh','b2','door',-14],['uh','b3','door',-7],['uh','b4','door',11],['uh','mst','door',-11],['mst','clo','door',-18],['clo','mba','door',-18],['uh','ba','door',14]],
  {inC:IN,extC:EX,trim:TR,door:0x5d4037,win:'win',frame:SH,railC:0xffffff});
 HV.roof(b,-18,-22,18,0,2*ST,'gableX',RF,{rise:5});HV.roof(b,18,-12,30,0,ST,'gableZ',RF,{rise:3});
 // the front: a columned porch with its own roof, shutters, lamps, flower beds
 HV.site(0,1.95,0).b(13,.1,3.7,0xbdbdbd,0,.05,0);[-6,-2.2,2.2,6].forEach(q=>HV.site(q,3.4,0).b(.5,ST-.3,.5,0xffffff,0,(ST-.3)/2,0).col(.6,.6,0,0));HV.roofBox(b,13.6,.35,4.2,RF,0,ST-.15,1.9);
 [-16,-12,-8,8,12,16].forEach(q=>{HV.roofBox(b,.5,2.2,.1,SH,q-1.75,ST+2.3,.29);HV.roofBox(b,.5,2.2,.1,SH,q+1.75,ST+2.3,.29)});
 [[-11,1.2],[-15,1.2],[11,1.2],[15,1.2]].forEach(([p,q])=>HV.site(p,q,0).b(3,.35,1.2,0x6d4c41,0,.18,0).sph(.5,0xe91e63,-.8,.55,0).sph(.5,0xffeb3b,.2,.55,0).sph(.5,0xab47bc,1,.55,0).col(3,1.2,0,0));
 // foyer: the gallery above, a console, a rug, art, a chandelier hanging in the double height
 HV.pen(0,-3.4,-4.6,1).b(2.4,1.1,.6,0x5d4037,0,.55,0).col(2.4,.6,0,0);HF.art(0,-3.73,-8.2,1,{w:1.2,h:1.4});HF.rug(0,-1,-4.6,2.6,5,0x8d6e63);HF.chandelier(1,-1,-5,{});
 // living room (TV + sofas), the piano; family room (fireplace), formal dining
 A.lounge(C,0,g[1],'w',{mainTv:1,len:4.8,c:0x6d4c41,dist:7,rug:0xa1887f});HF.piano(0,-6.6,-9.4,1);HF.plant(0,-5,-.9);HF.bookshelf(0,-17.6,-11.2,1,{w:1.4});
 HF.fireplace(0,-17.35,-16.6,1,{});HF.sofa(0,-11.8,-16.6,3,{len:4,c:0x795548});HF.armchair(0,-14.6,-20.4,0,{c:0x5d4037});HF.coffee(0,-14.4,-16.6,1,{});HF.rug(0,-14.4,-16.6,4.4,5,0x8d6e63);
 HF.dining(0,11,-5,1,{seats:8,c:0x4e342e});HF.pendant(0,11,-5,{drop:1.2,c:0x5d4037});HF.bookshelf(0,17.6,-5,3,{w:2.6,c:0x4e342e});HF.art(0,11,-9.73,0,{w:2.6,h:1.4});
 // kitchen + island, breakfast nook, powder room, mudroom
 C.kitchen(0,3,-21.4,0,{len:8,c:0xfafafa,top:0x424242});HF.island(0,3,-17.4,0,{w:4.6,c:0x37474f,top:0xeeeeee});
 HF.dining(0,14,-18.4,0,{seats:4,c:0x8d6e63});HF.toilet(0,7.45,-13.2,3);HF.vanity(0,7.5,-11.3,3,{w:1.4});HF.rug(0,5.6,-12,1.4,1.8,0x90caf9);
 HV.pen(0,13,-13.4,2).b(3,.5,.6,0x6d4c41,0,.25,0).b(3,1.6,.1,0x8d6e63,0,2,-.26).col(3,.6,0,0);
 // two-car garage
 HF.car(21,-6,0,{c:TC()});HF.car(27,-6,0,{c:0x212121});HF.shelf(0,29.4,-8,3,{w:3});HF.workbench(0,24,-11.4,0);
 // upstairs
 A.bedroom(C,1,u[5],'w',{main:1,king:1,art:[0x8d6e63,0xffffff,0x26a69a]});HF.armchair(1,-6,-20.6,3,{c:0x6d4c41});C.trophies(1,-16,-14.4,2.4);
 HF.closetRack(1,-1,-21.4,0,{w:4});HF.closetRack(1,-1,-14.6,2,{w:4});A.bath(1,u[7],'e',{tub:1,lux:1});A.bath(1,u[8],'w',{});
 A.bedroom(C,1,u[2],'w',{c:0x5c6bc0,rug:0x9fa8da});A.bedroom(C,1,u[3],'e',{single:1,c:0xef6c00});
 HF.bed(1,15.5,-5,3,{c:0x43a047});C.gaming(1,8,-.6,2,{room:1});HF.sofa(1,8,-5,2,{len:3,c:0x37474f});HF.rug(1,8,-3,4,3,0x5c6bc0);
 HF.art(1,0,-13.73,2,{w:2,h:1.2});A.lights(1,u[1],'flat',{sp:7});
 A.lights(0,g[1],'flat',{sp:7});A.lights(0,g[4],'flat',{sp:7});A.lights(0,g[5],'flat',{sp:7});
 // back yard: stone patio, outdoor sofas, the grill, a fire pit, lawn, fence, trees, flower beds
 HV.site(-4,-27,0).b(22,.08,10,0xbcaaa4,0,.04,0);HF.grill(6,-24.4,0);HF.patio(-14,-28.6);HF.patio(2,-29);HF.lounger(-9,-30,2);HF.lounger(-6.4,-30,2);
 HV.site(-3,-36.5,0).cyl(1.3,1.3,.5,0x757575,0,.25,0,14).cyl(1,1,.06,0xff7043,0,.52,0,14).col(2.6,2.6,0,0);
 HF.fence(-26,-58,34,-58,{h:1.8});HF.fence(-26,-58,-26,-22,{h:1.8});HF.fence(34,-58,34,-14,{h:1.8,gap:[22,3]});HF.fence(-26,-22,-18.45,-22,{h:1.8,gap:[4,2.4]});
 [[-21,-43],[0,-52],[22,-46],[-8,-44]].forEach(([p,q])=>HF.tree(p,q,{s:1.15}));[[-22,-30],[26,-30]].forEach(([p,q])=>HV.site(p,q,0).b(3,.35,6,0x6d4c41,0,.18,0).sph(.6,0xe91e63,0,.6,-2).sph(.6,0xffeb3b,0,.6,0).sph(.6,0xab47bc,0,.6,2).col(3,6,0,0));
 // front yard
 [[-14,10],[14,12],[-26,18]].forEach(([p,q])=>HF.tree(p,q,{s:1.1}));HF.hedge(-18,23,-3,23,{h:.8});HF.hedge(3,23,18,23,{h:.8});HF.mailbox(-4,23.6);HF.lampPost(-30,23.5);HF.lampPost(36,23.5);
 C.dogPark(-24,-56,-14,-48);
 return {spawn:{x:0,z:17,ry:0},leave:[0,23.6],front:[0,0],liv:[-10,-4],fam:[-9,-8],guest:[-12,-9],dog:[-8,-9],cr:[24,-9.6],pkg:[-2.4,-1.4],bd:[-50,60,-62,28],lv0:0,plv:0}}
HVP.house2=house2;
})();
