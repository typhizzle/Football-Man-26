// 🏙️ Enter the street on the main screen (Tyler 2026-12-13): bottom of the blue group under Play/Sim/locker/home, every level; a real tap opens the city.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const out={};
for(const lv of ['hs','col','pro']){
 const r=await pg.evaluate(async lv=>{window.confirm=()=>true;window.alert=()=>{};S=null;SLOT=9;newC();const set=(i,v)=>{const e=document.getElementById(i);if(e)e.value=v};set('nm','Hub Tester');set('cslv',lv);csGo();await new Promise(r=>setTimeout(r,1500));HM='';hub();
  const B=[...ui.querySelectorAll('button')].filter(b=>b.offsetParent);const lab=B.map(b=>b.textContent.trim());const i=lab.indexOf('🏙️ Enter the street');
  const blue=B.filter(b=>b.getAttribute('data-blue')).map(b=>b.textContent.trim());
  const ok={n:lab.filter(x=>x=='🏙️ Enter the street').length,lastBlue:blue[blue.length-1]=='🏙️ Enter the street',blue,afterHome:i>0&&/Walk around home/.test(lab[i-1]),stage:S.stage};
  hub();hub();await new Promise(r=>requestAnimationFrame(r));/* where it is on the first picture a person sees */ok.nAgain=[...ui.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🏙️ Enter the street').length;
  const el=[...ui.querySelectorAll('button')].find(b=>b.textContent.trim()=='🏙️ Enter the street');const bb=el?el.getBoundingClientRect():null;ok.box=bb?[bb.x+bb.width/2,bb.y+bb.height/2]:null;return ok},lv);
 if(r.box){await pg.mouse.click(r.box[0],r.box[1]);await new Promise(x=>setTimeout(x,1200));
  const o=await pg.evaluate(()=>{const ov=document.getElementById('ov');const t=ov&&ov.style.display!='none'?ov.innerText.replace(/\s+/g,' '):'';return {city:!!(typeof LR!='undefined'&&LR&&LR.city),ov:t.slice(0,200)}});
  r.tap=o;if(!o.city&&/walk|drive|bus|Take/i.test(o.ov)){ // choice dialog (walk / drive): pick the first option
   await pg.evaluate(async()=>{const b=[...document.querySelectorAll('#ov button')].find(x=>!/stay|cancel|back|✕/i.test(x.textContent));if(b)b.click();await new Promise(x=>setTimeout(x,1200))});
   r.tap2=await pg.evaluate(()=>({city:!!(typeof LR!='undefined'&&LR&&LR.city)}))}}
 out[lv]=r;await pg.evaluate(()=>{try{if(LR&&LR.city)cyLeave()}catch(e){}});}
const F=[];for(const lv in out){const r=out[lv];if(r.n!==1)F.push(lv+' count '+r.n);if(r.nAgain!==1)F.push(lv+' duplicates after re-render '+r.nAgain);if(!r.lastBlue)F.push(lv+' not last in blue group '+JSON.stringify(r.blue));if(!(r.tap&&r.tap.city)&&!(r.tap2&&r.tap2.city))F.push(lv+' tap did not open the city '+JSON.stringify(r.tap))}
const pe=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify(out,null,1));console.log(F.length?'CYHUB FAIL '+F.join(' ; '):'CYHUB OK');await b.close()})();
