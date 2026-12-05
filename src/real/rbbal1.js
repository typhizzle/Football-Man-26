// RB BALANCE (Tyler 2026-12-05: "Make sure it's not OP ... if you run away like around the line, and it's easy to get a touchdown").
// Bots run real handoffs four ways (straight ahead, bounce outside, along the line then outside, a look-ahead lane finder that runs from
// tacklers) from your own 30. Running around must never be an easy way to score.
const H=require('./h.js');(async()=>{const {b,pg}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t);if(typeof g=='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}});await w(1500);
for(let i=0;i<12;i++){const t=await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST);if(!t)break;const bt=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#ov button')].filter(x=>x.offsetParent!==null)[0];if(!b)return null;const q=b.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});if(bt)await pg.mouse.click(bt[0],bt[1]);await w(2500)}
const runs=await pg.evaluate(()=>{const o=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]==='run')o.push([c,i,p[0]])});return o});
const res={};const STR=(process.env.STR||'gut,bounce,line,smart').split(',');const N=+(process.env.N||12);
for(const st of STR){res[st]=[];for(let k=0;k<N;k++){const r=await pg.evaluate(async(rp,st)=>{const W_=ms=>new Promise(r=>setTimeout(r,ms));for(let j=0;j<150&&g.ph==='live';j++)await W_(80);await W_(200);
  try{TST=null}catch(e){}ovHide();g.paused=0;g.dn=1;g.tg=10;g.y=g.los=30;pre();ovHide();g.paused=0;g.stage='call';pui();ovHide();pick(rp[0],rp[1]);g.ui=0;hut();let side=0,maxX=0,y0=g.los;
  for(let i=0;i<200;i++){await W_(50);const P=g.pl;if(g.ph!=='live'||P.done)break;const c=P.rb;
   if(P.car!==c){kb.x=0;kb.y=0;continue}
   if(st==='gut'){kb.x=0;kb.y=1}
   else if(st==='bounce'){if(!side)side=c.x<26.5?-1:1;const edge=side<0?c.x<5:c.x>48;if(!edge){kb.x=side;kb.y=.25}else{kb.x=0;kb.y=1}}
   else if(st==='line'){RBIN.spr=1;if(!side)side=c.x<26.5?-1:1;const edge=side<0?c.x<5:c.x>48;if(c.y<g.los+1.2&&!c.ph2){kb.x=0;kb.y=1}else{c.ph2=1;if(!edge){kb.x=side;kb.y=0}else{kb.x=0;kb.y=1}}}
   else if(st==='back'){RBIN.spr=1;if(!side)side=c.x<26.5?-1:1;const edge=side<0?c.x<5:c.x>48;if(!c.ph2&&c.y>g.los-8){kb.x=side*.3;kb.y=-1}else{c.ph2=1;if(!edge){kb.x=side;kb.y=0}else{kb.x=0;kb.y=1}}}
   else if(st==='smart'){RBIN.spr=1;let best=null,bs=-1e9;for(let a=-80;a<=80;a+=20){const r=a*Math.PI/180,dx=Math.sin(r),dy=Math.cos(r);let sc=dy*2.2;for(const h of [.4,.8]){const px=c.x+dx*c.sp*h,py=c.y+dy*c.sp*h;if(px<1||px>52.3)sc-=20;let m=99;P.def.forEach(d=>{if(d.stun>0)return;const q=Math.hypot(px-d.x,py-d.y)-d.sp*h*.9;if(q<m)m=q});sc+=Math.min(m,6)*1.4}if(sc>bs){bs=sc;best=[dx,dy]}}kb.x=best[0];kb.y=best[1]}
   else if(st==='evade'){RBIN.spr=1;let fx=0,fy=1.2;P.def.forEach(d=>{const dx=c.x-d.x,dy=c.y-d.y,dd=Math.hypot(dx,dy);if(dd<7&&dd>.01){const k=(7-dd)/7/dd;fx+=dx*k*2.2;fy+=dy*k*1.2}});if(c.x<3)fx+=1;if(c.x>50)fx-=1;const l=Math.hypot(fx,fy)||1;kb.x=fx/l;kb.y=fy/l}
   maxX=Math.max(maxX,Math.abs(c.x-26.5))}
  kb.x=0;kb.y=0;RBIN.spr=0;const P=g.pl;return {yd:+((P.rb.y||0)-y0).toFixed(1),msg:String(g.flash||g.msg||'').slice(0,20),td:/TOUCHDOWN/.test(g.flash||'')||P.rb.y>=100,mx:+maxX.toFixed(1),car:P.car===P.rb,ph:g.ph}},runs[k%runs.length],st);res[st].push(r)}}
const F=[];const avg=a=>a.reduce((s,x)=>s+x.yd,0)/a.length;
for(const st in res){const a=res[st],ys=a.map(x=>x.yd);console.log(st,'avg',avg(a).toFixed(1),'TD',a.filter(x=>x.td).length,'20+',ys.filter(y=>y>=20).length,JSON.stringify(ys));
 if(avg(a)>8)F.push(st+' runs average '+avg(a).toFixed(1)+' yards (too easy)');if(a.filter(x=>x.td).length>2)F.push(st+' scored '+a.filter(x=>x.td).length+' TDs from the 30 in '+a.length+' runs');
 if(st!=='gut'&&res.gut&&avg(a)>avg(res.gut)+3)F.push(st+' beats running straight ahead by '+(avg(a)-avg(res.gut)).toFixed(1)+' yards a carry');
 if(new Set(ys).size<3)F.push(st+' plays did not really run ('+ys+')')}
if(res.gut&&avg(res.gut)<1)F.push('straight-ahead runs average under 1 yard ('+avg(res.gut).toFixed(1)+'): running is broken the other way');
console.log(F.length?'FAIL rbbal1 '+F.join(' | '):'PASS rbbal1');await b.close();process.exit(F.length?1:0)})();
