(()=>{'use strict';
// One image per chapter. Its original DOM is the only visible backing image:
// no duplicated wallpaper, no cross-fade, no wrong top-of-frame flash.
const chapters=['film-quack','film-thomas','film-reincarnate'].map(id=>{
 const host=document.getElementById(id),hero=host?.querySelector('.v16-feature-hero');
 const img=hero?.querySelector(':scope > img:first-child');
 return host&&hero&&img?{host,hero,img}:null;
}).filter(Boolean);
if(chapters.length!==3)return;
document.body.classList.add('v58-single-image-wallpapers');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let frame=0;
const clamp=x=>Math.max(0,Math.min(1,x));
function render(){frame=0;const vh=window.innerHeight||document.documentElement.clientHeight;
 for(const c of chapters){const r=c.hero.getBoundingClientRect();
  const active=(r.top<vh*.995 && r.bottom>vh*.015);
  c.img.classList.toggle('v58-visible-wallpaper',active);
  if(active){
   const progress=clamp((vh-r.top)/Math.max(1,vh+r.height));
   const eased=1-(1-progress)*(1-progress); // monotonically decreases scale
   const scale=c.host.id==='film-quack'?(rm?1.08:1.27-.25*eased):(rm?1.02:1.12-.12*eased);
   c.img.style.setProperty('--v58-wallpaper-scale',scale.toFixed(5));
  }
 }
}
function queue(){if(!frame)frame=requestAnimationFrame(render)}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});
addEventListener('pageshow',queue,{passive:true});
queue();
})();