// ===== 🏠 HOUSES v2 — furniture & grounds (merged boxes; each piece faces local +z, its back at local -z) =====
// f(n, x, z, r, opts): storey n, position x,z, r quarter turns (0: faces +z, 1: faces +x, 2: faces -z, 3: faces -x)
(()=>{
const P_=(n,x,z,r)=>HV.pen(n,x,z,r),S_=(x,z,r)=>HV.site(x,z,r);
const WOOD=0x8a5a33,DARK=0x3e2723,WHITE=0xf5f5f5,STEEL=0xb0b7bf,BLACK=0x1d1d1f;
const F={};window.HF=F;
const tc=()=>{try{const T=S.T&&S.T[0];return [hexC(T&&T.c1||'#2255aa'),hexC(T&&T.c2||'#ffffff')]}catch(e){return[0x2255aa,0xffffff]}};F.tc=tc;
// ---- bedroom ----
F.bed=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||(o.king?3:o.single?1.6:2.4),L=o.single?3:3.4,fr=o.frame||WOOD;
 P.b(w+.2,.5,L,fr,0,.25,0).b(w,.35,L-.2,WHITE,0,.65,.05).b(w+.02,.36,L*.55,o.c||tc()[0],0,.7,L*.2).b(w+.2,1.5,.18,fr,0,.75,-L/2);
 for(let i=0;i<(w>2?2:1);i++)P.b(w>2?w/2-.3:w-.4,.22,.55,0xffffff,w>2?(i?w/4:-w/4):0,.92,-L/2+.5);
 if(!o.noStands){[-1,1].forEach(s=>{P.b(.7,.7,.6,fr,s*(w/2+.55),.35,-L/2+.4).b(.25,.4,.25,0xffe9b0,s*(w/2+.55),.95,-L/2+.4)})}
 P.col(w+(o.noStands?.2:1.6),L,0,0);return P};
F.mattress=(n,x,z,r,o={})=>{const P=P_(n,x,z,r);P.b(2.2,.3,3.2,0xd8d0c0,0,.15,0).b(2.26,.08,2.04,0x2c3e70,0,.32,.4).b(.9,.18,.5,0xeeeeee,-.5,.36,-1.2).b(.9,.18,.5,0xeeeeee,.5,.36,-1.2);P.col(2.2,3.2,0,0);return P};
F.dresser=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||2;P.b(w,1.3,.7,o.c||WOOD,0,.65,0);for(let i=0;i<3;i++)P.b(w-.15,.02,.02,DARK,0,.3+i*.4,.36);if(o.mirror)P.b(w*.7,1.2,.06,0xcfe8f5,0,2.1,-.3);P.col(w,.7,0,0);return P};
F.wardrobe=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||2.2;P.b(w,3,.8,o.c||WOOD,0,1.5,0).b(.04,2.8,.02,DARK,0,1.5,.41).b(.1,.4,.06,0xd4af37,-.15,1.6,.43).b(.1,.4,.06,0xd4af37,.15,1.6,.43);P.col(w,.8,0,0);return P};
F.closetRack=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||3,cols=[0x2c3e50,0xffffff,0xc0392b,0x7f8c8d,0x16a085,0x34495e,0xf39c12,BLACK];P.b(w,.06,.06,STEEL,0,2.6,0).b(.06,2.6,.06,STEEL,-w/2,1.3,0).b(.06,2.6,.06,STEEL,w/2,1.3,0);
 for(let i=0;i<Math.floor(w/.32);i++)P.b(.08,1.2,.7,cols[i%cols.length],-w/2+.25+i*.32,1.95,0);P.b(w,.1,.6,WOOD,0,.4,0);for(let i=0;i<Math.floor(w/.5);i++)P.b(.3,.15,.45,i%2?WHITE:BLACK,-w/2+.35+i*.5,.55,0);P.col(w,.8,0,0);return P};
