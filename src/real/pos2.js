// Create your player: QB / RB buttons (Tyler 2026-12-04: "When you click on running back, there's no play as existing running back or
// anything. And then when you go back to click quarterback, the play as existing quarterback goes away."). Taps the real buttons back and
// forth many times: both "existing player" buttons always show, always name the picked position, and open that position's list.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const R=await pg.evaluate(()=>{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();S=null;SLOT=3;newC();
 const vis=e=>!!e&&e.offsetParent!==null&&getComputedStyle(e).display!=='none';
 const tap=v=>{const bt=document.querySelector('.posb button[data-v='+v+']');bt.click()};
 const st=()=>{const pro=[...ui.querySelectorAll('button')].find(b=>/tkStart\(\)/.test(b.getAttribute('onclick')||'')),col=[...ui.querySelectorAll('button')].find(b=>/tcStart\(\)/.test(b.getAttribute('onclick')||''));
  return {pos:$('#pos').value,pro:pro&&pro.textContent,proV:vis(pro),col:col&&col.textContent,colV:vis(col),title:(ui.querySelector('h2')||{}).textContent,on:(document.querySelector('.posb button.on')||{}).dataset.v}};
 const seq=[st()];for(const v of ['RB','QB','RB','RB','QB','QB','RB','QB']){tap(v);seq.push(st())}
 // the old dropdown path too (onchange)
 const s=$('#pos');s.value='RB';s.onchange&&s.onchange();seq.push(st());s.value='QB';s.onchange&&s.onchange();seq.push(st());
 return {seq}});
// the buttons open the right list (the list builds a moment after the tap, so wait for it like a person would)
R.L={};for(const [k,v,fn] of [['proRB','RB','tkStart'],['colRB','RB','tcStart'],['proQB','QB','tkStart'],['colQB','QB','tcStart']]){
 await pg.evaluate(()=>{SLOT=3;S=null;menuMain();newC()});await new Promise(r=>setTimeout(r,600));   // a person taps once the screen is up
 await pg.evaluate(v=>document.querySelector('.posb button[data-v='+v+']').click(),v);await new Promise(r=>setTimeout(r,400));
 const pv=await pg.evaluate(()=>($('#pos')||{}).value);ok(pv===v,k+': tapping '+v+' did not select it (got '+pv+')');
 await pg.evaluate(fn=>[...ui.querySelectorAll('button')].find(b=>new RegExp(fn+'\\(\\)').test(b.getAttribute('onclick')||'')).click(),fn);
 let t='';for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,250));t=await pg.evaluate(()=>ui.innerText.slice(0,400));if(!/Design your jersey/.test(t))break}R.L[k]=t}
R.seq.forEach((x,i)=>{const want=x.pos;ok(x.proV&&x.colV,'step '+i+' ('+want+'): an existing-player button is hidden '+JSON.stringify(x));
 ok(new RegExp('existing pro '+want+'$').test(x.pro)&&new RegExp('existing college '+want+'$').test(x.col),'step '+i+': buttons name the wrong position '+JSON.stringify(x));
 ok(x.title==='Create your player','step '+i+' title '+x.title);ok(x.on===want,'step '+i+' highlighted '+x.on+' for '+want)});
ok(/existing pro RB/.test(R.L.proRB),'pro RB list did not open: '+R.L.proRB.slice(0,80));ok(/existing college RB/.test(R.L.colRB),'college RB list did not open: '+R.L.colRB.slice(0,80));
ok(/existing QB/.test(R.L.proQB)&&!/ RB/.test(R.L.proQB),'pro QB list did not open: '+R.L.proQB.slice(0,80));ok(!/Create your player/.test(R.L.colQB)&&!/college RB/.test(R.L.colQB),'college QB list did not open: '+R.L.colQB.slice(0,80));
const pe=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
console.log(JSON.stringify({steps:R.seq.length,last:R.seq[R.seq.length-1],lists:Object.fromEntries(Object.entries(R.L).map(([k,v])=>[k,v.slice(0,60)])),F},null,1));console.log(F.length?'FAIL pos2':'PASS pos2');await b.close();process.exit(F.length?1:0)})();
