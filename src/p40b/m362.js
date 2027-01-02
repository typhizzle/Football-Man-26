// m362 (2027-01-01) '27 GRAPHICS, PART 2: player models, the locker room behind every career screen, cleaner panels. Looks only: nothing here is saved.
(()=>{try{
 const shade=(c,k)=>{const q=new T3.Color(c);q.multiplyScalar(k);return '#'+q.getHexString()},mix=(a,b,t)=>'#'+new T3.Color(a).lerp(new T3.Color(b),t).getHexString();
 // ---- blocky, with the details a football player has. uni = wearing a numbered uniform (suits and street clothes keep their own sleeves) ----
 window.mk27=function(G,A,j,sk,nh,ar,tc,pc,hel,uni){try{const face=A&&A.hr!=null&&A.hcl!=null,dk='#'+new T3.Color(sk).multiplyScalar(.84).getHexString();
  if(face){[-.15,.15].forEach(x=>bx(.15,.1,.03,0xf1f1ec,x,2.4,-.318,G));bx(.085,.11,.07,dk,0,2.325,-.335,G)}
  if(nh){if(A.hr<6&&A.hr!==4)[-.33,.33].forEach(x=>bx(.05,.14,.12,sk,x,2.36,.02,G))}
  else{[-.43,.43].forEach(x=>{bx(.045,.045,.4,0x8d939b,x,2.47,-.24,G);bx(.045,.045,.4,0x8d939b,x,2.2,-.24,G);bx(.02,.12,.12,0x20242a,x*1.06,2.42,.04,G)});bx(.045,.3,.05,0x8d939b,-.22,2.33,-.425,G);bx(.045,.3,.05,0x8d939b,.22,2.33,-.425,G);bx(.34,.07,.06,0xf1f1f1,0,2.07,-.33,G)}
  if(!uni)return;
  bx(.82,.07,.52,0x1b1d21,0,1.12,0,G);bx(.14,.075,.53,0xc9ced6,0,1.12,0,G);
  if(!ar){(G.A||[]).forEach((a,i)=>{bx(.268,.32,.308,sk,0,-.6,0,a);bx(.285,.07,.325,tc,0,-.7,0,a);bx(.285,.05,.325,tc,0,-.4,0,a)});
   (G.L||[]).forEach(l=>{bx(.345,.05,.405,pc===0xf2f2f2?0xd5d8dc:shade(pc,.86),0,-.55,0,l);bx(.385,.05,.445,0xf4f4f4,0,-.74,0,l);bx(.42,.045,.58,0xe9e9e9,0,-1.055,-.06,l)})}
  [-.44,.44].forEach(x=>bx(.3,.05,.63,tc,x,1.965,0,G))}catch(e){}};
 // ---- the room behind the career screens ----
 const CARP=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const t=c.getContext('2d');t.fillStyle='#fff';t.fillRect(0,0,128,128);for(let i=0;i<5200;i++){const v=205+Math.random()*50|0;t.fillStyle='rgba('+v+','+v+','+v+',.6)';t.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)}const x=new T3.CanvasTexture(c);x.wrapS=x.wrapT=T3.RepeatWrapping;x.repeat.set(9,10);return x})();
 const _lp=lockP;lockP=function(){const r=_lp.apply(this,arguments);try{const L=LOK,j=DJ(),W1=0x6a4a31,W2=0x4a3322,W3=0x2c1e14;clr(L);
  const fl_=new T3.Mesh(new T3.PlaneGeometry(40,46),new T3.MeshLambertMaterial({color:0x3a414c,map:CARP}));fl_.rotation.x=-Math.PI/2;fl_.position.z=10;fl_.receiveShadow=true;L.add(fl_);
  const cc=document.createElement('canvas');cc.width=cc.height=256;{const t=cc.getContext('2d'),nm=String((S&&S.T&&S.T[0]&&(S.T[0].sh||S.T[0].n.split(' ').pop()))||'M'),lt=lum(j.c1)>.72;t.beginPath();t.arc(128,128,122,0,7);t.fillStyle=j.c1;t.fill();t.lineWidth=12;t.strokeStyle=lt?'#1c2430':j.c2&&lum(j.c2)>.35?j.c2:'#e9edf2';t.stroke();t.fillStyle=lt?'#1c2430':'#fff';t.font='700 150px Impact,sans-serif';t.textAlign='center';const T_=S&&S.T&&S.T[0],lg=T_&&window.LG27&&LG27(T_,256);if(lg){t.clearRect(0,0,256,256);t.drawImage(lg,0,0)}else t.fillText(nm[0].toUpperCase(),128,182)}
  const lg=new T3.Mesh(new T3.PlaneGeometry(7.4,7.4),new T3.MeshLambertMaterial({map:new T3.CanvasTexture(cc),transparent:true,color:0xb4b8be}));lg.material.depthWrite=false;lg.rotation.x=-Math.PI/2;lg.position.set(0,.03,2);lg.receiveShadow=true;L.add(lg);
  bx(40,14,.6,0x232a34,0,7,-10.2,L);bx(40,.5,.3,j.c1,0,8.15,-9.8,L);bx(.6,14,26,0x1e252e,-20,7,0,L);bx(.6,14,26,0x1e252e,20,7,0,L);
  const num=S&&S.num!=null?S.num:7;for(let i=-6;i<=6;i++){const x=i*2.9,me=i===0;bx(2.7,7.3,.2,W3,x,3.65,-9.6,L);[-1.4,1.4].forEach(s=>bx(.16,7.5,1.9,W1,x+s,3.75,-8.7,L));bx(2.9,.18,1.95,W1,x,7.45,-8.7,L);bx(2.7,.12,1.8,W2,x,5.75,-8.75,L);bx(2.7,.45,1.8,W2,x,.5,-8.75,L);bx(2.7,.5,.12,j.c1,x,7.05,-7.82,L);
   bx(.62,.5,.62,j.hc||0xeeeeee,x-.55,6.1,-8.6,L);bx(.14,.52,.64,j.c2||0xffffff,x-.55,6.1,-8.6,L);bx(.5,.16,.1,0x8d939b,x-.55,5.98,-8.24,L);bx(.5,.3,.5,0xb9a68a,x+.6,5.97,-8.7,L);
   bx(.06,.06,1.5,0x9aa3ae,x,5.4,-8.8,L);[[-.42,j.c1],[.45,me?j.c1:shade(j.c1,.82)]].forEach(([o,c])=>{bx(.62,1.5,.16,c,x+o,4.4,-8.5,L);bx(.66,.16,.18,j.c2||0xffffff,x+o,3.8,-8.5,L)});
   bx(.34,.2,.66,0xf2f2f2,x-.5,.84,-8.35,L);bx(.34,.2,.66,0x22262c,x-.05,.84,-8.35,L);
   const lt=new T3.Mesh(GC['2.4_.06_.1']||(GC['2.4_.06_.1']=new T3.BoxGeometry(2.4,.06,.1)),MC.led27||(MC.led27=new T3.MeshBasicMaterial({color:0xfff1cf})));lt.position.set(x,5.66,-7.95);L.add(lt)}
  [-7.2,7.2].forEach(x=>{bx(6,.28,1.5,W1,x,1.1,-5.4,L);[-2.4,2.4].forEach(s=>bx(.3,1,1.2,0x2b323c,x+s,.5,-5.4,L))});
  const pl=new T3.PointLight(0xffe9c8,.5,40);pl.position.set(0,9,5);L.add(pl);L.children.forEach(m=>{if(m.isMesh&&m.position.z<-7)m.castShadow=false});mrg(L);frz(L)}catch(e){console.log('m362 room',e)}return r};window.lockP=lockP;
 const _sc=scene;scene=function(m){try{cm.clearViewOffset()}catch(e){}const r=_sc.apply(this,arguments);if(m==='lock'){const hm=scn.children.find(c=>c.isHemisphereLight);if(hm)hm.intensity=.72;sun.intensity=.42;scn.background=new T3.Color(0x1a2029)}return r};window.scene=scene;
 // the player stands in the open space above the cards (upright) or beside them (sideways). Screens without that space keep the old camera.
 window.lockCam=function(t,por){let s=null,vis=false;try{vis=ui.style.display!=='none';s=vis&&ui.querySelector('.sp')}catch(e){}
  if(s&&!s.d27){s.d27=1;try{dress27(s)}catch(e){}}
  if(!s){cm.clearViewOffset();cm.fov=por?62:46;cm.position.set(0,por?4.6:3.6,por?15:11.5);cm.lookAt(0,por?2.1:2.6,0);return}
  const top=10,need=5.7,small=!por&&H<=520,h=small?H*.86:Math.max(150,Math.min(H*.34,260)+6),vh=need*H/h,d=17;cm.fov=2*Math.atan(vh/2/d)*180/Math.PI;cm.position.set(0,2.9,2+d);cm.lookAt(0,2.55,2);
  const cy=small?H*.5:top+h/2,cx_=small?W*.2:W/2;cm.setViewOffset(W,H,Math.round(W/2-cx_),Math.round(H/2-cy),W,H)};
 window.dress27=function(s){const box=s.parentElement;if(!box||box.parentElement!==ui)return;box.classList.add('hub27');let n=s.nextElementSibling,k=0;const E=[];while(n&&!n.classList.contains('card')&&n.tagName!=='BUTTON'&&k++<6){E.push(n);n=n.nextElementSibling}
  if(!E.length||E[0].tagName!=='H2')return;E.forEach((e,i)=>{e.classList.add('hd27');if(!i)e.classList.add('hd27a');if(i===E.length-1)e.classList.add('hd27z')});try{const c=DJ().c1;box.style.setProperty('--tm',lum(c)<.1?'#8d99a8':c)}catch(e){}};
 // (2027-01-02) dressed before it is ever painted: it used to happen on the next drawn frame, so the whole page dropped 11-37 px under your finger and a quick tap hit the button above
 try{new MutationObserver(()=>{try{const s=ui.querySelector('.sp');if(s&&!s.d27&&M==='lock'){s.d27=1;dress27(s)}}catch(e){}}).observe(ui,{childList:true})}catch(e){}
 const st=document.createElement('style');st.textContent=`.card{background:rgba(10,15,23,.9);border:2px solid #05080d;border-radius:10px;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 3px 0 rgba(0,0,0,.35)}button{border-radius:8px}.row button,.tabs button{border-radius:7px}input,select{border-radius:7px}
 #ui .hd27{margin:0!important;padding:3px 14px!important;background:rgba(10,15,23,.94)!important;border-left:6px solid var(--tm,#ffe93b);display:block!important;width:auto!important;text-shadow:none}#ui .hd27 small{font-size:18px;line-height:1.25;color:#d5dee7}
 #ui h2.hd27a{padding-top:11px!important;border-radius:10px 10px 0 0;font-size:15px}#ui .hd27z{padding-bottom:10px!important;border-radius:0 0 10px 10px;margin-bottom:10px!important}#ui .hd27a.hd27z{border-radius:10px}
 @media (orientation:landscape) and (max-height:520px){#ui>div.hub27{max-width:min(540px,58vw);margin:0 0 0 auto}#ui>div.hub27>.sp{height:0}}`;document.head.appendChild(st);
}catch(e){console.log('m362',e)}})();
