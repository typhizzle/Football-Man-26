// labelled sheet of new models, one clean photo each. N=names MODE=face|body|low COLS OUT
const H=require('/home/claude/real/h.js'),fs=require('fs');(async()=>{const {b,pg,errs}=await H.open({w:800,h:600});
const r=await pg.evaluate((src,mode,names,cols)=>{try{if(src)(0,eval)(src)}catch(e){return {e:'src '+e.message}}
 const W=300,HH=mode==='body'?520:360,rows=Math.ceil(names.length/cols),cv=document.createElement('canvas');cv.width=W*cols;cv.height=(HH+40)*rows;const t=cv.getContext('2d');t.fillStyle='#232a33';t.fillRect(0,0,cv.width,cv.height);
 const r=new T3.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W*2,HH*2);r.setPixelRatio(1);const miss=[];
 names.forEach((nm,i)=>{const q=CVL.find(x=>x.g===nm)||(typeof PKS!=='undefined'&&PKS.find&&PKS.find(x=>x&&x.n===nm))||{},ap=slLook({n:nm,pos:q.pos||'QB'});ap.fn=nm;const sc=new T3.Scene();sc.background=new T3.Color('#4b5665');sc.add(new T3.HemisphereLight(0xffffff,0x9a8f86,.62));const k=new T3.DirectionalLight(0xfff3e2,.5);k.position.set(-3,4,-7);sc.add(k);const f=new T3.DirectionalLight(0xbfd4ff,.16);f.position.set(5,2,-3);sc.add(f);
  let m;try{m=body27({c1:q.c1||'#26457c',c2:q.c2||'#ddd',d:q.d||0,hc:q.c1,nc:'#ffffff'},1,ap,{nm:nm.split(' ').pop().split('-')[0].toUpperCase(),num:q.num==null?1:q.num},{n:nm,hi:mode!=='low'})}catch(e){miss.push(nm+' '+e.message);return}
  m.scale.set(1,1,1);m.rotation.y=-.32;m.A[0].rotation.z=-.1;m.A[1].rotation.z=.1;sc.add(m);const c=new T3.PerspectiveCamera(mode==='body'?22:15,W/HH,.1,50);if(mode==='body'){c.position.set(0,1.7,-8.2);c.lookAt(0,1.42,0)}else{c.position.set(0,2.5,-4.6);c.lookAt(0,2.36,0)}r.render(sc,c);
  const x=i%cols*W,y=(i/cols|0)*(HH+40);t.drawImage(r.domElement,x+2,y+2,W-4,HH-2);t.fillStyle='#fff';t.font='bold 17px Arial';t.textAlign='center';t.fillText(nm,x+W/2,y+HH+24)});
 return {miss,d:cv.toDataURL('image/png')}},process.env.NOSRC?'':fs.readFileSync('/home/claude/p40b/m364.js','utf8'),process.env.MODE||'face',process.env.N.split(','),+(process.env.COLS||5));
if(r.d)fs.writeFileSync(process.env.OUT,Buffer.from(r.d.split(',')[1],'base64'));console.log('R',r.e||'',r.miss,errs.slice(0,2));await b.close()})()
