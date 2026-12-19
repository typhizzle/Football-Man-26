/* ============================================================
   FOOTBALL MAN — 3D GRAPHICS KIT  (player models, from the game)
   Needs three.js r128 (cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js), loaded first
   Then load this file. Main call:
     FMK.player(jersey, size, look, label, helmetOff)  -> THREE.Group
       jersey = {c1:0x1d4ed8 (jersey), c2:0xffffff (trim), pc:0xf2f2f2 (pants), hc:0xeeeeee (helmet), nc:'#fff' (number), d:0|1|2 (stripe style)}
       look   = {sk:0-16 (skin), hr:0-5 (hair), hcl:'#2b1b12' (hair colour), fh:0-3 (facial hair), ht:0-2 (height), bd:0-2 (build), fem:false}
       label  = {num:'7', nm:'SMITH'}   (number + name on the jersey)
     Arms: group.A[0..1], legs: group.L[0..1] — rotate .rotation.x to animate running.
   ============================================================ */
(function(){
const T3=THREE;let scn=null;const GC={},MC={},TXC={},VCM={};
const SK=[0xffdbac,0xf1c27d,0xd9a066,0xb9774a,0x8d5524,0x5c3a21,0xffc93c,0xc0c8d0,0xd7263d,0x2e86de,0x2ecc71,0x9b59b6,0xff7eb6,0xff8c1a,0xb6ff3b,0xf4f4ff,0x22222c];
const SHM=new T3.MeshBasicMaterial({color:0,transparent:true,opacity:.22});
const hexC=c=>c||'#444444';
const GTEX=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const t=c.getContext('2d');t.fillStyle='#fff';t.fillRect(0,0,128,128);for(let i=0;i<1100;i++){const v=190+(Math.random()*65|0);t.fillStyle='rgba('+(v-50)+','+v+','+(v-50)+',.4)';t.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,2+Math.random()*5)}const x=new T3.CanvasTexture(c);x.wrapS=x.wrapT=T3.RepeatWrapping;x.repeat.set(10,1);return x})();
function vcMat(map){const k=map?'g':'l';return VCM[k]||(VCM[k]=new T3.MeshLambertMaterial(map?{vertexColors:true,map}:{vertexColors:true}))}
function bx(w,h,d,c,x,y,z,p){const k=w+'_'+h+'_'+d,m=new T3.Mesh(GC[k]||(GC[k]=new T3.BoxGeometry(w,h,d)),MC[c]||(MC[c]=new T3.MeshLambertMaterial({color:c})));m.position.set(x,y,z);m.castShadow=h>.5;m.receiveShadow=true;(p||scn).add(m);return m}
function tex(s,sz,col){const k=s+'|'+sz+'|'+col;if(TXC[k])return TXC[k];const c=document.createElement('canvas');c.width=c.height=128;const t=c.getContext('2d');t.textAlign='center';t.font='700 '+sz+'px sans-serif';t.lineJoin='round';t.lineWidth=sz>50?7:4;t.strokeStyle='#000';const y=sz>50?108:30;t.strokeText(s,64,y);t.fillStyle=col;t.fillText(s,64,y);return TXC[k]=new T3.CanvasTexture(c)}
function texN(s,col){const k='N'+s+col;if(TXC[k])return TXC[k];const c=document.createElement('canvas');c.width=256;c.height=64;const t=c.getContext('2d');t.textAlign='center';let f=46;t.font='700 '+f+'px sans-serif';const w=t.measureText(s).width;if(w>236){f=Math.floor(f*236/w);t.font='700 '+f+'px sans-serif'}t.lineJoin='round';t.lineWidth=6;t.strokeStyle='#000';t.strokeText(s,128,48);t.fillStyle=col;t.fillText(s,128,48);return TXC[k]=new T3.CanvasTexture(c)}
function mrg(P,skip){if(!P||!P.children||!T3.BufferGeometry||!T3.BufferAttribute||!T3.Matrix3||typeof GTEX=='undefined')return P;const by={};
for(const c of P.children){if(!c.isMesh||(c.children&&c.children.length)||c.visible===false||(skip&&skip.includes(c)))continue;const m=c.material,gm=c.geometry;
 if(!m||Array.isArray(m)||!(m.isMeshLambertMaterial||(m.isMeshBasicMaterial&&!m.map))||m.transparent||m.vertexColors||(m.map&&m.map!==GTEX)||(m.side!=null&&m.side!==T3.FrontSide))continue;
 if(m.emissive&&(m.emissive.r||m.emissive.g||m.emissive.b))continue;if(!gm||!gm.isBufferGeometry||!gm.index||!gm.attributes||!gm.attributes.position||!gm.attributes.normal)continue;
 const k=(m.isMeshBasicMaterial?'b':m.map?'g':'l')+(c.receiveShadow?1:0);(by[k]=by[k]||[]).push(c)}
for(const k in by){const L=by[k];if(L.length<2)continue;let nv=0,ni=0;for(const c of L){nv+=c.geometry.attributes.position.count;ni+=c.geometry.index.count}
 const uvOn=k[0]=='g',pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Float32Array(nv*3),uv=uvOn?new Float32Array(nv*2):null,idx=nv>65535?new Uint32Array(ni):new Uint16Array(ni),v=new T3.Vector3(),nm=new T3.Matrix3();let vo=0,io=0;
 for(const c of L){c.updateMatrix();const Mx=c.matrix,gm=c.geometry,pa=gm.attributes.position,na=gm.attributes.normal,ua=gm.attributes.uv,ix=gm.index,C=c.material.color;nm.getNormalMatrix(Mx);
  for(let i=0;i<pa.count;i++){const o=(vo+i)*3;v.fromBufferAttribute(pa,i).applyMatrix4(Mx);pos[o]=v.x;pos[o+1]=v.y;pos[o+2]=v.z;v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();nor[o]=v.x;nor[o+1]=v.y;nor[o+2]=v.z;col[o]=C.r;col[o+1]=C.g;col[o+2]=C.b;if(uv&&ua){uv[(vo+i)*2]=ua.getX(i);uv[(vo+i)*2+1]=ua.getY(i)}}
  for(let i=0;i<ix.count;i++)idx[io+i]=ix.getX(i)+vo;vo+=pa.count;io+=ix.count}
 const G=new T3.BufferGeometry();G.setAttribute('position',new T3.BufferAttribute(pos,3));G.setAttribute('normal',new T3.BufferAttribute(nor,3));G.setAttribute('color',new T3.BufferAttribute(col,3));if(uv)G.setAttribute('uv',new T3.BufferAttribute(uv,2));G.setIndex(new T3.BufferAttribute(idx,1));G.computeBoundingSphere();G.userData.mg=1;
 const me=new T3.Mesh(G,k[0]=='b'?(VCM.b||(VCM.b=new T3.MeshBasicMaterial({vertexColors:true}))):vcMat(uvOn?GTEX:null));me.castShadow=L.some(c=>c.castShadow);me.receiveShadow=k[1]=='1';for(const c of L)P.remove(c);P.add(me);if(P.matrixAutoUpdate===false||L[0].matrixAutoUpdate===false){me.updateMatrix();me.matrixAutoUpdate=false}}
return P}
function mrgM(G){if(!G)return G;mrg(G);(G.A||[]).forEach(a=>{mrg(a);if(a.F)mrg(a.F)});(G.L||[]).forEach(l=>{mrg(l);if(l.S)mrg(l.S)});return G}
function artArm(a,c1,tc,sk){const s=b=>{b.castShadow=true;return b};s(bx(.26,.5,.3,c1,0,-.24,0,a));const F=new T3.Group();F.position.set(0,-.46,0);a.add(F);a.F=F;
 s(bx(.27,.27,.31,c1,0,0,0,F));s(bx(.25,.36,.29,c1,0,-.17,0,F));bx(.28,.12,.32,tc,0,-.14,0,F);bx(.26,.2,.3,sk,0,-.4,0,F);return a}
