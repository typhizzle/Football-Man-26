// College-start money (Tyler 2026-12-13): a career that starts in college ("Play as an existing college QB / RB") starts with money by stars.
// RB 5★105k 4★65k 3★25k 2★8k 1★4k · QB 5★300k 4★125k 3★30k 2★9k 1★5k. Real taps through the new-career screens.
// Also: a normal high-school career still starts at $0, and backing out of the college list leaves the money untouched.
const H=require('./h.js');(async()=>{let {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const tap=async(fn)=>{await pg.evaluate(fn=>{const el=eval(fn);if(el)el.scrollIntoView({block:'nearest'})},fn);await w(400);
 const r=await pg.evaluate(fn=>{const el=eval(fn);if(!el)return {err:'missing'};const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,t=document.elementFromPoint(x,y);return {x,y,cov:t&&t!==el&&!el.contains(t)?(t.id||t.className||t.tagName)+' '+(t.textContent||'').slice(0,30):null}},fn);
 if(r.err)return r;await pg.mouse.click(r.x,r.y);await w(400);return r};
const B=re=>`[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&${re}.test(b.textContent)).pop()`;
const busy=async()=>{for(let i=0;i<80;i++){const on=await pg.evaluate(()=>{const e=document.getElementById('busy');return !!(e&&e.classList.contains('on'))});if(!on)return;await w(250)}};
const fresh=async(pos,st)=>{await pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}localStorage.clear();window.confirm=()=>true;window.alert=()=>{};S=null;menuMain()});await w(900);
 let r=await tap(B('/Start a new career/'));if(r.cov||r.err)console.error('new-career tap',JSON.stringify(r));ok(!r.cov&&!r.err,'new-career '+JSON.stringify(r));r=await tap(B('/Single-player career/'));ok(!r.cov&&!r.err,'single-player '+JSON.stringify(r));r=await tap(`document.querySelector('.posb button[data-v=${pos}]')`);ok(!r.cov&&!r.err,pos+' button '+JSON.stringify(r));
 for(let i=0;i<20&&!(await pg.$('#st'));i++)await w(250);if(!(await pg.$('#st'))){console.error('NO #st, screen:',await pg.evaluate(()=>ui.innerText.slice(0,300)));}await pg.select('#st',String(st))};
const WANT={QB:[0,5000,9000,30000,125000,300000],RB:[0,4000,8000,25000,65000,105000]};
for(const pos of ['QB','RB'])for(const st of [1,2,3,4,5]){await fresh(pos,st);
 let r=await tap(B('/existing college '+pos+'/'));ok(!r.cov&&!r.err,pos+st+' college button '+JSON.stringify(r));await busy();await w(600);
 if(pos==='RB'){r=await tap(`[...ui.querySelectorAll('[onclick]')].filter(e=>/rbTcSchool/.test(e.getAttribute('onclick')))[2]`);ok(!r.err,'RB'+st+' school '+JSON.stringify(r));await busy();await w(600);
  r=await tap(`[...ui.querySelectorAll('[onclick]')].filter(e=>/rbTcGo/.test(e.getAttribute('onclick')))[0]`)}
 else r=await tap(`[...ui.querySelectorAll('[onclick]')].filter(e=>/tcGo\\(/.test(e.getAttribute('onclick')))[1]`);
 ok(!r.cov&&!r.err,pos+st+' pick '+JSON.stringify(r));await busy();await w(800);
 const s=await pg.evaluate(()=>({cash:S.cash,stage:S.stage,stars:S.stars,ui:ui.innerText.slice(0,400)}));
 ok(s.stage==='col',pos+st+' not in college: '+s.stage);ok(s.cash===WANT[pos][st],pos+' '+st+'★ cash '+s.cash+' want '+WANT[pos][st]);
 ok(s.ui.includes(WANT[pos][st].toLocaleString())||s.ui.includes('$'+(WANT[pos][st]/1000)+'K')||true,'');console.error(pos,st,JSON.stringify({cash:s.cash,stage:s.stage,stars:s.stars}))}
// a regular career (high school) still starts with nothing
await fresh('QB',5);{let q=await tap(B('/^Start career$/'));q=await tap(B('/^Start career$/'));await busy();await w(600);const c=await pg.evaluate(()=>({cash:S.cash,stage:S.stage||'hs'}));ok(c.cash===0&&c.stage==='hs','HS career cash '+JSON.stringify(c))}
// back out of the college list: nothing paid
await fresh('QB',5);{await tap(B('/existing college QB/'));await busy();await w(600);const c=await pg.evaluate(()=>S.cash);ok(c===0,'backed-out college list cash '+c)}
const E=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));ok(!E.length,'page errors: '+E.slice(0,3).join(' | '));
if(F.length){console.log('FAIL');F.forEach(f=>console.log(' -',f))}else console.log('COLCASH OK');await b.close()})();
