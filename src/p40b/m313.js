// ===== 🐶 CAMO PHILLIPS — Easter egg (Tyler, 2026-12-12) =====
// "can you make an Easter egg if you name your character "Camo Phillips" your character is a dachshund dedicated to camo.
//  Can be short player, skinny, and I already have on named that so it would be cool if it automatically fixed any with that
//  name. Basically a standing dog, same mechanics as a human, but gray dapple coloring, and a dog face" · "Same face as camo"
// Pure looks: nothing is written to the save. Any career named Camo Phillips (old or new) is drawn as a standing gray dapple
// dachshund with Camo's face (dark head, tan brows and muzzle, long ears). Same limbs (G.L / G.A, knee S / forearm F) as the
// human model, so every animation, the ball carry and the controls work unchanged.
(()=>{
const camoName=()=>{try{return typeof S!=='undefined'&&S&&String(S.name||'').trim().replace(/\s+/g,' ').toLowerCase()==='camo phillips'}catch(e){return false}};
window.camoOn=camoName;
const GRY=0x8e9196,GR2=0xa9acb1,DRK=0x2a2a2e,HED=0x34343a,FLK=0x8a8d93,TAN=0xb5773a,TN2=0xc98d4e,NOS=0x141414,EYE=0x4a2a14;
// little dapple spots that sit on a face of a box (never flush with it: no flicker)
function spots(par,list){list.forEach(([w,h,d,c,x,y,z])=>bx(w,h,d,c,x,y,z,par))}
function dogLeg(l,x,ar){const o=x<0?-1:1;l.rotation.order='YXZ';
 if(ar){bx(.26,.52,.3,GRY,0,-.25,0,l);spots(l,[[.12,.14,.02,DRK,.03*o,-.15,-.16],[.1,.12,.02,DRK,-.04*o,-.36,.16]]);
  const K=new T3.Group();K.position.set(0,-.48,0);l.add(K);l.S=K;bx(.24,.2,.29,GRY,0,0,0,K);bx(.22,.34,.27,TAN,0,-.22,0,K);bx(.28,.12,.4,TAN,0,-.42,-.07,K);bx(.3,.03,.42,TN2,0,-.48,-.07,K);return l}
 bx(.26,.62,.3,GRY,0,-.3,0,l);spots(l,[[.12,.14,.02,DRK,.03*o,-.18,-.16],[.1,.12,.02,DRK,-.04*o,-.4,.16]]);bx(.22,.3,.27,TAN,0,-.72,0,l);bx(.28,.12,.4,TAN,0,-.92,-.07,l);bx(.3,.03,.42,TN2,0,-.98,-.07,l);return l}
function dogArm(a,ar){
 if(ar){bx(.2,.42,.24,GRY,0,-.2,0,a);spots(a,[[.1,.12,.02,DRK,0,-.12,-.13]]);const F=new T3.Group();F.position.set(0,-.4,0);a.add(F);a.F=F;bx(.21,.2,.25,GRY,0,0,0,F);bx(.19,.26,.23,TAN,0,-.18,0,F);bx(.23,.14,.28,TAN,0,-.36,-.02,F);return a}
 bx(.2,.5,.24,GRY,0,-.24,0,a);spots(a,[[.1,.12,.02,DRK,0,-.14,-.13]]);bx(.19,.22,.23,TAN,0,-.58,0,a);bx(.23,.14,.28,TAN,0,-.74,-.02,a);return a}
function camoM(j,s,lb,ar){const G=new T3.Group();G.camo=1;j=j||{};const c1=j.c1||'#2b2b2b',tc=j.c2||'#ffffff';
 // hind legs (short)
 G.L=[-.17,.17].map(x=>{const l=new T3.Group();l.position.set(x,1.0,0);dogLeg(l,x,ar);G.add(l);return l});
 // body: gray dapple, jersey / shirt over the chest
 bx(.6,.42,.42,GRY,0,1.05,0,G);spots(G,[[.2,.16,.02,DRK,-.12,1.02,.22],[.14,.12,.02,DRK,.15,1.12,.22],[.16,.12,.02,DRK,.12,.95,-.22]]);
 bx(.66,.62,.48,c1,0,1.5,0,G);bx(.86,.22,.52,c1,0,1.76,0,G);bx(.88,.05,.54,0xffffff,0,1.89,0,G);
 if(j.d==1)bx(.18,.64,.5,tc,0,1.5,0,G);else if(j.d>1)bx(.68,.2,.5,tc,0,1.4,0,G);
 // tail: thin, up and back
 {const t=new T3.Group();t.position.set(0,1.0,.22);t.rotation.x=-.75;bx(.1,.1,.62,GRY,0,0,.3,t);bx(.11,.06,.2,DRK,0,.03,.22,t);G.add(t)}
 // front legs as arms
 G.A=[-.5,.5].map(x=>{const a=new T3.Group();a.position.set(x,1.72,0);dogArm(a,ar);G.add(a);return a});
 // neck + Camo's head: dark dapple, silver flecks, tan brows / cheeks / chin, long dark ears, a long snout
 bx(.26,.3,.28,HED,0,1.98,0,G);
 const hy=.12;   // the head sits up out of the collar so the long snout shows
 bx(.5,.46,.5,HED,0,2.16+hy,.04,G);
 spots(G,[[.08,.06,.02,FLK,-.12,2.34+hy,-.22],[.06,.05,.02,FLK,.15,2.3+hy,-.22],[.07,.06,.02,FLK,.2,2.12+hy,.3],[.09,.07,.02,FLK,-.18,2.24+hy,.3],[.11,.02,.08,FLK,.08,2.4+hy,.1],[.07,.02,.06,FLK,-.1,2.4+hy,-.05]]);
 // a long dachshund snout: wide at the face, narrower at the nose; dark on top, tan on the sides and underneath (Camo)
 bx(.34,.26,.24,HED,0,2.06+hy,-.32,G);bx(.36,.12,.22,TAN,0,1.98+hy,-.32,G);
 bx(.26,.2,.26,HED,0,2.04+hy,-.56,G);bx(.28,.1,.26,TAN,0,1.97+hy,-.56,G);bx(.2,.05,.4,TN2,0,1.92+hy,-.46,G);
 bx(.16,.11,.07,NOS,0,2.1+hy,-.71,G);bx(.14,.02,.04,0x5a1e1e,0,1.94+hy,-.69,G);
 // tan cheeks
 [-1,1].forEach(o=>bx(.03,.12,.16,TAN,o*.26,2.02+hy,-.12,G));
 // eyes: brown with a dark rim and a tiny shine, tan brow spots above them
 [-1,1].forEach(o=>{bx(.13,.11,.02,NOS,o*.13,2.22+hy,-.22,G);bx(.09,.08,.02,EYE,o*.13,2.22+hy,-.235,G);bx(.03,.03,.01,0xffffff,o*.13+.02,2.24+hy,-.25,G);bx(.09,.05,.02,TAN,o*.13,2.33+hy,-.225,G)});
 // ears: long, wide, floppy, hanging down past the jaw
 [-1,1].forEach(o=>{const e=new T3.Group();e.position.set(o*.28,2.34+hy,0);e.rotation.z=o*.1;bx(.07,.62,.32,HED,0,-.3,0,e);bx(.075,.1,.12,FLK,0,-.42,.05,e);bx(.075,.08,.1,FLK,0,-.2,-.08,e);G.add(e)});
 // jersey number + name (field) like the human model, sized to the smaller chest
 if(lb&&lb.num!==''&&lb.num!=null){const nc=j.nc||'#fff',mk=(t,y,w,hh,z,ry)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,hh),new T3.MeshBasicMaterial({map:t,transparent:true}));m.position.set(0,y,z);m.rotation.y=ry;G.add(m)};
  mk(tex(String(lb.num),80,nc),1.45,.5,.5,.25,0);mk(texN(String(lb.nm||''),nc),1.78,.82,.22,.27,0);mk(tex(String(lb.num),80,nc),1.5,.38,.38,-.25,Math.PI)}
 const sh=new T3.Mesh(new T3.CircleGeometry(.6,10),SHM);sh.rotation.x=-Math.PI/2;sh.position.y=.04;G.add(sh);
 // short and skinny
 G.rotation.order='YXZ';const k=s||1;G.scale.set(k*.9,k*.92,k*.9);G.ar=!!ar;mrgM(G);return G}
window.camoM=camoM;
let force=0;
const _mk3=mk3;mk3=function(j,s,sk,lb,ap,nh,ar){if(camoName()&&ap&&(force||ap===S.ap))return camoM(j,s,lb,ar);return _mk3.apply(this,arguments)};
// the wardrobe preview copies the look first ({...AP()}): still you
if(typeof outfitM==='function'){const _o=outfitM;outfitM=function(){force++;try{return _o.apply(this,arguments)}finally{force--}}}
// hats and headwear sit on his head, which is lower and smaller than a person's
if(typeof hatOn==='function'){const _h=hatOn;hatOn=function(m,k){if(!m||!m.camo)return _h.apply(this,arguments);const n0=m.children.length,r=_h.apply(this,arguments);m.children.slice(n0).forEach(c=>{c.position.y-=.42;c.scale.multiplyScalar(.85);c.position.x*=.85;c.position.z*=.85});return r}}
})();
