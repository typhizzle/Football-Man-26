// TWO-POINT TRIES (2026-12-29): no stats from a try (pass or run, good or failed, QB and RB career) · a touchdown as the half ends or the game
// ends still gets its try, and points decide the game · the next possession is a normal drive · a mid-try save comes back as the try.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({w:390,h:844});
const r=await pg.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={f:[]},F=(c,m)=>{if(!c)o.f.push(m)};try{window.QBH=window.RBH=1;SLOT=1;newC();start();
 const begin=async(clk,s)=>{S.gsave=null;ovHide();startGame0(1,'reg');await w(350);ovHide();try{tossClear()}catch(e){}g.kr=g.kr||0;g.clk=clk;g.s=s;g.half=clk>1800?1:0;g.qn=Math.min(3,Math.floor((clk-1)/900));g.cr=false;g.y=70;g.dn=1;g.tg=10;pre();ovHide()};
 const td=pass=>{const P=g.pl;P.done=false;P.passed=pass;P.car=pass?P.wr[0]:P.qb;g.ph='live';endPlay(100,'x',{});g.dt=0;after()};
 const st=()=>JSON.stringify([g.st.att,g.st.cmp,g.st.yds,g.st.td,g.st.ry,g.st.rtd,g.st.int]);
 const tr=(good,pass)=>{const P=g.pl;P.done=false;P.passed=pass;P.car=pass?P.wr[0]:P.qb;if(pass){g.st.att++;if(good)g.st.cmp++}g.ph='live';good?endPlay(100,'x',{}):endPlay(97,'x',{inc:1});after()};
 for(const [good,pass] of [[1,1],[0,1],[1,0]]){await begin(600,[0,0]);td(true);F(/Go for two/.test(ov.innerText),'no choice after the TD');const a=st();two();await w(60);tr(good,pass);F(st()===a,'the try changed the stats '+a+' > '+st());F(g.s[0]===(good?8:6),'score '+g.s)}
 // half runs out on the touchdown
 await begin(1700,[0,0]);g.clk=1800;td(true);two();for(let i=0;i<20;i++){g.paused=1;preTick(.1)}F(g.two&&g.ph==='pre'&&/Two-point/.test(ov.innerText),'halftime cut off the try: '+ov.innerText.slice(0,40));tr(1,1);F(g.s[0]===8,'try at the half did not score');F(/Halftime/.test(ov.innerText),'no halftime after the try: '+ov.innerText.slice(0,40));F(!g.two,'still marked as a try after the half');
 // last play of the game, down two
 await begin(3500,[10,18]);g.clk=3600;td(true);F(g.s[0]===16,'td score');two();for(let i=0;i<20;i++)preTick(.1);F(g.ph==='pre'&&g.two,'the game ended before the try');let go=0;const _o=otStart;otStart=function(){go=1};tr(1,1);otStart=_o;F(g.s[0]===18&&go===1,'tying try did not lead to overtime '+g.s+' '+go);
 // closed during the try
 await begin(900,[0,0]);td(true);two();await w(60);const gs=JSON.parse(JSON.stringify(S.gsave||{}));F(gs.two===1&&gs.s[0]===6,'the save does not know it is a try');resumeG();await w(500);F(g.two===true&&g.y===97,'came back as a normal down');const a=st();ovHide();g.dt=0;tr(1,1);F(g.s[0]===8&&st()===a,'try after coming back '+g.s+' '+a+' '+st());
 }catch(e){o.err=e.message+' '+(e.stack||'').split('\n').slice(1,3).join(' ')}o.ok=!o.err&&!o.f.length;return o});
r.errs=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.errs.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
