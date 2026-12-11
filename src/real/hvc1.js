// HOUSES: every 3D property checked (Tyler: "No Z fighting allowed"; "Make sure the camera never fucks up in any of these houses";
// "REAL HOUSES ... not decorative staircases that lead nowhere"). Uses hvlib.js. ONLY=id1,id2 to check some.
const H=require('./h.js'),fs=require('fs');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));
const SHOT=process.env.SHOT||'';const lib=fs.readFileSync(__dirname+'/hvlib.js','utf8');const SP='/home/claude/specs/simothy-2037.json',j=fs.existsSync(SP)?fs.readFileSync(SP,'utf8'):'';
await pg.evaluate(async(j,lib)=>{eval(lib);window.confirm=()=>true;window.alert=()=>{};
 if(j){S=mig(JSON.parse(j))}else{S=null;SLOT=9;newC();const set=(id,v)=>{const e=document.getElementById(id);if(e){e.value=v;try{e.onchange&&e.onchange()}catch(x){}}};set('nm','House Check');try{posPick('QB')}catch(e){}set('nm','House Check');set('cslv','pro');csGo();await new Promise(r=>setTimeout(r,300));try{if(typeof LR!=='undefined'&&LR)lrExit()}catch(e){}try{ovHide()}catch(e){}}
 save=()=>{};HM='';hub();S.cash=5e9;S.hzi=['tv3','gm2','gy2','ch','pool','th','bb','tr','dog','heli'];try{crEns().pkg=[{k:'x'}]}catch(e){}},j,lib);
const ids=await pg.evaluate(()=>Object.keys(HVP));const only=(process.env.ONLY||'').split(',').filter(Boolean);const F=[];const res=[];
for(const id of ids){if(only.length&&!only.includes(id))continue;const t0=Date.now();
 const r=await pg.evaluate((id)=>{try{return hvCheck(id)}catch(e){return {id,fails:['checker threw '+e.message+' '+(e.stack||'').split('\n')[1]],stats:{}}}},id);r.ms=Date.now()-t0;res.push(r);r.fails.forEach(f=>F.push(id+': '+f));
 console.error(id,JSON.stringify(r.stats),r.ms+'ms',r.fails.length?'FAIL '+r.fails.slice(0,3).join(' || ').slice(0,600):'ok');
 if(SHOT){fs.mkdirSync(SHOT,{recursive:true});const views=await pg.evaluate(()=>{const K=LR.hv2,o=[];o.push(['spawn',LR.p.x,LR.p.z,LR.lv,0]);K.rooms.forEach(r=>o.push([r.name,(r.x0+r.x1)/2,(r.z0+r.z1)/2,r.n,0]));return o.slice(0,14)});
  for(const [nm,x,z,n,yw] of views){await pg.evaluate((x,z,n,yw)=>{LR.p.x=x;LR.p.z=z;LR.lv=n;LR.onSt=null;LR._fy=n*HV.ST;LR.yaw=yw;LR.hcamIn=0;LR.tg=null;LR.joy=null},x,z,n,yw);await w(+(process.env.SHOTW||700));
   await pg.screenshot({path:SHOT+'/'+id+'_'+nm.replace(/[^a-z0-9]+/gi,'_').slice(0,30)+'.png'})}}
 await pg.evaluate(()=>{try{hmExit(1)}catch(e){}})}
const pe=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3));
console.log(JSON.stringify(res.map(r=>({id:r.id,stats:r.stats,ms:r.ms,fails:r.fails.length})),null,0));console.log(JSON.stringify(F.slice(0,30),null,1));console.log(F.length?'FAIL hvc1':'PASS hvc1');await b.close();process.exit(F.length?1:0)})();
