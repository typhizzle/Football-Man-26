// SUB OUT, TAPPED LIKE A PLAYER (Tyler 2026-12-05: "Make sure it works, usually Coach just says no"). Real game, real taps:
// Pause → Request sub. With a lead that qualifies the coach says yes and the game finishes (results screen); without one he says no
// and Back returns to the game. High school QB, high school RB, a college save, a pro save. Home and away.
const H=require('./h.js'),fs=require('fs');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const tapTxt=async(re,sel)=>{for(let k=0;k<25;k++){const q=await pg.evaluate((src,sel)=>{const re=new RegExp(src);const e=[...document.querySelectorAll(sel||'button')].filter(x=>x.offsetParent!==null&&!x.disabled&&re.test(x.textContent))[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {x:r.left+r.width/2,y:r.top+r.height/2,hit:t===e||e.contains(t)}},re.source,sel);if(q&&q.hit){await pg.mouse.click(q.x,q.y);await w(400);return true}await w(200)}return false};
const ovTxt=()=>pg.evaluate(()=>{const o=document.getElementById('ov');return o&&o.style.display!=='none'?o.innerText:''});
const setup=async(kind)=>{await pg.evaluate(k=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=3;S=null;
  if(k==='hsQB'||k==='hsRB'){newC();if(k==='hsRB')posPick('RB');csGo()}else{S=mig(JSON.parse(window.__J[k]));SLOT=3}
  try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub()},kind)};
await pg.evaluate((c,p)=>{window.__J={col:c,pro:p}},fs.readFileSync('/home/claude/specs/col-save-2026.json','utf8'),fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8'));
const game=async(home)=>{await pg.evaluate(h=>{let oi=1;try{const e=evt();if(e&&e.o!=null&&e.t!=='bye'&&e.t!=='sum')oi=e.o}catch(x){}startGame0(oi,'reg');try{if(typeof TST!=='undefined'&&TST)tossClear()}catch(x){}ovHide();g.paused=0;g.ph='pre';g.stage='call';pui()},home);await w(400)};
const tryIt=async(lab,lead,left,want)=>{await pg.evaluate(()=>{try{ovHide()}catch(e){}try{if(typeof g!=='undefined'&&g){g.paused=0;g.ph='ovr'}}catch(e){}try{hub()}catch(e){}});await w(200);await game(1);await pg.evaluate((lead,left)=>{g.clk=3600-left;g.s=lead>=0?[lead+3,3]:[3,3-lead]},lead,left);
 const pOk=await tapTxt(/⏸|Pause/,'#pb');if(!pOk){const v=await pg.evaluate(()=>{const e=document.getElementById('pb');if(!e)return null;const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {d:getComputedStyle(e).display,t:e.textContent,r:[r.left|0,r.top|0,r.width|0,r.height|0],cov:t&&(t.id+'|'+t.className+'|'+t.tagName+'|'+(t.textContent||'').slice(0,60)),ph:g.ph,stage:g.stage}});F.push(lab+': could not tap Pause '+JSON.stringify(v));return}
 const sOk=await tapTxt(/Request sub|Sub out/);if(!sOk){F.push(lab+': no "Request sub" in the pause menu: '+(await ovTxt()).slice(0,200));return}
 const said=await ovTxt();const yes=/Good game|Take a seat|finishes it/.test(said),no=/Absolutely not/.test(said);
 ok(want?yes:no,lab+': lead '+lead+' with '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' left, coach should say '+(want?'YES':'no')+' — said: '+said.slice(0,160));
 if(want&&yes){let end='';for(let k=0;k<8;k++){await tapTxt(/^OK$/,'#ov button');await w(300);end=await ovTxt();if(/Coach grade/.test(end))break}ok(/Coach grade|Win|Loss/.test(end),lab+': after OK the game should finish on the results screen: '+end.slice(0,160));
  const sc=await pg.evaluate(()=>g.s);ok(sc[0]>sc[1],lab+': you were winning when you came out, the final should still be a win '+sc)}
 if(!want&&no){await tapTxt(/^Back$/,'#ov button');ok(await pg.evaluate(()=>!!g&&g.paused),lab+': Back should return to the pause menu of the same game')}};
for(const k of ['hsQB','hsRB','col','pro']){await setup(k);
 await tryIt(k+' A',35,13*60,1);   // 35 with 13:00 left (5:00 left in the 3rd counts from 20:00)
 await tryIt(k+' B',31,9*60+30,1); await tryIt(k+' C',28,5*60+25,1); await tryIt(k+' D',20,3*60+59,1); await tryIt(k+' E',17,2*60+30,1);
 await tryIt(k+' F',32,6*60+8,1);  // Tyler's "up 32 with 6 minutes left"
 await tryIt(k+' N1',27,5*60,0);await tryIt(k+' N2',16,60,0);await tryIt(k+' N3',30,9*60,0)}
const pe=errs.filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({F},null,1));console.log(F.length?'FAIL subtap1':'PASS subtap1');await b.close();process.exit(F.length?1:0)})().catch(e=>{console.log('crash',e);console.log('FAIL subtap1');process.exit(1)});
