// The 8 new hairstyles (2027-01-02, m365): in the look menu and the player editor, kept after saving and reopening, each draws its own shape.
const H=require('./h.js');(async()=>{const {b,pg}=await H.open({w:420,h:800});
const r=await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};const o={};S=null;SLOT=3;newC();csGo();try{if(LR)lrExit()}catch(e){}
const d=document.createElement('div');d.innerHTML=APH();document.body.appendChild(d);const ah=()=>document.querySelector('#ah');const L=[...ah().options].map(x=>x.textContent);o.menu=L.slice(8);
o.edit=PE_HRN.length===50&&new Set(L).size===50;const sh={};const old=S.ap.hr;
for(let i=0;i<50;i++){ah().value=i;jr();if(S.ap.hr!==i)(o.notSet=o.notSet||[]).push(i);
 const m=mk3({c1:'#123',c2:'#fff',pc:'#eee'},1.2,0,null,{sk:3,hr:i,hcl:'#17110e',fh:0,ht:1,bd:1},1);let n=0,bb=new T3.Box3().setFromObject(m);m.traverse(q=>{if(q.geometry&&q.geometry.attributes.position)n+=q.geometry.attributes.position.count});if(!m.v27)(o.oldModel=o.oldModel||[]).push(i);sh[i]=n+'|'+bb.max.y.toFixed(3)}
o.distinct=new Set(Object.values(sh)).size;const sx=document.querySelector('#cf_s'),ex=document.querySelector('#cf_e');sx.value=3;ex.value=5;ah().value=44;jr();save();await new Promise(q=>setTimeout(q,500));d.remove();load(3);o.kept=S.ap.hr===44&&S.ap.cf&&S.ap.cf.s===3&&S.ap.cf.e===5;return o});
r.pass=r.menu.length===42&&r.edit&&!r.notSet&&!r.oldModel&&r.distinct>=45&&r.kept;console.log(JSON.stringify(r));await b.close()})()
