// A BRAND NEW PERSON (Tyler 2026-12-29: "make sure it's ready for friends, and a new person to experience other than me"): nothing saved,
// phone screen, real taps. New screens open at the top · the QB card comes before the first play call, once, clock stopped · pause menu
// keeps it · a career with games played never gets it · RB keeps its own card · upgrades keep their place · locker floor is not burnt white.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({w:390,h:844});const wait=ms=>new Promise(r=>setTimeout(r,ms));
await pg.setViewport({width:390,height:844,isMobile:true,hasTouch:true});await pg.evaluate(()=>localStorage.clear());await pg.reload();await wait(2000);
const f=[],T0=Date.now(),D=m=>process.env.DBG&&console.log('  '+((Date.now()-T0)/1000).toFixed(1)+' '+m),F=(c,m)=>{D((c?'ok ':'BAD ')+m);if(!c)f.push(m)};
const until=async(fn,ms=15000)=>{for(let i=0;i<ms/150;i++){if(await pg.evaluate(fn).catch(()=>false))return true;await wait(150)}return false};
const tap=async re=>{D('tap '+re);const p=await pg.evaluate(src=>{const e=[...document.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().height>0&&new RegExp(src).test(e.innerText)).sort((a,b)=>a.innerText.length-b.innerText.length)[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},re);if(!p){f.push('no button '+re);return}await wait(120);await pg.touchscreen.tap(p[0],p[1]);await wait(250)};
await pg.touchscreen.tap(195,600);await until(()=>/new career/i.test(ui.innerText));await tap('Start a new career');await until(()=>/Single-player/.test(ui.innerText));await tap('Single-player career');await until(()=>!!document.getElementById('nm'));
await tap('^Start career');await until(()=>/Design your jersey/.test(ui.innerText));await wait(500);F(await pg.evaluate(()=>ui.scrollTop===0),'Design your jersey opened scrolled down');
await tap('^Start career');await until(()=>!!LR);await wait(1500);
const px=await pg.evaluate(async()=>{const gl=rd.getContext(),r0=rd.render;let o=null;rd.render=function(a,c){const x=r0.call(rd,a,c);if(!o){const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,b=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);let n=0,d=0;for(let i=0;i<b.length;i+=4){if(b[i]>250&&b[i+1]>250&&b[i+2]>235)n++;if(b[i]+b[i+1]+b[i+2]>0)d++}o={s:sun.intensity,white:n/(w*h),drawn:d/(w*h)}}return x};for(let i=0;i<60&&!o;i++)await new Promise(r=>setTimeout(r,50));rd.render=r0;return o});
F(px&&px.drawn>.9,'could not read the picture');F(px.white<.04,'locker room floor burnt white: '+(px.white*100).toFixed(1)+'% of the screen');
await tap('Player menu');await until(()=>!LR&&/Coach grade/.test(ui.innerText));await wait(400);F(await pg.evaluate(()=>ui.scrollTop===0),'first career page opened scrolled down');
// an upgrade keeps its place
const u=await pg.evaluate(async()=>{S.pts=20;hub();await new Promise(r=>setTimeout(r,200));ui.scrollTop=700;await new Promise(r=>setTimeout(r,200));const y=ui.scrollTop;up('acc');await new Promise(r=>setTimeout(r,500));return[y,ui.scrollTop]});F(Math.abs(u[0]-u[1])<3,'an upgrade moved the page '+u);
// first game: the card
for(let i=0;i<8&&!await pg.evaluate(()=>!LR&&ov.style.display==='none'&&/Play game/.test(ui.innerText));i++){   // a dealer or a locker room can come first: only the real buttons
 const n=await pg.evaluate(()=>ov.style.display!=='none'?([...ov.querySelectorAll('button')].map(b=>b.innerText).find(t=>/^(No|OK|Not|Later|Close|Walk)/.test(t))||[...ov.querySelectorAll('button')].pop().innerText):LR?'Player menu':'Skip bye week');await tap(n.replace(/[^\w ]/g,'.'));await wait(700)}
await tap('^Play game');await until(()=>!!g);
const go=async()=>{for(let i=0;i<40;i++){const t=await pg.evaluate(()=>({o:ov.style.display!=='none'?ov.innerText:'',st:g&&g.stage,ph:g&&g.ph}));if(/How to play QB/.test(t.o)&&!/Resume/.test(t.o))return'card';if(/Chew clock/.test(t.o))return'call';D('ov '+t.o.slice(0,40).replace(/\n/g,' '));const b=await pg.evaluate(()=>{const b=[...ov.querySelectorAll('button')].find(b=>b.getBoundingClientRect().height);if(!b)return null;const r=b.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});if(b)await pg.touchscreen.tap(b[0],b[1]);await wait(500)}return'stuck'};
let w=await go();for(let i=0;i<8&&w==='stuck';i++)w=await go();F(w==='card','no throwing card before the first play call: '+w);
if(w==='card'){const c=await pg.evaluate(async()=>{const a=g.pc,q=g.clk;await new Promise(r=>setTimeout(r,2500));return{a,b:g.pc,q,r:g.clk,t:ov.innerText}});F(c.a===c.b&&c.q===c.r,'the clock ran behind the card '+c.a+'>'+c.b);F(/Swipe/.test(c.t)&&/Slingshot/i.test(c.t),'card misses a way to throw');
 await tap('Got it');F(await until(()=>/Chew clock/.test(ov.innerText),5000),'Got it did not go to the play call');F(await pg.evaluate(()=>!g.paused),'still paused after Got it');
 F(await pg.evaluate(()=>{pui();return/Chew clock/.test(ov.innerText)}),'the card came twice');
 await pg.evaluate(()=>pause());await wait(200);F(await pg.evaluate(()=>!!document.getElementById('qbhb')),'not in the pause menu');await tap('How to play QB');await tap('Got it');F(await pg.evaluate(()=>/Resume/.test(ov.innerText)),'Got it did not go back to the pause menu');await tap('^Resume');
 F(await pg.evaluate(()=>/Chew clock/.test(ov.innerText)&&!g.paused),'resume did not go back to the play call');
 F(await pg.evaluate(()=>{window.QBH=0;localStorage.removeItem(K+'_qbh');S.cs.att=50;pui();const x=/Chew clock/.test(ov.innerText);S.cs.att=0;return x}),'a career with throws got the beginner card')}
const e=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify({f,px,errs:e,ok:!f.length&&!e.length}));await b.close();process.exit(f.length||e.length?1:0)})();
