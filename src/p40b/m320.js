// ===== 🏠 HOUSES v2 — plans: Mega-mansion estate ($30M) =====
// Tyler's spec (2026-12): "a celebrity billionaire's private estate", noticeably more than the $9M mansion, not the mansion copied.
// A walled estate reached by a private road through a guarded gate. FOUR floors in the main house plus four outbuildings:
//  ground — a two-storey grand foyer with a chandelier and twin staircases; west: formal living room, formal dining room, a professional
//   kitchen with a pantry, a powder room and the spa (sauna, steam shower, hot tub); centre: a two-storey INDOOR POOL hall; east: the
//   family living room, the family dining room, a two-storey INDOOR BASKETBALL COURT, laundry and the security office.
//  floor 2 — the gallery over the foyer and over the pool and the court; west: the home theater and the private office, the massive gym,
//   the executive study; east: the gaming room, the entertainment lounge with a bar, the library.
//  floor 3 — two master suites (each a bedroom, a walk-in closet and a bathroom), four guest suites with their own bathrooms, bedrooms 5
//   and 6 with bathrooms, an upstairs family lounge.
//  floor 4 — the sky lounge, bedrooms 7 and 8, a bathroom, the wine & cigar room.
//  outside — the private road, perimeter walls, the gate with your initials and a guard booth, sculptures along the drive, a grand fountain,
//   formal gardens with more fountains, the terrace and the outdoor pool, a tennis court, the helipad, a detached GUEST HOUSE and a separate
//   CAR GALLERY garage holding eight cars.
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX,NPC=(...a)=>window.HVNPC(...a),SIGN=(...a)=>window.HVSIGN(...a);
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
const WING=(b,x0,z0,x1,z1,y,rise,c,clip)=>{clip=clip||{};const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,K_=9;
 HV.roofBox(b,w-.1,.06,d-.1,0xf3ece0,cx,y-.06,cz);
 for(let i=0;i<K_;i++){const f=i/K_;let a0=x0-.4,a1=x1+.4;const dd=d*(1-f)+.8,c0=cz-dd/2,c1=cz+dd/2;
  if(clip.x0!=null)a0=Math.max(a0,clip.x0);if(clip.x1!=null)a1=Math.min(a1,clip.x1);
  HV.roofBox(b,a1-a0,rise/K_,c1-c0,c,(a0+a1)/2,y+.02+rise*(i+.5)/K_,cz)}};
const COL=(x,z,h,c,y0)=>{y0=y0||0;h-=y0;return HV.site(x,z,0).cyl(.6,.66,h,c,0,y0+h/2,0,12).b(1.6,.35,1.6,c,0,y0+.18,0).b(1.5,.35,1.5,c,0,y0+h-.17,0).col(1.4,1.4,0,0)};

