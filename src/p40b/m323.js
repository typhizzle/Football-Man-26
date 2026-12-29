// ===== 🏠 HOUSES v2 — plans: Penthouse ($15M) =====
// "Top floor, city lights, a private elevator." A classic stone skyscraper downtown (not your own tower: an Art Deco residential building with a
// stepped crown). Street level: a marble lobby with the concierge, a residents' lounge and the mail room; your private elevator opens straight
// into your foyer on the 41st floor. The penthouse is a duplex:
//  41st floor — the foyer, a double-height great room behind a two-storey glass wall, a chef's kitchen, the dining room, the library, a media
//   room, a guest bedroom with its bathroom, a powder room; a terrace wraps the front with the city below; a staircase up to
//  42nd floor — the gallery overlooking the great room, the master suite with its walk-in closet and bathroom, two more bedrooms with their
//   own bathrooms, a home gym; stairs up to
//  the roof   — your private roof terrace: a pool, a hot tub, an outdoor kitchen and bar, a fire pit lounge, a glass pavilion.
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX,NPC=(...a)=>window.HVNPC(...a),SIGN=(...a)=>window.HVSIGN(...a);
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
const SHELL=(...a)=>window.HVSHELL(...a);
const P1=40,P2=41,PR=42;     // storey indices: the 41st floor, the 42nd floor, the roof

