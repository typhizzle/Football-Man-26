// Sideline (Tyler 2026-11-16): dragging right turns the view right; the bench faces the field; walkers face where they walk; nobody near the camera is hidden.
const H=require('/home/claude/real/h.js'),fs=require('fs');const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.SD_FILE});
const out=await pg.evaluate(async(j)=>{const o={};try{window.confirm=()=>true;S=mig(JSON.parse(j));save=()=>{};startGame0(1,'reg');ovHide();
 const PL_=[{k:'run',gn:4,y0:40,dn:1,tg:10,s:1140}];g.clk=600;g.r={pts:0,next:25,sec:1140,res:'x',log:[],pl:PL_};watchO();SLV.m='side';camGame(g.pl.qb,0,false);
 const V=()=>{const d=new T3.Vector3();cm.getWorldDirection(d);return d};const f0=V();const right=new T3.Vector3().crossVectors(f0,new T3.Vector3(0,1,0)).normalize();
 // a real drag to the right on the canvas
 const ev=(t,x,y)=>cv.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:7,isPrimary:true,bubbles:true}));ev('pointerdown',W*.6,H*.4);for(let i=1;i<=10;i++)ev('pointermove',W*.6+i*12,H*.4);ev('pointerup',W*.6+120,H*.4);
 camGame(g.pl.qb,0,false);const f1=V();o.A_dot=+f1.dot(right).toFixed(3);o.A_rightTurnsRight=f1.dot(right)>0.05;
 // bench: after a few seconds most standing players face the field
 for(let i=0;i<30;i++){await new Promise(r=>setTimeout(r,50));slTick()}
 let st=0,face=0,wk=0,wkOk=0;SDL.children.forEach(c=>{if(c===SLV.av||!c.A||c.coach)return;const fx=-Math.sin(c.rotation.y),fz=-Math.cos(c.rotation.y);const toField=c.position.x<0?fx:-fx;
  if(c.wd){wk++;const dx=(c.tx||c.position.x)-c.position.x,dz=(c.tz||c.position.z)-c.position.z,dl=Math.hypot(dx,dz);if(dl<.2||(fx*dx+fz*dz)/dl>.5)wkOk++}else{st++;if(toField>.3)face++}});
 o.B_standing=st;o.B_facing=face;o.B_ok=st>0&&face/st>.9;o.C_walkers=wk;o.C_ok=wk===0||wkOk/wk>.9;
 // walk right up to a bench player: he stays visible
 const c=SDL.children.find(x=>x!==SLV.av&&x.A&&!x.coach&&x.position.x<0);SLV.x=c.position.x+.8;SLV.z=c.position.z+1.2;SLV.m='third';camGame(g.pl.qb,0,false);o.D_visible=SDL.children.filter(x=>x!==SLV.av).every(x=>x.visible!==false);
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o},j);
out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