// ---- living ----
F.sofa=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),L=o.len||4,c=o.c||0x3b3b4a;P.b(L,.5,1.2,c,0,.45,0).b(L,1.1,.35,c,0,.75,-.45).b(.35,.8,1.2,c,-L/2+.17,.6,0).b(.35,.8,1.2,c,L/2-.17,.6,0);for(let i=0;i<Math.max(2,Math.round(L/1.4));i++){const k=Math.max(2,Math.round(L/1.4)),cw=(L-.8)/k;P.b(cw-.06,.18,.9,c+0x0a0a0a,-L/2+.4+cw*(i+.5),.78,.1)}P.b(.5,.4,.15,o.p||tc()[0],-L/2+.8,1.05,-.2);P.col(L,1.2,0,0);return P};
F.sectional=(n,x,z,r,o={})=>{F.sofa(n,x,z,r,{len:o.len||5,c:o.c});const P=P_(n,x,z,r),c=o.c||0x3b3b4a,L=o.len||5;P.b(1.2,.5,2.4,c,L/2-.6,.45,1.8).b(.35,1.1,2.4,c,L/2+.0,.75,1.8).b(1.1,.18,2.2,c+0x0a0a0a,L/2-.65,.78,1.8);P.col(1.3,2.4,L/2-.6,1.8);return P};
F.armchair=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),c=o.c||0x6d4c41;P.b(1.3,.5,1.2,c,0,.45,0).b(1.3,1.1,.3,c,0,.75,-.45).b(.25,.75,1.2,c,-.55,.6,0).b(.25,.75,1.2,c,.55,.6,0);P.col(1.3,1.2,0,0);return P};
F.coffee=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||2.2;P.b(w,.12,1.1,o.c||DARK,0,.55,0).b(w-.2,.45,.9,o.c2||WOOD,0,.25,0).b(.5,.08,.35,0xc0392b,-.4,.65,.1);P.col(w,1.1,0,0);return P};
F.rug=(n,x,z,w,d,c)=>{P_(n,x,z,0).b(w,.03,d,c||0x8e6e53,0,.075,0)};
F.tv=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),s=o.size||1,w=1.6+s*1.3,h=w*.56;P.b(w+.12,h+.12,.14,BLACK,0,(o.y||1.9),-.05).b(w,h,.05,'e2a6bd8',0,(o.y||1.9),.03).b(w*.6,h*.2,.02,'e5dade2',-w*.1,(o.y||1.9)+h*.12,.06);
 if(!o.wall){P.b(Math.max(2.4,w*.8),.6,.6,o.stand||DARK,0,.3,.05);P.col(Math.max(2.4,w*.8),.6,0,.05)}if(s>=2){[-1,1].forEach(q=>P.b(.35,1.2,.35,BLACK,q*(w/2+.5),.6,.1))}return P};
F.oldTv=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(1.2,.9,1,0x3a3a3a,0,1.25,0).b(.9,.65,.04,'e3d6b8a',0,1.27,.51).b(1.4,.8,.9,WOOD,0,.4,0);P.col(1.4,1,0,0);return P};
F.fireplace=(n,x,z,r,o={})=>{const P=P_(n,x,z,r);P.b(3,2.4,.8,o.c||0xb0a89a,0,1.2,0).b(1.6,1.1,.3,0x1b1b1b,0,.6,.3).b(1.2,.5,.1,'eff7a1a',0,.35,.42).b(3.4,.15,1,o.c2||WOOD,0,2.45,.05);P.col(3,.8,0,0);return P};
F.bookshelf=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||2.4,h=o.h||3.2,cols=[0xc0392b,0x2980b9,0x27ae60,0xf1c40f,0x8e44ad,0xecf0f1,0x34495e,0xd35400];P.b(w,h,.5,o.c||WOOD,0,h/2,0);
 const rows=Math.floor(h/.75);for(let r_=0;r_<rows;r_++){let xx=-w/2+.15;let i=r_*3;while(xx<w/2-.2){const bw=.08+((i*7)%5)*.02,bh=.4+((i*3)%4)*.06;P.b(bw,bh,.36,cols[i%cols.length],xx+bw/2,.15+r_*.75+bh/2,.1);xx+=bw+.02;i++}}P.col(w,.5,0,0);return P};
