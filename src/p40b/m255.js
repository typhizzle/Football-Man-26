// ===== 🔄 THE GITHUB COPY ALWAYS RUNS THE NEWEST VERSION (Tyler 2026-11-29: "Why is my updated version not there?") =====
// Phones (and home-screen icons) keep an old copy of a web page. On the GitHub page, the game now asks GitHub for the current version
// (bypassing the phone's copy) when it opens and every few minutes on the title screen; if a newer one is up, it reloads itself there.
// Never during a game; saves live on the device and in the cloud, so nothing is lost.
(()=>{try{if(!/github\.io$/i.test(location.hostname))return;const mine=String(window.BUILD||'');
 const check=async()=>{try{if(typeof g!=='undefined'&&g&&g.ph&&g.ph!=='ovr')return;const r=await fetch(location.pathname+'?nocache='+Date.now(),{cache:'no-store'});if(!r.ok)return;const t=await r.text();const m=/window\.BUILD='(\d+)'/.exec(t);
  if(m&&m[1]&&mine&&+m[1]>+mine){try{if(typeof S!=='undefined'&&S&&typeof save==='function')save()}catch(e){}location.replace(location.pathname+'?v='+m[1])}}catch(e){}};
 setTimeout(check,1500);setInterval(check,4*60*1000)}catch(e){}})();
