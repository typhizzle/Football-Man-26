// PLM 2026-12-19: a named prospect who arrives on a roster used to be written straight over the player in his slot
// (a starting QB vanished with nothing on his record). The player he replaces now moves to an open backup spot;
// if there is none, his record says he transferred. Nobody is erased.
window.npxBump=function(L,sl,t){try{const x=L[sl];if(!x||x.npx!=null)return;
 const back=x.pos==='QB'?[23,24]:x.pos==='RB'?[25,26]:x.pos==='WR'?[27]:[];
 const k=back.find(k=>k<Math.max(L.length,25)&&!L[k]);
 if(k!=null){L[k]=x;return}
 if(typeof pcS==='function'&&typeof pcId==='function'){const R_=pcS(),id=pcId(x);const e=id&&R_.p[id];const yr=typeof yrN==='function'?yrN():0;
  if(e&&!e.o.some(q=>q[0]===yr&&q[1]==='transferred'))e.o.push([yr,'transferred',(t&&t.n)||'',null])}
}catch(e){}};
