// m368 (2027-01-02) smooth on slower phones: when frames stay slow for about 3 seconds, draw a little less sharp, one small step at a time.
// Never goes below normal sharpness (1x) and never touches the player's own graphics setting; choosing a graphics setting starts over.
(()=>{try{
 let n=0,sum=0,last=0;
 const tick=t=>{requestAnimationFrame(tick);const d=t-last;last=t;if(document.hidden||d>2000||d<=0){n=sum=0;return}if(d>700)return;   // one long hitch is a load, not a slow phone
  n++;sum+=d;if(sum<3000)return;const a=sum/n;n=sum=0;
  if(a<30||(typeof GFX!=='undefined'&&GFX=='lo'))return;const p=rd.getPixelRatio();if(p<=1.01)return;rd.setPixelRatio(Math.max(1,p-.25));try{resize()}catch(e){}};
 requestAnimationFrame(tick)
}catch(e){console.log('m368',e)}})();
