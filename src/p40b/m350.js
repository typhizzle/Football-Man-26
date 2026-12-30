// ===== 📍 THE PLACE LABEL KNOWS THE STORES (2026-12-30, found playing the street by hand: it said "Outside" at the counter) =====
window.cyInShop=function(p){try{const CY=window.CY;if(!LR||!LR.city||!CY||!CY.inShop)return '';const q=CY.inShop(p);if(!q||!q.s)return '';const n=String(q.s.n||q.s.t||q.s.id);
 return '📍 '+n.replace(/\S+/g,w=>w.length>3&&w===w.toUpperCase()?w[0]+w.slice(1).toLowerCase():w)}catch(e){return ''}};
// the line under the lobby buttons ("Waiting for the host to start.") stays readable over the field
try{const st=document.createElement('style');st.textContent='#ui .mpv>small,#ui>div>small{display:block;width:fit-content;max-width:100%;box-sizing:border-box;background:rgba(0,0,0,.66);color:#fff;padding:3px 8px;border-radius:4px}#ui .mpv>small:empty,#ui>div>small:empty{display:none}';document.head.appendChild(st)}catch(e){}
