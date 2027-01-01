// m357 (2027-01-01) FOOTBALL MAN '27 MAIN MENU. Tyler: "Make it even better on the main menu, and show like a cover vote soon thing, maybe even
// put a question mark next to Jarsh Fallon, he'll be in the cover vote but idk if he'll wins". A packed night stadium behind the title, a mystery
// player in silhouette with a gold question mark beside Jarsh Fallon, and a "cover vote coming soon" ballot. Nothing here touches a save.
(()=>{try{
 const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return new T3.CanvasTexture(c)};
 let TX=null;const tx=()=>TX||(TX={
  glow:cv(256,256,(t)=>{const g=t.createRadialGradient(128,128,4,128,128,128);g.addColorStop(0,'rgba(255,214,90,1)');g.addColorStop(.35,'rgba(255,170,40,.55)');g.addColorStop(1,'rgba(255,140,0,0)');t.fillStyle=g;t.fillRect(0,0,256,256)}),
  lamp:cv(128,128,(t)=>{const g=t.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(225,240,255,.9)');g.addColorStop(1,'rgba(120,180,255,0)');t.fillStyle=g;t.fillRect(0,0,128,128)}),
  q:cv(256,320,(t)=>{t.font='900 300px Impact,"Arial Black",sans-serif';t.textAlign='center';t.textBaseline='middle';t.lineJoin='round';t.lineWidth=26;t.strokeStyle='#1a0d00';t.strokeText('?',128,168);const g=t.createLinearGradient(0,30,0,300);g.addColorStop(0,'#fff3a8');g.addColorStop(.5,'#ffd23b');g.addColorStop(1,'#e88a12');t.fillStyle=g;t.fillText('?',128,168)}),
  // the crowd: rows of small heads in the cover colors, darker toward the top, aisles and a lit rail
  crowd:cv(1024,256,(t,w,h)=>{const r=rng(2027),C=['#2f5fc4','#c6263f','#e8ecf4','#7d8db0','#d9a53a','#23345f','#8c99b8','#3a4d80'];t.fillStyle='#0a1226';t.fillRect(0,0,w,h);
   for(let y=8;y<h-14;y+=7){const k=.42+.58*y/h;for(let x=(y/7%2)*3;x<w;x+=6){if(x%128<9||r()<.1)continue;t.globalAlpha=k*(.55+r()*.45);t.fillStyle=C[r()*C.length|0];t.fillRect(x,y,4,5)}}
   t.globalAlpha=1;[[86,5],[170,5]].forEach(([y,q])=>{t.fillStyle='#16284f';t.fillRect(0,y,w,q+4);t.fillStyle='#8fc1ff';t.fillRect(0,y+q,w,1.5)});t.fillStyle='#0f2a63';t.fillRect(0,h-14,w,14);t.fillStyle='#e9f2ff';t.fillRect(0,h-14,w,2)})});
 const spr=(map,s,x,y,z,o)=>{const m=new T3.Sprite(new T3.SpriteMaterial({map,transparent:true,depthWrite:false,fog:false,...(o||{})}));m.scale.set(s,s,1);m.position.set(x,y,z);return m};
 const A0=-.4,RX=-Math.cos(A0),RZ=Math.sin(A0),WX=Math.sin(A0),WZ=Math.cos(A0);   // the title camera: its right and its far direction
 const _c=coverP;coverP=function(){const r=_c.apply(this,arguments);try{const T=tx();
  T.crowd.wrapS=T3.RepeatWrapping;T.crowd.repeat.set(5,1);
  const bowl=new T3.Mesh(new T3.CylinderGeometry(112,88,34,40,1,true,-Math.PI*.62,Math.PI*1.24),new T3.MeshBasicMaterial({map:T.crowd,side:T3.BackSide,fog:false}));bowl.position.set(0,16,-50);PL.add(bowl);
  for(let i=0;i<9;i++){const a=(i-4)*.36+A0*.6;const x=Math.sin(a)*104,z=-50+Math.cos(a)*104;PL.add(spr(T.lamp,15,x,37,z,{opacity:.95,blending:T3.AdditiveBlending}))}
  PL.fl=[];for(let i=0;i<16;i++){const a=A0+(R()-.5)*1.7,y=5+R()*24,k=88+(y/34)*24-2;const s=spr(T.lamp,2.4,Math.sin(a)*k,y,-50+Math.cos(a)*k,{opacity:0,blending:T3.AdditiveBlending});PL.add(s);PL.fl.push(s)}
  // the mystery player: somebody else might take the cover
  const mx=RX*1.95+WX*1.5,mz=-46+RZ*1.95+WZ*1.5;
  const m=mk3({c1:'#05070d',c2:'#05070d',d:0,hc:'#05070d',nc:'#05070d',pc:'#05070d'},1.72,SK[5],null,{sk:5,hr:1,hcl:'#05070d',fh:0,ht:1,bd:1},0,1);
  const dark=new T3.MeshBasicMaterial({color:0x04060c,fog:false});m.traverse(o=>{if(o.isMesh){o.material=dark;o.castShadow=false}});
  m.position.set(mx,0,mz);m.rotation.y=-.1;try{m.A[0].rotation.z=-.1;m.A[1].rotation.z=.1}catch(e){}PL.add(m);PL.my=m;
  PL.mg=spr(T.glow,7.6,mx+WX*.9,2.7,mz+WZ*.9);PL.add(PL.mg);
  PL.mq=spr(T.q,1,mx-WX*1.1,2.55,mz-WZ*1.1,{depthTest:false});PL.mq.scale.set(1.5,1.88,1);PL.mq.renderOrder=5;PL.add(PL.mq)
 }catch(e){console.log('m357 cover',e)}return r};
 const _t=coverTick;coverTick=function(t,por,dt){const r=_t.apply(this,arguments);try{if(PL.my&&PL.my.parent===PL){
   const att=PL.cvm!=='menu';cm.translateX(por?(att?1.02:.95):(att?.9:W<1000?2.7:1.95));cm.translateZ(por?(att?1.5:0):(att?0:2.6));cm.updateMatrixWorld();
   if(PL.mq){const k=1+Math.sin(t*2.4)*.06;PL.mq.scale.set(1.5*k,1.88*k,1)}if(PL.mg)PL.mg.material.opacity=.78+Math.sin(t*1.7)*.16;
   PL.my.position.y=Math.sin(t*1.5)*.02;
   (PL.fl||[]).forEach(s=>{const o=s.material;if(o.opacity>0)o.opacity=Math.max(0,o.opacity-(dt||.016)*5);else if(Math.random()<.012)o.opacity=1})}}catch(e){}return r};
 const st=document.createElement('style');st.textContent=`
.covq{display:inline-flex;align-items:stretch;gap:8px;margin-bottom:12px}
.att .covq .cov{margin:0!important}
.covq .cq{display:flex;flex-direction:column;align-items:center;justify-content:center;background:#1a1204ee;color:#ffd23b;border:3px solid #000;box-shadow:4px 4px 0 #b5671a;transform:rotate(2deg);padding:6px 12px;font:9px/1.6 'Press Start 2P',monospace}
.covq .cq i{font:400 30px/1 Impact,sans-serif;font-style:normal}
.att .tap{animation:tp27 1.1s infinite alternate;background:#02040add;border-radius:8px;padding:8px 14px}
@keyframes tp27{from{opacity:.6;transform:scale(.97)}to{opacity:1;transform:scale(1.03)}}@media(prefers-reduced-motion:reduce){.att .tap{animation:none}}
@media (orientation:landscape) and (max-height:480px){.att .covq{margin-bottom:4px}.att .tap{margin:2px 0 4px;padding:5px 12px}}
.mpan{background:linear-gradient(180deg,#07122bf2,#05080fee);border:2px solid #2f5fc4;box-shadow:0 0 0 3px #000,0 0 26px #2f5fc455}
.mpan>button:not(.g),.mpan .slr>button:first-child{font-size:12px}
.cvote{text-align:center;background:linear-gradient(135deg,#2b1a04,#141b33)!important;border:2px solid #ffd23b!important;border-radius:10px;padding:10px 8px!important;margin:0 0 10px!important}
.cvote b.h{display:block;color:#ffd23b;font:12px/1.6 'Press Start 2P',monospace}
.cvote .r{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
.cvote .n{background:#0008;border:2px solid #000;border-radius:8px;padding:6px 2px;font:8px/1.5 'Press Start 2P',monospace;color:#9fb0d0;overflow:hidden}
.cvote .n i{display:block;font:400 30px/1.25 Impact,sans-serif;font-style:normal;color:#ffd23b}
.cvote .n.jf{background:#00338d;color:#fff;border-color:#c60c30}.cvote .n.jf i{color:#fff}
.mpan details.svf>summary{cursor:pointer;list-style:none;padding:2px 0}.mpan details.svf>summary::-webkit-details-marker{display:none}
.mpan details.svf>summary:after{content:' ▾';color:#ffd23b}.mpan details.svf[open]>summary:after{content:' ▴'}`;document.head.appendChild(st);
 const _a=menu;menu=function(){const r=_a.apply(this,arguments);try{const c=ui.querySelector('.att .cov');if(c&&!ui.querySelector('.covq')){const w=document.createElement('div');w.className='covq';c.before(w);w.appendChild(c);w.insertAdjacentHTML('beforeend','<div class=cq><i>?</i>COVER VOTE<br>SOON</div>')}}catch(e){}return r};window.menu=menu;
 const _m=menuMain;menuMain=function(){const r=_m.apply(this,arguments);try{const p=ui.querySelector('.mpan');if(!p||p.querySelector('.cvote'))return r;const c=p.querySelector('.cov');
  if(c){c.insertAdjacentHTML('beforeend',' <b style="color:#ffd23b">❓</b>');const q=n=>'<div class=n><i>?</i>'+n+'</div>';
   c.insertAdjacentHTML('afterend','<div class="card cvote"><b class=h>🗳️ COVER VOTE COMING SOON</b><small>Who should be on the cover of Football Man \'27?</small><div class=r><div class="n jf"><i>17</i>JARSH<br>FALLON</div>'+q('MYSTERY<br>PLAYER').repeat(3)+'</div></div>')}
  const s=[...p.querySelectorAll('.card')].find(x=>x.firstElementChild&&x.firstElementChild.tagName==='B'&&x.firstElementChild.textContent==='Save files');
  if(s&&!s.querySelector('details')){const d=document.createElement('details');d.className='svf';const u=document.createElement('summary');u.appendChild(s.firstElementChild);d.appendChild(u);while(s.firstChild)d.appendChild(s.firstChild);const sm=d.querySelector('small');if(sm)u.append(' ',sm);s.appendChild(d)}
 }catch(e){console.log('m357 menu',e)}return r};window.menuMain=menuMain;
}catch(e){console.log('m357',e)}})();
