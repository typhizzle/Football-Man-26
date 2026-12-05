// ===== 🏃 RB: YOU CALL THE PLAYS; CONTROLS IN THE MENUS =====
// Tyler 2026-12-05 (screenshot: the coach's-call card over the field and the camera button): "there's no way to get this out of the way.
// Also, running back controls should just probably be in the main menu ... maybe just the settings as well ... Also, you still need to
// be able to call the plays like you're the quarterback."
//  - The playbook opens for a back the same way it does for a QB: Run, Short, Deep, Screen, Play Action, Special. (Option and QB Run are
//    QB-keeper plays and are left out while you are the back; the same goes for audibles.)
//  - At the top of the playbook: "📋 Coach's call: <play>": one tap if you want the coach's pick.
//  - On the line, a small note says your job on the play (m277); ✕ closes it.
//  - 🎮 Running back controls: in the pause menu and in Settings (no longer on the field).
(()=>{
const QBONLY=/^(Option|QB Run)$/;
(()=>{try{const _p=pui;pui=function(){try{if(rbOn()&&g&&QBONLY.test(g.tab||''))g.tab='Run'}catch(e){}const r=_p.apply(this,arguments);
 try{if(!rbOn()||!g||g.ph!=='pre')return r;const o=document.getElementById('ov');if(!o)return r;
  o.querySelectorAll('button').forEach(b=>{const oc=b.getAttribute('onclick')||'';const m=oc.match(/g\.tab='([^']+)'/)||oc.match(/^aud\('([^']+)'/);if(m&&QBONLY.test(m[1]))b.remove()});
  if(g.stage==='call'&&!g.am&&!o.querySelector('#rbcoach')){const key=[g.s,g.clk,g.y,g.dn,g.two].join('|');if(g.rbcK!==key||!g.rbc){g.rbc=rbChoose();g.rbcK=key}
   const c=g.rbc;if(c&&PB[c[0]]&&PB[c[0]][c[1]]){const b=document.createElement('button');b.id='rbcoach';b.className='g';b.style.cssText='margin:4px 0 6px';b.textContent="📋 Coach's call: "+PB[c[0]][c[1]][0];
    b.setAttribute('onclick',"pick('"+c[0]+"',"+c[1]+")");const tabs=o.querySelector('.tabs');if(tabs)tabs.parentNode.insertBefore(b,tabs);else o.appendChild(b)}}}catch(e){}return r};window.pui=pui}catch(e){}})();
// controls: pause menu + Settings; "Got it" goes back to where you were
const _help=window.rbHelp;
window.rbHelp=function(from){_help();try{const o=document.getElementById('ov'),b=o&&[...o.querySelectorAll('button')].find(x=>/Got it/.test(x.textContent));
 if(b)b.setAttribute('onclick',from==='pause'?'pm()':from==='settings'?'ovHide();settings()':'ovHide()')}catch(e){}};
// the pause menu gets redrawn by several things after it opens, so the button is put back whenever the pause menu is on screen
const addPm=()=>{try{if(!(typeof rbCareer==='function'&&rbCareer()))return;const o=document.getElementById('ov');if(!o||getComputedStyle(o).display==='none'||o.querySelector('#rbhb'))return;
 const res=[...o.querySelectorAll('button')].find(x=>(x.getAttribute('onclick')||'')==='resume()');if(!res)return;
 const n=document.createElement('button');n.className='g';n.id='rbhb';n.textContent='🎮 Running back controls';n.setAttribute('onclick',"rbHelp('pause')");res.parentNode.insertBefore(n,res.nextSibling)}catch(e){}};
(()=>{try{const _p=pm;pm=function(){const r=_p.apply(this,arguments);addPm();return r};window.pm=pm}catch(e){}})();
try{new MutationObserver(addPm).observe(document.getElementById('ov'),{childList:true,subtree:true})}catch(e){}
(()=>{try{const _s=settings;settings=function(){const r=_s.apply(this,arguments);try{if(!(typeof rbCareer==='function'&&rbCareer()))return r;if(ui.querySelector('#rbhs'))return r;
 const c=document.createElement('div');c.className='card';c.innerHTML='<b>🏃 Running back</b><br><button class=g id=rbhs onclick="rbHelp(\'settings\')">🎮 Running back controls</button>';
 const h=ui.querySelector('h2');if(h&&h.nextSibling)h.parentNode.insertBefore(c,h.nextSibling);else ui.appendChild(c)}catch(e){}return r};window.settings=settings}catch(e){}})();
})();
