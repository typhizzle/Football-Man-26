// SHORT SAVE CODES ONLY (Tyler 2026-11-29): no long code anywhere on screen; make a short code, import it by name into another slot.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F});const j=fs.readFileSync('/home/claude/specs/tyler-save-snapshot-2026-11-07.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={};try{
 const store={};const doc=k=>({get:async()=>store[k]!==undefined?{exists:true,data:store[k]}:{exists:false},set:async v=>{store[k]=JSON.parse(JSON.stringify(v))},delete:async()=>{delete store[k]}});
 const db={doc:p=>doc(p),collection:c=>({doc:k=>doc(c+'/'+k)})};window.claude={use:async n=>n==='db'?db:n==='user'?{id:async()=>'u_test'}:null};window.confirm=()=>true;
 S=await readCode(j);SLOT=1;LASTJ='';hub();settings();await new Promise(r=>setTimeout(r,600));
 const vis=e=>e&&e.offsetParent!==null;o.A_noLongBox=!vis(document.getElementById('xc'));o.A_noFullBtn=![...ui.querySelectorAll('button')].some(b=>/Full backup/i.test(b.textContent));o.A_noLongWords=!/backup code|full code|FMZ1/i.test(ui.innerText);
 const n=$('#scn');n.value='HILTONIII';await scMake();await new Promise(r=>setTimeout(r,500));o.B_saved=!!store['codes/HILTONIII'];o.B_msg=($('#xm')||{}).textContent;o.B_noLong=!/FMZ1/.test(document.body.innerText);
 menuMain();impScreen();const x=$('#xc');o.C_input=x&&x.tagName==='INPUT';const nm=S.name;x.value='hiltoniii';S=null;await impS(3);await new Promise(r=>setTimeout(r,800));const l=load(3);o.C_loaded=!!(l&&l.name===nm);
 o.ok=o.A_noLongBox&&o.A_noFullBtn&&o.A_noLongWords&&o.B_saved&&o.B_noLong&&o.C_input&&o.C_loaded;
 }catch(e){o.err=e.message+' '+e.stack.slice(0,200)}return o},j);console.log(JSON.stringify(r));await b.close()})();
