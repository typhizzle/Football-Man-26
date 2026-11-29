// Slingshot release tag (Tyler 2026-11-16: "needs to be let known whenever I release it to throw it"): a real drag-back-and-release
// shows who it went to and how far, at the finger; a flick forward at the end says it used the full pull-back; a tiny pull says why not.
const H=require('/home/claude/real/h.js'),fs=require('fs');const sim=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.SL_FILE,w:390,h:844});
const setup=async()=>pg.evaluate(sim=>{window.confirm=()=>true;window.alert=()=>{};save=()=>{};if(!window._ld){S=mig(JSON.parse(sim));window._ld=1}S.thm='sling';startGame0(1,'reg');ovHide();CAMI=0;let pp=null;for(const c in PB)PB[c].forEach((p,i)=>{if(!pp&&p[1]=='pass')pp=[c,i]});g.ph='pre';g.y=40;setup(0);snap(pp[0],pp[1]);for(let k=0;k<4;k++){try{upd(.03)}catch(e){}}document.querySelectorAll('.slrel').forEach(x=>x.remove());return g.ph},sim);
const drag=async(pts,hold)=>{await pg.mouse.move(pts[0][0],pts[0][1]);await pg.mouse.down();for(const p of pts.slice(1)){await pg.mouse.move(p[0],p[1],{steps:4})}if(hold)await new Promise(r=>setTimeout(r,hold));await pg.mouse.up();await new Promise(r=>setTimeout(r,120));return pg.evaluate(()=>({tags:[...document.querySelectorAll('.slrel')].map(x=>x.textContent),air:!!(g.pl&&g.pl.air)}))};
const o={};o.ph=await setup();
o.A=await drag([[250,450],[230,560],[220,600]]);            // pull straight back and let go
o.ph2=await setup();o.B=await drag([[250,450],[230,580],[226,610],[240,520]]);   // pull back, then the finger flicks forward on release
o.ph4=await setup();o.D=await drag([[250,450],[230,580],[226,610],[240,520]],700);   // eases off on purpose and holds: that shorter throw is kept
 o.ph3=await setup();o.C=await drag([[250,450],[252,455]]);   // a tiny touch
o.A_ok=o.A.air&&o.A.tags.some(t=>/^🏈 .+ · \d+ yd$/.test(t));o.B_ok=o.B.air&&!o.B.tags.some(t=>/full pull-back/.test(t));/* 2026-11-29 Tyler: the slingshot throws exactly where you let go */o.D_ok=o.D.air&&o.D.tags.some(t=>/^🏈/.test(t)&&!/full pull-back/.test(t));o.C_ok=!o.C.air&&o.C.tags.some(t=>/pull back further/.test(t));
o.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(o,null,1));await b.close()})();
