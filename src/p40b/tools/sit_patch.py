t=open('/home/claude/p40b/m284.js').read()
def R(a,b,cnt=1):
    global t
    assert t.count(a)==cnt,(t.count(a),a[:70])
    t=t.replace(a,b)
R("const P_=(n,x,z,r)=>HV.pen(n,x,z,r),S_=(x,z,r)=>HV.site(x,z,r);",
"""const P_=(n,x,z,r)=>HV.pen(n,x,z,r),S_=(x,z,r)=>HV.site(x,z,r);
// 🪑 a seat you can sit in (Tyler 2026-12-05: "All furniture you can sit down in, you should be able to sit down in"): the button is at
// the seat, sitting puts you on it facing the way the seat faces. lx,lz = the seat in the piece's frame, fx,fz = the way it faces, sy = seat top.
const SIT=(P,n,lx,lz,fx,fz,sy,nm,ex)=>{try{if(!HV.K)return null;const a=P.at(lx,lz),b=P.at(lx+fx,lz+fz);return HV.act(n||0,'hsit',nm||'Seat',a[0],a[1],{sy,ry:Math.atan2(b[0]-a[0],b[1]-a[1]),lab:'🪑 Sit',...(ex||{})})}catch(e){return null}};window.HVSIT=SIT;""")
R("P.b(.5,.4,.15,o.p||tc()[0],-L/2+.8,1.05,-.2);P.col(L,1.2,0,0);return P};",
  "P.b(.5,.4,.15,o.p||tc()[0],-L/2+.8,1.05,-.2);{const k=Math.max(2,Math.round(L/1.4)),cw=(L-.8)/k;for(let i=0;i<k;i++)SIT(P,n,-L/2+.4+cw*(i+.5),.1,0,1,.87,'Couch')}P.col(L,1.2,0,0);return P};")
R(".b(.25,.75,1.2,c,.55,.6,0);P.col(1.3,1.2,0,0);return P};",".b(.25,.75,1.2,c,.55,.6,0);SIT(P,n,0,.05,0,1,.7,'Armchair');P.col(1.3,1.2,0,0);return P};")
R("[-1,1].forEach(s=>P.b(.55,.08,.55,o.ch||DARK,s*1.05,.65,cz).b(.08,.9,.55,o.ch||DARK,s*1.33,1.1,cz).b(.06,.65,.06,o.ch||DARK,s*1.05,.32,cz))}",
  "[-1,1].forEach(s=>{P.b(.55,.08,.55,o.ch||DARK,s*1.05,.65,cz).b(.08,.9,.55,o.ch||DARK,s*1.33,1.1,cz).b(.06,.65,.06,o.ch||DARK,s*1.05,.32,cz);SIT(P,n,s*1.05,cz,-s,0,.69,'Chair')})}")
R("if(o.ends){[-1,1].forEach(s=>P.b(.55,.08,.55,o.ch||DARK,0,.65,s*(L/2+.45)).b(.55,1,.08,o.ch||DARK,0,1.1,s*(L/2+.72)))}",
  "if(o.ends){[-1,1].forEach(s=>{P.b(.55,.08,.55,o.ch||DARK,0,.65,s*(L/2+.45)).b(.55,1,.08,o.ch||DARK,0,1.1,s*(L/2+.72));SIT(P,n,0,s*(L/2+.45),0,-s,.69,'Chair')})}")
R("P.col(2.6,1,0,0);P.col(.9,.8,0,1.3);return P};","SIT(P,n,0,1.1,0,-1,.77,'Gaming chair');P.col(2.6,1,0,0);P.col(.9,.8,0,1.3);return P};")
R(".b(.7,.08,.7,BLACK,0,.7,.9).b(.7,.9,.1,BLACK,0,1.2,1.25);P.col(w,1,0,0);return P};",".b(.7,.08,.7,BLACK,0,.7,.9).b(.7,.9,.1,BLACK,0,1.2,1.25);SIT(P,n,0,.9,0,-1,.74,'Desk chair');P.col(w,1,0,0);return P};")
R(".b(.15,.65,1,0x7f0000,xx-.55,yy+.6,zz)}P.col(w,1.2,0,zz)}",
  ".b(.15,.65,1,0x7f0000,xx-.55,yy+.6,zz)}P.col(w,1.2,0,zz);try{if(HV.K){const a=P.at(w/2-.4,zz),c_=P.at(0,zz),f_=P.at(0,zz-1);HV.act(n,'hsit','Theater seat',a[0],a[1],{sx:c_[0],sz:c_[1],sy:yy+.7,ry:Math.atan2(f_[0]-c_[0],f_[1]-c_[1]),lab:'🎬 Sit in row '+(i+1)})}}catch(e){}}")
