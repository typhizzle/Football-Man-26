// THE CAMERA FOLLOWS THE PUNT RETURNER (2026-12-29): on a phone the return man ran off the side of the screen. Steps the real clock-driven
// scene and checks he is on screen from the catch to the end of the return, whichever side he is on; the camera is let go afterwards.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({w:390,h:844});
const r=await pg.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={f:[],runs:[]};SLOT=1;newC();start();
 for(const side of [6,47]){startGame0(1,'reg');await w(600);g.y=35;g.los=35;pre();ovHide();g.dn=4;punt();g.paused=1;let off=0,n=0,min=99,seen=0;let done=0;
  for(let q=0;q<260;q++){const K=g.kk,P=g.pl;if(!K){done=1;break}kTick(1/30);if(!g.kk){done=1;break}draw();if(K.o&&K.o.ret){if(!K.sidep){K.sidep=1;K.o.lx=side;K.o.ret.x=side}if(K.t>2.6){const p=pj(K.o.ret.x,K.o.ret.y,1);n++;const m=Math.min(p[0],W-p[0]);min=Math.min(min,m);if(m<8)off++}}if(q%20===0)await w(0)}
  o.runs.push({side,n,off,min:Math.round(min),done});if(n&&off/n>.08)o.f.push('returner off the screen '+off+' of '+n+' on side '+side);if(!n)o.f.push('no return seen');if(g.pl&&g.pl.kret&&!g.kk)o.f.push('camera not let go')}
 o.ok=!o.f.length;return o});r.errs=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.errs.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