F.plant=(n,x,z,o={})=>{const P=P_(n,x,z,0),s=o.s||1;P.b(.5*s,.6*s,.5*s,o.pot||0xd7ccc8,0,.3*s,0).sph(.55*s,o.c||0x2e7d32,0,1.05*s,0,1.2).sph(.4*s,0x388e3c,.15*s,1.5*s,.1*s);return P};
F.floorLamp=(n,x,z)=>{P_(n,x,z,0).b(.4,.06,.4,BLACK,0,.03,0).b(.06,2.4,.06,BLACK,0,1.2,0).cyl(.35,.45,.5,'efff3d6',0,2.5,0,10)};
F.pendant=(n,x,z,o={})=>{const y=o.y||(HV.ST-.1);P_(n,x,z,0).b(.03,o.drop||1,.03,BLACK,0,y-(o.drop||1)/2,0).cyl(.25,.45,.4,o.c||BLACK,0,y-(o.drop||1)-.15,0,10).b(.3,.06,.3,'efff3c4',0,y-(o.drop||1)-.36,0)};
F.chandelier=(n,x,z,o={})=>{const y=o.y||(HV.ST-.1),s=o.s||1,P=P_(n,x,z,0);P.b(.04,.8,.04,0xd4af37,0,y-.4,0).cyl(.9*s,.5*s,.12,0xd4af37,0,y-.9,0,12).cyl(.6*s,.25*s,.5*s,'efff7da',0,y-1.15,0,10);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;P.b(.08,.3*s,.08,'effffff',Math.cos(a)*.95*s,y-1.05,Math.sin(a)*.95*s)}return P};
F.art=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||1.8,h=o.h||1.3,y=o.y||2.4,c=o.c||[0xe74c3c,0x3498db,0xf1c40f];P.b(w+.16,h+.16,.06,o.frame||0xd4af37,0,y,0).b(w,h,.04,0xfaf3e0,0,y,.03);c.forEach((q,i)=>P.b(w*(.25+i*.08),h*(.3+((i*37)%4)*.1),.02,q,-w*.25+i*w*.25,y-h*.1+i*.08,.065+i*.02));return P};
F.statue=(n,x,z,o={})=>{const P=P_(n,x,z,0),c=o.c||0xeeeeee;P.b(1,1,1,0x9e9e9e,0,.5,0).b(.5,1.3,.4,c,0,1.65,0).sph(.25,c,0,2.5,0).b(.18,.9,.18,c,-.35,1.9,0).b(.18,.9,.18,c,.35,2.0,.1);P.col(1,1,0,0);return P};
F.piano=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(2.4,.35,2.8,BLACK,0,1.05,0).b(2.4,.08,.5,WHITE,0,1.2,1.3).b(2.2,.06,.4,BLACK,0,1.24,1.27);[[-1,-1.2],[1,-1.2],[0,1.1]].forEach(([a,b])=>P.b(.15,.9,.15,BLACK,a,.45,b));P.b(1.2,.5,.5,BLACK,0,.5,2);P.col(2.4,2.8,0,0);return P};
F.poolTable=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(2.6,.2,4.4,0x1b5e20,0,1,0).b(2.9,.25,4.7,DARK,0,.95,0);[[-1.1,-2],[1.1,-2],[-1.1,2],[1.1,2]].forEach(([a,b])=>P.b(.3,.85,.3,DARK,a,.42,b));P.sph(.08,WHITE,0,1.18,1.2).sph(.08,0xc0392b,0,1.18,-1).sph(.08,0xf1c40f,.2,1.18,-1.2);P.col(2.9,4.7,0,0);return P};
F.bar=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||4;P.b(w,1.2,.8,o.c||DARK,0,.6,0).b(w+.2,.1,1,0x212121,0,1.25,0);for(let i=0;i<Math.floor(w/1.1);i++){const sx=-w/2+.55+i*1.1;P.cyl(.25,.25,.1,0xc0392b,sx,.95,.9,10).b(.08,.9,.08,STEEL,sx,.45,.9)}
 P.b(w,2.6,.4,DARK,0,1.3,-1.4);for(let i=0;i<Math.floor(w/.35);i++)P.b(.12,.45,.12,[0x2e7d32,0x8d6e63,0xfbc02d,0x6a1b9a][i%4],-w/2+.25+i*.35,1.9,-1.15);P.col(w,.8,0,0);P.col(w,.4,0,-1.4);return P};
// ---- kitchen & dining ----
F.kitchen=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),L=o.len||5,cab=o.c||0xf5f5f5,top=o.top||0x37474f;P.b(L,1.1,.9,cab,0,.55,0).b(L+.04,.08,.95,top,0,1.14,0);
 if(!o.noUpper){P.b(L,1,.5,cab,0,2.7,-.2);for(let i=0;i<Math.floor(L/.9);i++)P.b(.02,.9,.02,0x9e9e9e,-L/2+.9*(i+1),2.7,.06)}P.b(.9,.04,.6,0x9e9e9e,-L*.15,1.19,0).b(.06,.4,.06,STEEL,-L*.15,1.4,-.3);
 P.b(.9,.04,.7,BLACK,L*.2,1.19,0);[[-.2,-.15],[.2,-.15],[-.2,.15],[.2,.15]].forEach(([a,b])=>P.b(.15,.02,.15,0x616161,L*.2+a,1.22,b));
 if(!o.noFridge){P.b(1.1,2.8,.95,o.fridge||STEEL,L/2+.6,1.4,0).b(.04,2.6,.02,0x616161,L/2+.6,1.4,.48);P.col(1.1,.95,L/2+.6,0)}P.col(L,.9,0,0);return P};
F.island=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||3.2;P.b(w,1.1,1.3,o.c||0x37474f,0,.55,0).b(w+.2,.1,1.5,o.top||0xeeeeee,0,1.15,0);for(let i=0;i<Math.floor(w/1.1);i++){const sx=-w/2+.55+i*1.1;P.cyl(.22,.22,.1,BLACK,sx,.95,1.1,8).b(.06,.9,.06,STEEL,sx,.45,1.1)}P.col(w+.2,1.5,0,0);return P};
F.dining=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),seats=o.seats||4,L=Math.max(2,seats/2*1.1+.4),c=o.c||WOOD;P.b(1.4,.1,L,c,0,1.05,0);[[-.6,-L/2+.2],[.6,-L/2+.2],[-.6,L/2-.2],[.6,L/2-.2]].forEach(([a,b])=>P.b(.1,1,.1,c,a,.5,b));
 for(let i=0;i<seats/2;i++){const cz=-L/2+.55+i*1.1;[-1,1].forEach(s=>P.b(.55,.08,.55,o.ch||DARK,s*1.05,.65,cz).b(.08,.9,.55,o.ch||DARK,s*1.33,1.1,cz).b(.06,.65,.06,o.ch||DARK,s*1.05,.32,cz))}
 if(o.ends){[-1,1].forEach(s=>P.b(.55,.08,.55,o.ch||DARK,0,.65,s*(L/2+.45)).b(.55,1,.08,o.ch||DARK,0,1.1,s*(L/2+.72)))}P.b(.3,.4,.3,0xffffff,0,1.3,0).sph(.2,0xe57373,0,1.6,0);P.col(2.6,L+(o.ends?1:0),0,0);return P};
