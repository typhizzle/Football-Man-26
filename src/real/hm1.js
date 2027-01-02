// Home and away jerseys (Tyler 2026-11-14). Fails on V250 (no home/away; you always wear your colors).
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({});const j=fs.readFileSync('/home/claude/specs/tyler-save-snapshot-2026-11-07.json','utf8');
const r=await pg.evaluate(async(j)=>{const out={};try{const s=await readCode(j);S=s;SLOT=1;LASTJ='';
 const cd=(a,b)=>{const p=h=>[1,3,5].map(i=>parseInt(String(h).slice(i,i+2),16)||0),A=p(a),B=p(b);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])};
 const W='#f4f4f4',dal=S.T.findIndex(t=>t.city==='Dallas'&&(t.n==='Wildcatters'||t.n==='Cattle Boys'));let n=0,homes=0,oneWhite=0,clash=0,homeWhite=0,awayColored=0;const wk0=S.wk;
 for(let o=1;o<S.T.length;o++){if(o===dal)continue;for(let w=0;w<17;w++){S.wk=w;g={oi:o,o:S.T[o],kind:'reg'};setMJ();n++;const h=g.home===0;if(h)homes++;
  const mw=g.mj.c1===W,ow=g.oj.c1===W;if(mw!==ow)oneWhite++;if(cd(g.mj.c1,g.oj.c1)<110)clash++;if(h&&!mw)homeWhite++;if(!h&&ow===false&&mw)awayColored++}}
 out.A_games=n;out.A_homeShare=+(homes/n).toFixed(2);out.B_exactlyOneInWhite=+(oneWhite/n).toFixed(2);out.C_clashes=clash;out.D_homeWearsColors=+(homeWhite/homes).toFixed(2);out.D_awayWearsWhite=+(awayColored/(n-homes)).toFixed(2);
 // Dallas: home in white, the visitor in colors; on the road Dallas in colors (Tyler: the Cowboys are the opposite)
 if(dal>0){let dh=null,da=null;for(let w=0;w<17&&(dh===null||da===null);w++){S.wk=w;g={oi:dal,o:S.T[dal],kind:'reg'};setMJ();if(g.home===1&&dh===null)dh={dal:g.oj.c1,me:g.mj.c1};if(g.home===0&&da===null)da={dal:g.oj.c1,me:g.mj.c1}}
  out.E_dallasHomeWhite=!!dh&&dh.dal===W&&dh.me!==W;out.E_dallasRoadColors=!!da&&da.dal===S.T[dal].c1&&cd(da.dal,da.me)>=110;out.E_da=JSON.stringify(da)}
 // G: the coin toss uses the same jerseys (Tyler 2026-11-15 screenshot: captains in colour vs colour)
 {const vc=m=>{const set=new Set();m.traverse(x=>{if(x.geometry&&x.geometry.attributes&&x.geometry.attributes.color){const ca=x.geometry.attributes.color,c=ca.normalized?Array.from(ca.array,v=>v/255):ca.array;for(let i=0;i<c.length;i+=3)set.add([c[i],c[i+1],c[i+2]].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join(''))}});return set};
  let awayOk=null,homeOk=null;for(let o=1;o<12&&(awayOk===null||homeOk===null);o++){if(o===dal)continue;startGame0(o,'reg');const home=g.home===0;tossBuild();const kids=TSG.children.filter(c=>c.type==='Group');
   const mine=kids.filter(c=>c.position.x<-1),theirs=kids.filter(c=>c.position.x>1);const wh=m=>{let w=0,n=0;m.traverse(x=>{const ca=x.geometry&&x.geometry.attributes&&x.geometry.attributes.color;if(!ca)return;const a=ca.normalized?Array.from(ca.array,v=>v/255):ca.array;for(let i=0;i<a.length;i+=3){n++;if([a[i],a[i+1],a[i+2]].every(v=>Math.round(v*255)===0xf4))w++}});return w/n};const WH=[];const has=(L,h)=>{const r=Math.max(...L.map(wh));WH.push(+r.toFixed(3));return r>.07};out.WH=WH;   // a white jersey, not a bit of white trim
  
   if(!home&&awayOk===null)awayOk=has(mine,'f4f4f4')&&!has(theirs,'f4f4f4');if(home&&homeOk===null)homeOk=has(theirs,'f4f4f4')&&!has(mine,'f4f4f4');tossClear()}
  out.G_tossAwayWhite=awayOk;out.G_tossHomeColours=homeOk}
 // playoffs: the better seed is home
 const T=[...Array(32).keys()];S.pb={sd:{RFC:[0,3,5,7,9,11,13],LFC:[16,18,20,22,24,26,28]},r:1};g={oi:13,o:S.T[13],kind:'pp'};setMJ();out.F_topSeedHome=g.home===0;
 S.pb={sd:{RFC:[5,3,0,7,9,11,13],LFC:[16,18,20,22,24,26,28]},r:1};g={oi:5,o:S.T[5],kind:'pp'};setMJ();out.F_lowerSeedAway=g.home===1;S.pb=null;S.wk=wk0;
}catch(e){out.err=e.message+' | '+(e.stack||'').split('\n')[1]}return out},j);console.log(JSON.stringify(r,null,1));await b.close()})();
