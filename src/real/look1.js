// REAL PLAYERS LOOK LIKE THEMSELVES (Tyler 2026-12-28: "why the hell is Jah sawyer white" / "how come is he not wearing 0 in my screen").
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:900,h:500});
const r=await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};const F=[],W8=ms=>new Promise(r=>setTimeout(r,ms)),o={};const sk=[0,1,2,3,4,5,5];
 // every star has a look and is drawn with it
 SLOT=1;newC();start();try{ovHide()}catch(e){}const N=new Set();PKS.forEach(q=>N.add(q[2]));QBB.forEach(q=>N.add(q[0]));QBP.forEach(q=>N.add(q[0]));o.stars=N.size;
 N.forEach(n=>{const p=PLK[n];if(!p)return F.push('no look: '+n);const a=slLook({n,pos:'RB'});if(a.sk!==sk[p.s])F.push('wrong skin '+n);if(p.st==='braids'&&a.hr<6)F.push('no braids '+n);if(!faceOK('mate',n))F.push('no face '+n)});
 // Tyler 2026-12-28 "make sure every character looks like them self, not just Gibbs": his own hair + facial hair, never drawn as a woman, and no named man on any roster or in free agency without a look
 Object.keys(LOOKT).forEach(n=>{const t=LOOKT[n],a=slLook({n,pos:'WR'});if(a.sk!==(SKTONE[n]!=null?SKNEAR[SKTONE[n]]:sk[t[0]])||a.hr!==t[1]||a.fh!==t[2]||a.fem)F.push('not himself '+n)});
 // real height and weight on the real model; every counterpart and every college prospect has a look and a body; a made-up player keeps the normal size; menus still work after a takeover
 NPX0.forEach(q=>{if(!LOOKT[q[0]])F.push('prospect without a look '+q[0])});Object.keys(LOOKT).concat(['Jah Sawyer']).forEach(n=>{if(n!=='Jacque Hilton'&&!BODYT[n])F.push('no body '+n)});
 const sz=n=>{const m=mk3({c1:'#fff',c2:'#000'},1,0,{nm:'',num:''},slLook({n,pos:'WR'}),1);return [m.scale.x,m.scale.y]},gN=sz('Zed Nobody'),tall=sz('Vito Ve'),sm=sz('Clay Roses');if(gN[1]!==1||!(tall[1]>1.02&&tall[0]>1.2&&sm[1]<.95&&sm[0]<1))F.push('body sizes '+JSON.stringify([gN,tall,sm]));
 if(S.ap&&(S.ap.hts||S.ap.bds))F.push('your own body is locked');
 for(let i=0;i<32;i++)rost('p.'+i).forEach(x=>{if(x&&!isGen(x.n)&&!PLK[x.n])F.push('no look on roster: '+x.n)});(S.ro.fa||[]).forEach(x=>{if(x&&!isGen(x.n)&&!PLK[x.n])F.push('no look in free agency: '+x.n)});
 // take him over
 S=null;SLOT=1;newC();start();await W8(200);const e=rbTkList().find(x=>x.n==='Jah Sawyer');if(!e)return {F:['not in the RB list']};rbTkGo(e.i,e.k);await W8(400);
 o.me={n:S.name,num:S.num,ap:S.ap,rn:rost('h.0')[0].num};if(S.num!==0||o.me.rn!==0)F.push('his number is '+S.num+'/'+o.me.rn);if(S.ap.sk!==SKNEAR[SKTONE['Jah Sawyer']]||S.ap.hr!==7||S.ap.fh!==4)F.push('his look is wrong');
 const names=rost('h.0').filter(Boolean).map(x=>x.n+'|'+x.num);if(new Set(names.map(x=>x.split('|')[1])).size!==names.length)F.push('two men share a number');
 // a career started on the old version (white, old number): fixed once, then left alone
 let un=1;while(rost('h.0').some(x=>x&&+x.num===un))un++;S.num=un;rost('h.0')[0].num=un;const all0=JSON.stringify(rost('h.0').slice(1));delete S.tkLk;S.ap={...S.ap,sk:0,hr:1};delete S.ap.chn;rbTkFix();o.old={num:S.num,sk:S.ap.sk,hr:S.ap.hr};if(S.num!==0||S.ap.sk!==SKNEAR[SKTONE['Jah Sawyer']])F.push('old career not fixed');
 if(JSON.stringify(rost('h.0').slice(1))!==all0)F.push('a teammate changed');S.ap.sk=2;S.num=9;rbTkFix();if(S.ap.sk!==2||S.num!==9)F.push('it overrides your own changes');
 // photo
 const j={c1:'#0076b6',c2:'#b0b7bc',d:0,pc:'#b0b7bc',nc:'#ffffff'},lb={nm:'SAWYER',num:0},ap=slLook({n:'Jah Sawyer',pos:'RB'}),sc=new T3.Scene();sc.background=new T3.Color(0x9fc7e8);sc.add(new T3.AmbientLight(0xffffff,.75));const d=new T3.DirectionalLight(0xffffff,.6);d.position.set(3,8,-10);sc.add(d);
 [[1,3.3,0],[1,1.1,-.7],[1,-1.1,Math.PI],[0,-3.3,Math.PI*.85]].forEach(([nh,x,ry])=>{const m=mk3(j,1.2,0,lb,ap,nh);m.position.set(x,0,0);m.rotation.y=ry;sc.add(m)});const c=new T3.PerspectiveCamera(22,1.8,.1,50);c.position.set(0,2.6,-12);c.lookAt(0,1.75,0);const R=new T3.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1500,833);R.render(sc,c);o.img=R.domElement.toDataURL();o.face=face('mate','happy','Jah Sawyer');
 return {F,o}});
if(process.env.OUT){require('fs').writeFileSync(process.env.OUT+'/new.png',Buffer.from(r.o.img.split(',')[1],'base64'));await pg.setContent('<body style="margin:0;zoom:4">'+r.o.face);await pg.screenshot({path:process.env.OUT+'/face.png',clip:{x:0,y:0,width:380,height:380}})}
if(r.o){delete r.o.img;delete r.o.face}const pe=errs.filter(e=>!/ERR_|favicon|net::|Failed to load/.test(e));if(pe.length)r.F.push('errors '+pe.slice(0,2));console.log(JSON.stringify(r.o));console.log(r.F.length?'FAIL look1 '+r.F.slice(0,20).join('; '):'PASS look1');await b.close()})();
