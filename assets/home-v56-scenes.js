(()=>{'use strict';
/* Native per-chapter sticky photos. Never toggle the plate's visibility or
   change its geometry on scroll: only the inner image scale is updated. */
const ids=['film-quack','film-thomas','film-reincarnate'];
const items=[];
for(const id of ids){
 const chapter=document.getElementById(id),hero=chapter?.querySelector('.v16-feature-hero');
 const image=hero?.querySelector(':scope > img:first-child');if(!chapter||!image)continue;
 const layer=document.createElement('div');layer.className='v56-scene';layer.setAttribute('aria-hidden','true');
 const copy=document.createElement('img');copy.className='v56-scene-image';copy.alt='';copy.src=image.getAttribute('src');
 copy.decoding='async';copy.loading='eager';layer.appendChild(copy);chapter.prepend(layer);
 if(copy.decode)copy.decode().catch(()=>{});
 items.push({chapter,layer,copy});
}
if(items.length!==3)return;
document.body.classList.add('v56-scenes-ready','v50-fixed-ready');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let pending=false;
function update(){pending=false;if(reduced)return;
 const h=window.innerHeight||document.documentElement.clientHeight;
 for(const it of items){const r=it.chapter.getBoundingClientRect();
  if(r.bottom < -h*.2||r.top > h*1.2)continue;
  const raw=Math.max(0,Math.min(1,(h-r.top)/(h+Math.max(1,r.height))));
  const eased=raw*raw*(3-2*raw);
  const zoom=1.032+.066*Math.sin(eased*Math.PI);
  it.copy.style.setProperty('--v56-scale',zoom.toFixed(5));
 }
}
function queue(){if(!pending){pending=true;requestAnimationFrame(update)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});
addEventListener('pageshow',queue,{passive:true});update();
})();