(()=>{'use strict';
/* A viewport-fixed photograph for EACH feature. Do not move the images with
   their scrolling containers; keep the real logo/CTA DOM on top. */
const names=['film-quack','film-thomas','film-reincarnate'];
const covers=names.map(id=>{
 const hero=document.querySelector('#'+id+' .v16-feature-hero');
 const img=hero?.querySelector(':scope > img:first-child');
 if(!hero||!img)return null;
 const layer=document.createElement('div');layer.id='v48-cover-'+id;
 layer.className='v48-fixed-cover';layer.setAttribute('aria-hidden','true');
 // This also works when images are embedded as data URLs in single-file HTML.
 const source=img.currentSrc||img.src;
 layer.style.backgroundImage='url('+JSON.stringify(source)+')';
 (document.getElementById('works')||document.body).prepend(layer);
 return {hero,layer};
}).filter(Boolean);
let queued=false,previous='';
function update(){
 queued=false;
 const h=document.documentElement.clientHeight||innerHeight;
 const w=document.documentElement.clientWidth||innerWidth;
 for(const {hero,layer} of covers){
  const r=hero.getBoundingClientRect();
  const visible=r.bottom>0&&r.top<h&&r.right>0&&r.left<w;
  layer.classList.toggle('v48-is-visible',visible);
  if(!visible)continue;
  const top=Math.min(h,Math.max(0,r.top));
  const right=Math.min(w,Math.max(0,w-r.right));
  const bottom=Math.min(h,Math.max(0,h-r.bottom));
  const left=Math.min(w,Math.max(0,r.left));
  // Round the masking edges outward to prevent sub-pixel seams while scrolling.
  layer.style.clipPath='inset('+Math.floor(top)+'px '+Math.floor(right)+'px '+Math.floor(bottom)+'px '+Math.floor(left)+'px)';
 }
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule,{passive:true});
addEventListener('pageshow',schedule,{passive:true});
if(window.visualViewport)visualViewport.addEventListener('resize',schedule,{passive:true});
for(const c of covers){const url=c.layer.style.backgroundImage;
 // Predecode the source, without replacing the DOM during scroll.
 const probe=new Image();probe.decoding='async';probe.src=c.hero.querySelector(':scope > img:first-child').src;
 if(typeof probe.decode==='function')probe.decode().then(schedule,schedule);
 else probe.onload=schedule;
}
schedule();
})();