function pent(C){const x=X(),STONE=0xd8cbb3,ST2=0xb8a78a,IN=0xf6f3ec,TR=0xfffdf7,DK=0x2b2b2b,MAR=0xeeeae3,WAL=0x6d4c41,OAK=0xa47148,CPT=0xb0a493,BATH=0xe6ecee,
  GOLD=0xc9a227,BRASS=0xb08d57,DECK=0x9c8a74;
 x.site(200,170,0x9e9e9e,0,-18);x.street(30,{nb:[[-58,-16,26,34,0xbcaaa4,0x37474f],[58,-16,26,34,0xb0bec5,0x37474f]]});
 try{x.city(0,-18,90,{k:52,h:52,hv:96})}catch(e){}
 x.site(40,14,0xd7ccc8,0,7,x.G_PATH);[-14,14].forEach(q=>{HF.tree(q,10,{s:1});HF.lampPost(q-4,12)});HF.car(-10,24,1,{c:0x212121});HF.car(10,24,3,{c:TC()});

 const b=HV.bld('The Meridian',-22,-30,22,0,PR);
 const EXT={inC:IN,extC:STONE,trim:TR,plinth:0x6d6253,door:WAL,edoor:BRASS,win:'win',frame:DK,ww:2.2,gap:1.8,railC:BRASS};
 // ---------- street level ----------
 const g=[R_('lby',b,-8,-22,8,0,MAR,'Marble lobby',{doors:[['s','double',0,4]],win:'glass'}),R_('rl',b,-22,-22,-8,0,0x5d4037,"Residents' lounge"),R_('mail',b,8,-12,22,0,MAR,'Mail room'),
  R_('pkg',b,8,-22,22,-12,0xeceff1,'Package room',{win:'none'}),R_('elv',b,-8,-30,8,-22,MAR,'Elevator lobby',{win:'none'}),R_('svc',b,-22,-30,-8,-22,0xeceff1,'Service hall',{win:'none'}),R_('wc',b,8,-30,22,-22,BATH,'Restrooms',{win:'none'})];
 A.storey(0,g,[['lby','rl','open',-11,6],['lby','mail','open',-6,5],['mail','pkg','door',15],['lby','elv','open',0,8],['elv','svc','door',-26],['elv','wc','door',-26]],EXT);
 HV.pen(0,0,-15,0).b(6,1.1,1.2,WAL,0,.55,0).b(6.2,.08,1.4,0x212121,0,1.14,0).col(6,1.2,0,0);HF.pendant(0,0,-8,{drop:.3});HF.rug(0,0,-6,6,6,0x7b1f2e);
 NPC(0,0,-17,0,{c1:'#1b1b1b',c2:'#ffffff',sk:2,hr:0,pc:'#1b1b1b'},'Concierge','"Good evening. Your car is downstairs whenever you want it, and the elevator goes straight to your door."',2.4);
 HF.plant(0,-7,-1,{s:1.1});HF.plant(0,7,-1,{s:1.1});HF.art(0,-7.73,-16,1,{w:2,h:1.6});
 HF.sofa(0,-15,-3,2,{len:3.4,c:0x8d6e63});HF.armchair(0,-19,-8,1,{c:0x6d4c41});HF.fireplace(0,-15,-21.3,0,{w:3});HF.bookshelf(0,-21.6,-14,1,{w:3,c:0x3e2723});A.lights(0,g[1],'flat',{sp:6});
 [-3,-6,-9].forEach(q=>HV.pen(0,21.6,q,0).b(.4,2.4,2.6,BRASS,0,1.6,0).col(.4,2.6,0,0));HF.shelf(0,21.6,-17,3,{w:3});HF.boxes(0,12,-20.5,{});A.bath(0,g[6],'e',{});HF.shelf(0,-18,-29.4,0,{w:4});HF.washer(0,-12,-29.3,0);HF.boxes(0,-20.8,-24.4,{k:3});HF.workbench(0,-14.6,-22.7,2);   // the service hall is a working room


 // ---------- the 41st floor ----------
 const p=[R_('grt',b,-22,-18,6,-6,OAK,'Great room',{win:'glass'}),R_('ter',b,-22,-6,22,0,DECK,'Wraparound terrace',{out:1}),R_('din',b,6,-18,22,-12,OAK,'Dining room',{win:'glass'}),
  R_('kit',b,6,-12,22,-6,MAR,"Chef's kitchen",{win:'glass'}),R_('foy',b,-6,-30,6,-22,MAR,'Foyer',{win:'none'}),R_('gal1',b,-22,-22,22,-18,OAK,'Gallery hall',{win:{w:'win',e:'win'}}),
  R_('lib',b,-22,-30,-14,-22,WAL,'Library'),R_('med',b,-14,-30,-6,-22,0x263238,'Media room',{win:'none'}),R_('gst',b,6,-30,16,-22,CPT,'Guest bedroom'),R_('gba',b,16,-30,22,-22,BATH,'Guest bathroom',{win:'none'})];
 A.storey(P1,p,[['grt','ter','slide',-8,6],['kit','ter','slide',14,4],['grt','din','open',-15,4],['grt','kit','open',-9,4],['din','kit','open',14,8],['foy','gal1','open',0,8],['gal1','grt','open',-8,14],['gal1','din','door',14],
  ['gal1','lib','door',-18],['gal1','med','door',-10],['gal1','gst','door',11],['gst','gba','door',-26]],{...EXT,win:'glass',railGlass:1});
 HV.stairs(P1,-3.4,-17.8,-1,-11.8,'-z',WAL,{rail:BRASS});   // up from the great room to the gallery
 // great room: two-storey glass, a big sectional, a grand piano, a fireplace wall
 A.lounge(C,P1,p[0],'w',{mainTv:1,sectional:1,len:6,c:0xf5f0e6,dist:8,rug:0xbcaaa4,rw:6});HF.piano(P1,3.6,-15,0);HF.plant(P1,5,-7,{s:1.1});HF.plant(P1,-21,-7,{s:1.1});
 HF.dining(P1,14,-15,0,{seats:8,c:0x212121});HF.chandelier(P1,14,-15,{s:.9});
 C.kitchen(P1,21.05,-9,3,{len:4,c:0x212121,top:0xfafafa});HF.island(P1,13,-9,0,{w:4,c:0x212121,top:0xfafafa});HF.pendant(P1,11.5,-9,{drop:.3});HF.pendant(P1,14.5,-9,{drop:.3});
 HF.sectional(P1,-14,-3.4,0,{len:5,c:0xeeeeee});HF.lounger(10,-3,2,{n:P1});HF.lounger(16,-3,2,{n:P1});HF.plant(P1,-21,-1,{s:1});HF.plant(P1,21,-1,{s:1});
 HF.plant(P1,-5,-23,{s:.9});HF.art(P1,-4.5,-29.73,0,{w:1.6,h:1.2});A.lights(P1,p[4],'flat',{sp:6});A.lights(P1,p[5],'flat',{sp:8});
 HF.bookshelf(P1,-21.6,-26,1,{w:3,c:0x3e2723});HF.bookshelf(P1,-18,-29.6,0,{w:3,c:0x3e2723});HF.armchair(P1,-17,-25,2,{c:0x5d4037});
 C.tv(P1,-10,-29.6,0,{d:3.4});HF.sofa(P1,-10,-24.6,2,{len:3,c:0x37474f});
 A.bedroom(C,P1,p[8],'n',{c:0x8d6e63});A.bath(P1,p[9],'e',{});

 // ---------- the 42nd floor ----------
 const q=[R_('vgr',b,-22,-18,6,-6,0,'',{void:1}),R_('mst',b,6,-18,22,-6,CPT,'Master suite',{win:'glass'}),R_('gal2',b,-22,-22,22,-18,OAK,'Upper gallery',{win:{w:'win',e:'win'}}),
  R_('mcl',b,-6,-30,0,-22,0x8d7b6a,'Walk-in closet',{win:'none'}),R_('mba',b,0,-30,8,-22,BATH,'Master bathroom'),R_('b2',b,8,-30,18,-22,CPT,'Bedroom 2'),R_('ba2',b,18,-30,22,-22,BATH,'Bathroom 2',{win:'none'}),
  R_('gym',b,-14,-30,-6,-22,0x37474f,'Home gym'),R_('b3',b,-22,-30,-14,-22,CPT,'Bedroom 3')];
 A.storey(P2,q,[['vgr','gal2','open',-2.2,2.4],['vgr','mst','wall'],['gal2','mst','double',14],['gal2','mcl','door',-3],['mcl','mba','door',-26],['gal2','b2','door',11],['b2','ba2','door',-26],
  ['gal2','gym','door',-10],['gal2','b3','door',-18]],{...EXT,win:'glass'});
 HV.stairs(P2,14,-21.8,20,-19.4,'+x',WAL,{rail:BRASS});
 A.bedroom(C,P2,q[1],'e',{main:1,king:1,art:[0x263238,0xffffff,0xc9a227]});HF.sofa(P2,10,-7.4,2,{len:3,c:0xeeeeee});
 HF.closetRack(P2,-3,-29.4,0,{w:4});HF.closetRack(P2,-5.4,-26,1,{w:4});A.bath(P2,q[4],'n',{tub:1,lux:1});A.bedroom(C,P2,q[5],'n',{c:0x5c6bc0});A.bath(P2,q[6],'e',{});
 C.gym(P2,-10,-29.4,0,{room:1});A.bedroom(C,P2,q[8],'n',{c:0x26a69a});A.lights(P2,q[2],'flat',{sp:8});HF.art(P2,-14,-21.73,0,{w:2,h:1.4});

 // ---------- the roof terrace ----------
 const r=[R_('pav',b,10,-30,22,-18,OAK,'Glass pavilion',{win:'glass'}),R_('rt',b,-22,-30,10,0,DECK,'Roof terrace',{out:1}),R_('rt2',b,10,-18,22,0,DECK,'Roof lounge',{out:1})];
 A.storey(PR,r,[['pav','rt','slide',-24,3],['pav','rt2','slide',16,3],['rt','rt2','none']],{...EXT,win:'glass',railGlass:1});
 HV.roof(b,10,-30,22,-18,(PR+1)*ST,'flat',DK,{trim:TR});
 HF.pool(-8,-22,18,7,{n:PR,deck:0xeeeeee});HF.hottub(5,-13,{n:PR});[-14,-9,-4].forEach(q_=>HF.lounger(q_,-15,0,{n:PR}));
 HF.bar(PR,-21.4,-8,1,{w:5});HF.grill(-20,-2,1,{n:PR});HF.sectional(PR,16,-6,2,{len:5,c:0xeeeeee});HF.coffee(PR,16,-9,0,{});
 HV.pen(PR,4,-4,0).cyl(1.2,1.3,.5,0x616161,0,.25,0,12).cyl(.8,.8,.2,0xff7043,0,.55,0,10).col(2.4,2.4,0,0);HF.plant(PR,-21,-1,{s:1.1});HF.plant(PR,9,-1,{s:1});
 HF.bar(PR,21.4,-24,3,{w:4});HF.sofa(PR,14,-26,1,{len:3,c:0xeeeeee});

 // ---------- the building: limestone shaft, setbacks, a stepped Art Deco crown with gold fins ----------
 HV.roof(b,-22,-30,22,0,ST,'flat',0x6d6253,{trim:TR});SHELL(b,-22,-30,22,0,ST+.5,P1*ST-.4,STONE,ST2);
  const H=(PR+1)*ST;[[-22.4,.4],[22.4,.4],[-22.4,-30.4],[22.4,-30.4]].forEach(([a,c])=>HV.roofBox(b,.8,P1*ST-ST,.8,ST2,a,(P1*ST+ST)/2,c));
 [-15,-7,7,15].forEach(a=>HV.roofBox(b,.5,P1*ST-ST,.5,ST2,a,(P1*ST+ST)/2,.35));
 HV.roofBox(b,8,6,8,STONE,-14,H+3,-24);HV.roofBox(b,5,5,5,ST2,-14,H+8.5,-24);HV.roofBox(b,2,6,2,GOLD,-14,H+14,-24);HV.roofBox(b,.4,8,.4,GOLD,-14,H+21,-24);
 [-20.6,-7.4].forEach(a=>HV.roofBox(b,.3,5,.3,GOLD,a,H+2.5,-20.6));
 // the entrance: a brass canopy and the building's name
 HV.roofBox(b,12,.35,4,BRASS,0,ST-.3,2);SIGN('THE MERIDIAN',6,.9,0,ST+.8,.35,0,'#2b2b2b','#c9a227');

 HV.lift('Private elevator',[{n:0,x:0,z:-29.4,r:0,name:'Lobby & concierge'},{n:P1,x:0,z:-29.4,r:0,name:'41 — your penthouse'}]);
 return {spawn:{x:0,z:10,ry:0},leave:[0,15],front:[0,0],liv:[-8,-12],fam:[-12,-10],guest:[11,-26],dog:[-4,-8],cr:[-3,-23],pkg:[3,-23.4],bd:[-96,96,-100,56],lv0:0,plv:P1}}
HVP.pent=pent;
})();