// ---- bathroom ----
F.toilet=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(.6,.45,.8,WHITE,0,.22,0).b(.65,.1,.75,WHITE,0,.48,.05).b(.65,.7,.25,WHITE,0,.8,-.35);P.col(.6,.8,0,0);return P};
F.vanity=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||1.4;P.b(w,1,.6,o.c||WOOD,0,.5,0).b(w,.06,.62,0xeeeeee,0,1.03,0).b(.5,.06,.35,0xdfe6e9,0,1.08,.05).b(.05,.25,.05,STEEL,0,1.2,-.2).b(w*.8,1.2,.04,0xcfe8f5,0,2.1,-.28);P.col(w,.6,0,0);return P};
F.tub=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(1.6,.8,3,WHITE,0,.4,0).b(1.3,.06,2.6,'water',0,.7,0);P.col(1.6,3,0,0);return P};
F.shower=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(1.6,.1,1.6,0xdfe6e9,0,.1,0).b(1.6,2.6,.05,'glass',0,1.4,.8).b(.05,2.6,1.6,'glass',.8,1.4,0).b(.3,.06,.3,STEEL,0,2.6,-.6);P.col(1.6,1.6,0,0);return P};
// ---- work & play ----
F.desk=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||2.2;P.b(w,.08,1,o.c||WOOD,0,1.05,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>P.b(.08,1,.08,o.c||WOOD,a*(w/2-.1),.5,b*.4));P.b(1,.6,.06,BLACK,0,1.5,-.3).b(.9,.5,.02,'e4fc3f7',0,1.5,-.26);
 P.b(.7,.08,.7,BLACK,0,.7,.9).b(.7,.9,.1,BLACK,0,1.2,1.25);P.col(w,1,0,0);return P};
F.gaming=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),pro=o.pro;P.b(2.6,.08,1,BLACK,0,1.05,0).b(.08,1,.9,BLACK,-1.2,.5,0).b(.08,1,.9,BLACK,1.2,.5,0);(pro?[-1.1,0,1.1]:[0]).forEach((q,i)=>P.b(1,.62,.06,BLACK,q,1.55,-.3).b(.92,.54,.02,pro?(i==1?'eff2fd1':'e7c4dff'):'e2ecc71',q,1.55,-.26));
 P.b(.4,.5,.4,BLACK,1,1.35,.1).b(.05,.42,.05,'e00e5ff',1,1.35,.32);P.b(.8,.1,.8,pro?0xff2fd1:0xc0392b,0,.72,1.1).b(.8,1.4,.15,pro?0xff2fd1:0xc0392b,0,1.4,1.5);if(pro){P.b(2.8,.06,.06,'eff2fd1',0,.05,-.5).b(.06,.06,.9,'e00e5ff',-1.3,.09,.05).b(.3,.3,.3,BLACK,-1.3,2.4,-.4)}P.col(2.6,1,0,0);return P};
F.gym=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),pro=o.pro;if(o.compact){P.b(3,.04,3.4,0x263238,0,.07,0).b(.12,2.4,.12,STEEL,-.8,1.2,-1.4).b(.12,2.4,.12,STEEL,.8,1.2,-1.4).b(2.2,.08,.08,STEEL,0,1.5,-1.25).cyl(.35,.35,.12,BLACK,-1.15,1.5,-1.25,12).cyl(.35,.35,.12,BLACK,1.15,1.5,-1.25,12).b(.6,.45,1.6,BLACK,0,.32,-.1);for(let i=0;i<4;i++)P.b(.4,.16,.16,BLACK,-.9+i*.6,.2,1.3);if(pro)P.b(.5,.5,.5,0xc0392b,1.1,.25,.6);P.col(2.2,.6,0,-1.35);P.col(.6,1.6,0,-.1);return P}P.b(6,.04,5,0x263238,0,.07,0);// mat
 P.b(.15,2.6,.15,STEEL,-1.6,1.3,-1.8).b(.15,2.6,.15,STEEL,-.2,1.3,-1.8).b(1.6,.1,.1,STEEL,-.9,2.6,-1.8).b(2.2,.08,.08,STEEL,-.9,1.6,-1.6).cyl(.35,.35,.12,BLACK,-2,1.6,-1.6,12).cyl(.35,.35,.12,BLACK,.2,1.6,-1.6,12);
 P.b(.6,.5,1.8,BLACK,-.9,.35,-.6);P.b(1,.9,2,0x37474f,1.8,.45,-1).b(1,.06,1.8,BLACK,1.8,.92,-1).b(.8,1.2,.1,0x37474f,1.8,1.5,-1.95).b(.6,.4,.04,'e4fc3f7',1.8,2.1,-1.9);
 for(let i=0;i<(pro?6:3);i++)P.b(.5,.18,.18,BLACK,-2.6+i*.5,.25,1.8);P.b(pro?3.2:1.6,.5,.4,STEEL,-1.3+(pro?.8:0),.3,1.8);if(pro){P.b(.9,1.8,.9,0x37474f,2.2,.9,1.4).b(.6,.6,.6,0xc0392b,-2.4,1.5,1.2).b(1.5,.05,1.5,0xf1c40f,0,.1,.6)}
 P.col(1.6,.8,-.9,-1.7);P.col(.6,1.8,-.9,-.6);P.col(1,2,1.8,-1);return P};
