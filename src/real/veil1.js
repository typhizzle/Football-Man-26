// SEE-THROUGH LIGHT MUST NEVER HIDE THINGS (2027-01-02): the stadium light beams behind the title wrote depth, so when one passed in front of Jarsh
// his face, his number and the gold glow blinked off. Any big see-through surface has to have depthWrite off.
const H=require('./h.js');(async()=>{const {b,pg}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const out={};
const ls=()=>pg.evaluate(()=>{const o=[];scn.traverse(m=>{if(!m.isMesh||!m.visible)return;for(const t of [].concat(m.material))if(t.transparent&&t.depthWrite&&t.opacity<.5&&!t.map){m.geometry.computeBoundingSphere();const R=m.geometry.boundingSphere.radius*Math.max(...m.getWorldScale(new T3.Vector3()).toArray());if(R>3)o.push([+t.opacity.toFixed(2),+R.toFixed(1)])}});return o});
await w(800);out.title=await ls();await pg.mouse.click(195,600);await w(900);out.menu=await ls();
await pg.evaluate(()=>{window.confirm=()=>true;window.alert=()=>{};S=null;SLOT=3;newC();csGo()});await w(1800);out.locker=await ls();await pg.evaluate(()=>{try{lrExit()}catch(e){}cityWalk()});await w(2000);out.city=await ls();
await pg.evaluate(()=>{try{cyLeave()}catch(e){}try{lrExit()}catch(e){}startGame0(1,'reg');ovHide()});await w(900);out.game=await ls();
console.log(JSON.stringify(out));console.log(Object.values(out).every(x=>!x.length)?'VEIL OK':'VEIL FAIL');await b.close()})();
