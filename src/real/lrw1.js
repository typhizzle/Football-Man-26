// Locker room: a teammate who wants to talk walks up smoothly — no walking in place / stutter (Tyler 2026-11-16).
const H=require('/home/claude/real/h.js'),fs=require('fs');const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.LR_FILE});
const out=await pg.evaluate(async(j)=>{const o={};try{window.confirm=()=>true;S=mig(JSON.parse(j));save=()=>{};S.task=null;hub();lroom();await new Promise(r=>setTimeout(r,300));
 const mate=LR.O.find(x=>x.k=='mate'&&x.m&&x.ri!=null);if(!mate){o.err='no mate';return o}S.lrq={ri:mate.ri,pos:'WR'};
 // stand 7 away from him
 LR.p.x=mate.x+7;LR.p.z=mate.z;LR.tg=null;LR.joy=null;let flips=0,last=null,walkFrames=0,minD=99,lastX=mate.x,still=0;
 for(let i=0;i<600;i++){ // 10 s at 60 fps, the player shuffles a tiny bit (like a thumb resting on the stick)
  LR.p.x+=Math.sin(i*.7)*.004;lrTick(1/60);const moving=Math.abs(mate.x-lastX)>1e-5;lastX=mate.x;if(last!==null&&moving!==last)flips++;last=moving;if(moving)walkFrames++;minD=Math.min(minD,Math.hypot(LR.p.x-mate.x,LR.p.z-mate.z))}
 o.flips=flips;o.walkFrames=walkFrames;o.minD=+minD.toFixed(2);o.endD=+Math.hypot(LR.p.x-mate.x,LR.p.z-mate.z).toFixed(2);
 o.A_arrives=o.endD<3;o.A_noStutter=flips<=2&&walkFrames<200;   /* the old build kept "walking" in place ~520 of 600 frames */   // starts walking once, stops once
 // you step back a little (less than a full step): he doesn't start shuffling again
 LR.p.x+=.6;flips=0;last=null;for(let i=0;i<180;i++){lrTick(1/60);const moving=Math.abs(mate.x-lastX)>1e-5;lastX=mate.x;if(last!==null&&moving!==last)flips++;last=moving}o.B_flips=flips;o.B_calm=flips===0;
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o},j);
out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