F.theater=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||8,d=o.d||9,rows=o.rows||3;P.b(w*.85,w*.85*.45,.1,'ef5f5f5',0,2.5,-d/2+.2).b(w*.9,.3,.2,BLACK,0,.15,-d/2+.25);
 for(let i=0;i<rows;i++){const zz=-d/2+3.5+i*1.7,yy=i*.35;if(i)P.b(w,yy,1.7,0x4a148c,0,yy/2,zz);const k=Math.floor((w-1)/1.2);for(let j=0;j<k;j++){const xx=-(k-1)*.6+j*1.2;P.b(1,.5,1,0xb71c1c,xx,yy+.45,zz).b(1,1,.25,0xb71c1c,xx,yy+.9,zz+.45).b(.15,.65,1,0x7f0000,xx-.55,yy+.6,zz)}P.col(w,1.2,0,zz)}
 for(let i=0;i<4;i++){P.b(.15,.15,.15,'effe082',-w/2+.15,.4,-d/2+1+i*2).b(.15,.15,.15,'effe082',w/2-.15,.4,-d/2+1+i*2)}return P};
F.court=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||14,d=o.d||24,c=o.c||0xc8955c;P.b(w,.04,d,c,0,.08,0).b(w-1,.02,.12,WHITE,0,.11,0).cyl(1.8,1.8,.02,0xffffff,0,.105,0,24).cyl(1.68,1.68,.03,c,0,.11,0,24);
 [-1,1].forEach(s=>{const zz=s*(d/2-.6);P.b(4,.02,5.5,tc()[0],0,.105,s*(d/2-2.9)).b(.25,3.6,.25,0x37474f,0,1.8,zz).b(1.8,1.2,.08,WHITE,0,3.9,zz-s*.6).cyl(.3,.3,.06,0xe65100,0,3.4,zz-s*1,12);P.col(.3,.3,0,zz)});return P};
F.trophies=(n,x,z,r,w)=>{HV.grab(n,()=>troShelf(x,n*HV.ST+1.6,z,w||5,1,null,null))};
// ---- outdoors ----
F.tree=(x,z,o={})=>{const P=S_(x,z,0),s=o.s||1,n=o.n||0;const Q=n?HV.pen(n,x,z,0):P;Q.b(.5*s,3*s,.5*s,0x6d4c41,0,1.5*s,0).sph(1.8*s,o.c||0x2e7d32,0,3.8*s,0,1.1).sph(1.3*s,0x388e3c,.6*s,4.8*s,.3*s);if(!o.noCol)Q.col(.8*s,.8*s,0,0);return Q};
F.palm=(x,z,o={})=>{const s=o.s||1,P=o.n?HV.pen(o.n,x,z,0):S_(x,z,0);for(let i=0;i<8;i++)P.b(.4*s,.8*s,.4*s,0x8d6e63,i*.08*s,.4*s+i*.78*s,0);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;P.b(.5*s,.12*s,2.6*s,0x43a047,.64*s+Math.sin(a)*1.2*s,6.5*s,Math.cos(a)*1.2*s)}P.sph(.5*s,0x2e7d32,.64*s,6.6*s,0);if(!o.noCol)P.col(.6*s,.6*s,0,0);return P};
F.bush=(x,z,o={})=>{S_(x,z,0).sph(o.s||.8,o.c||0x43a047,0,(o.s||.8)*.7,0,.8)};
F.hedge=(x0,z0,x1,z1,o={})=>{const w=Math.abs(x1-x0)||.9,d=Math.abs(z1-z0)||.9;S_((x0+x1)/2,(z0+z1)/2,0).b(w,o.h||1.3,d,o.c||0x2e7d32,0,(o.h||1.3)/2,0).col(w,d,0,0)};
F.fence=(x0,z0,x1,z1,o={})=>{const alongX=Math.abs(z1-z0)<1e-6,L=alongX?Math.abs(x1-x0):Math.abs(z1-z0),c=o.c||0xf5f5f5,h=o.h||1.3,P=S_(0,0,0),cx=(x0+x1)/2,cz=(z0+z1)/2,gap=o.gap||null;
 const seg=(a0,a1)=>{if(a1-a0<.05)return;const m=(a0+a1)/2,l=a1-a0,px=alongX?Math.min(x0,x1)+m:x0,pz=alongX?z0:Math.min(z0,z1)+m;if(o.wall){P.b(alongX?l:.4,h,alongX?.4:l,c,px,h/2,pz).b(alongX?l:.5,.15,alongX?.5:l,o.cap||0xbdbdbd,px,h+.07,pz)}else{P.b(alongX?l:.12,.12,alongX?.12:l,c,px,h*.8,pz).b(alongX?l:.12,.12,alongX?.12:l,c,px,h*.35,pz);for(let s=0;s<=l;s+=o.rail?2.5:.5)P.b(.12,h,.12,c,alongX?Math.min(x0,x1)+a0+s:px,h/2,alongX?pz:Math.min(z0,z1)+a0+s)}P.col(alongX?l:.4,alongX?.4:l,px,pz)};
 if(gap){seg(0,gap[0]-gap[1]/2);seg(gap[0]+gap[1]/2,L)}else seg(0,L)};
