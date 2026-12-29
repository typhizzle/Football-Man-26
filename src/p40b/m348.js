// ===== ⚡ THE MENU OPENS EACH CAREER ONCE (2026-12-29, found while testing for new people) =====
// Every draw of the main menu (and the halo window, joint save, free-slot search...) opened every career again, five or more times each, and
// opening one runs all its checks and repairs: seconds per career on an old save, every time. With a few careers the menu froze.
// Now the checked copy is remembered as text next to the exact stored bytes it came from. Same bytes = same copy, a fresh object every time,
// so nobody shares or changes it. Any save, cloud restore or delete changes the bytes and it is read again. Nothing is written here.
(()=>{try{const M=new Map(),CAP=9e7;let on=0,tm=0,DR=null;   /* DR: within one draw of the menu every reader gets the same object, the draw only looks */
setTimeout(()=>{on=1},0);   // only once every repair is installed
const raws=i=>[K+'_'+i,K+'_'+i+'_b',K+'_'+i+'_b2'].concat(i==1?[K,K+'_b']:[]).map(k=>localStorage.getItem(k));
const drop=()=>{let n=0;for(const v of M.values())n+=v.o.length;while(n>CAP&&M.size){const k=M.keys().next().value;n-=M.get(k).o.length;M.delete(k)}};
const _l=load;load=function(i){if(!on)return _l.apply(this,arguments);i=i||SLOT;let r=null;
 try{try{zFlush()}catch(e){}r=raws(i);if(r.every(x=>!x)){M.delete(i);return null}
  const c=M.get(i);if(c&&c.m===mig&&c.r.length===r.length&&c.r.every((x,n)=>x===r[n])){if(DR&&DR.has(i)&&DR.get(i).c===c)return DR.get(i).o;const o=JSON.parse(c.o);M.delete(i);M.set(i,c);if(DR)DR.set(i,{c,o});return o}}catch(e){r=null}
 const t=performance.now(),s=_l.apply(this,arguments);
 try{if(r&&s&&performance.now()-t>15){const r2=raws(i);if(r2.every((x,n)=>x===r[n])){M.set(i,{r,m:mig,o:JSON.stringify(s)});drop()}else M.delete(i)}else M.delete(i);
  clearTimeout(tm);tm=setTimeout(()=>M.clear(),120000)}catch(e){M.delete(i)}
 return s};window.load=load;window.loadMemo=M;
const _m=menuMain;menuMain=function(){const own=!DR;if(own)DR=new Map();try{return _m.apply(this,arguments)}finally{if(own)DR=null}};window.menuMain=menuMain;
}catch(e){console.log('m348',e)}})();
