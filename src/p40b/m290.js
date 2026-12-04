// ===== 🧑 CREATE YOUR PLAYER (Tyler 2026-12-04: "Position ... should honestly just be 2 icons ... quarterback and ... running back. Just
//        because there's only 2 positions, no need for a drop down menu just yet. And then the ones that do have a drop down menu, maybe
//        make the little drop down arrow white ... at the top it still says create your quarterback. Probably should say create your player") =====
(()=>{
// white dropdown arrows on every menu in the game
try{const st=document.createElement('style');st.textContent=`select{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='14' viewBox='0 0 20 14'%3E%3Cpath d='M2 2l8 9 8-9' fill='none' stroke='%23ffffff' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;background-size:18px 13px;padding-right:40px!important}
.rg select{background-position:right 6px center;background-size:12px 9px;padding-right:22px!important}
.posb{display:flex;gap:8px;margin-top:6px}.posb button{flex:1;margin:0;padding:6px 4px;font:19px VT323,monospace;background:#1a1a1a;color:#fff;border:3px solid #000;box-shadow:inset 2px 2px #555;border-radius:0}
.posb button.on{background:#ffd23f;color:#000;box-shadow:inset -3px -3px #c9a000}.posb button b{display:inline;font-size:18px;margin-right:4px}
.slr{display:flex;gap:6px;align-items:stretch}.slr>button:first-child{flex:1;min-width:0}.slr>button.sldel{flex:none;width:52px;margin-top:0!important;padding:0!important;font-size:20px!important}`;document.head.appendChild(st)}catch(e){}
const TITLE='Create your player';
window.posPick=function(v){const s=document.getElementById('pos');if(!s)return;s.value=v;try{rbPosUI()}catch(e){}posMark()};
window.posMark=function(){const s=document.getElementById('pos');document.querySelectorAll('.posb button').forEach(b=>b.classList.toggle('on',!!s&&b.dataset.v===s.value))};
(()=>{const _n=newC;newC=function(){const r=_n.apply(this,arguments);try{const s=document.getElementById('pos');const h=ui.querySelector('h2');if(h)h.textContent=TITLE;
  if(s&&!document.querySelector('.posb')){s.style.display='none';const d=document.createElement('div');d.className='posb';d.innerHTML='<button type=button data-v=QB onclick="posPick(\'QB\')"><b>🏈</b>Quarterback</button><button type=button data-v=RB onclick="posPick(\'RB\')"><b>🏃</b>Running back</button>';s.after(d);posMark()}}catch(e){console.warn('pos ui',e)}return r};window.newC=newC})();
(()=>{const _p=window.rbPosUI;window.rbPosUI=function(){const r=_p.apply(this,arguments);try{const h=ui.querySelector('h2');if(h&&/^Create your (quarterback|running back)$/.test(h.textContent))h.textContent=TITLE;posMark()}catch(e){}return r}})();
// ---- the save list (Tyler 2026-12-04: "since the 15 slots is going to be a long dragon thing ... make it to where you don't have to slide all the way down") ----
// Each career is one row with a small 🗑 beside it. Empty slots fold into one "New career" button (it uses the first empty slot).
// Slots that are still loading from the cloud, or that failed to load, are never folded away: they stay in the list as they are.
window.slotNew=function(){for(let i=1;i<=NSLOT;i++){let d=null;try{d=load(i)}catch(e){d=null}if(d)continue;if(window.CLST&&CLST[i]&&CLST[i]!=='ok')continue;if(window.CLFAIL&&CLFAIL[i])continue;SLOT=i;return newC()}alert('All '+NSLOT+' slots have a career in them. Delete one first.')};
(()=>{const _m=menuMain;menuMain=function(){const r=_m.apply(this,arguments);try{const pan=ui.querySelector('.mpan');if(!pan)return r;
  [...pan.querySelectorAll('button')].forEach(b=>{const oc=b.getAttribute('onclick')||'';const m=/^slotDel\((\d+)\)$/.exec(oc);if(!m)return;const i=m[1],prev=b.previousElementSibling;
   if(!prev||prev.tagName!=='BUTTON'||!new RegExp('SLOT='+i+';').test(prev.getAttribute('onclick')||''))return;const row=document.createElement('div');row.className='slr';prev.before(row);row.appendChild(prev);row.appendChild(b);b.classList.add('sldel');b.innerHTML='🗑<span style="display:none">Delete Slot '+i+'</span>';b.title='Delete Slot '+i});
  const empt=[...pan.querySelectorAll('button')].filter(b=>/^SLOT=\d+;newC\(\)$/.test(b.getAttribute('onclick')||'')&&!b.disabled);
  if(empt.length){const nb=document.createElement('button');nb.setAttribute('onclick','slotNew()');nb.innerHTML='➕ Start a new career <span style="opacity:.8">· '+empt.length+' empty slot'+(empt.length>1?'s':'')+'</span>';
   const after=[...pan.querySelectorAll('button')].find(b=>/^(trashV\(\)|menuEdit\(\))$/.test(b.getAttribute('onclick')||''));if(after)after.before(nb);else empt[empt.length-1].after(nb);empt.forEach(b=>b.remove())}
  pan.querySelectorAll('small').forEach(e=>{if(/^\d+ player files, auto-saved/.test(e.textContent))e.textContent=e.textContent.replace(/^\d+ player files/,NSLOT+' player files')})}catch(e){console.warn('slot list',e)}return r};window.menuMain=menuMain})();
// ---- your stuff at home: the Halloween decorations wait in your inventory when the event is over ----
(()=>{const _h=homeV;homeV=function(){const r=_h.apply(this,arguments);try{if(S&&(S.hwdec||S.dogBand)&&typeof hwDecOn=='function'){const on=hwDecOn(),c=document.createElement('div');c.className='card';
  c.innerHTML='<b>🎒 Inventory</b><br><small>🎃 Halloween decorations ('+[S.hwdec?'jack-o\'-lanterns and a web by the door':'',S.dogBand?'your dog\'s pumpkin bandana':''].filter(Boolean).join(', ')+'): '+(on?'<b>out</b>':'stored away')+'.</small><button class=g onclick="hwDecTog()">'+(on?'📦 Put them away':'🎃 Put them out')+'</button>';
  const cs=ui.querySelectorAll('.card');(cs[cs.length-1]||ui.firstElementChild).after(c)}}catch(e){}return r};window.homeV=homeV})();
})();
