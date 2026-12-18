// ===== 🏠 HOUSES v2 — plans: Mom & Dad's house (parents / garage) =====
(()=>{
const ST=HV.ST,W=HV.wall,RM=HV.room,ACT=HV.act;
const WOOD=0xb08050,TILE=0xdfe3e6,CARPET=0x9fa8da,BATH=0xcfd8dc,CONC=0x9a9a9a,GRASS=0x6fbf5a,ASPH=0x3d3d42,SIDE=0xc8c3b8;
// ground layers stand well apart (tops: grass .02, road .05, drive / path .08, sidewalk .11) so nothing flickers far away
const G0=0,G_ROAD=.03,G_PATH=.06,G_WALK=.09;
const site=(w,d,c,x,z,y)=>HV.site(x||0,z||0,0).b(w,.04,d,c,0,y==null?G0:y,0);
// shared outdoor helpers for every plan
const HVX=window.HVX={site,G0,G_ROAD,G_PATH,G_WALK,
 street(z,o={}){site(220,8,ASPH,0,z+5,G_ROAD);site(220,3,SIDE,0,z,G_WALK);for(let x=-100;x<=100;x+=8)HV.site(x,z+5,0).b(3,.02,.2,0xffeb3b,0,.06,0);
  (o.nb||[]).forEach(([x,zz,w,d,c,r])=>{const P=HV.site(x,zz,0);P.col(w,d,0,0).b(w,ST*1.6,d,c,0,ST*.8,0).b(w+.8,1.6,d+.8,r||0x5d4037,0,ST*1.6+.8,0).b(w*.6,1.2,d*.6+.8,r||0x5d4037,0,ST*1.6+2,0);for(let i=0;i<3;i++)P.b(1.6,1.6,.1,'e9fd3ff',-w/3+i*w/3,ST*.6,d/2+.06).b(1.6,1.6,.1,'e9fd3ff',-w/3+i*w/3,ST*1.2,d/2+.06)})},
 // a city skyline ring (seen from windows of the apartments, loft, condo, penthouse, tower)
 city(cx,cz,r0,o={}){const cols=[0x90a4ae,0x78909c,0xb0bec5,0x607d8b,0x8d9db0,0xa1887f];let s=7;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280};
  const put_=[];for(let i=0;i<(o.k||46);i++){const a=i/(o.k||46)*Math.PI*2+rnd()*.1,r=r0+rnd()*40,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;let w=8+rnd()*10;const h=(o.h||30)+rnd()*(o.hv||70);
   /* towers never run into each other: shrink to fit the gap to the nearest one, or leave it out */put_.forEach(q=>{const g=Math.max(Math.abs(q[0]-x),Math.abs(q[1]-z))-q[2]/2-1;if(g<w/2)w=Math.max(0,g*2)});if(w<4)continue;put_.push([x,z,w]);const P=HV.site(x,z,0);P.b(w,h,w,cols[i%cols.length],0,h/2,0);P.col(w,w,0,0);   /* 2026-12-18: solid, you could walk into them */
   for(let y=4+(i%7)*.13;y<h-3;y+=6)P.b(w+.1+(i%3)*.02,.8,w+.1+(i%3)*.02,rnd()<.5?'effe9a8':'e5c6b8a',0,y,0)}}};   // bands start at a different height on neighbouring towers (no flicker where two overlap)
// ---------------- Mom & Dad's house (you live in your old room, or in the garage) ----------------
function parents(C){const gar=C.id=='garage',EXT=0xe6d8bf,IN=0xf1e3c6,TR=0xffffff,E={ext:1,trim:TR};
 site(140,140,GRASS,0,-10);HVX.street(15,{nb:[[-40,-6,18,13,0xc5d3e0],[44,-6,18,13,0xe0c9c5,0x37474f],[-40,40,18,13,0xd7e3c5],[40,42,18,13,0xe6e0c8]]});
 site(5,13.5,0xbdbdbd,15,6.75,G_PATH);site(2,10.3,0xcfc8b8,1,8.35,G_PATH);
 // ---- the house ----
 const b=HV.bld("Mom & Dad's house",-11,-14,11,0,1);
 RM(0,-1.5,-14,3.5,0,WOOD,'Hallway');RM(0,-11,-7,-1.5,0,WOOD,'Living room');RM(0,-11,-14,-1.5,-7,TILE,'Kitchen');RM(0,3.5,-7,11,0,WOOD,'Dining room');RM(0,3.5,-14,11,-7,TILE,'Laundry room');
 RM(1,-1.5,-14,3.5,0,WOOD,'Upstairs hall');RM(1,-11,-7,-1.5,0,CARPET,gar?'Craft room (your old room)':'Your room');RM(1,-11,-14,-1.5,-7,CARPET,"Mom & Dad's room");RM(1,3.5,-7,11,0,0xc5e1a5,'Sibling room');RM(1,3.5,-14,11,-7,BATH,'Bathroom');
 W(0,-11,0,11,0,EXT,[[1.5,2.2,'win'],[8,2.2,'win'],[12,2.2,'door'],[18,3,'win']],{...E,door:0x7b1f1f});
 W(0,-11,-14,11,-14,EXT,[[2.5,2.4,'win',1.5],[7,2.4,'win',1.5],[11,2.2,'door'],[18,2.4,'win']],E);   // kitchen windows sit above the counter
 W(0,-11,-14,-11,0,EXT,[[3.5,2.4,'win'],[10.5,2.4,'win']],E);W(0,11,-14,11,0,EXT,[[2,2.2,'door']],E);
 W(0,-1.5,-14,-1.5,0,IN,[[3.5,3,'open'],[10.5,3.5,'open']]);W(0,3.5,-14,3.5,0,IN,[[1.3,2,'door'],[10.5,3.5,'open']]);W(0,-11,-7,-1.5,-7,IN,[[8.2,2.4,'open']]);W(0,3.5,-7,11,-7,IN,[]);
 W(1,-11,0,11,0,EXT,[[3,2.4,'win'],[6.5,2.4,'win'],[12.5,2,'win'],[18,2.4,'win']],E);W(1,-11,-14,11,-14,EXT,[[5,2.4,'win'],[18,1.6,'win']],E);
 W(1,-11,-14,-11,0,EXT,[[3.5,2.4,'win'],[10.5,2.4,'win']],E);W(1,11,-14,11,0,EXT,[[3.5,2.4,'win'],[10.5,2.4,'win']],E);
 W(1,-1.5,-14,-1.5,0,IN,[[3.5,2,'door'],[10.5,2,'door']]);W(1,3.5,-14,3.5,0,IN,[[1.3,2,'door'],[10.5,2,'door']]);W(1,-11,-7,-1.5,-7,IN,[]);W(1,3.5,-7,11,-7,IN,[]);
 HV.stairs(0,.95,-11.4,3.35,-5.4,'-z',0x8d6e4f);
 HV.roof(b,-11,-14,11,0,2*ST,'gableX',0x5d4037,{rise:4});
 // porch with a roof
 {const P=HV.pen(0,1,1.6,0);P.b(8,.12,3.2,0xbfb6a6,0,.06,0);[-3.8,3.8].forEach(x=>P.b(.3,ST-.2,.3,TR,x,(ST-.2)/2,1.4).col(.4,.4,x,1.4));HV.roofBox(b,8.6,.3,3.6,0x5d4037,1,ST,1.6)}
 // ground floor
 HF.sofa(0,-6.4,-1.2,2,{len:4.4,c:0x6d4c41});HF.armchair(0,-10,-2,1,{c:0x8d6e63});HF.coffee(0,-6.4,-3.6,0);HF.rug(0,-6.4,-3.6,6,4,0x8e6e53);C.tv(0,-6.4,-6.5,0,{d:2.6});HF.floorLamp(0,-10.2,-.8);HF.plant(0,-2.4,-.8);HF.plant(0,-10.2,-6.3,{s:.8});
 C.kitchen(0,-6.5,-13.4,0,{len:5,c:0xfff8e1,top:0x795548});HF.dining(0,-8.5,-9.8,1,{seats:4});
 HF.dining(0,7.2,-3.5,1,{seats:4,ends:1});HF.dresser(0,10.4,-3.5,3,{w:2.6,c:0x6d4c41});HF.chandelier(0,7.2,-3.5,{s:.7});
 HF.washer(0,9.5,-13.4,0);HF.shelf(0,6.2,-13.4,0,{w:2.4});HF.art(0,2.5,-13.8,0,{w:1.4,h:1,c:[0x1565c0,0xffffff,0xc62828]});
 // upstairs
 if(!gar){C.bed(1,-8.7,-4.6,0,{});C.trophies(1,-5.2,-6.7,3.6);C.gaming(1,-3.3,-.9,2);C.gym(1,-6,-1.9,2,{compact:1});HF.dresser(1,-10.4,-1.4,1,{w:1.6})}   // the gym used to stand in your doorway
 else{HF.desk(1,-8,-6.3,0,{w:2.4});HF.shelf(1,-3.2,-6.3,0,{w:2.2});HF.boxes(1,-10,-1.6,{k:3});HF.rug(1,-6,-3.5,4,3,0xf8bbd0)}
 HF.bed(1,-8.4,-11,0,{king:1,c:0xa1887f});HF.dresser(1,-3.4,-13.4,0,{mirror:1});HF.wardrobe(1,-10.4,-8.4,1,{w:2});
 HF.bed(1,8.4,-4.2,0,{single:1,c:0x7cb342});HF.desk(1,5.4,-.8,2,{w:2});HF.bookshelf(1,10.5,-1.6,3,{w:2});
 HF.tub(1,9.8,-11.2,0);HF.toilet(1,5.4,-7.6,2);HF.vanity(1,7,-13.4,0);HF.plant(1,-1,-.8,{s:.7});
 // ---- the garage ----
 const g=HV.bld(gar?'Your garage':'Garage',11,-12,19,0,0);
 RM(0,11,-12,19,0,CONC,gar?'Your garage':'Garage');
 W(0,11,0,19,0,EXT,[[4,5.6,'open',0,4.0]],E);W(0,11,-12,19,-12,EXT,[[4,2.4,'win']],E);W(0,19,-12,19,0,EXT,[[2,2,'door']],{...E,door:0x546e7a});
 HV.roof(g,11,-12,19,0,ST,'gableX',0x5d4037,{rise:2.2});
 HV.roofBox(g,5.5,.08,3.4,0xeeeeee,15,ST-.35,-1.9);HV.roofBox(g,.1,.1,3.6,0x9e9e9e,12.4,ST-.25,-1.9);HV.roofBox(g,.1,.1,3.6,0x9e9e9e,17.6,ST-.25,-1.9);// the door rolled up along its ceiling track
 if(gar){C.mattress(0,12.45,-9.6,0);C.trophies(0,14,-11.7,2.4);HF.heater(0,17.2,-11.2,0);HF.boxes(0,16.05,-11.35,{k:1});HF.workbench(0,18.4,-6.8,3);HF.shelf(0,18.4,-4.4,3,{w:2.4});
  HV.pen(0,11.9,-6.3,1).b(.9,1,.9,0xe0e0e0,0,.5,0).b(.95,.06,.95,0x9e9e9e,0,1.02,0).col(.9,.9,0,0);
  HV.pen(0,15,-6,0).b(.05,.6,.05,0x333333,0,ST-.4,0).b(.3,.3,.3,'efff3c4',0,ST-.8,0);
  C.tv(0,11.65,-2.9,1,{d:2.4,size:1});C.gaming(0,18.4,-1.45,3);C.gym(0,14.8,-5.6,0,{compact:1});   // nothing walls in the mattress / TV / trophies any more
  HV.grab(0,()=>{try{const T=(S.T&&S.T[0])||{n:'TEAM',c1:'#2255aa',c2:'#ffffff'};posterM(3,1.4,(t,w,h)=>{t.fillStyle=T.c1||'#2255aa';t.fillRect(0,0,w,h);t.fillStyle=T.c2||'#fff';t.font='900 '+Math.round(h*.42)+'px Impact,sans-serif';t.textAlign='center';t.textBaseline='middle';t.fillText(String(T.n||'TEAM').toUpperCase().slice(0,14),w/2,h/2)},17.2,3.1,-11.75,0)}catch(e){}})}
 else{HF.car(15,-6,0,{c:0x8d6e63,n:0});HF.shelf(0,17.9,-3.4,3,{w:3});HF.boxes(0,12.2,-11.2,{k:3});HF.workbench(0,16.4,-11.4,0)}
 // yard
 HF.car(15,7,2,{c:0x546e7a});HF.mailbox(3.2,13.8);HF.tree(-7,8);HF.tree(-16,4,{s:1.1});HF.tree(12,-26,{s:1.2});HF.bush(-3.6,1.3);HF.bush(5.6,1.3);HF.bush(-9,1.3);
 HF.fence(-20,-14,-20,-32);HF.fence(20,-14,20,-32);HF.fence(-20,-32,20,-32);HF.fence(-20,-14,-11.45,-14);HF.fence(19.45,-14,20,-14);HF.grill(-4,-19,0);HF.patio(3,-20);
 C.dogPark(8,-30,18,-22);
 const R={spawn:{x:1,z:7,ry:0},leave:[1,12.8],front:[1,0],liv:[-3.6,-3.6],fam:[-4.6,-8.6],sib:[-4,-11.4],dog:[-4.2,-5.6],guest:[5.5,-1.4],cr:[-9.2,-5.6],pkg:[3.2,2.4],bd:[-26,26,-31,14]};
 if(gar){R.spawn={x:15,z:6,ry:0};R.leave=[15,12.8];R.front=[15,0];R.cr=[13.2,-2.4];R.pkg=[17.4,1.4];R.guest=[16.2,-3.6]}
 return R}
HVP.parents=parents;HVP.garage=parents;
})();
