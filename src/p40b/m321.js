// ===== 🏠 HOUSES v2 — plans: Your own tower ($250M) =====
// Tyler's spec (2026-12): "the ultimate GOAT-money property. The player owns an entire skyscraper with their name displayed prominently at
// the top" — "your personal headquarters, not simply a normal apartment inside a tall building".
// A glass skyscraper on its own plaza in the middle of the city, your name in gold letters on all four sides at the top. A private elevator
// runs from the street up through every floor you use; between them the tower is offices you rent out (shell floors). Floors:
//  street level — the reception lobby (your name behind the desk, a doorman, a lounge), your restaurant with its own kitchen, security, restrooms
//  6th floor   — the sports floor: an indoor basketball court, the private gym, the locker room, the trainer's room
//  11th floor  — pool & spa: an indoor pool behind the glass, the spa, a sauna, a steam room, changing rooms, the juice bar
//  16th floor  — entertainment: the home theater, the gaming room, a sports bar, a bowling alley, a karaoke room
//  21st floor  — guest suites: three suites with their own bathrooms, a guest lounge, a guest kitchen
//  26th floor  — the executive floor: your office, the boardroom, the trophy room, reception, your assistant's office
//  31st floor  — the penthouse: foyer, living room, dining room, kitchen, wine bar, powder room; a real staircase up to
//  32nd floor  — the penthouse upstairs: the master suite with its walk-in closet and bathroom, two more bedrooms, a bathroom, a den; stairs up to
//  the roof   — the observation deck, the rooftop pool with a hot tub and loungers, the lounge, the helipad with your helicopter
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX,NPC=(...a)=>window.HVNPC(...a),SIGN=(...a)=>window.HVSIGN(...a);
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
const SHELL=(...a)=>window.HVSHELL(...a);
// the floors you use (storey index) — the lift stops at each
const F_SPORT=5,F_POOL=10,F_ENT=15,F_GST=20,F_EXE=25,F_PH=30,F_PH2=31,F_ROOF=32;

