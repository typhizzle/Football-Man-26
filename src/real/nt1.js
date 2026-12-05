// Name tags toggle + sideline free look + living bench (Tyler 2026-11-16).
const H=require('/home/claude/real/h.js'),fs=require('fs');const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.NT_FILE});
const out=await pg.evaluate(async(j)=>{const o={};try{window.confirm=()=>true;S=mig(JSON.parse(j));save=()=>{};startGame0(1,'reg');ovHide();
 let pp=null;for(const c in PB)PB[c].forEach((p,i)=>{if(!pp&&p[1]=='pass')pp=[c,i]});g.ph='pre';g.y=40;setup(0);snap(pp[0],pp[1]);for(let k=0;k<5;k++){try{upd(.03)}catch(e){}}
 const texts=()=>{const T=[];const f=cx.fillText;cx.fillText=function(t){T.push(String(t));return f.apply(this,arguments)};try{draw()}finally{cx.fillText=f}return T};
 const nm=String(g.pl.wr[0].nm||'').slice(0,6),num=String(g.pl.wr[0].num);
 S.ntag='all';const a=texts();S.ntag='num';const n=texts();S.ntag='off';const f=texts();
 o.A_all=a.some(t=>nm&&t.indexOf(nm)>=0);o.A_num=n.some(t=>t===num)&&!n.some(t=>nm&&t.indexOf(nm)>=0);o.A_off=!f.some(t=>t===num||(nm&&t.indexOf(nm)>=0));
 pause();o.A_pause=!!ov.querySelector('[data-ntag]');resume();settings();o.A_settings=!!ui.querySelector('[data-ntag]');S.ntag='all';
 // sideline: look somewhere, it stays (no drift back); double-tap looks at the ball again
 const PL_=[{k:'run',gn:4,y0:40,dn:1,tg:10,s:1140}];g.clk=600;g.r={pts:0,next:25,sec:1140,res:'x',log:[],pl:PL_};watchO();SLV.m='side';camGame(g.pl.qb,0,false);const ay0=SLV.ay;
 SLV.yo=2.2;for(let i=0;i<120;i++){SLV.lastT=performance.now()/1000-.05;camGame(g.pl.qb,0,false)}o.B_stays=Math.abs(SLV.yo-2.2)<1e-6&&SLV.ay===ay0;
 slLookBall();camGame(g.pl.qb,0,false);o.B_recenter=SLV.yo===0&&SLV.ay!=null;
 // bench: some walk, most watch
 const B=SDL.children.filter(c=>!c.coach&&c!==SLV.av&&c.A);const p0=B.map(c=>[c.position.x,c.position.z]);
 for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,60));slTick()}
 const moved=B.filter((c,i)=>Math.hypot(c.position.x-p0[i][0],c.position.z-p0[i][1])>.3).length;o.C_moved=moved;o.C_some=moved>=5&&moved<B.length*.6;
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o},j);
out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