function estate(C){const x=X(),STONE=0xefe6d6,IN=0xf7f3ea,TR=0xffffff,SL=0x37474f,MARB=0xf3efe8,OAK=0xa47148,DKW=0x3e2723,CPT=0xc8bba8,BATH=0xe9eef0,
  GOLD=0xd4af37,TER=0xd8cfc0,NAVY=0x1a237e,BURG=0x6d1b2b,ASPH=0x616161,WALLC=0xd7ccc8,TILE=0x80deea;
 x.site(420,300,0x4a7a34,0,10);x.street(150,{});
 // ---------- the private road, the gate, the walls ----------
 x.site(10,108,ASPH,0,96,x.G_ROAD);                                   // private road from the gate to the forecourt
 x.site(70,20,0xd7ccc8,0,18,x.G_PATH);x.site(5,8,0xece5d8,0,4.2,x.G_WALK);   // the forecourt and the front steps
 window.HVGATE(0,142,12,WALLC);
 const ini=((window.S&&S.name)||'').split(/\s+/).filter(Boolean).map(w=>w[0]).join('').toUpperCase().slice(0,3)||'FM';
 SIGN(ini,3.6,1.6,0,5,142,0,'#1b1b1b','#d4af37');
 HF.fence(-200,142.6,-6.5,142.6,{h:3.4,c:WALLC});HF.fence(6.5,142.6,200,142.6,{h:3.4,c:WALLC});
 HF.fence(-200,-138,200,-138,{h:3.4,c:WALLC});HF.fence(-200,-138,-200,142.6,{h:3.4,c:WALLC});HF.fence(200,-138,200,142.6,{h:3.4,c:WALLC});
 // the guard booth inside the gate
 HV.site(10.5,134,0).b(3.4,2.7,3.4,0xf5f5f5,0,1.35,0).b(3.8,.3,3.8,SL,0,2.85,0).b(3.42,1,.05,0x90caf9,0,1.6,1.72).col(3.4,3.4,0,0);
 // sculptures and lamps along the drive, trees beside it
 for(let q=56;q<=134;q+=13){HF.tree(-15,q,{s:1.3});HF.tree(15,q,{s:1.3})}
 // the grand fountain in the forecourt, the circle round it
 x.site(26,26,0xd7ccc8,0,40,x.G_WALK);HF.fountain(0,40,{s:1.7});
 // formal gardens either side of the drive: hedged parterres, fountains, flower beds
 [[-58,64],[58,64]].forEach(([p,q])=>{HF.hedge(p-24,q-18,p+24,q-18,{h:1.2});HF.hedge(p-24,q+18,p+24,q+18,{h:1.2});HF.hedge(p-24,q-18,p-24,q+18,{h:1.2});HF.hedge(p+24,q-18,p+24,q+18,{h:1.2});
  HF.fountain(p,q,{s:1});[[-12,-9],[12,-9],[-12,9],[12,9]].forEach(([a,c])=>{x.site(9,5,0xe57373,p+a,q+c,x.G_PATH);HF.bush(p+a-2.6,q+c);HF.bush(p+a+2.6,q+c)})});
 [[-110,40],[110,40],[-140,90],[140,90],[-90,110],[90,110],[-160,0],[160,0],[-170,-80],[170,-80]].forEach(([p,q])=>HF.tree(p,q,{s:1.6}));
 HF.car(-16,20,1,{c:TC()});HF.car(16,20,3,{c:0x212121});HF.car(24,24,3,{c:0xb71c1c});

 // ================= the main house =================
 const b=HV.bld('Your estate',-60,-36,60,0,1);
 const EXT={inC:IN,extC:STONE,trim:TR,plinth:0x8d8378,door:DKW,edoor:0x2b1d14,win:'win',frame:TR,ww:2.4,gap:2,railC:GOLD};
 // ---------- ground floor ----------
 const g=[R_('fliv',b,-60,-14,-38,0,MARB,'Formal living room'),R_('fdin',b,-38,-14,-16,0,OAK,'Formal dining room'),
  R_('foy',b,-16,-14,16,0,MARB,'Grand foyer',{doors:[['s','double',0,5]],win:'glass'}),R_('fam',b,16,-14,38,0,OAK,'Family living room'),R_('bdin',b,38,-14,60,0,OAK,'Family dining room'),
  R_('wh',b,-60,-19,-16,-14,MARB,'West hall',{win:{w:'win'}}),R_('ch',b,-16,-19,16,-14,MARB,'Centre hall'),R_('eh',b,16,-19,60,-14,MARB,'East hall',{win:{e:'win'}}),
  R_('kit',b,-60,-36,-38,-19,MARB,'Professional kitchen',{doors:[['n','slide',-49,3.4]]}),R_('pty',b,-38,-36,-32,-28,0xd7ccc8,'Pantry',{win:'none'}),R_('pow',b,-38,-28,-32,-19,BATH,'Powder room',{win:'none'}),
  R_('sau',b,-32,-36,-24,-28,0xc49a6c,'Sauna',{win:'none'}),R_('shw',b,-24,-36,-16,-28,BATH,'Steam shower',{win:'none'}),R_('spa',b,-32,-28,-16,-19,0xe0f2f1,'Spa',{win:'none'}),
  R_('ipl',b,-16,-36,16,-19,0xe0e0e0,'Indoor pool',{doors:[['n','slide',0,4]],win:'glass'}),R_('bb',b,16,-36,44,-19,0xc8955c,'Indoor basketball court'),
  R_('lnd',b,44,-36,60,-28,0xeceff1,'Laundry'),R_('sec',b,44,-28,60,-19,0x455a64,'Security office')];
 A.storey(0,g,[['foy','ch','open',0,10],['fdin','foy','double',-7],['foy','fam','double',-7],['fliv','fdin','double',-7],['fam','bdin','open',-7,5],
  ['wh','ch','open',-16.5,4.6],['ch','eh','open',-16.5,4.6],['wh','fliv','door',-49],['wh','fdin','open',-27,4],['eh','fam','open',27,4],['eh','bdin','door',49],
  ['wh','kit','double',-49],['wh','pow','door',-35],['wh','spa','double',-24],['kit','pty','door',-32],['spa','sau','door',-28],['spa','shw','door',-20],
  ['ch','ipl','open',0,6],['spa','ipl','door',-23.5],['eh','bb','double',30],['eh','sec','door',52],['sec','lnd','door',47]],EXT);
 // (placed after the ground floor exists: furniture pens hang off a floor)
 NPC(0,10.5,129.5,Math.PI,{c1:'#263238',c2:'#263238',sk:2,hr:0,pc:'#263238'},'Estate security','"Gate\'s yours, boss. Nobody gets past this booth without your say-so."',2.4);
 [128,108,88,68].forEach(q=>{HF.statue(0,-9,q,{});HF.statue(0,9,q,{});HF.lampPost(-6.5,q-10);HF.lampPost(6.5,q-10)});
 // twin grand staircases in the foyer up to the gallery
 HV.stairs(0,-14,-13.8,-11.6,-7.8,'-z',MARB,{rail:GOLD});HV.stairs(0,11.6,-13.8,14,-7.8,'-z',MARB,{rail:GOLD});
 // ---------- second floor ----------
 const u=[R_('thr',b,-60,-14,-34,0,BURG,'Home theater',{win:'none'}),R_('off',b,-34,-14,-16,0,0x5d4037,'Private office'),R_('vf',b,-16,-14,16,0,0,'',{void:1}),
  R_('gam',b,16,-14,36,0,0x263238,'Gaming room'),R_('ent',b,36,-14,60,0,0x4e342e,'Entertainment lounge'),
  R_('uwh',b,-60,-19,-16,-14,OAK,'Upstairs west hall',{win:{w:'win'}}),R_('gal',b,-16,-19,16,-14,OAK,'Gallery'),R_('ueh',b,16,-19,60,-14,OAK,'Upstairs east hall',{win:{e:'win'}}),
  R_('gym',b,-60,-36,-32,-19,0x37474f,'Private gym'),R_('stu',b,-32,-36,-16,-19,0x5d4037,'Executive study'),R_('vp',b,-16,-36,16,-19,0,'',{void:1}),R_('vb',b,16,-36,44,-19,0,'',{void:1}),
  R_('lib',b,44,-36,60,-19,OAK,'Library')];
 A.storey(1,u,[['vf','gal','open',-12.8,2.4],['vf','gal','open',12.8,2.4],['vf','off','wall'],['vf','gam','wall'],['vp','stu','wall'],['vp','vb','wall'],['vb','lib','wall'],
  ['gal','uwh','open',-16.5,4.6],['gal','ueh','open',-16.5,4.6],['uwh','thr','double',-47],['uwh','off','door',-25],['ueh','gam','door',26],['ueh','ent','open',48,5],
  ['uwh','gym','double',-46],['uwh','stu','door',-24],['ueh','lib','door',52]],EXT);
 HV.stairs(1,-8,-18.6,-2,-16.2,'+x',OAK,{rail:GOLD});
 // ---------- third floor ----------
 const t=[R_('ms1',b,-60,-14,-38,0,CPT,'Master suite'),R_('mc1',b,-38,-14,-30,0,0x8d7b6a,'Walk-in closet',{win:'none'}),R_('mb1',b,-30,-14,-16,0,BATH,'Master bathroom'),
  R_('lng',b,-16,-14,16,0,0x8d6e63,'Upstairs family lounge'),
  R_('mb2',b,16,-14,30,0,BATH,'Second master bathroom'),R_('mc2',b,30,-14,38,0,0x8d7b6a,'Second walk-in closet',{win:'none'}),R_('ms2',b,38,-14,60,0,CPT,'Second master suite'),
  R_('h3w',b,-60,-19,-16,-14,OAK,'West suites hall',{win:{w:'win'}}),R_('h3c',b,-16,-19,16,-14,OAK,'Suites landing'),R_('h3e',b,16,-19,60,-14,OAK,'East suites hall',{win:{e:'win'}}),
  R_('gs1',b,-60,-36,-44,-19,CPT,'Guest suite 1'),R_('gb1',b,-44,-36,-40,-19,BATH,'Guest bathroom 1',{win:'none'}),R_('gs2',b,-40,-36,-24,-19,CPT,'Guest suite 2'),R_('gb2',b,-24,-36,-20,-19,BATH,'Guest bathroom 2',{win:'none'}),
  R_('b5',b,-20,-36,-4,-19,CPT,'Bedroom 5'),R_('ba5',b,-4,-36,0,-19,BATH,'Bathroom 5',{win:'none'}),R_('b6',b,0,-36,16,-19,CPT,'Bedroom 6'),R_('ba6',b,16,-36,20,-19,BATH,'Bathroom 6',{win:'none'}),
  R_('gs3',b,20,-36,36,-19,CPT,'Guest suite 3'),R_('gb3',b,36,-36,40,-19,BATH,'Guest bathroom 3',{win:'none'}),R_('gs4',b,40,-36,56,-19,CPT,'Guest suite 4'),R_('gb4',b,56,-36,60,-19,BATH,'Guest bathroom 4',{win:'none'})];
 A.storey(2,t,[['h3c','h3w','open',-16.5,4.6],['h3c','h3e','open',-16.5,4.6],['h3w','ms1','double',-49],['ms1','mc1','open',-7,3],['mc1','mb1','door',-7],['h3c','lng','open',0,8],
  ['h3e','ms2','double',49],['ms2','mc2','open',-7,3],['mc2','mb2','door',-7],
  ['h3w','gs1','door',-52],['gs1','gb1','door',-27.5],['h3w','gs2','door',-32],['gs2','gb2','door',-27.5],['h3c','b5','door',-12],['b5','ba5','door',-27.5],['h3c','b6','door',12],['b6','ba6','door',-27.5],
  ['h3e','gs3','door',28],['gs3','gb3','door',-27.5],['h3e','gs4','door',48],['gs4','gb4','door',-27.5]],EXT);
 HV.stairs(2,2,-18.6,8,-16.2,'+x',OAK,{rail:GOLD});
 // ---------- fourth floor (the centre block) ----------
 const f=[R_('sky',b,-24,-14,8,0,0x37474f,'Sky lounge',{win:'glass'}),R_('b7',b,8,-14,24,0,CPT,'Bedroom 7'),R_('h4',b,-24,-19,24,-14,OAK,'Top-floor hall',{win:{w:'win',e:'win'}}),
  R_('b8',b,-24,-36,-6,-19,CPT,'Bedroom 8'),R_('ba8',b,-6,-36,-2,-19,BATH,'Bathroom 8',{win:'none'}),R_('wine',b,-2,-36,24,-19,0x4e342e,'Wine & cigar room')];
 A.storey(3,f,[['h4','sky','open',-8,6],['h4','b7','door',16],['h4','b8','door',-15],['b8','ba8','door',-27.5],['h4','wine','double',11]],EXT);
 // roofs: slate over the wings (above the third floor) and over the centre block (above the fourth); a balustrade on the wing roofs
 WING(b,-60,-36,-24,0,3*ST,3.4,SL,{x1:-24.3});WING(b,24,-36,60,0,3*ST,3.4,SL,{x0:24.3});
 HV.roof(b,-24,-36,24,0,4*ST,'gableX',SL,{rise:3.8});
 // the portico: six columns two storeys tall, a deep canopy, lanterns
 [-14,-9,-4,4,9,14].forEach(q=>COL(q,5,2*ST-.2,0xf5f1e8,.2));HV.roofBox(b,33,.6,7,0xf5f1e8,0,2*ST,3);HV.roofBox(b,33.6,.3,7.4,SL,0,2*ST+.45,3);
 HV.site(0,3.2,0).b(33,.2,5.4,0xe0d8cb,0,.1,0);
 [-40,-34,-28,-22,22,28,34,40,46,52].forEach(q=>HF.bush(q,1.9));

 // ---------- ground floor rooms ----------
 // grand foyer: a big chandelier hung from the third-floor ceiling, marble, statues, a round table with flowers, art
 HF.chandelier(1,0,-7,{s:1.8});HF.rug(0,0,-7,8,9,0x7b1f2e);HF.statue(0,-7,-2.4,{});HF.statue(0,7,-2.4,{});
 HV.pen(0,0,-6,0).cyl(1.3,1.3,.12,0x3e2723,0,1.5,0,16).cyl(.25,.35,1.45,0x3e2723,0,.73,0,10).cyl(.5,.4,.6,0xf5f5f5,0,1.86,0,10).b(.9,.6,.9,0xe91e63,0,2.4,0).col(2.6,2.6,0,0);
 HF.art(0,-15.73,-3,1,{w:2.6,h:2});HF.art(0,15.73,-3,3,{w:2.6,h:2});HF.plant(0,-15,-1,{s:1.2});HF.plant(0,15,-1,{s:1.2});
 // formal living room
 HF.sofa(0,-49,-1.4,2,{len:5,c:0xf5f0e6});HF.armchair(0,-54,-7,1,{c:0xd7ccc8});HF.armchair(0,-44,-7,3,{c:0xd7ccc8});HF.coffee(0,-49,-6.4,0,{});HF.rug(0,-49,-6,9,7,0xbcaaa4);
 HF.piano(0,-57,-11,1);HF.fireplace(0,-49,-13.3,0,{w:3.4});HF.art(0,-59.73,-7,1,{w:3,h:2});HF.plant(0,-39,-1,{s:1.1});A.lights(0,g[0],'flat',{sp:7});
 // formal dining room
 HF.dining(0,-27,-7,1,{seats:14,c:0x3e2723});HF.chandelier(0,-27,-7,{s:1.2});HF.art(0,-34,-13.73,0,{w:3,h:2});HF.dresser(0,-36.6,-12.4,1,{w:2.4,c:DKW});HF.plant(0,-17,-1,{s:1});
 // family living room
 C.tv(0,16.4,-7,1,{d:4});HF.sectional(0,24,-7,3,{len:6,c:0x8d6e63});HF.coffee(0,20.6,-7,1,{});HF.rug(0,21,-7,6,7,0x795548);HF.armchair(0,30,-2,2,{c:0x6d4c41});HF.bookshelf(0,30,-13.6,0,{w:3});HF.plant(0,37,-1,{s:1.1});
 // family dining room
 HF.dining(0,49,-7,0,{seats:8,c:OAK});HF.pendant(0,49,-5.5,{drop:.3});HF.pendant(0,49,-8.5,{drop:.3});HF.dresser(0,59.4,-7,3,{w:2.4});HF.plant(0,39,-13,{s:1});A.lights(0,g[4],'flat',{sp:7});
 // halls
 A.lights(0,g[5],'flat',{sp:8});A.lights(0,g[6],'flat',{sp:8});A.lights(0,g[7],'flat',{sp:8});
 [-54,-42,-30].forEach(q=>HF.art(0,q,-18.73,2,{w:2.2,h:1.4}));[36,46].forEach(q=>HF.art(0,q,-18.73,2,{w:2.2,h:1.4}));HF.plant(0,-59,-18,{s:.9});HF.plant(0,59,-18,{s:.9});
 // professional kitchen: two long runs, two islands, a chef's table
 C.kitchen(0,-49,-35.4,0,{len:16,c:0xeceff1,top:0x37474f});C.kitchen(0,-59.4,-27,1,{len:10,c:0xeceff1,top:0x37474f});
 HF.island(0,-50,-29.6,0,{w:7,c:0x37474f,top:0xfafafa});HF.island(0,-45,-23.4,0,{w:5,c:0x37474f,top:0xfafafa});HF.pendant(0,-52,-29.6,{drop:.3});HF.pendant(0,-48,-29.6,{drop:.3});
A.lights(0,g[8],'flat',{sp:7});
 NPC(0,-55,-31.5,0,{c1:'#fafafa',c2:'#fafafa',sk:3,hr:1,pc:'#212121'},'Private chef','"Tasting menu tonight. You pick the protein, I do the rest."',2.4);
 HF.shelf(0,-32.6,-32,3,{w:3});HF.shelf(0,-35,-35.6,0,{w:2.4});A.bath(0,g[10],'e',{});
 // the spa: a sauna with cedar benches and a stove, a steam shower, a hot tub and loungers
 HV.pen(0,-28,-32,0).b(7.6,.5,1.6,0xa1764b,0,.85,-3).b(7.6,.5,1.6,0xa1764b,0,.4,-1.6).b(.9,.9,.9,0x424242,-3,.45,2.6).b(.7,.25,.7,0x9e9e9e,-3,1,2.6).col(7.6,3.2,0,-2.3).col(1,1,-3,2.6);
 A.bath(0,g[12],'w',{});HF.hottub(-24,-23.6,{n:0});HF.lounger(-30,-21.4,1,{});HF.plant(0,-17,-20,{s:.9});HF.plant(0,-31,-27,{s:.8});
 // the indoor pool: under a two-storey glass hall
 HF.pool(0,-28,20,9,{n:0,built:1,deck:0xeeeeee});[-12,-12].forEach((q,i)=>HF.lounger(-13.6,-24+i*4,1,{}));HF.lounger(13.6,-24,3,{});HF.lounger(13.6,-30,3,{});HF.plant(0,-15,-35,{s:1.1});HF.plant(0,15,-35,{s:1.1});
 // the indoor basketball court
 HF.court(0,30,-27.5,1,{w:14,d:24});
 // laundry, security office
 HF.washer(0,46,-35.4,0);HF.washer(0,48.4,-35.4,0);HF.shelf(0,59.4,-32,3,{w:3});HF.boxes(0,57,-35,{});
 HF.desk(0,54,-26.6,0,{w:3});C.tv(0,59.6,-23.5,3,{d:3});
 NPC(0,49,-23,Math.PI,{c1:'#263238',c2:'#263238',sk:0,hr:2,pc:'#263238'},'Head of security','"Cameras on every gate and every hallway. You\'re safe here."',2.4);
 NPC(0,6,-10,-Math.PI/2,{c1:'#1b1b1b',c2:'#ffffff',sk:1,hr:0,pc:'#1b1b1b'},'Butler','"Welcome home. The pool is heated, the court is swept and the helicopter is fuelled."',2.4);

 // ---------- second floor rooms ----------
 HF.theater(1,-47,-7,1,{w:10,d:22,rows:3});
 HF.desk(1,-25,-11.6,0,{w:3.2});HF.bookshelf(1,-33.6,-7,1,{w:3,c:0x3e2723});HF.sofa(1,-25,-1.4,2,{len:3.4,c:0x3e2723});C.trophies(1,-16.6,-7,3,2.4);HF.rug(1,-25,-6,6,5,NAVY);
 C.gaming(1,24,-.6,2,{room:1});HF.poolTable(1,29,-8,1);HF.plant(1,35,-1,{s:.9});
 HF.bar(1,59.4,-7,3,{w:6});HF.sectional(1,46,-4,2,{len:6,c:0x3e2723});HF.coffee(1,46,-7,0,{});C.tv(1,46,-13.6,0,{d:4});HF.poolTable(1,41,-10,1);HF.plant(1,37,-1,{s:.9});
 A.lights(1,u[5],'flat',{sp:8});A.lights(1,u[6],'flat',{sp:8});A.lights(1,u[7],'flat',{sp:8});HF.art(1,-38,-18.73,2,{w:2.2,h:1.4});HF.art(1,30,-14.27,0,{w:2.2,h:1.4});
 // the massive private gym
 C.gym(1,-34.4,-27.5,3,{room:1});HF.gym(1,-56,-26,1,{pro:1});HF.gym(1,-48,-24,0,{pro:1});HF.gym(1,-44,-31,0,{});HF.gym(1,-40,-23,0,{pro:1});
 // executive study
 HF.desk(1,-24,-33.6,0,{w:3});HF.bookshelf(1,-31.6,-30,1,{w:3,c:0x3e2723});HF.bookshelf(1,-31.6,-25,1,{w:3,c:0x3e2723});HF.fireplace(1,-17,-27.5,3,{w:2.6});HF.rug(1,-24,-27,6,5,0x6d4c41);
 // library
 [-34,-30,-26,-22].forEach(q=>HF.bookshelf(1,59.6,q,3,{w:3.2,c:0x3e2723}));[47,51,55].forEach(q=>HF.bookshelf(1,q,-35.6,0,{w:3.2,c:0x3e2723}));
 HF.armchair(1,48,-26,1,{c:0x5d4037});HF.armchair(1,53,-26,3,{c:0x5d4037});HF.coffee(1,50.5,-26,0,{});HF.rug(1,50.5,-26.5,7,5,0x6d4c41);

 // ---------- third floor rooms ----------
 A.bedroom(C,2,t[0],'w',{main:1,king:1,art:[0x8d6e63,0xffffff,0x263238]});HF.sofa(2,-44,-1.4,2,{len:3.4,c:0xbcaaa4});C.trophies(2,-38.4,-10,3,2.4);
 HF.closetRack(2,-34,-13.4,0,{w:6});HF.closetRack(2,-34,-.6,2,{w:6});A.bath(2,t[2],'e',{tub:1,lux:1});
 A.lounge(C,2,t[3],'n',{});
 A.bath(2,t[4],'w',{tub:1,lux:1});HF.closetRack(2,34,-13.4,0,{w:6});HF.closetRack(2,34,-.6,2,{w:6});A.bedroom(C,2,t[6],'e',{main:1,king:1,c:0x5c6bc0});HF.sofa(2,49,-1.4,2,{len:3.4,c:0xd7ccc8});
 A.lights(2,t[7],'flat',{sp:8});A.lights(2,t[8],'flat',{sp:8});A.lights(2,t[9],'flat',{sp:8});HF.art(2,-38,-18.73,2,{w:2,h:1.4});HF.art(2,38,-18.73,2,{w:2,h:1.4});
 // the guest suites are suites: a sitting corner on the west side
 [10,12,14,16,18,20].forEach((k,i)=>{const r=t[k],q=r.x0;HF.rug(2,q+2.6,-25.5,4.4,5,[0xa5d6a7,0xffe0b2,0xb2dfdb,0xffcdd2,0xd7ccc8,0xd1c4e9][i]);HF.sofa(2,q+1,-25.5,1,{len:3,c:[0x2e7d32,0xef6c00,0x00897b,0xc62828,0x5d4037,0x5e35b1][i]});HF.coffee(2,q+2.9,-25.5,1,{w:1.8});HF.plant(2,q+1,-28.4,{s:.8})});
 A.bedroom(C,2,t[10],'n',{king:1,c:0x43a047});A.bath(2,t[11],'e',{});A.bedroom(C,2,t[12],'n',{king:1,c:0xffb74d});A.bath(2,t[13],'e',{});
 A.bedroom(C,2,t[14],'n',{c:0x26a69a});A.bath(2,t[15],'e',{});A.bedroom(C,2,t[16],'n',{c:0xef5350});A.bath(2,t[17],'e',{});
 A.bedroom(C,2,t[18],'n',{king:1,c:0x795548});A.bath(2,t[19],'e',{});A.bedroom(C,2,t[20],'n',{king:1,c:0x7e57c2});A.bath(2,t[21],'e',{});
 // ---------- fourth floor rooms ----------
 HF.sectional(3,-16,-4,2,{len:6,c:0xeeeeee});HF.coffee(3,-16,-7,0,{});HF.bar(3,-23.4,-7,1,{w:5});HF.rug(3,-14,-7,8,6,0x455a64);HF.plant(3,7,-1,{s:1});HF.plant(3,-23,-1,{s:1});A.lights(3,f[0],'flat',{sp:7});
 A.bedroom(C,3,f[1],'e',{king:1,c:0x8d6e63});A.lights(3,f[2],'flat',{sp:8});
 A.bedroom(C,3,f[3],'n',{king:1,c:0x5c6bc0});A.bath(3,f[4],'e',{});
 [0,4,8,12,16].forEach(q=>HF.shelf(3,q,-35.6,0,{w:3,c:0x3e2723}));HF.armchair(3,6,-26,1,{c:0x4e342e});HF.armchair(3,12,-26,3,{c:0x4e342e});HF.coffee(3,9,-26,0,{});HF.rug(3,9,-26.5,7,5,0x3e2723);HF.bar(3,23.4,-27.5,3,{w:4});

 // ---------- out back: the terrace, the outdoor pool, the outdoor dining ----------
 HV.site(0,-42,0).b(100,.1,12,TER,0,.05,0);HF.pool(0,-64,32,13,{built:1});[-12,-8,-4,0,4,8,12].forEach(q=>HF.lounger(q,-74,0));HF.hottub(24,-62,{});HF.hottub(-24,-62,{});
 HF.sectional(0,-30,-42,0,{len:6,c:0xeeeeee});HF.coffee(0,-30,-39.6,0,{});HF.dining(0,26,-41.6,1,{seats:10,c:0x3e2723});HF.grill(40,-40,2);HF.patio(-44,-42);
 HV.site(-40,-64,0).b(6,.1,6,0xd7ccc8,0,.05,0).b(.2,4.2,.2,0xffffff,-2.8,2.1,-2.8).b(.2,4.2,.2,0xffffff,2.8,2.1,-2.8).b(.2,4.2,.2,0xffffff,-2.8,2.1,2.8).b(.2,4.2,.2,0xffffff,2.8,2.1,2.8).b(6.4,.25,6.4,0xf5f5f5,0,4.3,0);   // a cabana
 HF.hedge(-90,-90,90,-90,{h:2.2});[[-56,-60],[56,-60],[-70,-44],[70,-44]].forEach(([p,q])=>HF.tree(p,q,{s:1.4}));HF.statue(0,-50,-84,{});HF.statue(0,50,-84,{});HF.fountain(0,-110,{s:1.3});
 C.dogPark(-150,-118,-128,-96);
 // the tennis court (west, behind the car gallery)
 HV.site(-110,-80,0).b(22,.06,40,0x2e7d32,0,.03,0).b(11,.03,24,0x1976d2,0,.07,0)
  .b(.12,.02,24,0xffffff,-5.5,.09,0).b(.12,.02,24,0xffffff,5.5,.09,0).b(11,.02,.12,0xffffff,0,.09,-12).b(11,.02,.12,0xffffff,0,.09,12)
  .b(.12,.02,24,0xffffff,-4.1,.09,0).b(.12,.02,24,0xffffff,4.1,.09,0).b(8.2,.02,.12,0xffffff,0,.09,-6.4).b(8.2,.02,.12,0xffffff,0,.09,6.4).b(.12,.02,12.8,0xffffff,0,.09,0)
  .b(12.4,1,.08,0xf5f5f5,0,.5,0).b(.15,1.1,.15,0x424242,-6.2,.55,0).b(.15,1.1,.15,0x424242,6.2,.55,0).col(12.6,.4,0,0);
 HF.fence(-121,-100,-99,-100,{h:3,c:0x1b5e20});HF.fence(-121,-60,-99,-60,{h:3,c:0x1b5e20});
 // the helipad (east)
 x.site(6,60,0xd7ccc8,92,-60,x.G_PATH);C.heli(120,-90,0);

 // ---------- the car gallery (a separate garage for eight cars) ----------
 x.site(45,6,ASPH,-57.5,9,x.G_ROAD);x.site(8,16,ASPH,-100,1,x.G_ROAD);
 const gb=HV.bld('Car gallery',-120,-34,-80,-8,0);
 const gr=[R_('cg',gb,-120,-34,-80,-8,0x9e9e9e,'Car gallery',{doors:[['s','double',-100,8]],win:'glass'})];
 A.storey(0,gr,[],{inC:IN,extC:STONE,trim:TR,plinth:0x8d8378,door:DKW,edoor:0x37474f,win:'glass',frame:TR,ww:2.4,gap:2});
 HV.roof(gb,-120,-34,-80,-8,ST,'gableX',SL,{rise:2.4});
 const CC=[TC(),0x212121,0xb71c1c,0xfafafa,0xffc107,0x1565c0,0x2e7d32,0x6a1b9a];
 [-114,-106,-94,-86].forEach((q,i)=>{HF.car(q,-28,0,{c:CC[i]});HF.car(q,-15,2,{c:CC[i+4]})});A.lights(0,gr[0],'flat',{sp:8});

 // ---------- the guest house (east) ----------
 x.site(40,4,0xd7ccc8,74,-8,x.G_PATH);x.site(4,6,0xd7ccc8,87,-9,x.G_PATH);
 const gh=HV.bld('Guest house',80,-36,108,-12,0);
 const hr=[R_('ghl',gh,80,-36,94,-12,OAK,'Guest house living room',{doors:[['s','door',87]]}),R_('ghk',gh,94,-24,108,-12,MARB,'Guest house kitchen'),
  R_('ghb',gh,94,-36,104,-24,CPT,'Guest house bedroom'),R_('ghba',gh,104,-36,108,-24,BATH,'Guest house bathroom',{win:'none'})];
 A.storey(0,hr,[['ghl','ghk','open',-18,3],['ghl','ghb','door',-30],['ghb','ghba','door',-30]],{inC:IN,extC:STONE,trim:TR,plinth:0x8d8378,door:DKW,edoor:0x2b1d14,win:'win',frame:TR,ww:2.2,gap:2});
 HV.roof(gh,80,-36,108,-12,ST,'gableX',SL,{rise:2.6});
 C.tv(0,80.6,-24,1,{d:3});HF.sofa(0,88,-24,3,{len:3.4,c:0x8d6e63});HF.coffee(0,84.6,-24,1,{});HF.plant(0,81.2,-34.8,{s:.8});HF.rug(0,85,-24,5,5,0x795548);
 C.kitchen(0,101,-12.6,2,{len:6,c:0xf5f5f5,top:0x37474f});HF.dining(0,101,-19,0,{seats:4,c:OAK});
 A.bedroom(C,0,hr[2],'n',{c:0x8d6e63});A.bath(0,hr[3],'e',{});
 return {spawn:{x:0,z:22,ry:0},leave:[0,27],front:[0,0],liv:[-49,-6],fam:[24,-4],guest:[87,-24],dog:[-140,-108],cr:[-16,20],pkg:[-3,-1.4],bd:[-198,198,-136,140],lv0:0,plv:0}}
HVP.estate=estate;
})();
