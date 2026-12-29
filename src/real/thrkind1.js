// EVERY PASS TYPE IS ITS OWN THROW, AND A BAD RELEASE IS A BAD THROW (Tyler 2026-12-28: "even if you did it poorly, you would still get the
// same type of throw. That didn't really represent different types of throws at all"). Same play, meter released early / in the color / too long:
// how high the ball really gets (read off the drawn ball), hang time, how far off it lands, catches, wobble. Also Classic lob vs bullet.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const R=await pg.evaluate(async(j)=>{S=mig(JSON.parse(j));save=()=>{};startGame0(1,'reg');try{tossClear()}catch(e){}ovHide();CTL.mode='pad';S.cpm='meter';
 let pp=null;for(const c in PB)PB[c].forEach((p,i)=>{if(!pp&&p[1]=='pass')pp=[c,i]});const out={};
 const mk=()=>{for(let q=0;q<9;q++){g.ph='pre';g.y=30;setup(0);snap(pp[0],pp[1]);for(let k=0;k<45;k++)upd(.03);const P=g.pl;if(P.car===P.qb&&!P.air)return P}return null};
 const N=150,Z={};paZones().forEach(z=>Z[z[0]]=z);
 const run=(nm,m,cla)=>{let n=0,c=0,off=0,T=0,D=0,pk=0,it=0;for(let t=0;t<N;t++){const P=mk();if(!P)continue;const w=ctlRecv()[1],am=cla?null:paAim(w,{},cla||paRead(m).kind);
   if(cla){CLA={i:1,t0:0};claRelease(m)}else{PA={i:1,t0:0,m,sx:0,sy:0};paRelease()}const A=P.air;if(!A)continue;n++;T+=A.T;D+=Math.hypot(A.lx-A.x0,A.ly-A.y0);if(am)off+=Math.hypot(A.lx-am.lx,A.ly-am.ly);
   if(t<3){const s=A.t,u0=P.t;for(let f=.35;f<=.66;f+=.05){A.t=A.T*f;P.t=(P.tw||u0)+Math.max(.5,A.t);draw();pk=Math.max(pk,P.bm.position.y)}A.t=s;P.t=u0}
   const i0=g.st.int||0;let k=0;while(P.air&&k++<260)upd(.03);if(P.car===w)c++;if((g.st.int||0)>i0)it++}
  out[nm]={n,peak:+pk.toFixed(1),hang:+(T/n).toFixed(2),mph:Math.round(D/T*2.045),off:+(off/n).toFixed(1),caught:Math.round(c/n*100),int:it}};
 for(const k of ['lob','touch','bullet']){const [_,a,z]=Z[k],w0=z-(z-a)*paWin(k);run(k+' bad',a+.02);run(k+' early',w0-.03);run(k+' good',(w0+z)/2)}
 run('too long',1.25);S.cpm='classic';run('classic lob',.1,1);run('classic bullet',.45,1);return out},j);
const F=[],v=k=>R[k];
if(!(v('lob good').peak>v('touch good').peak*1.4&&v('touch good').peak>v('bullet good').peak*1.4))F.push('the three passes fly the same height');
if(!(v('lob good').hang>v('touch good').hang*1.2&&v('touch good').hang>v('bullet good').hang*1.2))F.push('same speed');
for(const k of ['lob','touch','bullet']){if(v(k+' bad').caught>v(k+' good').caught-30)F.push(k+': a bad release still gets caught');if(v(k+' early').caught>v(k+' good').caught+4)F.push(k+': early beats perfect');if(v(k+' early').off<v(k+' good').off)F.push(k+' early lands truer');if(v(k+' good').caught<60)F.push(k+' good too low')}
if(v('too long').caught>12)F.push('too long still caught');if(!(v('classic lob').peak>v('classic bullet').peak*2))F.push('classic lob and bullet look the same');
for(const k in R)console.log(k.padEnd(15),JSON.stringify(R[k]));console.log((F.length?'FAIL':'PASS')+' thrkind1 '+F.join('; '));await b.close()})();
