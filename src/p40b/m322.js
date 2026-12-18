// ===== 🏠 HOUSES v2 — plans: Private island ($80M) =====
// Tyler's spec (2026-12): "an entire private island owned by the player. The island itself should be explorable, not just a house sitting
// on a beach" — "a private billionaire vacation destination".
// You arrive by boat at the marina (a long dock, side piers, three boats, a boathouse). From there the island is yours to walk:
//  the main villa (two floors): entrance, great room, kitchen, dining room, media room, office, a guest bedroom and bathrooms downstairs;
//   the master suite with its walk-in closet and bathroom, three more bedrooms with bathrooms and a lounge upstairs; out back the infinity
//   pool, loungers and a hot tub looking at the ocean
//  three guest villas, each with a living room and kitchenette, a bedroom, a bathroom and a hot tub out front
//  the island club: the private gym, the entertainment center (games, a pool table, a bar) and a screening room
//  the beach club: an oceanfront restaurant with a kitchen and a bar, tables on the deck over the sand
//  private beaches on every side with loungers and umbrellas, a beach bar, a waterfall falling into a rock pool in the hills, palm trees
//  everywhere, private roads and walking paths, the helipad with your helicopter
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX,NPC=(...a)=>window.HVNPC(...a),SIGN=(...a)=>window.HVSIGN(...a);
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
const UMB=(x,z,c)=>HV.site(x,z,0).cyl(.06,.06,2.6,0xeeeeee,0,1.4,0,6).cyl(1.6,.1,.5,c,0,2.7,0,10).col(.2,.2,0,0);

