// ===== 🏠 HOUSES v2 — plans: College dorm · 2-bedroom apartment · Downtown loft =====
(()=>{
const ST=HV.ST,A=HVA,X=()=>window.HVX;
const R_=(k,b,x0,z0,x1,z1,c,name,ex)=>({k,b,x0,z0,x1,z1,c,name,...(ex||{})});
// a person standing in a plan (roommate, doorman, chef ...) with a tap-to-talk line
const NPC=window.HVNPC=function(n,x,z,ry,look,name,say,ad){ad=ad||1.3;try{HV.grab(n,()=>{const m=mk3({c1:look.c1||'#555555',c2:look.c2||'#ffffff',d:0,pc:look.pc||'#2b2b2b'},window.HVS||.9,0,null,{fem:look.fem?1:0,sk:look.sk||0,hr:look.hr!=null?look.hr:1,hcl:look.hcl||'#2b1b12',fh:look.fh||0,ht:0,bd:look.bd||1},1);m.position.set(x,n*ST,z);m.rotation.y=ry||0;PL.add(m)});HV.pen(n,x,z,0).col(.7,.7,0,0);
  if(name)HV.act(n,'hvinfo',name,x+Math.sin(ry||0)*ad,z+Math.cos(ry||0)*ad,{say,lab:'💬 '+name})}catch(e){console.warn('npc',e)}};
// a big sign on a building front (always visible from the street)
const SIGN=window.HVSIGN=function(text,w,h,x,y,z,ry,bg,fg){try{posterM(w,h,(t,W_,H_)=>{t.fillStyle=bg||'#1b1b1b';t.fillRect(0,0,W_,H_);t.fillStyle=fg||'#ffffff';{let f=Math.round(H_*.55);do{t.font='900 '+f+'px Georgia,serif';f-=2}while(f>8&&t.measureText(text).width>W_*.92)}t.textAlign='center';t.textBaseline='middle';t.fillText(text,W_/2,H_/2+2)},x,y,z,ry||0)}catch(e){}};

// =============== COLLEGE DORM: a three-storey brick residence hall on the quad. Lobby with the RA desk, a lounge (TV, pool table), laundry and a
// fitness room downstairs; a real staircase up to your floor: a corridor of rooms, the shared bathroom, a floor kitchen. Your room: two beds,
// two desks, your roommate. ===============
function dorm(C){const x=X(),BR=0x8d4a3a,IN=0xeee6d6,TR=0xf1eadb,LIN=0xa1998a,TILE=0xcfc6b5,CPT=0x5c6b8a,VNL=0xb0895c,BATH=0xdfe6e9,K=HV.cur();
 x.site(170,140,0x6fbf5a,0,-15);x.street(16,{nb:[[-42,-10,22,16,0xa1574a,0x4e342e],[42,-10,22,16,0x9c6b5a,0x4e342e]]});
 x.site(4,15.5,0xbdbdbd,-10,7.75,x.G_PATH);x.site(60,4,0xcfc8b8,0,-30,x.G_PATH);
 const b=HV.bld('Residence hall',-15,-16,15,0,1);
 const g=[R_('lob',b,-15,-10,-5,0,TILE,'Lobby',{doors:[['s','double',-10]]}),R_('lng',b,-5,-10,15,0,CPT,'Lounge'),R_('st0',b,-15,-16,-5,-10,LIN,'Stairwell'),
  R_('lau',b,-5,-16,5,-10,0xd7dde0,'Laundry room'),R_('fit',b,5,-16,15,-10,0x37474f,'Fitness room')];
 A.storey(0,g,[['lob','lng','open',-5,4.2],['lob','st0','open',-13,3.4],['lng','lau','door',0],['lng','fit','door',10]],{inC:IN,extC:BR,trim:TR,plinth:0x5d4037});
 HV.stairs(0,-11.6,-15.6,-5.6,-13.2,'+x',0x9e9e9e,{rail:0x37474f});
 const u=[R_('lan',b,-15,-16,-3,-6,LIN,'Stair landing'),R_('cor',b,-3,-10,15,-6,LIN,'Hallway'),R_('bat',b,-3,-16,5,-10,BATH,'Shared bathroom'),R_('kit',b,5,-16,15,-10,TILE,'Floor kitchen'),
  R_('r1',b,-15,-6,-7.5,0,VNL,'Room 2A'),R_('r2',b,-7.5,-6,0,0,VNL,'Room 2B'),R_('me',b,0,-6,7.5,0,VNL,'Your room'),R_('r4',b,7.5,-6,15,0,VNL,'Room 2D')];
 A.storey(1,u,[['lan','cor','none'],['cor','bat','door',1],['cor','kit','door',10],['lan','r1','door',-11.25],['lan','r2','door',-5],['cor','me','door',3.75],['cor','r4','door',11.25]],{inC:IN,extC:BR,trim:TR,door:0x6d4c41});
 HV.roof(b,-15,-16,15,0,2*ST,'flat',0x5d4037,{trim:0xd7ccc8});
 HV.roofBox(b,30.4,ST-.48,16.4,BR,0,2*ST+.48+(ST-.48)/2,-8);HV.roofBox(b,30.9,.4,16.9,0xd7ccc8,0,3*ST+.2,-8);
 {const y=2*ST+2.2;[-12,-6,0,6,12].forEach(q=>{HV.roofBox(b,2.2,1.8,.1,'e9fd3ff',q,y,.28);HV.roofBox(b,2.2,1.8,.1,'e9fd3ff',q,y,-16.28)});[-13,-8,-3].forEach(q=>{HV.roofBox(b,.1,1.8,2.2,'e9fd3ff',-15.28,y,q);HV.roofBox(b,.1,1.8,2.2,'e9fd3ff',15.28,y,q)})}
 HV.roofBox(b,5,.25,2.2,0x4e342e,-10,ST-.2,1.3);[-12.2,-7.8].forEach(q=>HV.site(q,2.2,0).b(.3,ST-.3,.3,0xf1eadb,0,(ST-.3)/2,0).col(.4,.4,0,0));
 SIGN('WALKER HALL',9,1.4,0,ST+1.4,.3,0,'#4e342e','#f1eadb');
 // lobby: the RA desk, a notice board, a bench
 HF.counterDesk(0,-13.2,-4,1,{w:4,c:0x6d4c41});NPC(0,-14.3,-4,Math.PI/2,{c1:'#2e7d32',sk:3,hr:4,fem:1},'RA','Quiet hours start at 11. Your room is upstairs, 2C.',2.5);
 HF.art(0,-9,-9.8,0,{w:3,h:1.6,c:[0xffeb3b,0xff8a80,0x80d8ff]});HF.sofa(0,-6.6,-1.1,2,{len:3,c:0x795548});HF.plant(0,-14.2,-1);HF.plant(0,-5.8,-9.2,{s:.8});
 // lounge: TV, couches, pool table, vending machines
 A.lounge(C,0,g[1],'e',{mainTv:1,len:4.4,dist:6.4,c:0x455a64,rug:0x7e57c2});HF.poolTable(0,0,-5,1);
 HV.pen(0,-4.1,-9.4,0).b(1.4,3.2,1,0xc62828,0,1.6,0).b(1.1,1.8,.05,'eff8a80',0,2,.51).col(1.4,1,0,0);HV.pen(0,-2.6,-9.4,0).b(1.4,3.2,1,0x1565c0,0,1.6,0).b(1.1,1.8,.05,'e80d8ff',0,2,.51).col(1.4,1,0,0);
 C.trophies(0,5,-9.6,3);HF.plant(0,14.2,-9.2);A.lights(0,g[1],'flat',{sp:8});A.lights(0,g[0],'flat',{sp:8});
 // laundry + fitness room
 HF.washer(0,-3.4,-15.25,0);HF.washer(0,-.9,-15.25,0);HF.washer(0,1.6,-15.25,0);HV.pen(0,3.4,-13,3).b(2.4,.1,1,0xeeeeee,0,1.05,0).b(.1,1,.1,0x9e9e9e,-1.1,.5,-.4).b(.1,1,.1,0x9e9e9e,1.1,.5,-.4).b(.1,1,.1,0x9e9e9e,-1.1,.5,.4).b(.1,1,.1,0x9e9e9e,1.1,.5,.4).col(2.4,1,0,0);
 C.gym(0,10,-13.4,0,{room:1});
 // upstairs: the shared bathroom (two showers, two toilets, sinks)
 HF.shower(1,-2,-15,0);HF.shower(1,-.2,-15,0);HF.toilet(1,1.5,-15.25,0);HF.toilet(1,3.6,-15.25,0);HF.vanity(1,4.45,-13,3,{w:2.6});HF.rug(1,1,-12.2,3,1.2,0x90caf9);
 // floor kitchen: counter, table, the gaming setup lives in the study corner
 C.kitchen(1,8.6,-15.25,0,{len:5,c:0xfafafa,top:0x607d8b});HF.dining(1,11.6,-11.9,0,{seats:4});C.gaming(0,6,-.9,2);
 // your room: two beds, two desks, a mini fridge, posters
 const me=u[6];C.bed(1,6.05,-2.25,2,{single:1,noStands:1,c:F_tc()});HF.bed(1,1.45,-2.25,2,{single:1,noStands:1,c:0x8e24aa});
 HF.desk(1,3.75,-.75,2,{w:2.2});HV.pen(1,6.75,-5.35,0).b(.9,1.1,.8,0x37474f,0,.55,0).col(.9,.8,0,0);C.tv(1,3.75,-.4,2,{d:2.4,wall:1,y:2.9,size:1});
 HF.rug(1,3.75,-2.6,2.2,3,0x9575cd);HF.art(1,.15,-2.6,1,{w:1.6,h:1.1,y:2.6,c:[0xff7043,0x26c6da,0xffee58]});HF.art(1,7.35,-2.6,3,{w:1.6,h:1.1,y:2.6,c:[0x43a047,0xffffff,0x1e88e5]});
 NPC(1,2.9,-3.6,Math.PI/2,{c1:'#8e24aa',sk:1,hr:2},'Roommate','"You good? I\'m ordering pizza. Free Wi-Fi is down again."');
 // the other rooms are lived in too
 [[u[4],0x43a047,-2.6],[u[5],0xef6c00,2.4],[u[7],0x1e88e5,2.4]].forEach(([r,c,dk])=>{const cx=(r.x0+r.x1)/2;HF.bed(1,cx-2.3,-2.25,2,{single:1,noStands:1,c});HF.bed(1,cx+2.3,-2.25,2,{single:1,noStands:1,c:0x757575});HF.desk(1,cx,-.75,2,{w:2.2});HF.rug(1,cx,-2.6,2,2.6,c)});
 A.lights(1,u[1],'flat',{sp:6});A.lights(1,u[0],'flat',{sp:6});
 // the quad
 [[-24,4],[22,5],[-30,-24],[28,-24],[0,-38]].forEach(([p,q])=>HF.tree(p,q,{s:1.1}));[-18,-2,14].forEach(q=>HF.lampPost(q,11.5));HF.bush(-14,1.4);HF.bush(-6,1.4);HF.bush(4,1.4);HF.bush(12,1.4);
 HV.site(4,4,0).b(4,.5,.25,0x607d8b,0,.6,0).b(.1,.6,.1,0x37474f,-1.8,.3,0).b(.1,.6,.1,0x37474f,1.8,.3,0).col(4,.4,0,0);   // bike rack
 C.dogPark(18,-34,28,-26);
 return {spawn:{x:-10,z:7,ry:0},leave:[-10,13],front:[-10,0],liv:[4.5,-1.5],fam:[6,-1.5],guest:[5.5,-8.4],dog:[12,-1.5],cr:[12.5,-8.6],pkg:[-8.2,1.6],bd:[-34,34,-40,15],lv0:0,plv:0}}
const F_tc=()=>{try{return HF.tc()[0]}catch(e){return 0x1565c0}};
HVP.dorm=dorm;

// =============== 2-BEDROOM APARTMENT: third floor of a modern mid-rise. The building lobby and a lift / staircase up; your front door off the
// corridor; an entry hall leading to a separate living room with a dining area and a separate kitchen; a hall to two bedrooms (one set up as a
// gaming + guest room) and two bathrooms. Windows on three sides. ===============
function apt(C){const x=X(),EX=0xcfd8dc,IN=0xf2efe9,TR=0xffffff,WOOD=0xb0835a,TILE=0xe0e0e0,CPT=0x8d99ae,BATH=0xd7e4ea,LIN=0xbcaaa4;
 x.site(170,140,0x6fbf5a,0,-15);x.street(14,{nb:[[-40,-12,20,18,0xb0bec5,0x455a64],[40,-12,20,18,0xd7ccc8,0x455a64]]});x.city(0,-12,80,{k:40,h:30,hv:60});
 x.site(4,13.5,0xbdbdbd,-12,6.75,x.G_PATH);
 const b=HV.bld('Your apartment building',-18,-18,18,0,1);
 // ground floor: lobby, mail, lift, stairs, bike room
 const g=[R_('lob',b,-18,-9,0,0,TILE,'Lobby',{doors:[['s','double',-12]],win:{s:'glass'}}),R_('st',b,-18,-18,-6,-9,LIN,'Stairs & elevator',{win:'none'}),R_('mail',b,-6,-18,0,-9,LIN,'Mail room'),
  R_('bike',b,0,-18,18,-9,0x90a4ae,'Bike & storage room'),R_('caf',b,0,-9,18,0,0xd7ccc8,'Lobby coffee bar')];
 A.storey(0,g,[['lob','st','open',-14,4],['lob','mail','open',-3,3.4],['lob','caf','open',-4.5,6],['caf','bike','door',9]],{inC:IN,extC:EX,trim:TR,plinth:0x546e7a,win:'win'});
 HV.stairs(0,-15.6,-17.6,-9.6,-15.2,'+x',0x9e9e9e,{rail:0x37474f});
 // your floor
 const u=[R_('cor',b,-18,-18,-6,-9,LIN,'Corridor',{win:'none'}),R_('cor2',b,-18,-9,-12,0,LIN,'Corridor'),R_('ent',b,-6,-18,0,-12,WOOD,'Entry hall'),R_('liv',b,-12,-9,4,0,WOOD,'Living room'),
  R_('din',b,-6,-12,4,-9,WOOD,'Dining area'),R_('kit',b,0,-18,4,-12,TILE,'Kitchen'),R_('hal',b,4,-18,8,0,WOOD,'Hallway'),R_('b1',b,8,-8,18,0,CPT,'Bedroom'),
  R_('b2',b,8,-18,18,-12,CPT,'Gaming & guest room'),R_('ba1',b,8,-12,13,-8,BATH,'Bathroom'),R_('ba2',b,13,-12,18,-8,BATH,'Bedroom bathroom')];
 A.storey(1,u,[['cor','cor2','none'],['cor','ent','door',-15],['ent','din','none'],['din','liv','none'],['ent','kit','open',-15,3],['kit','din','open',2,3],['din','hal','open',-10.5,3],['liv','hal','open',-4.5,4],
  ['hal','b1','door',-4],['hal','b2','door',-15],['kit','hal','open',-15,3],['hal','ba1','door',-10],['b1','ba2','door',15.5]],{inC:IN,extC:EX,trim:TR,door:0x5d4037,win:'win'});
 HV.roof(b,-18,-18,18,0,2*ST,'flat',0x455a64,{trim:0xeceff1});
 HV.roofBox(b,36.4,2*ST-.48,18.4,EX,0,2*ST+.48+(2*ST-.48)/2,-9);HV.roofBox(b,36.9,.4,18.9,0xeceff1,0,4*ST+.2,-9);
 for(let f=2;f<4;f++){const y=f*ST+2.2;[-15,-9,-3,3,9,15].forEach(q=>{HV.roofBox(b,2.4,1.8,.1,'e9fd3ff',q,y,.28);HV.roofBox(b,2.4,1.8,.1,'e9fd3ff',q,y,-18.28)});[-15,-9,-3].forEach(q=>{HV.roofBox(b,.1,1.8,2.4,'e9fd3ff',-18.28,y,q);HV.roofBox(b,.1,1.8,2.4,'e9fd3ff',18.28,y,q)})}
 HV.roofBox(b,6,.25,2.4,0x37474f,-12,ST-.2,1.4);SIGN('OAKWOOD FLATS',8,.8,-12,ST+.5,.3,0,'#263238','#ffffff');
 HV.lift('Elevator',[{n:0,x:-9,z:-17.4,r:0,name:'Lobby'},{n:1,x:-9,z:-17.4,r:0,name:'Floor 2 (your floor)'}]);
 // lobby + café
 HF.counterDesk(0,-4,-6.5,3,{w:3.4,c:0x5d4037});HF.sofa(0,-15,-1.2,2,{len:3.4,c:0x37474f});HF.plant(0,-17.2,-8.4);HF.art(0,-9,-8.8,0,{w:2.4,h:1.4});
 {const P=HV.pen(0,-3.2,-17.6,0);for(let i=0;i<3;i++)for(let j=0;j<5;j++)P.b(.5,.36,.08,0xb0b7bf,-1.1+j*.56,1.5+i*.42,.02);P.b(3,1.4,.12,0x8d6e63,0,1.92,-.04);P.col(3,.4,0,0)}
 HF.bar(0,16.2,-4.5,3,{w:5});[4,9].forEach(q=>{HF.dining(0,q,-3.6,0,{seats:2})});HF.plant(0,17,-.9);
 for(let i=0;i<4;i++)HV.pen(0,3+i*3.5,-16.6,0).b(.1,1.6,1.8,0x37474f,0,.8,0).b(1.6,.08,.08,0x263238,0,1.3,0).col(1.7,1.9,0,0);HF.boxes(0,15.6,-15.6,{k:4});
 // living room, dining, kitchen
 const L_=u[3];A.lounge(C,1,L_,'w',{mainTv:1,sectional:1,len:5,c:0x546e7a,dist:7.4,rug:0xa1887f});HF.bookshelf(1,3.4,-1.5,3,{w:2.2});HF.plant(1,-6.4,-.9);
 HF.dining(1,-1,-10.5,1,{seats:4});HF.pendant(1,-1,-10.5,{drop:1.2,c:0x37474f});
 C.kitchen(1,1.45,-17.4,0,{len:2.6,c:0x37474f,top:0xeeeeee});HV.pen(1,2.2,-12.6,2).b(3,1.32,.8,0x37474f,0,.66,0).b(3.1,.08,.9,0xeeeeee,0,1.36,0).col(3,.8,0,0);
 // entry: coat hooks, a bench, art
 HF.art(1,-1,-17.7,0,{w:2,h:1.2,c:[0x26a69a,0xffffff,0xff7043]});HV.pen(1,-3.6,-17.5,0).b(2,.6,.7,0x8d6e63,0,.3,0).col(2,.7,0,0);
 // bedroom (yours) + its bathroom, the gaming / guest room + the hall bathroom
 A.bedroom(C,1,u[7],'e',{main:1,dresser:'s',dt:3,dw:2.4,art:[0x5c6bc0,0xffffff,0x26c6da]});C.trophies(1,10.6,-7.6,2.2);
 HF.bed(1,15.4,-15,3,{c:0x8d6e63});C.gaming(1,12.4,-17.4,0,{room:1});HF.sofa(1,12.4,-12.7,2,{len:3,c:0x795548});HF.rug(1,12.5,-15,3,2,0x5c6bc0);
 A.bath(1,u[9],'n',{flip:1});A.bath(1,u[10],'n',{});
 A.lights(1,L_,'flat',{sp:8});A.lights(1,u[7],'flat',{sp:9});
 // street
 [[-28,6],[-2,10],[24,9],[30,-26]].forEach(([p,q])=>HF.tree(p,q));HF.lampPost(-20,11.5);HF.lampPost(6,11.5);HF.car(4,8.4,1,{c:0x8e24aa});
 C.dogPark(22,-30,32,-22);
 return {spawn:{x:-12,z:7,ry:0},leave:[-12,12.8],front:[-12,0],liv:[-8,-2],fam:[-8,-6.5],guest:[-6,-7],dog:[-9,-7.5],cr:[2,-1.6],pkg:[-3,-13.2],bd:[-36,36,-36,14],lv0:0,plv:1}}
HVP.apt=apt;

// =============== DOWNTOWN LOFT: the top of a converted brick warehouse. Ground floor: the old freight entrance, a lobby, an industrial lift and a
// steel staircase. Your loft: exposed brick, 2-storey ceilings, tall factory windows, one open space with the living room and a modern kitchen
// with an island, a separate bedroom with a bathroom; a steel staircase climbs to a mezzanine (a lounge / gaming deck) that looks down over it. ===============
function loft(C){const x=X(),BR=0x9a4e3a,IN=0x9c5440,TR=0x2b2f36,CON=0x8e8e8e,WOOD=0x7b5a3c,TILE=0x4a4a4a,BATH=0xb0bec5,STL=0x263238;
 x.site(180,150,0x7a8a6a,0,-15);x.street(14,{nb:[[-42,-14,24,22,0x8d5a45,0x3e2723],[42,-14,24,22,0x7d6a5a,0x3e2723]]});x.city(0,-12,72,{k:46,h:40,hv:80});
 x.site(4,13.5,0x9e9e9e,-14,6.75,x.G_PATH);
 const b=HV.bld('Warehouse lofts',-20,-20,20,0,2);
 const g=[R_('lob',b,-20,-10,-6,0,CON,'Lobby',{doors:[['s','door',-14]]}),R_('st',b,-20,-20,-6,-10,CON,'Stair hall'),R_('gal',b,-6,-20,20,0,0x757575,'Gallery (ground floor)',{doors:[['s','open',7,6,0,3.9]]})];
 A.storey(0,g,[['lob','st','open',-13,6],['lob','gal','door',-5]],{inC:BR,extC:BR,trim:0x37474f,plinth:0x3e2723,frame:STL,win:'win'});
 HV.stairs(0,-17.6,-19.5,-11.6,-17.2,'+x',STL,{rail:STL,float:1});
 // the loft (storey 1) and its mezzanine (storey 2)
 const u=[R_('lan',b,-20,-20,-6,-10,CON,'Landing'),R_('ent',b,-20,-10,-6,0,WOOD,'Entry'),R_('liv',b,-6,-10,20,0,WOOD,'Living room'),R_('kit',b,-6,-20,8,-10,TILE,'Kitchen'),
  R_('bed',b,8,-20,14.5,-10,WOOD,'Bedroom'),R_('bat',b,14.5,-20,20,-14,BATH,'Bathroom'),R_('clo',b,14.5,-14,20,-10,0x6d5a4a,'Walk-in closet')];
 A.storey(1,u,[['lan','ent','door',-13],['ent','liv','open',-5,6],['liv','kit','none'],['liv','bed','door',11.25],['bed','bat','door',-17],['bed','clo','open',-12,3]],{inC:BR,extC:BR,trim:0x37474f,frame:STL,win:'win',ww:3,gap:1.6,door:0x3e2723});
 const m=[R_('vd',b,-6,-20,8,-6,0,'',{void:1}),R_('ofc',b,8,-20,20,-6,WOOD,'Mezzanine office'),R_('mz',b,-20,-20,-6,0,WOOD,'Mezzanine lounge'),R_('mz2',b,-6,-6,20,0,WOOD,'Mezzanine walkway')];
 A.storey(2,m,[['mz','mz2','none'],['mz2','ofc','open',14,4]],{inC:BR,extC:BR,trim:0x37474f,frame:STL,win:'win',ww:3,gap:1.6,railC:STL,voidWin:1});
 HV.stairs(1,-15.4,-3,-9.4,-.6,'+x',STL,{rail:STL,float:1});
 HV.roof(b,-20,-20,20,0,3*ST,'flat',0x3e2723,{trim:0x5d4037,ceil:0x5d4037});
 SIGN('THE FOUNDRY LOFTS',10,1.4,0,ST*2-1.2,.3,0,'#2b2f36','#f5e6c8');HV.roofBox(b,5,.25,2.4,STL,-14,ST-.2,1.4);
 // ground floor gallery (the building's own): art on walls, benches
 [[-2,-19.7,0],[6,-19.7,0],[14,-19.7,0]].forEach(([p,q,r])=>HF.art(0,p,q,r,{w:3,h:2,y:2.4,frame:0x212121}));HF.statue(0,4,-8);HF.sofa(0,6,-13,0,{len:4,c:0x212121});
 HF.counterDesk(0,-17.6,-4,1,{w:3,c:STL});HF.plant(0,-7,-1,{s:1.2});
 // the loft: living room, kitchen with an island, dining table, piano
 A.lounge(C,1,u[2],'e',{mainTv:1,sectional:1,len:5.2,c:0x6d4c41,dist:8.4,rug:0x455a64,rw:6});HF.bookshelf(1,4,-9.6,0,{w:3.4,h:3.6,c:STL});
 C.kitchen(1,1,-19.4,0,{len:6,c:0x263238,top:0xe0e0e0});HF.island(1,1,-14,0,{w:4.2,c:0x37474f,top:0xe0e0e0});[-2,1,4].forEach(q=>HF.pendant(1,q,-14,{drop:2.2,c:0x212121,y:2*ST-.2}));
 HF.dining(1,-2,-6.4,1,{seats:6,c:0x5d4037,ch:0x212121});HF.piano(1,-3,-2.2,2);HF.plant(1,19,-.9,{s:1.2});HF.plant(1,-5.2,-9.2);
 HF.art(1,-5.8,-15,1,{w:2.6,h:3,y:2.8,frame:0x111111,c:[0xff5722,0x212121,0xffeb3b]});
 // bedroom, walk-in closet, bathroom
 A.bedroom(C,1,u[4],'w',{main:1,c:0x37474f,rug:0x795548});HF.floorLamp(1,13.8,-19.4);
 HF.closetRack(1,19.4,-12,3,{w:3.6});HF.dresser(1,16.4,-10.6,2,{w:2,mirror:1});
 A.bath(1,u[5],'s',{flip:1});
 // the mezzanine: a lounge and gaming deck looking down over the loft, and an office over the bedroom
 HF.sectional(2,-14,-16,0,{len:5,c:0x5d4037});HF.coffee(2,-14,-13,0,{});C.gaming(2,-9,-19.4,0,{room:1});C.tv(2,-19.4,-12,1,{d:2.6});HF.rug(2,-13,-13,6,5,0x8d6e63);C.trophies(2,-14,-9.6,4);
 HF.bookshelf(2,-19.6,-5,1,{w:3,h:3.2,c:STL});HF.armchair(2,-10,-6,3,{c:0x3e2723});HF.plant(2,-7,-1,{s:1});
 HF.desk(2,14,-19.2,0,{w:3});HF.bookshelf(2,19.6,-13,3,{w:3,c:STL});HF.armchair(2,10.5,-12,1,{c:0x5d4037});HF.plant(2,19,-7,{s:.9});
 A.lights(1,u[2],'flat',{sp:9});
 // street: lamp posts, a fire escape on the side, parked cars
 for(let f=1;f<3;f++)HV.site(21.3,-8,0).b(1.4,.12,6,STL,0,f*ST,0).b(.06,1.1,6,STL,.7,f*ST+.6,0);HV.site(21.3,-8,0).b(.6,2*ST,.1,STL,.4,ST,-3);
 HF.lampPost(-24,11.5);HF.lampPost(0,11.5);HF.lampPost(24,11.5);HF.car(8,8.4,1,{c:0x212121});HF.car(-26,8.4,1,{c:0xb71c1c});
 C.dogPark(24,-46,34,-36);
 return {spawn:{x:-14,z:7,ry:0},leave:[-14,12.8],front:[-14,0],liv:[6,-1.2],fam:[4,-8.6],guest:[8,-8.6],dog:[2,-8.6],cr:[-17,-8],pkg:[-17.5,-6.5],bd:[-38,38,-40,14],lv0:0,plv:1}}
HVP.loft=loft;
})();