R(".b(.75,.7,.1,o.c||0x29b6f6,0,.75,-.7);return P};",".b(.75,.7,.1,o.c||0x29b6f6,0,.75,-.7);SIT(P,o.n,0,.3,0,1,.52,'Lounge chair');return P};")
R(".b(.65,.7,.25,WHITE,0,.8,-.35);P.col(.6,.8,0,0)",".b(.65,.7,.25,WHITE,0,.8,-.35);SIT(P,n,0,.1,0,1,.53,'Toilet');P.col(.6,.8,0,0)")
R("P.b(L,1.1,.9,cab,0,.55,0).b(L+.04,.08,.95,top,0,1.14,0);","P.b(L,1.32,.9,cab,0,.66,0).b(L+.04,.08,.95,top,0,1.36,0);")
R("P.b(.9,.04,.6,0x9e9e9e,-L*.15,1.19,0).b(.06,.4,.06,STEEL,-L*.15,1.4,-.3);","P.b(.9,.04,.6,0x9e9e9e,-L*.15,1.41,0).b(.06,.4,.06,STEEL,-L*.15,1.62,-.3);")
R("P.b(.9,.04,.7,BLACK,L*.2,1.19,0);[[-.2,-.15],[.2,-.15],[-.2,.15],[.2,.15]].forEach(([a,b])=>P.b(.15,.02,.15,0x616161,L*.2+a,1.22,b));",
  "P.b(.9,.04,.7,BLACK,L*.2,1.41,0);[[-.2,-.15],[.2,-.15],[-.2,.15],[.2,.15]].forEach(([a,b])=>P.b(.15,.02,.15,0x616161,L*.2+a,1.44,b));")
R("if(!o.noUpper){P.b(L,1,.5,cab,0,2.7,-.2);for(let i=0;i<Math.floor(L/.9);i++)P.b(.02,.9,.02,0x9e9e9e,-L/2+.9*(i+1),2.7,.06)}",
  "if(!o.noUpper){P.b(L,1,.5,cab,0,2.95,-.2);for(let i=0;i<Math.floor(L/.9);i++)P.b(.02,.9,.02,0x9e9e9e,-L/2+.9*(i+1),2.95,.06)}")
R("P.b(w,1.1,1.3,o.c||0x37474f,0,.55,0).b(w+.2,.1,1.5,o.top||0xeeeeee,0,1.15,0);for(let i=0;i<Math.floor(w/1.1);i++){const sx=-w/2+.55+i*1.1;P.cyl(.22,.22,.1,BLACK,sx,.95,1.1,8).b(.06,.9,.06,STEEL,sx,.45,1.1)}",
  "P.b(w,1.32,1.3,o.c||0x37474f,0,.66,0).b(w+.2,.1,1.5,o.top||0xeeeeee,0,1.37,0);for(let i=0;i<Math.floor(w/1.1);i++){const sx=-w/2+.55+i*1.1;P.cyl(.22,.22,.1,BLACK,sx,1.0,1.1,8).b(.06,.95,.06,STEEL,sx,.475,1.1);SIT(P,n,sx,1.1,0,-1,1.05,'Stool')}")
R("P.b(w,1.2,.8,o.c||DARK,0,.6,0).b(w+.2,.1,1,0x212121,0,1.25,0);for(let i=0;i<Math.floor(w/1.1);i++){const sx=-w/2+.55+i*1.1;P.cyl(.25,.25,.1,0xc0392b,sx,.95,.9,10).b(.08,.9,.08,STEEL,sx,.45,.9)}",
  "P.b(w,1.45,.8,o.c||DARK,0,.725,0).b(w+.2,.1,1,0x212121,0,1.5,0);for(let i=0;i<Math.floor(w/1.1);i++){const sx=-w/2+.55+i*1.1;P.cyl(.25,.25,.1,0xc0392b,sx,1.1,.95,10).b(.08,1.05,.08,STEEL,sx,.525,.95);SIT(P,n,sx,.95,0,-1,1.15,'Bar stool')}")
R("P.b(w,1,.6,o.c||WOOD,0,.5,0).b(w,.06,.62,0xeeeeee,0,1.03,0).b(.5,.06,.35,0xdfe6e9,0,1.08,.05).b(.05,.25,.05,STEEL,0,1.2,-.2).b(w*.8,1.2,.04,0xcfe8f5,0,2.1,-.28)",
  "P.b(w,1.25,.6,o.c||WOOD,0,.625,0).b(w,.06,.62,0xeeeeee,0,1.28,0).b(.5,.06,.35,0xdfe6e9,0,1.33,.05).b(.05,.25,.05,STEEL,0,1.45,-.2).b(w*.8,1.2,.04,0xcfe8f5,0,2.45,-.28)")
open('/home/claude/p40b/m284.js','w').write(t)
s=open('/home/claude/p40b/m285.js').read()
a="if(chef){P.b(1.4,.1,.8,0x212121,(o.len||5)*.2,1.2,0).b(1.6,.8,.6,0xb0b7bf,(o.len||5)*.2,2.6,-.1)}"
assert a in s
s=s.replace(a,"if(chef){P.b(1.4,.1,.8,0x212121,(o.len||5)*.2,1.42,0).b(1.6,.8,.6,0xb0b7bf,(o.len||5)*.2,2.95,-.1)}")
a="const pm=mk3({...DJ(),c1:'#2b2b2b',c2:'#ffffff'},1.2,0,{nm:'',num:''},AP(),1);"
assert a in s
s=s.replace(a,"const pm=mk3({...DJ(),c1:'#2b2b2b',c2:'#ffffff'},HVS,0,{nm:'',num:''},AP(),1);")
s=s.replace("window.HVP=window.HVP||{};","window.HVP=window.HVP||{};\n// people at home are the size the houses are built for (Tyler 2026-12-05: \"Everything has to fit your character\"): 2.75 tall, so a door is\n// a bit taller than you, the bed a bit longer than you, counters at your waist, seats at your knees\nwindow.HVS=.9;",1)
open('/home/claude/p40b/m285.js','w').write(s)
print('ok')