function island(C){const x=X(),WATER=0x1fa2d8,SAND=0xf3e0ac,GRASS=0x5cb85c,EX=0xfaf7f0,IN=0xfbfaf6,TR=0xffffff,TEAK=0xa47148,TILE=0xe8e2d6,CPT=0xd6cfc0,
  BATH=0xe3eef0,DK=0x4e6b7a,THATCH=0xc8a165,ROAD=0x9e9e9e,DECK=0x9c7a56,ROCK=0x7d6e63;
 // the ocean all around, the beaches, the island's grass, a shallow lagoon tint along the shore
 HV.site(0,0,0).b(1400,.04,1400,WATER,0,-.08,0);HV.site(0,-6,0).b(370,.04,300,0x4fc3f7,0,-.05,0);
 x.site(330,260,SAND,0,-6,0);x.site(282,212,GRASS,0,-12,.015);
 // ---------- private roads and paths ----------
 x.site(6,131.8,ROAD,0,27.9,x.G_ROAD);                     // the dock road up to the villa
 x.site(214,6,ROAD,8,2,x.G_ROAD);                      // the island road, east-west
 x.site(6,32,ROAD,-112,18,x.G_ROAD);x.site(6,26,ROAD,100,16,x.G_ROAD);x.site(6,99,ROAD,112,-47.5,x.G_ROAD);
 x.site(4,30,0xd7ccc8,-95,-15,x.G_PATH);x.site(24,4,0xd7ccc8,100,-66,x.G_PATH);x.site(4,30,0xd7ccc8,95,-15,x.G_PATH);
 x.site(4,20,0xd7ccc8,-40,-81,x.G_PATH);x.site(40,4,0xd7ccc8,-58,-92,x.G_PATH);         // the hill path to the waterfall
 // ---------- the marina ----------
 HV.site(0,122,0).b(7,.08,58,DECK,0,.1,0);HV.site(0,134,0).b(30,.08,4,DECK,0,.1,0);HV.site(0,147,0).b(30,.08,4,DECK,0,.1,0);   // the dock and two piers: walk out on them
 for(let q=96;q<=150;q+=6){if(Math.abs(q-134)<3.5||Math.abs(q-147)<3.5)continue;HV.site(-3.8,q,0).cyl(.25,.25,1.6,0x5d4037,0,.3,0,6);HV.site(3.8,q,0).cyl(.25,.25,1.6,0x5d4037,0,.3,0,6)}
 // the shoreline: you can walk to the water's edge and out on the dock, not over the ocean
 HV.site(-84.25,125,0).col(161.5,1,0,0);HV.site(84.25,125,0).col(161.5,1,0,0);HV.site(0,-137,0).col(332,1,0,0);HV.site(-166,-6,0).col(1,262,0,0);HV.site(166,-6,0).col(1,262,0,0);
 [[128.75,6.5],[140.5,9],[150.5,3]].forEach(([q,l])=>{HV.site(-4.1,q,0).col(.6,l,0,0);HV.site(4.1,q,0).col(.6,l,0,0)});
 [131.6,136.4,144.6,149.4].forEach(q=>{HV.site(-9.75,q,0).col(11.5,.6,0,0);HV.site(9.75,q,0).col(11.5,.6,0,0)});[134,147].forEach(q=>{HV.site(-15.4,q,0).col(.6,4.4,0,0);HV.site(15.4,q,0).col(.6,4.4,0,0)});HV.site(0,151.4,0).col(7.6,.6,0,0);
 HF.boat(10,140.5,1,{len:11,c:0xfafafa});HF.boat(-10,140.5,1,{len:9,c:TC()});HF.boat(-11,153.5,1,{len:14,c:0x263238});
 HV.site(18,112,0).b(10,3.2,8,0xe0d4bd,0,1.6,0).b(10.4,.3,8.4,THATCH,0,3.35,0).b(10.6,.8,8.6,THATCH,0,4.2,0).col(10,8,0,0);   // the boathouse
 SIGN('WELCOME TO '+(((window.S&&S.name)||'').split(/\s+/).pop()||'YOUR').toUpperCase()+' ISLAND',8,1.1,0,3.2,97,0,'#5d4037','#fff8e1');
 HV.site(-4.2,97,0).cyl(.15,.15,3.6,0x5d4037,0,1.8,0,6).col(.3,.3,0,0);HV.site(4.2,97,0).cyl(.15,.15,3.6,0x5d4037,0,1.8,0,6).col(.3,.3,0,0);
 // ---------- palms, beaches, the beach bar ----------
 const P_=[[-150,-120],[-130,-128],[-110,-124],[-150,-60],[-155,-20],[-150,30],[-148,70],[-140,105],[-110,112],[-70,114],[-40,108],[40,108],[70,114],[110,112],[140,105],
  [150,70],[155,20],[152,-20],[150,-60],[145,-110],[120,-126],[80,-128],[40,-126],[-30,-126],[-70,-128],[-20,70],[20,70],[-60,40],[60,60],[30,-14],[-30,-14],
  [-60,-60],[60,-80],[-130,-80],[130,-70],[-125,90],[125,85],[-80,80],[80,85]];
 P_.forEach(([p,q])=>HF.palm(p,q,{}));
 [[-148,-40],[-148,-30],[-148,0],[-148,10],[148,-40],[148,-30],[-100,112],[-90,112],[90,112],[100,112],[-60,-126],[-50,-126]].forEach(([p,q],i)=>{HF.lounger(p,q,p<-140?1:p>140?3:q>0?2:0,{});if(i%2==0)UMB(p+(p<-140?0:p>140?0:2.4),q+(Math.abs(p)>140?2.4:0),[0xe53935,0x1e88e5,0xfdd835,0x43a047][i%4])});
 HV.site(-150,-15,0).b(6,1.1,3,TEAK,0,.55,0).b(7,.25,4,THATCH,0,3.95,0).cyl(.15,.15,3.95,0x5d4037,-3,1.98,1.6,6).cyl(.15,.15,3.95,0x5d4037,3,1.98,1.6,6).col(6,3,0,0);   // the beach bar
 // ---------- the waterfall in the hills ----------
 HV.site(-60,-116,0).b(46,16,10,ROCK,0,8,0).b(30,10,8,0x6d4c41,-8,21,-2).b(18,6,6,ROCK,6,29,-3).col(46,10,0,0);
 HV.site(-60,-110.6,0).b(7,15.6,.4,0x81d4fa,0,8,0).b(9,.6,1.2,0xe1f5fe,0,.35,.8);
 HV.site(-60,-102,0).b(20,.05,12,0x29b6f6,0,.05,0).b(22,.8,1.2,ROCK,0,.4,-6.6).b(1.2,.8,12,ROCK,-10.6,.4,0).b(1.2,.8,12,ROCK,10.6,.4,0).col(20,8,0,-1);
 [[-74,-104],[-46,-104],[-78,-98],[-42,-98]].forEach(([p,q])=>HV.site(p,q,0).b(3,1.6,3,ROCK,0,.8,0).col(3,3,0,0));HF.palm(-82,-108,{});HF.palm(-38,-108,{});HF.bush(-70,-94);HF.bush(-50,-94);

 // ================= the main villa =================
 const b=HV.bld('Main villa',-30,-70,30,-40,1);
 const VX={inC:IN,extC:EX,trim:TR,plinth:0x8d8378,door:TEAK,edoor:0x5d4037,win:'win',frame:DK,ww:2.8,gap:1.4,railC:DK};
 const g=[R_('foy',b,-6,-52,6,-40,TILE,'Entrance',{doors:[['s','double',0,4]],win:'glass'}),R_('gst',b,-30,-52,-18,-40,CPT,'Guest bedroom'),R_('gba',b,-18,-52,-12,-40,BATH,'Guest bathroom',{win:'none'}),
  R_('pow',b,-12,-52,-6,-40,BATH,'Powder room',{win:'none'}),R_('med',b,6,-52,18,-40,0x37474f,'Media room'),R_('off',b,18,-52,30,-40,TEAK,'Office'),R_('hal',b,-30,-56,30,-52,TEAK,'Hall',{win:{w:'win',e:'win'}}),
  R_('grt',b,-30,-70,0,-56,TEAK,'Great room',{win:'glass',doors:[['n','slide',-15,5]]}),R_('kit',b,0,-70,16,-56,TILE,'Kitchen',{win:'glass'}),R_('din',b,16,-70,30,-56,TEAK,'Dining room',{win:'glass',doors:[['n','slide',23,4]]})];
 A.storey(0,g,[['foy','hal','open',0,6],['hal','gst','door',-24],['gst','gba','door',-46],['hal','pow','door',-9],['hal','med','door',12],['hal','off','door',24],
  ['hal','grt','open',-15,8],['grt','kit','open',-63,8],['kit','din','open',-63,8],['hal','kit','door',8]],VX);
 // (placed after the ground floor exists: furniture pens hang off a floor)
 NPC(0,7,108,-Math.PI/2,{c1:'#ffffff',c2:'#0d47a1',sk:3,hr:0,pc:'#0d47a1'},'Harbor master','"Boats are fuelled. Say the word and I\'ll take you out to the reef."',2.4);
 NPC(0,-150,-18,0,{c1:'#ff7043',c2:'#ffffff',sk:2,hr:1,pc:'#37474f'},'Beach bartender','"Coconut, something blue, or both?"',2.4);
 HV.stairs(0,20,-55.8,26,-53.8,'+x',TEAK,{rail:DK,glassRail:1});
 const u=[R_('b2',b,-30,-52,-16,-40,CPT,'Bedroom 2'),R_('ba2',b,-16,-52,-12,-40,BATH,'Bathroom 2',{win:'none'}),R_('b3',b,-12,-52,2,-40,CPT,'Bedroom 3'),R_('ba3',b,2,-52,6,-40,BATH,'Bathroom 3',{win:'none'}),
  R_('lng',b,6,-52,18,-40,TEAK,'Upstairs lounge'),R_('b4',b,18,-52,30,-40,CPT,'Bedroom 4'),R_('uh',b,-30,-56,30,-52,TEAK,'Upstairs hall',{win:{w:'win',e:'win'}}),
  R_('mst',b,-30,-70,-6,-56,CPT,'Master suite',{win:'glass'}),R_('mcl',b,-6,-70,2,-56,0xc8b89a,'Walk-in closet',{win:'none'}),R_('mba',b,2,-70,14,-56,BATH,'Master bathroom'),
  R_('ba4',b,14,-70,20,-56,BATH,'Bathroom 4',{win:'none'}),R_('fam',b,20,-70,30,-56,TEAK,'Family room',{win:'glass'})];
 A.storey(1,u,[['uh','b2','door',-23],['b2','ba2','door',-46],['uh','b3','door',-5],['b3','ba3','door',-46],['uh','lng','open',12,6],['uh','b4','door',24],
  ['uh','mst','double',-18],['mst','mcl','door',-63],['mcl','mba','door',-63],['uh','ba4','door',17],['uh','fam','open',25,6]],VX);
 // a wide tropical roof: flat with deep overhangs and a teak fascia
 HV.roofBox(b,64,.5,36,0xfafafa,0,2*ST+.25,-55);HV.roofBox(b,64.4,.35,36.4,TEAK,0,2*ST+.65,-55);HV.roofBox(b,64,.3,4,0xfafafa,0,ST+.15,-38);
 [-26,-18,18,26].forEach(q=>HV.site(q,-36.4,0).cyl(.25,.25,2*ST,TEAK,0,ST,0,8).col(.5,.5,0,0));
 // ground floor rooms
 HF.plant(0,-5,-41,{s:1});HF.plant(0,5,-41,{s:1});HF.art(0,6,-51.73,0,{w:3,h:1.8});HF.rug(0,0,-46,6,6,0xd7ccc8);A.lights(0,g[0],'flat',{sp:6});
 A.bedroom(C,0,g[1],'w',{c:0x4db6ac});A.bath(0,g[2],'s',{});A.bath(0,g[3],'s',{});
 C.tv(0,6.6,-46,1,{d:3.4});HF.sectional(0,13,-46,3,{len:5,c:0x455a64});HF.plant(0,17,-41,{s:.8});
 HF.desk(0,24,-41.2,2,{w:3});HF.armchair(0,20.6,-46,1,{c:0x5d4037});HF.bookshelf(0,29.6,-46,3,{w:3,c:0x5d4037});C.trophies(0,18.4,-46,1,2.4);
 A.lights(0,g[6],'flat',{sp:8});HF.art(0,-24,-55.73,2,{w:2,h:1.2});
 A.lounge(C,0,g[7],'w',{mainTv:1,sectional:1,len:6,c:0xf5f0e6,dist:8,rug:0xd7ccc8,rw:6});HF.plant(0,-1,-57,{s:1.1});HF.armchair(0,-6,-66,3,{c:0xd7ccc8});
 C.kitchen(0,8,-69.4,0,{len:12,c:0xfafafa,top:0x8d6e63});HF.island(0,8,-62,0,{w:6,c:TEAK,top:0xfafafa});HF.pendant(0,6,-62,{drop:.3});HF.pendant(0,10,-62,{drop:.3});
 HF.dining(0,23,-63,0,{seats:8,c:TEAK});HF.chandelier(0,23,-63,{s:.9});HF.plant(0,29,-57,{s:1});
 NPC(0,4,-64,Math.PI,{c1:'#fafafa',c2:'#fafafa',sk:3,hr:1,pc:'#212121'},'Island chef','"Fresh catch this morning. Grilled with mango salsa, on the terrace?"',2.4);
 // upstairs rooms
 A.bedroom(C,1,u[0],'w',{king:1,c:0x29b6f6});A.bath(1,u[1],'e',{});A.bedroom(C,1,u[2],'w',{king:1,c:0xffb74d});A.bath(1,u[3],'e',{});
 HF.sofa(1,12,-50.6,0,{len:3.4,c:0xd7ccc8});HF.coffee(1,12,-47.6,0,{});HF.plant(1,17,-41,{s:.9});A.bedroom(C,1,u[5],'e',{c:0x81c784});
 A.lights(1,u[6],'flat',{sp:8});A.bedroom(C,1,u[7],'w',{main:1,king:1,art:[0x00838f,0xffffff,0xffb300]});HF.sofa(1,-13,-57.4,0,{len:3,c:0xeeeeee});
 HF.closetRack(1,-2,-69.4,0,{w:6});HF.closetRack(1,-2,-62,1,{w:4});A.bath(1,u[9],'n',{tub:1,lux:1});A.bath(1,u[10],'n',{});
 C.gaming(1,25,-69.4,0,{});HF.sofa(1,25,-61,0,{len:3,c:0x5d4037});
 // out back: the terrace, the infinity pool, loungers, a hot tub, the fire pit
 HV.site(0,-80,0).b(70,.1,18,0xe8dcc8,0,.06,0);HF.pool(-6,-82,26,9,{deck:0xeeeeee});HF.hottub(16,-80,{});
 [-16,-10,-4,2].forEach(q=>HF.lounger(q,-74.5,0,{}));HF.sectional(0,24,-84,3,{len:4,c:0xeeeeee});UMB(-22,-75,0xffffff);UMB(10,-75,0xffffff);
 HV.site(-26,-84,0).cyl(1.2,1.3,.5,0x616161,0,.25,0,12).cyl(.8,.8,.2,0xff7043,0,.55,0,10).col(2.4,2.4,0,0);
 HF.car(-8,-34,1,{c:TC()});HV.site(8,-34,0).b(2.2,1,3.2,0xfafafa,0,.8,0).b(2.3,.08,2.6,0xeeeeee,0,2,0).cyl(.3,.3,.5,0x212121,-1,.3,1.1,8).cyl(.3,.3,.5,0x212121,1,.3,1.1,8).cyl(.3,.3,.5,0x212121,-1,.3,-1.1,8).cyl(.3,.3,.5,0x212121,1,.3,-1.1,8).col(2.2,3.2,0,0);   // a golf cart

 // ---------- three guest villas ----------
 const villa=(ox,oz,nm,c)=>{const vb=HV.bld(nm,ox-10,oz-14,ox+10,oz,0);
  const r=[R_('liv',vb,ox-10,oz-14,ox,oz,TEAK,nm+' living room',{doors:[['s','door',ox-5]],win:'win'}),R_('bed',vb,ox,oz-14,ox+10,oz-5,CPT,nm+' bedroom'),R_('ba',vb,ox,oz-5,ox+10,oz,BATH,nm+' bathroom',{win:'none'})];
  A.storey(0,r,[['liv','bed','door',oz-9.5],['bed','ba','door',ox+5]],{inC:IN,extC:EX,trim:TR,plinth:0x8d8378,door:TEAK,edoor:0x5d4037,win:'win',frame:DK,ww:2.4,gap:1.6});
  HV.roof(vb,ox-10,oz-14,ox+10,oz,ST,'gableX',THATCH,{rise:2.6});
  C.kitchen(0,ox-5,oz-13.4,0,{len:6,c:0xfafafa,top:0x8d6e63});HF.sofa(0,ox-5,oz-6,0,{len:3,c});HF.coffee(0,ox-5,oz-3.6,0,{});HF.plant(0,ox-9,oz-1,{s:.8});
  A.bedroom(C,0,r[1],'n',{c});A.bath(0,r[2],'e',{});HF.hottub(ox+5,oz+4,{});HF.lounger(ox-8,oz+4,0,{});};
 villa(-95,-30,'Guest villa 1',0x4db6ac);villa(95,-70,'Guest villa 2',0xff8a65);villa(95,-30,'Guest villa 3',0x9575cd);

 // ---------- the island club: gym, entertainment center, screening room ----------
 const cb=HV.bld('Island club',-130,34,-94,58,0);
 const cr=[R_('cgym',cb,-130,34,-112,58,0x37474f,'Private gym',{doors:[['n','door',-114]]}),R_('cent',cb,-112,46,-94,58,0x263238,'Entertainment center',{doors:[['e','double',52,3]],win:'glass'}),
  R_('cthr',cb,-112,34,-94,46,0x4a1420,'Screening room',{win:'none'})];
 A.storey(0,cr,[['cgym','cent','door',52],['cent','cthr','door',-103]],{inC:IN,extC:EX,trim:TR,plinth:0x8d8378,door:TEAK,edoor:0x37474f,win:'glass',frame:DK,ww:2.6,gap:1.4});
 HV.roofBox(cb,38,.5,26,0xfafafa,-112,ST+.25,46);HV.roofBox(cb,38.4,.35,26.4,TEAK,-112,ST+.65,46);
 C.gym(0,-114.2,50,3,{room:1});HF.gym(0,-126,44,1,{pro:1});HF.gym(0,-118,44,3,{pro:1});HF.gym(0,-126,52,1,{pro:1});HF.gym(0,-118,53,3,{});
 C.gaming(0,-103,57.4,2,{room:1});HF.poolTable(0,-106,50.5,1);HF.bar(0,-94.6,48.5,3,{w:3});HF.sectional(0,-99,53,1,{len:3.4,c:0x37474f});
 HF.theater(0,-103,40,1,{w:8,d:16,rows:3});A.lights(0,cr[1],'flat',{sp:7});
 x.site(10,4,0xd7ccc8,-89,52,x.G_PATH);x.site(4,48,0xd7ccc8,-86,28,x.G_PATH);

 // ---------- the beach club: an oceanfront restaurant ----------
 const rb=HV.bld('Beach club',90,30,126,50,0);
 const rr=[R_('bdin',rb,90,30,114,50,TEAK,'Beach club restaurant',{doors:[['n','double',102,4]],win:'glass'}),R_('bk',rb,114,38,126,50,0xeceff1,'Beach club kitchen',{win:'none'}),
  R_('bbar',rb,114,30,126,38,0x5d4037,'Beach club bar',{doors:[['e','double',34,3]],win:'glass'})];
 A.storey(0,rr,[['bdin','bk','door',44],['bdin','bbar','open',34,4]],{inC:IN,extC:EX,trim:TR,plinth:0x8d8378,door:TEAK,edoor:0x5d4037,win:'glass',frame:DK,ww:2.6,gap:1.2});
 HV.roof(rb,90,30,126,50,ST,'gableX',THATCH,{rise:3.2});
 [[95,34],[101,34],[107,34],[95,41],[101,41],[107,41],[98,47],[106,47]].forEach(([p,q])=>HF.dining(0,p,q,0,{seats:4,c:TEAK}));
 C.kitchen(0,120,49.4,2,{len:8,c:0xeceff1,top:0x37474f});HF.island(0,120,44,0,{w:5,c:0x546e7a,top:0xfafafa});HF.bar(0,120,30.6,0,{w:8});HF.plant(0,91,49,{s:1});
 NPC(0,118,33,0,{c1:'#ffffff',c2:'#263238',sk:1,hr:0,pc:'#263238'},'Beach club host','"Table on the deck tonight? Sunset\'s at seven."',2.4);
 SIGN('BEACH CLUB',5,1,108,3.3,50.4,0,'#5d4037','#fff8e1');
 HV.site(134,40,0).b(12,.06,22,DECK,0,.07,0);[[131,34],[137,34],[131,42],[137,42],[134,48]].forEach(([p,q])=>{HF.dining(0,p,q,0,{seats:2,c:0xfafafa});UMB(p,q-2.2,0xffffff)});

 // ---------- the helipad ----------
 x.site(22,22,0xd7ccc8,120,-108,x.G_PATH);C.heli(120,-108,0);

 return {spawn:{x:0,z:112,ry:0},leave:[0,118],leaveLab:'⛵ Take the boat',front:[0,-40],liv:[-15,-63],fam:[-10,-60],guest:[-95,-37],dog:[12,-30],cr:[-4,-36.6],pkg:[3,-38.4],bd:[-165,165,-136,152],lv0:0,plv:0}}
HVP.island=island;
})();