F.car=(x,z,r,o={})=>{const P=o.n!=null?HV.pen(o.n,x,z,r):S_(x,z,r),c=o.c||0x1565c0;P.b(2,.8,4.4,c,0,.75,0).b(1.8,.7,2.3,c,0,1.45,-.2).b(1.7,.6,.05,'glass',0,1.45,.96).b(1.7,.55,.05,'glass',0,1.45,-1.36);[[-1,-1.4],[1,-1.4],[-1,1.4],[1,1.4]].forEach(([a,b])=>P.b(.3,.7,.7,BLACK,a*.95,.35,b));P.b(.4,.15,.05,'efff59d',-.6,.85,2.21).b(.4,.15,.05,'efff59d',.6,.85,2.21).b(.4,.15,.05,'ee53935',-.6,.85,-2.21).b(.4,.15,.05,'ee53935',.6,.85,-2.21);P.col(2.1,4.5,0,0);return P};
F.grill=(x,z,r,o={})=>{const P=o.n!=null?HV.pen(o.n,x,z,r):S_(x,z,r);P.b(1.6,.9,.8,BLACK,0,.45,0).b(1.5,.5,.7,0x37474f,0,1.15,0).b(.5,.08,.8,STEEL,1.05,.9,0).b(.5,.08,.8,STEEL,-1.05,.9,0).b(.4,.06,.1,STEEL,0,1.2,.4);P.col(2.6,.8,0,0);return P};
F.patio=(x,z,o={})=>{const P=o.n!=null?HV.pen(o.n,x,z,0):S_(x,z,0);P.cyl(.9,.9,.08,WHITE,0,1,0,14).b(.08,1,.08,WHITE,0,.5,0).b(.06,2.6,.06,0x9e9e9e,0,1.3,0).cyl(.08,1.9,.6,o.c||0xe53935,0,2.6,0,12);[[0,1.2],[0,-1.2],[1.2,0],[-1.2,0]].forEach(([a,b])=>P.b(.5,.08,.5,WHITE,a,.6,b).b(.5,.6,.06,WHITE,a*1.2,.9,b*1.2));P.col(1.8,1.8,0,0);return P};
F.lounger=(x,z,r,o={})=>{const P=o.n!=null?HV.pen(o.n,x,z,r):S_(x,z,r);P.b(.8,.3,2.2,WHITE,0,.3,0).b(.75,.08,1.4,o.c||0x29b6f6,0,.48,.3).b(.75,.7,.1,o.c||0x29b6f6,0,.75,-.7);return P};
F.pool=(x,z,w,d,o={})=>{const P=o.n!=null?HV.pen(o.n,x,z,0):S_(x,z,0),deck=o.deck||0xe0d6c8;P.b(w+2.4,.1,d+2.4,deck,0,.05,0).b(w,.06,d,'water',0,.1,0).b(w+.3,.18,.25,WHITE,0,.12,-d/2-.12).b(w+.3,.18,.25,WHITE,0,.12,d/2+.12).b(.25,.18,d,WHITE,-w/2-.12,.12,0).b(.25,.18,d,WHITE,w/2+.12,.12,0);if(!o.noCol)P.col(w,d,0,0);return P};
F.hottub=(x,z,o={})=>{const P=o.n!=null?HV.pen(o.n,x,z,0):S_(x,z,0);P.cyl(1.7,1.7,.9,0xbcaaa4,0,.45,0,16).cyl(1.45,1.45,.06,'water',0,.88,0,16);P.col(3.2,3.2,0,0);return P};
F.helipad=(x,z,n)=>{const P=n!=null?HV.pen(n,x,z,0):S_(x,z,0);P.cyl(5,5,.15,0x424242,0,.08,0,24).cyl(4.6,4.6,.02,0xf5f5f5,0,.17,0,24).cyl(4.4,4.4,.03,0x424242,0,.18,0,24).b(.6,.02,3.4,0xffeb3b,-1,.2,0).b(.6,.02,3.4,0xffeb3b,1,.2,0).b(2,.02,.6,0xffeb3b,0,.2,0)};
F.heli=(x,z,n,r)=>{const P=n!=null?HV.pen(n,x,z,r||0):S_(x,z,r||0);P.b(1.8,1.6,3.6,0x263238,0,1.1,0).b(1.6,1,1.2,'glass',0,1.4,1.6).b(.4,.4,4,0x263238,0,1.5,-3.5).b(.1,.9,.6,0x263238,0,1.9,-5.3).b(.1,.1,9,0x9e9e9e,0,2.05,0).b(9,.1,.1,0x9e9e9e,0,2.05,0).b(.15,.15,3,BLACK,-.9,.25,0).b(.15,.15,3,BLACK,.9,.25,0);P.col(2,6,0,-1);return P};
F.lampPost=(x,z)=>{S_(x,z,0).b(.2,4.5,.2,BLACK,0,2.25,0).b(.5,.4,.5,'efff3c4',0,4.6,0)};
F.mailbox=(x,z)=>{S_(x,z,0).b(.12,1.1,.12,WOOD,0,.55,0).b(.4,.4,.7,0x1565c0,0,1.25,0)};
F.boat=(x,z,r,o={})=>{const P=S_(x,z,r),c=o.c||WHITE,L=o.len||9;P.b(2.8,1,L,c,0,.5,0).b(2,.8,1.4,c,0,.4,L/2+.4).b(2,1,3,0x37474f,0,1.5,-.5).b(1.9,.6,.05,'glass',0,1.7,1.02).b(2.6,.06,L-1,0x8d6e63,0,1.02,0);if(o.sail)P.b(.15,8,.15,STEEL,0,4.5,1).b(.05,6,3,WHITE,0,4.4,-.6)};
F.horse=(x,z,r,o={})=>{const P=S_(x,z,r),c=o.c||0x6d4c41;P.b(.7,.8,2,c,0,1.5,0).b(.5,1,.5,c,0,2.1,1.05).b(.4,.4,.9,c,0,2.55,1.5).b(.1,.6,.4,BLACK,0,2.3,.8);[[-.25,-.8],[.25,-.8],[-.25,.8],[.25,.8]].forEach(([a,b])=>P.b(.18,1.1,.18,c,a,.55,b));P.b(.1,.8,.1,BLACK,0,1.4,-1.05);P.col(.8,2.4,0,.3);return P};
F.hay=(x,z)=>{S_(x,z,0).b(1.4,1,1,0xe6c35c,0,.5,0).col(1.4,1,0,0)};
F.fountain=(x,z,o={})=>{const P=S_(x,z,0),s=o.s||1;P.cyl(3*s,3.2*s,.8,0xbdbdbd,0,.4,0,20).cyl(2.7*s,2.7*s,.06,'water',0,.78,0,20).cyl(.4,.5,2.2,0xbdbdbd,0,1.6,0,10).cyl(1.2*s,.8*s,.3,0xbdbdbd,0,2.7,0,14).cyl(1*s,1*s,.05,'water',0,2.83,0,14).cyl(.1,.25,.9,'ee3f2fd',0,3.3,0,8);P.col(6*s,6*s,0,0);return P};
F.boxes=(n,x,z,o={})=>{const P=P_(n,x,z,0),c=0xc69c6d;[[0,0,0,1],[1.1,0,.1,.9],[.5,1,0,.8],[0,0,1.1,.95],[1.1,0,1.2,1]].slice(0,o.k||5).forEach(([a,y,b,s])=>P.b(s,s*.8,s,c+((a*10)|0),a,y*.8+s*.4,b).b(s+.02,.05,.15,0x8d6e63,a,y*.8+s*.8,b));P.col(2.2,2.4,.55,.6);return P};
F.shelf=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||3;[0,.9,1.8,2.7].forEach(y=>P.b(w,.06,.7,0x9e9e9e,0,.2+y,0));[-1,1].forEach(s=>P.b(.06,3,.06,0x616161,s*w/2,1.5,.3).b(.06,3,.06,0x616161,s*w/2,1.5,-.3));for(let i=0;i<6;i++)P.b(.5,.45,.5,[0xc69c6d,0xd32f2f,0x1565c0,0x9e9e9e,0x2e7d32,0xffb300][i],-w/2+.4+(i%3)*1,.45+(i/3|0)*.9,0);P.col(w,.7,0,0);return P};
F.workbench=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(3,.12,1,WOOD,0,1.05,0).b(3,2,.06,0x8d6e63,0,2.2,-.45);[[-1.4,-.4],[1.4,-.4],[-1.4,.4],[1.4,.4]].forEach(([a,b])=>P.b(.1,1,.1,DARK,a,.5,b));[[-1,0xc62828],[-.4,0x616161],[.2,0x1565c0],[.8,0xf9a825]].forEach(([a,c])=>P.b(.12,.5,.08,c,a,2.2,-.4));P.b(.5,.3,.3,0xd32f2f,.9,1.25,0).b(.6,.08,.15,STEEL,-.6,1.15,.1);P.col(3,1,0,0);return P};
F.heater=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(.6,.9,.3,0x9e9e9e,0,.45,0).b(.45,.55,.04,'eff7043',0,.5,.16);return P};
F.washer=(n,x,z,r)=>{const P=P_(n,x,z,r);[-.5,.5].forEach(a=>P.b(.95,1.2,.9,WHITE,a,.6,0).cyl(.3,.3,.04,0x90a4ae,a,.6,.46));P.col(2,.9,0,0);return P};
F.sauna=(n,x,z,r)=>{const P=P_(n,x,z,r);P.b(3.6,.5,1,0xc8a165,0,.5,-1).b(3.6,.5,1,0xc8a165,0,1.1,-1.6).b(.8,.6,.8,0x424242,1.3,.3,1).b(.6,.2,.6,'eff5722',1.3,.7,1);P.col(3.6,1.8,0,-1.3);return P};
F.counterDesk=(n,x,z,r,o={})=>{const P=P_(n,x,z,r),w=o.w||4;P.b(w,1.2,1,o.c||0x37474f,0,.6,0).b(w+.2,.08,1.1,0xd4af37,0,1.24,0);P.col(w,1,0,0);return P};
F.elevDoor=(n,x,z,r)=>{P_(n,x,z,r).b(2.6,3.4,.2,0xb0b7bf,0,1.7,0).b(2.2,3,.1,0x90a4ae,0,1.5,.1)};
// people placed in a plan (copied from the base homeWalk, positioned by the plan)
F.people=function(spot,o){const LVp=o.lv||0,fam=S.fam||famEns(),k=wkKey(),O=[],mk=(jj,ap,x,z,ry,lb)=>{const m=mk3(jj,1.2,0,null,ap,1);m.position.set(x,LVp*HV.ST,z);m.rotation.y=ry||0;PL.add(m);if(lb){const s=lbl(lb);s.position.set(0,3.4,0);s.scale.set(3,.75,1);m.add(s)}return m},fsk=v=>cl(v||0,0,5);
 const [sx,sz]=spot.fam||spot.liv;if(o.atParents){if(fam.mom){const m=mk({c1:'#a8336b',c2:'#ffffff',d:0,pc:'#2b2b2b'},{fem:1,sk:fsk(fam.mom.sk),hr:fam.mom.hr!=null?fam.mom.hr:4,hcl:fam.mom.hc||'#3b2a1a',fh:0,ht:0,bd:1},sx-1.4,sz,Math.PI,'Mom');O.push({k:'hfam',who:'mom',n:fam.mom.n,x:m.position.x,z:m.position.z+.8,m,lv:0})}
  if(fam.dad){const m=mk({c1:'#3a5a8a',c2:'#ffffff',d:0,pc:'#2b2b2b'},{fem:0,sk:fsk(fam.dad.sk),hr:fam.dad.hr!=null?fam.dad.hr:1,hcl:fam.dad.hc||'#1b1b1b',fh:fam.dad.fh!=null?fam.dad.fh:3,ht:1,bd:2},sx+.4,sz,Math.PI,'Dad');O.push({k:'hfam',who:'dad',n:fam.dad.n,x:m.position.x,z:m.position.z+.8,m,lv:0})}
  (fam.sibs||[]).forEach((s,i)=>{if(s.age>=18&&!s.gar)return;const sc_=s.age<12?.75:1,[bx_,bz_]=spot.sib||[sx,sz-2.6],m=mk({c1:s.g=='b'?'#2e8b57':'#d35400',c2:'#ffffff',d:0,pc:'#2b2b2b'},{fem:s.g=='s'?1:0,sk:fsk(s.sk),hr:s.hr!=null?s.hr:(s.g=='s'?4:i%3),hcl:s.hc||'#3b2a1a',fh:0,ht:0,bd:s.g=='s'?0:1},bx_-1.6+i*1.6,bz_,Math.PI,s.n.split(' ')[0]);m.scale.multiplyScalar(sc_);O.push({k:'hfam',who:'s'+i,n:s.n,x:m.position.x,z:m.position.z+.8,m,lv:0})})}
 const [dx,dz]=spot.dog||[sx+2,sz+2];(fam.dogs||[]).forEach((d,i)=>{if(!o.atParents&&!S.dogMine)return;const m=dogM(d.b,dx-i*1.5,dz);m.position.y=LVp*HV.ST;O.push({k:'hdog',n:d.n,b:d.b,x:dx-i*1.5,z:dz+.8,dm:m,lv:LVp})});
 const [lx,lz]=spot.liv;if(S.gf&&(S.gf.status=='married'||S.gf.home||S.gf.vis==k)){const g_=S.gf,m=mk({c1:'#e84393',c2:'#ffffff',d:0,pc:'#2b2b2b'},{sk:2,hr:4,hcl:g_.hc||'#5a3825',fh:0,ht:0,bd:0},lx,lz,Math.PI,g_.n.split(' ')[0]);O.push({k:'hgf',n:g_.n,x:lx,z:lz+.8,m,lv:0})}
 const [gx,gz]=spot.guest||[lx-3,lz+1];(S.ph&&S.ph.c||[]).filter(c=>c.cameW==k&&c.pers!='gf').slice(0,4).forEach((c,i)=>{const m=mk({c1:'#555555',c2:'#ffffff',d:0,pc:'#2b2b2b'},{sk:Math.abs(hsh(c.n))%6,hr:c.pers=='mom'||/Sister/.test(c.role)?4:1,hcl:'#2b1b12',fh:1,ht:1,bd:1},gx+i*1.8,gz,Math.PI,c.n.split(' ')[0]);O.push({k:'hguest',n:c.n,ci:S.ph.c.indexOf(c),x:gx+i*1.8,z:gz+.8,m,lv:0})});
 O.forEach(q=>{if(q.lv===0&&LVp)q.lv=LVp});return O};
})();
