// Bigger sideline (Tyler 2026-11-16: "Jaylen Hurts on my sideline ... my teammates are in the crowd ... make sidelines bigger ...
// Cheerleaders should be behind us ... add a bunch of sideline space and add the full team").
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.SD_FILE});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const out=await pg.evaluate(async(j)=>{const o={};try{window.confirm=()=>true;S=mig(JSON.parse(j));save=()=>{};startGame0(1,'reg');ovHide();
 const pl=SDL.children.filter(c=>!c.coach&&c!==SLV.av),mine=pl.filter(c=>c.position.x<0),theirs=pl.filter(c=>c.position.x>0);
 // the stands: the lowest tier's inner edge (from the field builder)
 let standX=1e9;FLD.children.forEach(m=>{try{const x=Math.abs(m.position.x),p=m.geometry&&m.geometry.parameters;if(p&&p.depth>=120&&p.height>=1&&x>30&&x<standX)standX=x-p.width/2}catch(e){}});
 {try{draw()}catch(e){}const q=FLD.children.find(c=>c.name==='st27');if(q){q.updateMatrixWorld(true);/* walk out from midfield at several spots and heights until the wall of the stands */for(const z of [-20,-50,-80])for(const y of [.6,1.5,3])for(const d of [-1,1]){const h=new T3.Raycaster(new T3.Vector3(0,y,z),new T3.Vector3(d,0,0)).intersectObject(q,true).filter(k=>k.distance>20)[0];if(h)standX=Math.min(standX,h.distance)}}}
if(standX>1e8&&/s\*\(43\+k\*3\)/.test(buildField.toString()))standX=41.5;   /* the field mesh is merged; read the stand line from the builder */
 o.info={mine:mine.length,theirs:theirs.length,standX:+standX.toFixed(1),maxBench:Math.max(...pl.map(c=>Math.abs(c.position.x))).toFixed(1)};
 o.A_full=mine.length===Math.min(40,slRoster(g.m).length)&&theirs.length===Math.min(40,slRoster(g.o).length)&&mine.length>=30;
 const col=c=>{let hit=null;c.traverse(m=>{if(!hit&&m.material&&m.material.color)hit=1});return hit};
 o.A_ownJersey=/\[\[g\.mj,-1,g\.m\],\[g\.oj,1,g\.o\]\]/.test((slBuild.of||slBuild).toString());const myR=slRoster(g.m).map(x=>String(x.n).split(' ').lnPop().toUpperCase().slice(0,12)),thR=slRoster(g.o).map(x=>String(x.n).split(' ').lnPop().toUpperCase().slice(0,12));o.info.rosters=[myR.length,thR.length,myR.slice(0,4).join(',')];o.A_realRoster=myR.length>=30&&thR.length>=30;   // each side is built only from its own jersey
 o.A_notInStands=standX<100&&pl.every(c=>Math.abs(c.position.x)<standX-2)&&standX>40;
 const ch=CHR.children;o.B_cheerBehind=ch.length>0&&ch.every(c=>{const ax=Math.abs(c.position.x);return ax>Math.max(...pl.map(p=>Math.abs(p.position.x)))&&ax<standX})&&ch.filter(c=>c.position.x<0).length===ch.filter(c=>c.position.x>0).length;
 // walking: hold the stick toward the stands, then toward the field
 const PL_=[{k:'run',gn:4,y0:40,dn:1,tg:10,s:1140}];g.clk=600;g.r={pts:0,next:25,sec:1140,res:'x',log:[],pl:PL_};watchO();SLV.m='side';
 const walk=async(x,y)=>{SLV.yo=0;joy={id:99,ox:0,oy:0,x,y};for(let i=0;i<120;i++){SLV.lastT=performance.now()/1000-.05;camGame(g.pl.qb,0,false)}joy=null;return SLV.x};
 const back=await walk(0,-1),front=await walk(0,1);o.info.walk=[+back.toFixed(1),+front.toFixed(1)];o.C_walkArea=back<-36&&back>-standX;o.C_notOnField=front<=-27&&front>-28;
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o},j);
out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