function artLeg(l,x,pc,tc){const o=x<0?-.18:.18,s=b=>{b.castShadow=true;return b};l.rotation.order='YXZ';s(bx(.34,.56,.4,pc,0,-.27,0,l));bx(.06,.48,.42,tc,o,-.27,0,l);
 const K=new T3.Group();K.position.set(0,-.52,0);l.add(K);l.S=K;bx(.35,.2,.41,pc,0,0,0,K);s(bx(.34,.5,.4,pc,0,-.25,0,K));bx(.06,.4,.42,tc,o,-.18,0,K);bx(.38,.2,.44,tc,0,-.3,0,K);bx(.4,.14,.56,0x222222,0,-.48,-.06,K);return l}
function femM(j,s,ap,opt){const G=new T3.Group(),A=ap||{},sk=SK[A.sk!=null?A.sk:1],hc=hexC(A.hcl||'#3b2a1a'),top=j.c1,acc=j.c2||j.c1,bot=j.pc||'#2b2b2b',bd=A.bd==null?1:A.bd,hip=[.62,.72,.84][bd],bus=[.08,.11,.15][bd],lw=[.21,.24,.28][bd],o=opt||{};
 // legs (skin under a skirt, pants otherwise) + shoes
 G.L=[-.15,.15].map(x=>{const l=new T3.Group();l.position.set(x*(hip/.62),1.02,0);bx(lw,1,lw+.04,o.skirt?sk:bot,0,-.5,0,l);bx(lw+.05,.36,lw+.08,o.skirt?sk:bot,0,-.2,0,l);bx(.22,.12,.32,o.shoe||0x1b1b1b,0,-.98,-.04,l);G.add(l);return l});
 // hips, waist, chest, shoulders
 bx(hip,.32,.44,bot,0,1.08,0,G);if(o.skirt)bx(hip+.14,.42,.48,bot,0,.92,0,G);bx(.42,.24,.3,top,0,1.34,0,G);bx(.54,.38,.34,top,0,1.62,0,G);bx(.46,.16,bus*1.4+.04,top,0,1.66,-.17-bus*.4,G);bx(.64,.12,.32,top,0,1.82,0,G);
 if(o.bareArms!=null?o.bareArms:false){}
 {const sw_=[.38,.41,.45][bd],slv=(()=>{try{if(typeof top=='string'&&top[0]=='#'){const n=parseInt(top.slice(1),16);return '#'+[16,8,0].map(q=>Math.round(((n>>q)&255)*.8).toString(16).padStart(2,'0')).join('')}return top}catch(e){return top}})();G.A=[-1,1].map(sg=>{const a=new T3.Group();a.position.set(sg*sw_,1.8,0);bx(.17,.36,.19,o.bareArms?sk:slv,0,-.16,0,a);bx(.15,.3,.17,o.bareArms||o.shortSleeve?sk:slv,0,-.46,0,a);bx(.16,.15,.17,sk,0,-.68,0,a);G.add(a);return a})}
 // neck, head, face
 bx(.15,.16,.15,sk,0,1.96,0,G);bx(.54,.56,.52,sk,0,2.28,0,G);
 [-.12,.12].forEach(x=>{bx(.09,.1,.04,0x1b1b1b,x,2.32,-.275,G);bx(.03,.03,.04,0xffffff,x+.025,2.34,-.29,G);bx(.13,.03,.04,0x111111,x,2.39,-.275,G);bx(.03,.05,.04,0x111111,x+(x<0?-.07:.07),2.38,-.277,G);bx(.11,.025,.04,hc,x,2.44,-.275,G)});
 bx(.06,.08,.05,sk,0,2.24,-.28,G);bx(.17,.05,.04,o.lip||0xc2185b,0,2.13,-.275,G);bx(.07,.04,.03,0xf4a7b9,-.17,2.2,-.272,G);bx(.07,.04,.03,0xf4a7b9,.17,2.2,-.272,G);
 if(!o.noEar){[-.28,.28].forEach(x=>bx(.04,.08,.04,0xd4af37,x,2.14,-.02,G))}
 // hair: 4 long (frames the face) · 2 big curls · 1 bob · 5 bun · 0 slicked
 const H=A.hr==null?4:A.hr;if(H==4){bx(.58,.14,.56,hc,0,2.6,0,G);bx(.58,.86,.14,hc,0,2.14,.28,G);[-.29,.29].forEach(x=>bx(.07,.62,.4,hc,x,2.27,.04,G));bx(.5,.08,.06,hc,0,2.52,-.26,G)}
 else if(H==2){bx(.78,.5,.72,hc,0,2.58,.04,G);[-.36,.36].forEach(x=>bx(.12,.48,.56,hc,x,2.3,.06,G))}
 else if(H==1){bx(.58,.14,.56,hc,0,2.6,0,G);[-.29,.29].forEach(x=>bx(.07,.36,.5,hc,x,2.38,.02,G));bx(.58,.36,.12,hc,0,2.38,.27,G)}
 else if(H==5){bx(.58,.14,.56,hc,0,2.6,0,G);bx(.3,.26,.3,hc,0,2.78,.12,G)}
 else{bx(.58,.1,.56,hc,0,2.58,0,G)}
 const sh=new T3.Mesh(new T3.CircleGeometry(.6,10),SHM);sh.rotation.x=-Math.PI/2;sh.position.y=.04;G.add(sh);
 G.rotation.order='YXZ';G.scale.set(s*[.95,1,1.04][bd],s*[.96,1,1.04][A.ht==null?0:A.ht],s*[.95,1,1.04][bd]);G.fem=1;try{mrgM(G)}catch(e){}return G}
