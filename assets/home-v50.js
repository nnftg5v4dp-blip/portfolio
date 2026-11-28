(()=>{'use strict';
/* A single viewport-locked background for the currently visible hero.
   The former rAF clip-path changed a frame after iOS momentum scrolling:
   its edge exposed the photograph outside the title gradient as a coloured seam.
   This version never modifies clip-path or background position during scrolling. */
const features=['film-quack','film-thomas','film-reincarnate'].map(id=>{
 const hero=document.querySelector('#'+id+' .v16-feature-hero');
 const image=hero?.querySelector(':scope > img:first-child');
 if(!hero||!image)return null;
 const plate=document.createElement('div');
 plate.className='v48-fixed-cover';plate.id='v48-cover-'+id;
 plate.setAttribute('aria-hidden','true');
 plate.style.backgroundImage='url('+JSON.stringify(image.currentSrc||image.src)+')';
 (document.getElementById('works')||document.body).prepend(plate);
 const preloader=new Image();preloader.decoding='async';preloader.src=image.currentSrc||image.src;
 return {hero,plate};
}).filter(Boolean);
if(!features.length)return;
document.body.classList.add('v50-fixed-ready');
let raf=0,active=null;
function sync(){
 raf=0;
 /* Use the stable layout viewport. No 100dvh changes as Safari chrome hides. */
 const height=innerHeight || document.documentElement.clientHeight;
 const scan=height*.35;
 let choice=null,best=-Infinity;
 for(const item of features){
  const r=item.hero.getBoundingClientRect();
  /* Pre-activate before a new hero enters, so it never flashes black. */
  if(r.bottom< -scan||r.top>height+scan)continue;
  const overlap=Math.max(0,Math.min(height,r.bottom)-Math.max(0,r.top));
  const centerDistance=Math.abs((r.top+r.bottom)/2-height*.5);
  const score=overlap*5-centerDistance*.01;
  if(score>best){best=score;choice=item;}
 }
 if(choice!==active){
  for(const item of features)item.plate.classList.toggle('v48-is-visible',item===choice);
  active=choice;
 }
}
function schedule(){if(!raf)raf=requestAnimationFrame(sync)}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule,{passive:true});
addEventListener('orientationchange',schedule,{passive:true});
addEventListener('pageshow',schedule,{passive:true});
if(window.visualViewport)visualViewport.addEventListener('resize',schedule,{passive:true});
sync();
})();