function tower(C){const x=X(),GL=0x7fa7c9,IN=0xf5f5f2,TR=0xeceff1,DK=0x263238,MAR=0xeeeae3,WOOD=0x8d6e63,CPT=0x90a4ae,BATH=0xe3eaee,GOLD=0xd4af37,
  BLK=0x1c1c1c,CRT=0xc8955c,TILE=0xb2ebf2,DECK=0xa1887f;
 x.site(210,180,0x9e9e9e,0,-20);x.street(36,{nb:[[-62,-18,30,40,0xb0bec5,0x37474f],[62,-18,30,40,0xa1887f,0x37474f]]});
 try{x.city(0,-20,96,{k:56,h:60,hv:110})}catch(e){}
 // the plaza: paving, a fountain, planters, flag poles, the canopy over the doors
 x.site(64,30,0xd7ccc8,0,16,x.G_PATH);HF.fountain(-18,16,{s:1.3});HF.fountain(18,16,{s:1.3});
 [-28,-8,8,28].forEach(q=>{HF.tree(q,27,{s:1.1});HF.bush(q,9)});[-12,-8,8,12].forEach(q=>HF.lampPost(q,24));
 [-4,0,4].forEach(q=>HV.site(q,28,0).cyl(.08,.08,9,0xbdbdbd,0,4.5,0,8).b(1.8,1.1,.04,q?0x1565c0:TC(),.9,8.3,0).col(.3,.3,0,0));
 HF.car(-24,32,1,{c:TC()});HF.car(24,32,3,{c:BLK});HF.car(0,8.5,1,{c:BLK});

 const b=HV.bld('Your tower',-24,-40,24,0,F_ROOF);
 const EXT={inC:IN,extC:GL,trim:TR,plinth:0x455a64,door:DK,edoor:DK,win:'glass',frame:DK,ww:2.4,gap:1.2,railC:DK};
 const lift=(n)=>R_('elv',b,-6,-40,6,-32,MAR,n==F_PH?'Penthouse elevator':'Elevator lobby',{win:'none'});
 const hall=(n,nm)=>R_('cor',b,-24,-32,24,-26,n>=F_PH?WOOD:MAR,nm||'Hallway',{win:{w:'glass',e:'glass'}});

 // ---------- street level ----------
 const g=[R_('lby',b,-12,-32,12,0,MAR,'Reception lobby',{doors:[['s','double',0,6]],win:'glass'}),
  R_('rest',b,-24,-24,-12,0,0x5d4037,'Restaurant'),R_('rk',b,-24,-40,-12,-24,0xeceff1,'Restaurant kitchen',{win:'none'}),
  R_('lng',b,12,-18,24,0,0x455a64,'Lobby lounge'),R_('sec',b,12,-32,24,-18,0x37474f,'Security'),R_('wc',b,12,-40,24,-32,BATH,'Restrooms',{win:'none'}),lift(0),
  R_('cc',b,-12,-40,-6,-32,0xd7ccc8,'Coat check',{win:'none'}),R_('mr',b,6,-40,12,-32,MAR,'Mail room',{win:'none'})];
 A.storey(0,g,[['lby','rest','double',-10],['rest','rk','door',-18],['lby','lng','open',-9,6],['lby','sec','door',-25],['lby','elv','open',0,8],['sec','wc','door',18],['lby','cc','door',-9],['lby','mr','door',9]],EXT);
 // (placed after the ground floor exists: furniture pens hang off a floor)
 NPC(0,6,3,0,{c1:'#1b1b1b',c2:'#ffffff',sk:1,hr:0,pc:'#1b1b1b'},'Doorman','"Evening, boss. It\'s your building — every floor."',2.4);
 // reception: a long desk with your name behind it, a big logo wall, sofas, art
 HV.pen(0,0,-22,0).b(10,1.1,1.4,BLK,0,.55,0).b(10.2,.08,1.6,0xfafafa,0,1.14,0).col(10,1.4,0,0);HV.pen(0,0,-31.7,0).b(14,3.4,.12,0x3e2723,0,2.2,0).col(14,.2,0,0);
 SIGN(((window.S&&S.name)||'Your name').toUpperCase(),9,1.1,0,2.6,-31.55,0,'#3e2723','#d4af37');
 NPC(0,0,-24,0,{c1:'#263238',c2:'#ffffff',sk:2,hr:4,pc:'#263238',fem:1},'Receptionist','"Welcome to your tower. The private elevator goes to every floor you use."',2.4);
 HF.sofa(0,-8,-6,1,{len:3.4,c:0xeeeeee});HF.sofa(0,8,-6,3,{len:3.4,c:0xeeeeee});HF.coffee(0,0,-8,0,{});HF.rug(0,0,-8,8,6,0x37474f);HF.pendant(0,0,-12,{drop:.3});
 HF.plant(0,-11,-1,{s:1.2});HF.plant(0,11,-1,{s:1.2});HF.statue(0,-10,-28,{});HF.statue(0,10,-28,{});A.lights(0,g[0],'flat',{sp:7});
 // restaurant: tables, a bar, a chef
 [[-20,-4],[-15,-4],[-20,-11],[-15,-11],[-20,-18]].forEach(([p,q])=>HF.dining(0,p,q,0,{seats:4,c:0x3e2723}));HF.bar(0,-12.6,-18,3,{w:5});HF.pendant(0,-17,-7,{drop:.3});HF.plant(0,-23,-23,{s:.9});
 SIGN('THE '+(((window.S&&S.name)||'').split(/\s+/).pop()||'GOAT').toUpperCase()+' GRILL',5,.8,-18,3.4,-23.7,0,'#1b1b1b','#ffca28');
 C.kitchen(0,-18,-39.4,0,{len:8,c:0xeceff1,top:0x37474f});HF.island(0,-18,-31,0,{w:6,c:0x546e7a,top:0xfafafa});HF.shelf(0,-23.4,-30,1,{w:3});
 NPC(0,-15,-35,Math.PI,{c1:'#fafafa',c2:'#fafafa',sk:4,hr:1,pc:'#212121'},'Head chef','"Kitchen\'s open whenever you are. Steak\'s on the house — it\'s your house."',2.4);
 // coat check, mail room
 HF.closetRack(0,-11.5,-36.5,1,{w:5});HF.closetRack(0,-6.5,-36.5,3,{w:5});HF.closetRack(0,-9,-39.5,0,{w:3});
 [-34.2,-36.9].forEach(q=>HV.pen(0,11.6,q,0).b(.4,2.4,2.5,0xb8943a,0,1.6,0).col(.4,2.5,0,0));HF.shelf(0,8,-39.4,0,{w:3});HF.boxes(0,6.8,-37.6,{k:2});
 // lounge, security, restrooms
 HF.sectional(0,18,-4,2,{len:5,c:0x263238});HF.coffee(0,18,-7,0,{});C.tv(0,23.6,-10,3,{d:3.6});HF.bar(0,13,-14,1,{w:3});HF.plant(0,23,-1,{s:1});
 HF.desk(0,18,-28,0,{w:3.4});C.tv(0,23.6,-24,3,{d:3.4});HF.armchair(0,18,-26,0,{c:0x263238});
 NPC(0,15,-22,Math.PI/2,{c1:'#263238',c2:'#263238',sk:0,hr:2,pc:'#263238'},'Security chief','"Badge readers on every floor. Only you and your guests ride the private car."',2.4);
 A.bath(0,g[5],'s',{});

 // ---------- the sports floor ----------
 const sp=[R_('crt',b,-24,-26,8,0,CRT,'Indoor basketball court'),R_('gym',b,8,-26,24,0,0x37474f,'Private gym'),hall(F_SPORT),
  R_('lk',b,-24,-40,-6,-32,0x546e7a,'Locker room',{win:'none'}),lift(F_SPORT),R_('trn',b,6,-40,24,-32,0xeceff1,"Trainer's room")];
 A.storey(F_SPORT,sp,[['cor','crt','double',-16],['cor','gym','double',16],['crt','gym','open',-13,4],['cor','lk','door',-15],['cor','elv','open',0,8],['cor','trn','door',15]],EXT);
 HF.court(F_SPORT,-8,-13,1,{w:14,d:24});C.trophies(F_SPORT,-23.4,-22,1,2.4);
 C.gym(F_SPORT,10.4,-4,1,{room:1});HF.gym(F_SPORT,12,-10,0,{pro:1});HF.gym(F_SPORT,20,-10,0,{pro:1});HF.gym(F_SPORT,12,-19,1,{pro:1});HF.gym(F_SPORT,20,-20,3,{});
 [-21,-17,-13,-9].forEach(q=>HV.pen(F_SPORT,q,-39.6,0).b(3.4,2.4,.6,0x1565c0,0,1.2,0).col(3.4,.6,0,0));HV.pen(F_SPORT,-15,-35.5,0).b(8,.45,1,WOOD,0,.45,0).col(8,1,0,0);
 HV.pen(F_SPORT,15,-36,0).b(2.2,.8,5,0xfafafa,0,.8,0).b(2.2,.15,1,0xfafafa,0,1.25,-2).col(2.2,5,0,0);HF.shelf(F_SPORT,23.4,-36,3,{w:3});HF.plant(F_SPORT,7,-33,{s:.8});
 NPC(F_SPORT,19,-35,Math.PI/2,{c1:'#2e7d32',c2:'#ffffff',sk:2,hr:1,pc:'#212121'},'Personal trainer','"Legs today. Don\'t give me that look."',2.4);
 A.lights(F_SPORT,sp[0],'flat',{sp:8});A.lights(F_SPORT,sp[2],'flat',{sp:8});

 // ---------- pool & spa ----------
 const pl=[R_('pool',b,-24,-26,12,0,0xe0e0e0,'Indoor pool',{win:'glass'}),R_('spa',b,12,-26,24,-13,0xe0f2f1,'Spa'),R_('sau',b,12,-13,18,0,0xc49a6c,'Sauna'),
  R_('stm',b,18,-13,24,0,BATH,'Steam room'),hall(F_POOL),R_('chg',b,-24,-40,-6,-32,BATH,'Changing rooms',{win:'none'}),lift(F_POOL),R_('jb',b,6,-40,24,-32,0xfff8e1,'Juice bar')];
 A.storey(F_POOL,pl,[['cor','pool','double',-10],['cor','spa','double',18],['spa','sau','door',15],['spa','stm','door',21],['pool','spa','door',-19.5],['cor','chg','door',-15],['cor','elv','open',0,8],['cor','jb','open',15,6]],EXT);
 HF.pool(-6,-13,22,10,{n:F_POOL,deck:0xeeeeee});[-20,-16,-12].forEach(q=>HF.lounger(q,-23,0,{n:F_POOL}));[0,4,8].forEach(q=>HF.lounger(q,-23,0,{n:F_POOL}));HF.plant(F_POOL,-23,-1,{s:1});HF.plant(F_POOL,11,-1,{s:1});
 HF.hottub(18,-20,{n:F_POOL});HF.lounger(14,-15,1,{n:F_POOL});
 HV.pen(F_POOL,15,-6.5,0).b(5.4,.5,1.6,0xa1764b,0,.85,5).b(5.4,.5,1.6,0xa1764b,0,.4,3.6).b(.9,.9,.9,0x424242,-2,.45,-1).col(5.4,3.2,0,4.3).col(1,1,-2,-1);
 HV.pen(F_POOL,21,-6.5,0).b(5.4,.5,1.4,0xeceff1,0,.45,5.2).col(5.4,1.4,0,5.2);
 HV.pen(F_POOL,-15,-39.6,0).b(14,2.2,.6,0xeceff1,0,1.1,0).col(14,.6,0,0);HV.pen(F_POOL,-15,-35.5,0).b(8,.45,1,WOOD,0,.45,0).col(8,1,0,0);
 HF.shelf(F_POOL,-23.4,-35,1,{w:2.4});
 HF.bar(F_POOL,15,-39.4,0,{w:7});HF.dining(F_POOL,10,-35,0,{seats:2,c:0xfafafa});HF.dining(F_POOL,20,-35,0,{seats:2,c:0xfafafa});A.lights(F_POOL,pl[0],'flat',{sp:8});

 // ---------- entertainment ----------
 const en=[R_('thr',b,-24,-26,0,0,0x4a1420,'Home theater',{win:'none'}),R_('gam',b,0,-26,24,-12,0x263238,'Gaming room'),R_('sbar',b,0,-12,24,0,0x4e342e,'Sports bar'),hall(F_ENT),
  R_('bowl',b,-24,-40,-6,-32,0x3e2723,'Bowling alley',{win:'none'}),lift(F_ENT),R_('kar',b,6,-40,24,-32,0x4a148c,'Karaoke room',{win:'none'})];
 A.storey(F_ENT,en,[['cor','thr','double',-12],['cor','gam','double',12],['gam','sbar','open',12,8],['cor','bowl','door',-9],['cor','elv','open',0,8],['cor','kar','door',9]],EXT);
 HF.theater(F_ENT,-12,-13,1,{w:12,d:24,rows:3});
 C.gaming(F_ENT,23.4,-19,3,{room:1});HF.sectional(F_ENT,17,-19,1,{len:5,c:0x37474f});HF.poolTable(F_ENT,4,-17,1);HF.plant(F_ENT,23,-13,{s:.9});
 HF.bar(F_ENT,23.4,-6,3,{w:6});[5,10,15].forEach(q=>HF.dining(F_ENT,q,-5,0,{seats:2,c:0x3e2723}));C.tv(F_ENT,12,-11.6,0,{d:4});
 // a bowling lane: the polished lane, gutters, pins, a ball return
 HV.pen(F_ENT,-15,-36,0).b(16,.06,2.4,0xd7a86e,0,.1,0).b(16,.08,.4,0x424242,0,.11,1.4).b(16,.08,.4,0x424242,0,.11,-1.4).b(.6,.5,2.4,0x212121,-8.3,.25,0).col(.6,2.4,-8.3,0);
 [[0,0],[.35,.3],[.35,-.3],[.7,.6],[.7,0],[.7,-.6]].forEach(([a,c])=>HV.pen(F_ENT,-22.7+a,-36+c,0).cyl(.08,.1,.5,0xfafafa,0,.38,0,8));
 HV.pen(F_ENT,-9,-38.7,0).b(5,.6,.9,0x37474f,0,.3,0).col(5,.9,0,0);HF.sofa(F_ENT,-19,-32.9,2,{len:3,c:0xb71c1c});
 C.tv(F_ENT,23.6,-36,3,{d:3});HF.sectional(F_ENT,12,-37,1,{len:4,c:0x7b1fa2});HV.pen(F_ENT,18,-36,0).b(1.6,.3,1.6,0x212121,0,.15,0).cyl(.03,.03,1.4,0x9e9e9e,0,.85,0,6).col(1.6,1.6,0,0);
 A.lights(F_ENT,en[3],'flat',{sp:8});

 // ---------- guest suites ----------
 const gs=[R_('gs1',b,-24,-26,-12,0,CPT,'Guest suite 1'),R_('gb1',b,-12,-26,-8,0,BATH,'Guest bathroom 1',{win:'none'}),R_('gs2',b,-8,-26,4,0,CPT,'Guest suite 2'),R_('gb2',b,4,-26,8,0,BATH,'Guest bathroom 2',{win:'none'}),
  R_('gs3',b,8,-26,20,0,CPT,'Guest suite 3'),R_('gb3',b,20,-26,24,0,BATH,'Guest bathroom 3',{win:'none'}),hall(F_GST,'Guest hall'),
  R_('glo',b,-24,-40,-6,-32,0x8d6e63,'Guest lounge'),lift(F_GST),R_('gk',b,6,-40,24,-32,0xeceff1,'Guest kitchen')];
 A.storey(F_GST,gs,[['cor','gs1','door',-18],['gs1','gb1','door',-13],['cor','gs2','door',-2],['gs2','gb2','door',-13],['cor','gs3','door',14],['gs3','gb3','door',-13],
  ['cor','glo','open',-15,6],['cor','elv','open',0,8],['cor','gk','open',15,6]],EXT);
 A.bedroom(C,F_GST,gs[0],'w',{king:1,c:0x5c6bc0});A.bath(F_GST,gs[1],'e',{});A.bedroom(C,F_GST,gs[2],'w',{king:1,c:0x26a69a});A.bath(F_GST,gs[3],'e',{});
 // every suite has its own sitting area by the window
 [-18,-2,14].forEach((q,i)=>{HF.rug(F_GST,q,-3.4,6,5,[0x9fa8da,0x80cbc4,0xffcc80][i]);HF.sofa(F_GST,q,-1.4,2,{len:3.4,c:[0x3949ab,0x00897b,0xe65100][i]});HF.coffee(F_GST,q,-3.6,0,{});HF.armchair(F_GST,q-2.6,-4.6,1,{c:0xd7ccc8});HF.plant(F_GST,q+4.6,-1.4,{s:.9})});
 A.bedroom(C,F_GST,gs[4],'w',{king:1,c:0xef6c00});A.bath(F_GST,gs[5],'e',{});
 HF.sectional(F_GST,-15,-36,1,{len:4,c:0x6d4c41});C.tv(F_GST,-23.6,-36,1,{d:3});HF.plant(F_GST,-7,-33,{s:.8});
 C.kitchen(F_GST,15,-39.4,0,{len:8,c:0xfafafa,top:0x37474f});HF.dining(F_GST,15,-35,0,{seats:4,c:WOOD});A.lights(F_GST,gs[6],'flat',{sp:8});

 // ---------- the executive floor ----------
 const ex=[R_('off',b,-24,-26,0,0,0x3e2723,'Executive office'),R_('brd',b,0,-26,24,-12,0x37474f,'Boardroom'),R_('tro',b,0,-12,24,0,0x263238,'Trophy room'),hall(F_EXE,'Executive hall'),
  R_('rcp',b,-24,-40,-6,-32,MAR,'Executive reception'),lift(F_EXE),R_('asst',b,6,-40,24,-32,0x5d4037,"Assistant's office")];
 A.storey(F_EXE,ex,[['cor','off','double',-12],['cor','brd','double',12],['brd','tro','open',12,6],['off','tro','door',-6],['cor','rcp','open',-15,6],['cor','elv','open',0,8],['cor','asst','door',15]],EXT);
 HF.desk(F_EXE,-12,-20,0,{w:4});HF.armchair(F_EXE,-12,-22,0,{c:BLK});HF.armchair(F_EXE,-14,-17.4,2,{c:0x5d4037});HF.armchair(F_EXE,-10,-17.4,2,{c:0x5d4037});
 HF.sectional(F_EXE,-19,-5,2,{len:5,c:BLK});HF.coffee(F_EXE,-19,-8,0,{});HF.bookshelf(F_EXE,-23.6,-18,1,{w:3.4,c:0x3e2723});HF.bookshelf(F_EXE,-23.6,-13,1,{w:3.4,c:0x3e2723});
 HF.bar(F_EXE,-.6,-20,3,{w:4});HF.rug(F_EXE,-12,-12,10,8,0x4e342e);HF.plant(F_EXE,-1,-1,{s:1.1});HF.art(F_EXE,-19,-25.73,0,{w:3,h:2});
 HF.dining(F_EXE,12,-19,0,{seats:12,c:0x212121});C.tv(F_EXE,12,-25.6,0,{d:4.4});HF.plant(F_EXE,23,-13,{s:.9});
 C.trophies(F_EXE,23.4,-6,3,4);C.trophies(F_EXE,12,-.6,2,4);HF.statue(F_EXE,4,-6,{});HF.statue(F_EXE,18,-6,{});
 HV.pen(F_EXE,-15,-36,0).b(5,1.1,1.2,0xfafafa,0,.55,0).col(5,1.2,0,0);HF.sofa(F_EXE,-21,-36,1,{len:3,c:0xeeeeee});HF.plant(F_EXE,-7,-33,{s:.8});
 NPC(F_EXE,-15,-38,0,{c1:'#37474f',c2:'#ffffff',sk:3,hr:4,pc:'#263238',fem:1},'Executive assistant','"Your 3 o\'clock is the brand meeting. I moved your 4 o\'clock to never."',2.4);
 HF.desk(F_EXE,15,-38.6,0,{w:3});HF.armchair(F_EXE,15,-35.4,2,{c:0x3e2723});HF.bookshelf(F_EXE,23.6,-36,3,{w:3,c:0x3e2723});A.lights(F_EXE,ex[3],'flat',{sp:8});

 // ---------- the penthouse, downstairs ----------
 const ph=[R_('pliv',b,-24,-26,4,0,WOOD,'Penthouse living room',{win:'glass'}),R_('pdin',b,4,-26,24,-13,WOOD,'Dining room'),R_('pkit',b,4,-13,24,0,MAR,'Kitchen',{win:'glass'}),
  hall(F_PH,'Penthouse foyer'),R_('pbar',b,-24,-40,-6,-32,0x4e342e,'Wine bar'),lift(F_PH),R_('pow',b,6,-40,12,-32,BATH,'Powder room',{win:'none'}),R_('pst',b,12,-40,24,-32,WOOD,'Stair hall')];
 A.storey(F_PH,ph,[['cor','pliv','open',-10,10],['cor','pdin','open',14,6],['pliv','pdin','open',-19.5,5],['pdin','pkit','open',14,8],['cor','pbar','double',-15],['cor','elv','open',0,8],['cor','pow','door',9],['cor','pst','open',18,6]],EXT);
 HV.stairs(F_PH,14,-39.6,20,-37.2,'+x',WOOD,{rail:GOLD});
 A.lounge(C,F_PH,ph[0],'w',{mainTv:1,sectional:1,len:6,c:0xeeeeee,dist:8,rug:0x9e9e9e,rw:6});HF.piano(F_PH,-2,-22,0);HF.fireplace(F_PH,-10,-25.6,0,{w:3});HF.plant(F_PH,3,-1,{s:1.1});HF.plant(F_PH,-23,-1,{s:1.1});
 HF.dining(F_PH,14,-19.5,0,{seats:10,c:0x212121});HF.chandelier(F_PH,14,-19.5,{s:1});
 C.kitchen(F_PH,23.4,-6.5,3,{len:9,c:0x263238,top:0xfafafa});HF.island(F_PH,15,-6.5,1,{w:6,c:0x263238,top:0xfafafa});HF.pendant(F_PH,15,-4.5,{drop:.3});HF.pendant(F_PH,15,-8.5,{drop:.3});
 [-22,-18,-14,-10].forEach(q=>HF.shelf(F_PH,q,-39.6,0,{w:3,c:0x3e2723}));HF.bar(F_PH,-6.6,-36,3,{w:5});HF.armchair(F_PH,-17,-34,2,{c:0x4e342e});HF.armchair(F_PH,-13,-34,2,{c:0x4e342e});
 A.bath(F_PH,ph[6],'e',{});A.lights(F_PH,ph[0],'flat',{sp:8});A.lights(F_PH,ph[3],'flat',{sp:8});

 // ---------- the penthouse, upstairs ----------
 const p2=[R_('pms',b,-24,-26,-6,0,CPT,'Master suite',{win:'glass'}),R_('pmc',b,-6,-26,0,0,0x8d7b6a,'Walk-in closet',{win:'none'}),R_('pmb',b,0,-26,10,0,BATH,'Master bathroom'),
  R_('pb2',b,10,-26,24,0,CPT,'Bedroom 2',{win:'glass'}),R_('uph',b,-24,-32,24,-26,WOOD,'Upstairs hall',{win:{w:'glass',e:'glass'}}),
  R_('pb3',b,-24,-40,-4,-32,CPT,'Bedroom 3'),R_('pba',b,-4,-40,4,-32,BATH,'Bathroom',{win:'none'}),R_('pden',b,4,-40,12,-32,0x6d4c41,'Den'),R_('ust',b,12,-40,24,-32,WOOD,'Upper stair hall')];
 A.storey(F_PH2,p2,[['uph','pms','double',-15],['pms','pmc','door',-13],['pmc','pmb','door',-13],['uph','pb2','door',17],['uph','pb3','door',-14],['uph','pba','door',0],['uph','pden','open',8,4],['uph','ust','open',18.75,9.5]],EXT);
 HV.stairs(F_PH2,16,-35.8,22,-33.4,'-x',WOOD,{rail:GOLD});
 A.bedroom(C,F_PH2,p2[0],'w',{main:1,king:1,art:[0x263238,0xffffff,0xd4af37]});HF.sofa(F_PH2,-15,-1.4,2,{len:3.4,c:0xeeeeee});
 HF.closetRack(F_PH2,-3,-24,0,{w:4});HF.closetRack(F_PH2,-3,-17,1,{w:4});HF.closetRack(F_PH2,-3,-7,1,{w:4});HF.dresser(F_PH2,-3,-1,2,{w:2});
 A.bath(F_PH2,p2[2],'e',{tub:1,lux:1});A.bedroom(C,F_PH2,p2[3],'e',{king:1,c:0x5c6bc0});A.lights(F_PH2,p2[4],'flat',{sp:8});
 A.bedroom(C,F_PH2,p2[5],'n',{c:0x26a69a});A.bath(F_PH2,p2[6],'n',{});
 C.tv(F_PH2,8,-39.6,0,{d:3});HF.sofa(F_PH2,8,-35,2,{len:3,c:0x8d6e63});

 // ---------- the roof ----------
 const rf=[R_('rbh',b,12,-40,24,-28,WOOD,'Roof stair house',{win:'glass'}),R_('obs',b,-24,-28,24,0,DECK,'Observation deck',{out:1}),R_('rpd',b,-24,-40,12,-28,TILE,'Rooftop pool deck',{out:1})];
 A.storey(F_ROOF,rf,[['rbh','obs','slide',18,3],['rbh','rpd','slide',-34,3],['obs','rpd','none']],{...EXT,railGlass:1});
 HV.roof(b,12,-40,24,-28,(F_ROOF+1)*ST,'flat',DK,{trim:TR});
 HF.pool(-6,-34,20,8,{n:F_ROOF,deck:0xeeeeee});HF.hottub(9,-30.6,{n:F_ROOF});
 C.heli(10,-14,F_ROOF);
 [-20,-14].forEach(q=>HF.lounger(q,-26,0,{n:F_ROOF}));HF.sectional(F_ROOF,-16,-4,2,{len:6,c:0xeeeeee});HF.coffee(F_ROOF,-16,-7,0,{});HF.bar(F_ROOF,-23.4,-14,1,{w:5});
 HF.plant(F_ROOF,-23,-1,{s:1.2});HF.plant(F_ROOF,23,-1,{s:1.2});HF.plant(F_ROOF,-2,-1,{s:1.1});
 [[-22,-24],[22,-24],[-22,-2],[22,-2]].forEach(([p,q])=>HV.pen(F_ROOF,p,q,0).cyl(.15,.15,.9,0x424242,0,.45,0,8).b(.6,.4,.6,0xd4af37,0,1,0).col(.4,.4,0,0));

 // ---------- the tower itself: glass bands between the floors you use, roofs, the crown, your name ----------
 const used=[0,F_SPORT,F_POOL,F_ENT,F_GST,F_EXE,F_PH];
 used.forEach((n,i)=>{const nx=i<used.length-1?used[i+1]:null;if(nx==null)return;const top=(n+1)*ST;HV.roof(b,-24,-40,24,0,top,'flat',0x546e7a,{trim:TR});SHELL(b,-24,-40,24,0,top+.5,nx*ST-.4,GL,0xdfe9f2)});
  // corner fins up the whole height, a crown above the roof, a spire
 const H=(F_ROOF+1)*ST;[[-24.3,.3],[24.3,.3],[-24.3,-40.3],[24.3,-40.3]].forEach(([p,q])=>HV.roofBox(b,.6,H-.2-ST,.6,DK,p,(H+ST)/2,q));
 const GB=F_ROOF*ST-.6;HV.roofBox(b,48,1.2,.4,GOLD,0,GB,.5);HV.roofBox(b,48,1.2,.4,GOLD,0,GB,-40.5);HV.roofBox(b,.4,1.2,40,GOLD,24.5,GB,-20);HV.roofBox(b,.4,1.2,40,GOLD,-24.5,GB,-20);   // a gold band round the top, just under the roof deck
 HV.roofBox(b,6,8,6,DK,18,H+4,-34);HV.roofBox(b,1,22,1,0xbdbdbd,18,H+19,-34);HV.roofBox(b,.5,.5,.5,0xff1744,18,H+30.3,-34);
 // your name in gold on all four sides, just under the roof
 const nm=(((window.S&&S.name)||'').split(/\s+/).pop()||'GOAT').toUpperCase()+' TOWER',sw=Math.min(44,4+nm.length*2.6),sy=(F_PH+.5)*ST;
 SIGN(nm,sw,4,0,(F_ROOF-1)*ST+.6,.5,0,'#111111','#d4af37');SIGN(nm,sw,4,0,(F_ROOF-1)*ST+.6,-40.5,Math.PI,'#111111','#d4af37');
 SIGN(nm,Math.min(36,sw),4,24.5,(F_ROOF-1)*ST+.6,-20,Math.PI/2,'#111111','#d4af37');SIGN(nm,Math.min(36,sw),4,-24.5,(F_ROOF-1)*ST+.6,-20,-Math.PI/2,'#111111','#d4af37');
 // the entrance canopy
 HV.roofBox(b,16,.4,6,DK,0,ST+.6,3);HV.roofBox(b,16.2,.3,6.2,GOLD,0,ST+.95,3);[-7.6,7.6].forEach(q=>HV.site(q,5.6,0).cyl(.2,.2,ST+.4,DK,0,(ST+.4)/2,0,8).col(.4,.4,0,0));

 HV.lift('Private elevator',[{n:0,x:0,z:-39.4,r:0,name:'Street — lobby & restaurant'},{n:F_SPORT,x:0,z:-39.4,r:0,name:'6 — basketball & gym'},
  {n:F_POOL,x:0,z:-39.4,r:0,name:'11 — pool & spa'},{n:F_ENT,x:0,z:-39.4,r:0,name:'16 — theater, gaming & bowling'},{n:F_GST,x:0,z:-39.4,r:0,name:'21 — guest suites'},
  {n:F_EXE,x:0,z:-39.4,r:0,name:'26 — your office'},{n:F_PH,x:0,z:-39.4,r:0,name:'31 — the penthouse'}]);
 return {spawn:{x:0,z:12,ry:0},leave:[0,17],front:[0,0],liv:[-12,-12],fam:[-14,-8],guest:[14,-20],dog:[-18,-4],cr:[-8,-29],pkg:[4,-29.4],bd:[-100,100,-108,64],lv0:0,plv:F_PH}}
HVP.tower=tower;
})();
