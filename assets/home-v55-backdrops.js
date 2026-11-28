(()=>{'use strict';
/* A fixed compositor surface for each feature. Its geometry NEVER moves;
   the only scroll-linked change is the scale of its inner photographic layer.
   No clipping, display toggling, image swapping or background attachment. */
const ids=['film-quack','film-thomas','film-reincarnate'];
const works=document.querySelector('#works');if(!works)return;
const items=ids.map(id=>{
 const hero=document.querySelector('#'+id+' .v16-feature-hero');
 const source=hero?.querySelector(':scope > img:first-child');if(!hero||!source)return null;
 const plate=document.createElement('div');plate.className='v48-fixed-cover';plate.id='v48-cover-'+id;
 plate.setAttribute('aria-hidden','true');
 const inner=document.createElement('div');inner.className='v55-plate-image';
 const src=source.getAttribute('src');
 inner.style.setProperty('--v55-photo','url('+JSON.stringify(src)+')');
 plate.appendChild(inner);works.prepend(plate);
 const preload=new Image();preload.src=src;preload.decoding='async';
 if(preload.decode)preload.decode().catch(()=>{});
 return {hero,plate,inner};
}).filter(Boolean);
if(!items.length)return;
document.body.classList.add('v55-fixed-ready','v50-fixed-ready');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let pending=false,active=null;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function paint(){pending=false;
 const vh=window.innerHeight||document.documentElement.clientHeight;
 const worksRect=works.getBoundingClientRect();
 let selected=null;let best=-Infinity;
 if(worksRect.top<vh&&worksRect.bottom>0){
  for(const item of items){
   const r=item.hero.getBoundingClientRect();
   const visible=Math.max(0,Math.min(r.bottom,vh)-Math.max(r.top,0));
   if(visible<2)continue;
   const centered=Math.abs((r.top+r.bottom)*.5-vh*.5);
   const score=visible*2-centered*.012;
   if(score>best){selected=item;best=score;}
   if(!reduced){
    const progress=clamp((vh-r.top)/(vh+r.height),0,1);
    const zoom=1.025+.085*Math.sin(progress*Math.PI);
    item.inner.style.setProperty('--v55-zoom',zoom.toFixed(4));
   }
  }
 }
 // Two invisible plates never use display:none: image stays composited and
 // decoded, so momentum scroll cannot briefly expose a black replacement.
 if(selected!==active){items.forEach(item=>item.plate.classList.toggle('v48-is-visible',item===selected));active=selected;}
}
function queue(){if(!pending){pending=true;requestAnimationFrame(paint)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});
addEventListener('orientationchange',queue,{passive:true});addEventListener('pageshow',queue,{passive:true});
if(window.visualViewport)visualViewport.addEventListener('resize',queue,{passive:true});
paint();
})();