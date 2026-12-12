// ===== 🏠 HOUSES v2 — plans: Mansion ($9M) =====
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX,NPC=(...a)=>window.HVNPC(...a),SIGN=(...a)=>window.HVSIGN(...a);
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
const TC=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
// a stepped roof over one wing that never reaches past the clip lines (so it never pokes into the taller centre block)
const WING=(b,x0,z0,x1,z1,y,rise,c,clip)=>{clip=clip||{};const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,K_=9;
 HV.roofBox(b,w-.1,.06,d-.1,0xf3ece0,cx,y-.06,cz);
 for(let i=0;i<K_;i++){const f=i/K_;let a0=x0-.4,a1=x1+.4;const dd=d*(1-f)+.8,c0=cz-dd/2,c1=cz+dd/2;
  if(clip.x0!=null)a0=Math.max(a0,clip.x0);if(clip.x1!=null)a1=Math.min(a1,clip.x1);
  HV.roofBox(b,a1-a0,rise/K_,c1-c0,c,(a0+a1)/2,y+.02+rise*(i+.5)/K_,cz)}};
const COL=(x,z,h,c,y0)=>{y0=y0||0;h-=y0;return HV.site(x,z,0).cyl(.55,.6,h,c,0,y0+h/2,0,12).b(1.5,.35,1.5,c,0,y0+.18,0).b(1.4,.35,1.4,c,0,y0+h-.17,0).col(1.3,1.3,0,0)};

