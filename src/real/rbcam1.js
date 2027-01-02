// RB CAMERAS + TARGET CIRCLE (Tyler 2026-12-05): "where the hell is first person? ... Make sure all camera angles are there and focus on the
// right player" + "a little target circle ... where the ball's going". Phone-size screen, real game loop.
const H=require('./h.js'),fs=require('fs');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};const SH=process.env.SHOT;
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t);if(typeof g=='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}});await w(1500);
// positions and the 2D layer are what is checked here: skip the 3D painting (unless screenshots are wanted), so a slow machine still runs at real speed
if(!SH)await pg.evaluate(()=>{rd.render=(s,c)=>{s.updateMatrixWorld();if(!c.parent)c.updateMatrixWorld()}});
for(let i=0;i<40;i++){const t=await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST);if(!t)break;const bt=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#ov button')].filter(x=>x.offsetParent!==null)[0];if(!b)return null;const q=b.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});if(bt)await pg.mouse.click(bt[0],bt[1]);await w(900)}
await pg.evaluate(()=>{try{ovHide()}catch(e){}g.paused=0;g.ph='pre';g.stage='call';g.dn=1;g.two=0;pui()});await w(300);
// 1. the camera button, tapped for real, goes through every angle
const labs=[];for(let i=0;i<6;i++){const r=await pg.evaluate(()=>{const e=$('#camb'),q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});await pg.evaluate(()=>{ovHide()});await pg.mouse.click(r[0],r[1]);await w(250);labs.push(await pg.evaluate(()=>$('#camb').textContent+'|'+CAMI))}
const L=labs.map(s=>s.split('|')[0]);ok(['Behind the play','First-person','All-22','Behind defense','TV broadcast'].every(n=>L.some(l=>l.includes(n))),'camera angles '+labs);ok(!L.some(l=>/Behind QB|Flick/.test(l)),'QB camera offered to a back '+labs);
// 2. first person on a run: the camera is your back's eyes, no QB arms, you are not drawn in your own way
const runs=await pg.evaluate(()=>{const o=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]==='run')o.push([c,i])});return o});
await pg.evaluate((rp)=>{CAMI=1;ovHide();pick(rp[0],rp[1])},runs[0]);await w(500);
const pre=await pg.evaluate(()=>{const rb=g.pl.rb,c=cm.position,f=new T3.Vector3();cm.getWorldDirection(f);return {d:Math.hypot(c.x-(rb.x-26.5),c.z+rb.y),y:c.y,fz:f.z,arms:!!(typeof FPA!=='undefined'&&FPA&&FPA.visible),ball:!!(typeof FPA!=='undefined'&&FPA&&FPA.visible&&FPA.ball&&FPA.ball.visible),rbVis:rb.m?rb.m.visible:null}});
if(SH)await pg.screenshot({path:SH+'/fp_pre.png'});
ok(pre.d<1.2&&pre.y>2.5&&pre.y<5,'first-person camera not at your back\'s eyes before the snap '+JSON.stringify(pre));ok(pre.fz<-.8,'first-person not looking downfield '+JSON.stringify(pre));ok(!pre.ball,'first person before the snap: your hands are empty (RB arms, not a QB holding the ball) '+JSON.stringify(pre));
await pg.evaluate(()=>{g.ui=0;hut()});await w(900);
// run with the on-screen stick (bottom-left), up and a bit right
const box=await pg.evaluate(()=>[W*.18,H*.82]);await pg.mouse.move(box[0],box[1]);await pg.mouse.down();await pg.mouse.move(box[0]+25,box[1]-60,{steps:6});
const s0=await pg.evaluate(()=>({y:g.pl.rb.y,x:g.pl.rb.x,car:g.pl.car===g.pl.rb}));await w(900);
const mid=await pg.evaluate(()=>{const P=g.pl,rb=P.rb,c=cm.position,f=new T3.Vector3();cm.getWorldDirection(f);return {ph:g.ph,car:P.car===rb,y:rb.y,x:rb.x,d:Math.hypot(c.x-(rb.x-26.5),c.z+rb.y),fz:f.z,fx:f.x,arms:!!(typeof FPA!=='undefined'&&FPA&&FPA.visible),ball:!!(typeof FPA!=='undefined'&&FPA&&FPA.visible&&FPA.ball&&FPA.ball.visible)}});
if(SH)await pg.screenshot({path:SH+'/fp_run.png'});await pg.mouse.up();
ok(mid.y>s0.y+1||mid.ph!=='live','the stick did not move you in first person '+JSON.stringify([s0,mid]));if(mid.ph==='live')ok(mid.d<1.2&&mid.fz<-.5,'first-person camera lost your back while running '+JSON.stringify(mid));if(mid.ph==='live'&&mid.car)ok(mid.arms&&mid.ball,'first person while you carry: your arms with the ball tucked '+JSON.stringify(mid));
// 3. every other camera keeps the play around you on screen
const cams=await pg.evaluate(async(rp)=>{const W_=ms=>new Promise(r=>setTimeout(r,ms));const out={};for(const ci of [0,3,4,5]){for(let j=0;j<150&&g.ph==='live';j++)await W_(80);try{TST=null}catch(e){}ovHide();g.paused=0;g.dn=1;g.tg=10;g.y=g.los=Math.min(g.los||30,60);pre();ovHide();g.paused=0;g.stage='call';pui();CAMI=ci;ovHide();pick(rp[0],rp[1]);g.ui=0;hut();await W_(700);const rb=g.pl.rb,p=pj(rb.x,rb.y);out[ci]={x:p[0],y:p[1],on:p[0]>0&&p[0]<W&&p[1]>0&&p[1]<H}}return out},runs[1]);
Object.entries(cams).forEach(([k,v])=>ok(v.on,'camera '+k+' does not show your back '+JSON.stringify(v)));
// 4. target circle: a pass in the air to you shows a gold circle where it comes down
let circ=null;const pas=await pg.evaluate(()=>{const o=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[0]==='RB Screen'||p[0]==='Slip Screen')o.push([c,i])});for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]==='pass')o.push([c,i])});return o});
for(let k=0;k<14&&!circ;k++){circ=await pg.evaluate(async(rp)=>{const W_=ms=>new Promise(r=>setTimeout(r,ms));for(let j=0;j<150&&g.ph==='live';j++)await W_(80);await W_(200);try{TST=null}catch(e){}ovHide();g.paused=0;g.dn=1;g.tg=10;g.y=g.los=Math.min(g.los||30,60);pre();ovHide();g.paused=0;g.stage='call';pui();CAMI=0;ovHide();pick(rp[0],rp[1]);g.ui=0;hut();
  for(let i=0;i<90;i++){await W_(80);const P=g.pl;if(g.ph!=='live')return null;if(!P.passed&&!P.cfp&&P.t>.3)rbCall();const A=P.air;if(A&&A.tgt===P.rb&&A.t>.1&&A.t<A.T-.15){const p0=pj(A.lx,A.ly);const p=[Math.max(16,Math.min(W-16,p0[0])),Math.max(16,Math.min((cv.height/(cv.width/W))-16,p0[1]))];   /* off the edge: the circle/arrow is pinned at the edge (m299) */
    const d=cx.getImageData(0,0,1,1);const c2=cv.getContext('2d');const dpr=cv.width/W;let gold=0;for(let dx=-12;dx<=12;dx+=3)for(let dy=-5;dy<=5;dy+=2){const px=c2.getImageData(Math.round((p[0]+dx)*dpr),Math.round((p[1]+dy)*dpr),1,1).data;if(px[0]>200&&px[1]>180&&px[2]<120)gold++}
    return {gold,lx:A.lx,ly:A.ly,p}}}return null},pas[k<6?k%2:(k*5)%pas.length]);if(circ&&SH)await pg.screenshot({path:SH+'/target.png'})}
ok(circ,'never saw a pass in the air to the back in 14 plays');if(circ)ok(circ.gold>0,'no gold target circle where the ball comes down '+JSON.stringify(circ));
const pe=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
console.log(JSON.stringify({labs,pre,mid,cams,circ,F},null,1));console.log(F.length?'FAIL rbcam1':'PASS rbcam1');await b.close();process.exit(F.length?1:0)})();