function mk3(j,s,sk,lb,ap,nh,ar){if(ap&&(ap.fem||(ap.fem==null&&ap.hr==4&&ap.ht===0&&ap.fh!=3)))return femM(j,s,ap,ap.fo);const G=new T3.Group(),pc=j.pc||0xf2f2f2,A=ap||{hr:0,fh:0,ht:1,bd:1,hcl:'#2b1b12'},hc=A.hcl,hel=j.hc||0xeeeeee,tc=j.c2;if(ap)sk=SK[ap.sk];
G.L=[-.2,.2].map(x=>{const l=new T3.Group();l.position.set(x,1.05,0);if(ar)artLeg(l,x,pc,tc);else{bx(.34,1.05,.4,pc,0,-.52,0,l);bx(.06,.9,.42,tc,x<0?-.18:.18,-.5,0,l);bx(.38,.2,.44,tc,0,-.82,0,l);bx(.4,.14,.56,0x222222,0,-1,-.06,l)}G.add(l);return l});
bx(.8,.8,.5,j.c1,0,1.5,0,G);bx(1.12,.3,.6,j.c1,0,1.8,0,G);bx(1.14,.06,.62,0xffffff,0,1.96,0,G);if(j.d==1)bx(.22,.82,.52,tc,0,1.5,0,G);else if(j.d>1)bx(.82,.26,.52,tc,0,1.38,0,G);
G.A=[-.64,.64].map(x=>{const a=new T3.Group();a.position.set(x,1.85,0);if(ar)artArm(a,j.c1,tc,sk);else{bx(.26,.78,.3,j.c1,0,-.38,0,a);bx(.28,.12,.32,tc,0,-.6,0,a);bx(.26,.2,.3,sk,0,-.86,0,a)}G.add(a);return a});
bx(.2,.18,.2,sk,0,1.98,0,G);bx(.62,.6,.62,sk,0,2.35,0,G);
if(ap){[-.15,.15].forEach(x=>{bx(.1,.12,.05,0x1b1b1b,x,2.4,-.33,G);bx(.16,.04,.05,hc,x,2.51,-.33,G)});bx(.2,.05,.05,0x8a3b3b,0,2.2,-.33,G);
if(A.fh==1)bx(.5,.22,.03,hc,0,2.19,-.325,G);if(A.fh==2||A.fh==3)bx(.32,.07,.04,hc,0,2.3,-.335,G);if(A.fh==3)bx(.64,.3,.12,hc,0,2.13,-.26,G)}
if(nh){const H=A.hr;if(H==1)bx(.66,.12,.66,hc,0,2.69,0,G);if(H==2)bx(.9,.55,.9,hc,0,2.85,.05,G);if(H==3)bx(.16,.3,.7,hc,0,2.75,0,G);if(H==4){bx(.66,.14,.66,hc,0,2.7,0,G);bx(.66,.7,.18,hc,0,2.35,.34,G)}if(H==5){bx(.7,.2,.7,hc,0,2.72,0,G);bx(.7,.16,.16,hc,0,2.6,-.3,G)}}
else{bx(.8,.34,.8,hel,0,2.6,0,G);bx(.1,.55,.74,hel,-.4,2.35,0,G);bx(.1,.55,.74,hel,.4,2.35,0,G);bx(.8,.55,.12,hel,0,2.35,.36,G);bx(.16,.36,.82,tc,0,2.62,0,G);bx(.56,.06,.06,0x888888,0,2.47,-.42,G);bx(.56,.06,.06,0x888888,0,2.2,-.42,G);bx(.06,.3,.06,0x888888,0,2.33,-.42,G)}
if(lb&&lb.num!==''&&lb.num!=null){const nc=j.nc||'#fff',mk=(t,y,w,hh,z,ry)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,hh),new T3.MeshBasicMaterial({map:t,transparent:true}));m.position.set(0,y,z);m.rotation.y=ry;G.add(m)};
mk(tex(String(lb.num),80,nc),1.45,j.aw?.56:1,j.aw?.56:1,.27,0);mk(texN(String(lb.nm||''),nc),1.82,1.12,.28,.33,0);mk(tex(String(lb.num),80,nc),1.55,j.aw?.4:.5,j.aw?.4:.5,-.27,Math.PI)}
const sh=new T3.Mesh(new T3.CircleGeometry(.75,10),SHM);sh.rotation.x=-Math.PI/2;sh.position.y=.04;G.add(sh);
G.rotation.order='YXZ';G.scale.set(s*[.9,1,1.15][A.bd],s*[.92,1,1.1][A.ht],s*[.9,1,1.15][A.bd]);G.ar=!!ar;mrgM(G);return G}
window.FMK={THREE:T3,SKIN:SK,
 player:(jersey,size,look,label,helmetOff)=>mk3(jersey||{c1:0x1d4ed8,c2:0xffffff},size||1,SK[1],label||null,look||{sk:1,hr:1,hcl:'#2b1b12',fh:0,ht:1,bd:1},!!helmetOff,true),
 box:(w,h,d,color,x,y,z,parent)=>bx(w,h,d,color,x,y,z,parent),
 numberTexture:(text,size,color)=>tex(String(text),size||80,color||'#fff'),
 nameTexture:(text,color)=>texN(String(text),color||'#fff'),
 grassTexture:GTEX};
})();