// =============== MANSION: a classical limestone mansion behind iron gates with your initials. A long drive round a fountain to a columned
// portico and massive double doors. THREE floors and two wings:
//  ground — a two-storey grand foyer with a chandelier and twin curved-feel staircases; the west wing (library, formal living room,
//   entertainment lounge with a bar and pool table, formal dining room); the east wing (family room, gaming room, home theater, private gym);
//   a gourmet kitchen, pantry and powder room off the centre hall. Three hallways (west, centre, east) join it all.
//  second floor — a gallery over the foyer; the west wing's four bedrooms and two baths; the centre's two bedrooms and a bath; the east
//   wing's main suite (bedroom, walk-in closet, main bathroom), a guest suite with its own bath and an upstairs family lounge.
//  third floor — up the gallery stairs: the executive office, bedroom 8 and a bath.
//  outside — a stone terrace, the pool and loungers, an outdoor lounge and grill, gardens, a guest house (living room, bedroom, bath). ===============
function mansion(C){const x=X(),LIME=0xe9dfcc,IN=0xf6f1e7,TR=0xffffff,SL=0x455a64,MARB=0xf1ede6,OAK=0xa47148,DKW=0x4e342e,CPT=0xbcae9c,BATH=0xe9eef0,
  GOLD=0xc9a227,STN=0xd8cfc0,NAVY=0x1a237e,BURG=0x6d1b2b;
 x.site(330,250,0x66bb6a,0,-30);x.street(66,{});
 // the drive: from the gate round the fountain to the portico; a forecourt for the cars
 x.site(8,40,0xd7ccc8,0,44,x.G_PATH);x.site(40,16,0xd7ccc8,0,14,x.G_PATH);x.site(4,6,0xece5d8,0,2.6,x.G_PATH);
 HF.fountain(0,30,{});[[-10,30],[10,30]].forEach(([p,q])=>HF.bush(p,q));
 const b=HV.bld('Your mansion',-44,-30,44,0,1);
 // ---------- ground floor ----------
 const g=[R_('lib',b,-44,-12,-30,0,OAK,'Library'),R_('fliv',b,-30,-12,-14,0,MARB,'Formal living room'),
  R_('foy',b,-14,-12,14,0,MARB,'Grand foyer',{doors:[['s','double',0,4.4]],win:'glass'}),R_('fam',b,14,-12,30,0,OAK,'Family room'),R_('gam',b,30,-12,44,0,0x37474f,'Gaming room'),
  R_('whl',b,-44,-17,-14,-12,MARB,'West hall',{win:{w:'win'}}),R_('chl',b,-14,-17,14,-12,MARB,'Centre hall'),R_('ehl',b,14,-17,44,-12,MARB,'East hall',{win:{e:'win'}}),
  R_('ent',b,-44,-30,-28,-17,0x5d4037,'Entertainment lounge'),R_('din',b,-28,-30,-12,-17,OAK,'Formal dining room'),
  R_('kit',b,-12,-30,6,-17,MARB,'Gourmet kitchen',{doors:[['n','slide',3,3.4]]}),R_('pow',b,6,-23,10,-17,BATH,'Powder room',{win:'none'}),R_('pty',b,6,-30,10,-23,0xd7ccc8,'Pantry',{win:'none'}),
  R_('th',b,10,-30,28,-17,BURG,'Home theater',{win:'none'}),R_('gym',b,28,-30,44,-17,0x37474f,'Private gym')];
 A.storey(0,g,[['foy','chl','open',0,8],['fliv','foy','double',-3],['foy','fam','double',-3],['lib','fliv','double',-6],['fam','gam','door',-6],
  ['whl','chl','open',-14.5,4.6],['chl','ehl','open',-14.5,4.6],['whl','lib','door',-37],['whl','fliv','open',-22,4],['ehl','fam','open',22,4],['ehl','gam','door',42],
  ['whl','ent','double',-36],['whl','din','double',-20],['chl','kit','open',-3,6],['din','kit','door',-23.5],['ent','din','door',-23.5],['chl','pow','door',8],['kit','pty','door',-26.5],
  ['ehl','th','double',20],['ehl','gym','door',36]],{inC:IN,extC:LIME,trim:TR,plinth:0x8d8378,door:DKW,edoor:0x2b1d14,win:'win',frame:TR,ww:2.4,gap:2});
 // twin grand staircases in the foyer up to the gallery
 HV.stairs(0,-12,-11.8,-9.6,-5.8,'-z',MARB,{rail:GOLD});HV.stairs(0,9.6,-11.8,12,-5.8,'-z',MARB,{rail:GOLD});
 // ---------- second floor ----------
 const u=[R_('b2',b,-44,-12,-32,0,CPT,'Bedroom 2'),R_('ba2',b,-32,-12,-28,0,BATH,'Bathroom 2',{win:'none'}),R_('b3',b,-28,-12,-14,0,CPT,'Bedroom 3'),
  R_('vf',b,-14,-12,14,0,0,'',{void:1}),R_('mst',b,14,-12,32,0,CPT,'Main suite'),R_('mcl',b,32,-12,38,0,0x8d7b6a,'Walk-in closet',{win:'none'}),R_('mba',b,38,-12,44,0,BATH,'Main bathroom',{win:{s:'none'}}),
  R_('uwh',b,-44,-17,-14,-12,OAK,'Upstairs west hall',{win:{w:'win'}}),R_('gal',b,-14,-17,14,-12,OAK,'Gallery'),R_('ueh',b,14,-17,44,-12,OAK,'Upstairs east hall',{win:{e:'win'}}),
  R_('b4',b,-44,-30,-32,-17,CPT,'Bedroom 4'),R_('ba3',b,-32,-30,-28,-17,BATH,'Bathroom 3',{win:'none'}),R_('b5',b,-28,-30,-14,-17,CPT,'Bedroom 5'),
  R_('b6',b,-14,-30,-2,-17,CPT,'Bedroom 6'),R_('ba4',b,-2,-30,2,-17,BATH,'Bathroom 4',{win:'none'}),R_('b7',b,2,-30,14,-17,CPT,'Bedroom 7'),
  R_('gs',b,14,-30,30,-17,CPT,'Guest suite'),R_('gba',b,30,-30,34,-17,BATH,'Guest bathroom',{win:'none'}),R_('lng',b,34,-30,44,-17,0x8d6e63,'Upstairs family lounge')];
 A.storey(1,u,[['vf','gal','open',-10.8,2.4],['vf','gal','open',10.8,2.4],['vf','b3','wall'],['vf','mst','wall'],
  ['gal','uwh','open',-14.5,4.6],['gal','ueh','open',-14.5,4.6],['uwh','b2','door',-38],['b2','ba2','door',-6],['uwh','b3','door',-21],['uwh','b4','door',-38],['b4','ba3','door',-23.5],['uwh','b5','door',-21],
  ['gal','b6','door',-10],['b6','ba4','door',-23.5],['gal','b7','door',8],['ueh','mst','door',20],['mst','mcl','open',-6,3],['mcl','mba','door',-6],['ueh','gs','door',20],['gs','gba','door',-23.5],['ueh','lng','open',39,4]],
  {inC:IN,extC:LIME,trim:TR,door:DKW,win:'win',frame:TR,ww:2.4,gap:2,railC:GOLD});
 // the gallery stairs up to the third floor
 HV.stairs(1,-6,-16.6,0,-14.2,'+x',OAK,{rail:GOLD});
 // ---------- third floor (the centre block) ----------
 const t=[R_('thl',b,-14,-17,14,-12,OAK,'Third-floor hall',{win:{w:'none',e:'none'}}),R_('off',b,-14,-30,0,-17,0x5d4037,'Executive office',{win:{w:'none'}}),
  R_('b8',b,0,-30,10,-17,CPT,'Bedroom 8'),R_('ba5',b,10,-30,14,-17,BATH,'Bathroom 5',{win:'none'})];
 A.storey(2,t,[['thl','off','door',-11],['thl','b8','door',5],['b8','ba5','door',-23.5]],{inC:IN,extC:LIME,trim:TR,door:DKW,win:'win',frame:TR,ww:2.4,gap:2});
 // roofs: slate over the two wings and the centre block; a flat roof with a balustrade over the foyer
 WING(b,-44,-30,-14,0,2*ST,3,SL,{x1:-14.3});WING(b,14,-30,44,0,2*ST,3,SL,{x0:14.3});
 HV.roofBox(b,27.9,.06,11.9,0xf3ece0,0,2*ST-.06,-6);HV.roofBox(b,28.4,.5,12.4,0x9e9e9e,0,2*ST+.25,-5.8);
 for(let q=-13.5;q<=13.5;q+=1.5)HV.roofBox(b,.25,.9,.25,0xf5f5f5,q,2*ST+.95,.15);HV.roofBox(b,28.4,.18,.4,0xf5f5f5,0,2*ST+1.45,.15);
 HV.roof(b,-14,-30,14,-12,3*ST,'gableX',SL,{rise:3.2});
 // the portico: four columns, a pediment-style canopy, lanterns
 [-8,-4,4,8].forEach(q=>COL(q,4.6,2*ST-.2,0xf5f1e8,.2));HV.roofBox(b,18.6,.6,6,0xf5f1e8,0,2*ST,2.6);HV.roofBox(b,19.2,.3,6.4,SL,0,2*ST+.45,2.6);
 HV.site(0,2.95,0).b(19,.2,4.9,0xe0d8cb,0,.1,0);   // the portico floor starts in front of the wall, the columns stand on it
 // the gate with your initials, the walls, the hedges
 const ini=((window.S&&S.name)||'').split(/\s+/).filter(Boolean).map(w=>w[0]).join('').toUpperCase().slice(0,3)||'FM';
 window.HVGATE(0,62,8.4,0xe0d8cb);SIGN(ini,3.2,1.4,0,4.6,62,0,'#1b1b1b','#d4af37');
 HF.fence(-120,62.6,-4.8,62.6,{h:2.6,c:0x212121});HF.fence(4.8,62.6,120,62.6,{h:2.6,c:0x212121});HF.hedge(-60,56,-8,56,{h:1.4});HF.hedge(8,56,60,56,{h:1.4});
 [[-30,20],[30,20],[-56,30],[56,30],[-70,-10],[70,-10],[-80,40],[80,40]].forEach(([p,q])=>HF.tree(p,q,{s:1.4}));[-36,-30,-24,-18,18,24,30,36].forEach(q=>HF.bush(q,1.8));
 HF.lampPost(-6,50);HF.lampPost(6,50);HF.lampPost(-6,36);HF.lampPost(6,36);
 HF.car(-14,14,1,{c:TC()});HF.car(14,14,3,{c:0x212121});
 // ---------- ground floor rooms ----------
 // grand foyer: chandelier from the second-floor ceiling, marble, statues, art, a round table with flowers
 HF.chandelier(1,0,-6,{s:1.4});HF.rug(0,0,-6,7,8,0x7b1f2e);HF.statue(0,-6,-2.4,{});HF.statue(0,6,-2.4,{});
 HV.pen(0,0,-6,0).cyl(1.2,1.2,.12,0x3e2723,0,1.5,0,16).cyl(.25,.35,1.45,0x3e2723,0,.73,0,10).cyl(.5,.4,.6,0xf5f5f5,0,1.86,0,10).b(.9,.6,.9,0xe91e63,0,2.4,0).col(2.4,2.4,0,0);
 HF.art(0,-13.73,-9,1,{w:2.6,h:2});HF.art(0,13.73,-9,3,{w:2.6,h:2});HF.plant(0,-13,-1,{s:1.2});HF.plant(0,13,-1,{s:1.2});
 // library
 [-9.2,-5.6,-2].forEach(q=>HF.bookshelf(0,-43.6,q,1,{w:2.8,c:0x3e2723}));[-41.6,-33].forEach(q=>HF.bookshelf(0,q,-11.6,0,{w:2.8,c:0x3e2723}));
 HF.armchair(0,-38.6,-4,1,{c:0x5d4037});HF.armchair(0,-33.4,-4,3,{c:0x5d4037});HF.coffee(0,-36,-4,0,{});HF.rug(0,-36,-4.4,6,5,0x6d4c41);HF.desk(0,-31.4,-10,3,{w:2.2});HF.floorLamp(0,-40.4,-1.2);A.lights(0,g[0],'flat',{sp:6});
 // formal living room
 HF.sofa(0,-22,-1.4,2,{len:4.4,c:0xf5f0e6});HF.armchair(0,-26.4,-6,1,{c:0xd7ccc8});HF.armchair(0,-17.6,-6,3,{c:0xd7ccc8});HF.coffee(0,-22,-5.4,0,{});HF.rug(0,-22,-5,7,6,0xbcaaa4);
 HF.piano(0,-27.4,-10,1);HF.fireplace(0,-17,-11.3,0,{w:3});A.lights(0,g[1],'flat',{sp:6});HF.art(0,-14.27,-9,3,{w:2.4,h:1.6});HF.plant(0,-29,-1,{s:1.1});
 // family room
 C.tv(0,14.4,-8,1,{d:3.6});HF.sectional(0,20.4,-8,3,{len:5,c:0x8d6e63});HF.coffee(0,17.6,-8,1,{});HF.rug(0,18.4,-8,5,6,0x795548);HF.plant(0,29,-1,{s:1.1});HF.armchair(0,26,-2,2,{c:0x6d4c41});HF.bookshelf(0,26,-11.6,0,{w:2.6});
 // gaming room
 C.gaming(0,35,-11.4,0,{room:1});HF.poolTable(0,37,-4.4,0);HF.bar(0,43.4,-6,3,{w:4});HF.plant(0,31,-1,{s:.9});
 // halls: lights, art, plants
 A.lights(0,g[5],'flat',{sp:8});A.lights(0,g[6],'flat',{sp:8});A.lights(0,g[7],'flat',{sp:8});
 [-40,-26].forEach(q=>HF.art(0,q,-16.73,2,{w:2.2,h:1.4}));[26,40].forEach(q=>HF.art(0,q,-16.73,2,{w:2.2,h:1.4}));HF.plant(0,-43,-16,{s:.9});HF.plant(0,43,-16,{s:.9});
 // entertainment lounge: bar, pool table, big screen, sectional
 HF.bar(0,-43.4,-23.5,1,{w:5});HF.poolTable(0,-38,-27.4,0);C.tv(0,-33,-29.4,0,{d:4});HF.sectional(0,-33,-24,2,{len:5,c:0x3e2723});HF.coffee(0,-33,-26.6,0,{});HF.plant(0,-29,-18,{s:.9});
 // formal dining room
 HF.dining(0,-20,-23.5,1,{seats:12,c:0x3e2723});HF.chandelier(0,-20,-23.5,{});HF.art(0,-20,-29.73,0,{w:4,h:2.2});HF.dresser(0,-14.6,-29.4,0,{w:2.4,c:DKW});HF.plant(0,-27,-29,{s:.9});
 // gourmet kitchen: a long wall run, a big island, pendants, a breakfast table
 C.kitchen(0,-6.5,-29.4,0,{len:9,c:0xf5f5f5,top:0x37474f});HF.island(0,-3,-23,0,{w:5,c:0x37474f,top:0xfafafa});HF.pendant(0,-4.4,-23,{});HF.pendant(0,-1.6,-23,{});
 HF.dining(0,2.6,-20.4,0,{seats:4,c:OAK});A.lights(0,g[10],'flat',{sp:8});
 A.bath(0,g[11],'e',{});HF.shelf(0,9.6,-26.5,3,{w:2.4});HF.shelf(0,8,-29.6,0,{w:2.4});
 // home theater, private gym
 HF.theater(0,19,-23.5,0,{w:14,d:12});
 C.gym(0,36,-27.6,0,{room:1});HF.gym(0,31,-24,1,{pro:1});
 // ---------- second floor rooms ----------
 A.bedroom(C,1,u[0],'w',{c:0x5c6bc0});A.bath(1,u[1],'e',{});A.bedroom(C,1,u[2],'e',{c:0x8d6e63});
 A.bedroom(C,1,u[4],'w',{main:1,king:1,art:[0x8d6e63,0xffffff,0x263238]});HF.sofa(1,27,-1.4,2,{len:3.4,c:0xbcaaa4});C.trophies(1,31.6,-10,3,2.4);
 HF.closetRack(1,35,-11.4,0,{w:5});HF.closetRack(1,35,-.6,2,{w:5});A.bath(1,u[6],'e',{tub:1,lux:1});
 A.lights(1,u[7],'flat',{sp:8});A.lights(1,u[9],'flat',{sp:8});HF.art(1,-30,-16.73,2,{w:2,h:1.4});HF.art(1,30,-16.73,2,{w:2,h:1.4});
 A.bedroom(C,1,u[10],'w',{c:0x43a047});A.bath(1,u[11],'e',{});A.bedroom(C,1,u[12],'n',{c:0xffb74d});
 A.bedroom(C,1,u[13],'n',{c:0x26a69a});A.bath(1,u[14],'e',{});A.bedroom(C,1,u[15],'n',{single:1,c:0xef5350});
 A.bedroom(C,1,u[16],'n',{king:1,c:0x795548});HF.sofa(1,25,-18.6,2,{len:3,c:0xd7ccc8});A.bath(1,u[17],'e',{});
 A.lounge(C,1,u[18],'n',{});
 // ---------- third floor rooms ----------
 HF.desk(2,-7,-27.6,0,{w:3});HF.bookshelf(2,-13.6,-26,1,{w:2.8,c:0x3e2723});HF.bookshelf(2,-13.6,-22,1,{w:2.8,c:0x3e2723});C.trophies(2,-.6,-23.5,3,2.4);
 HF.sofa(2,-6,-18.6,2,{len:3.6,c:0x3e2723});HF.rug(2,-7,-23.5,6,5,NAVY);HF.art(2,-7,-29.73,0,{w:3,h:1.8});HF.plant(2,-1,-29,{s:.9});
 A.bedroom(C,2,t[2],'n',{c:0x7e57c2});A.bath(2,t[3],'e',{});A.lights(2,t[0],'flat',{sp:8});
 // the butler
 NPC(0,6,-9.6,-Math.PI/2,{c1:'#1b1b1b',c2:'#ffffff',sk:1,hr:0,pc:'#1b1b1b'},'Butler','"Welcome home. The pool is heated and the theater is ready whenever you are."',2.4);
 // ---------- out back: the terrace, the pool, the outdoor lounge, the gardens ----------
 HV.site(0,-36,0).b(60,.1,12,STN,0,.05,0);HF.pool(0,-50,24,10,{built:1});[-9,-5,-1,3,7].forEach(q=>HF.lounger(q,-58,0));HF.hottub(18,-50,{});
 HF.sectional(0,-18,-36,0,{len:5,c:0xeeeeee});HF.coffee(0,-18,-33.6,0,{});HF.dining(0,14,-35.6,1,{seats:8,c:0x3e2723});HF.grill(24,-33,2);HF.patio(-26,-36);
 HF.hedge(-80,-70,80,-70,{h:2.2});[[-34,-56],[34,-56],[-46,-40],[46,-40]].forEach(([p,q])=>HF.tree(p,q,{s:1.3}));HF.statue(0,-40,-62,{});HF.statue(0,40,-62,{});
 C.dogPark(-70,-62,-56,-48);
 // ---------- the guest house ----------
 x.site(16,3,0xd7ccc8,51,-27.5,x.G_PATH);x.site(4,3,0xd7ccc8,60,-28.5,x.G_PATH);   // a path from the terrace to the guest house door
 const gh=HV.bld('Guest house',56,-44,72,-30,0);
 const gr=[R_('gh1',gh,56,-44,64,-30,OAK,'Guest house living room',{doors:[['s','door',60]]}),R_('gh2',gh,64,-39,72,-30,CPT,'Guest house bedroom'),R_('gh3',gh,64,-44,72,-39,BATH,'Guest house bathroom',{win:'none'})];
 A.storey(0,gr,
  [['gh1','gh2','door',-34],['gh1','gh3','door',-41.5]],{inC:IN,extC:LIME,trim:TR,plinth:0x8d8378,door:DKW,edoor:0x2b1d14,win:'win',frame:TR,ww:2.2,gap:2});
 HV.roof(gh,56,-44,72,-30,ST,'gableZ',SL,{rise:2.6});
 C.tv(0,56.6,-37.5,1,{d:3});HF.sofa(0,62.4,-37.5,3,{len:3.2,c:0x8d6e63});HF.coffee(0,59.8,-37.5,1,{});HF.plant(0,57.2,-42.8,{s:.8});
 A.bedroom(C,0,gr[1],'e',{c:0x8d6e63});A.bath(0,gr[2],'e',{});
 return {spawn:{x:0,z:16,ry:0},leave:[0,21],front:[0,0],liv:[-22,-6],fam:[20,-4],guest:[60,-36],dog:[-62,-55],cr:[-14,14],pkg:[-2.6,-1.4],bd:[-110,110,-75,64],lv0:0,plv:0}}
HVP.mansion=mansion;
})();
