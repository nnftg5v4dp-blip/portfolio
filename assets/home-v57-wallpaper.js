(()=>{'use strict';
/* Every film plate is truly fixed to the viewport. The wrapper NEVER moves;
   a predecoded img is scaled 1.01 -> 1.20 -> 1.01 over the hero's passage. */
const chapters=['film-quack','film-thomas','film-reincarnate'].map(id=>{
 const host=document.getElementById(id),hero=host?.querySelector('.v16-feature-hero'),original=hero?.querySelector(':scope > img:first-child');
 if(!host||!hero||!original)return null;
 const plate=document.createElement('span');plate.className='v57-wallpaper';plate.setAttribute('aria-hidden','true');
 const img=document.createElement('img');img.alt='';img.loading='eager';img.decoding='async';img.src=original.currentSrc||original.src;
 plate.append(img);original.after(plate);return {host,hero,img,plate,ready:false};
}).filter(Boolean);
if(chapters.length!==3)return;
// Keep the original hero visible until every replacement photo is decoded.
Promise.all(chapters.map(async c=>{try{await c.img.decode();c.ready=true;}catch{c.ready=!!c.img.naturalWidth;}})).then(()=>{
 if(chapters.every(c=>c.ready)){document.body.classList.add('v57-wallpaper-ready');request();}
});
let task=0;const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=v=>Math.min(1,Math.max(0,v));
function render(){task=0;const h=innerHeight||document.documentElement.clientHeight;
 for(const c of chapters){const r=c.hero.getBoundingClientRect();
  // Entering and leaving transition only changes opacity. The plate's geometry stays fixed.
  const active=r.top<h*.94&&r.bottom>h*.06;
  c.plate.classList.toggle('v57-wallpaper-active',active&&c.ready);
  if(!reduced&&r.top<h*1.2&&r.bottom>-h*.2){
   const fraction=clamp((h-r.top)/(h+Math.max(1,r.height)));
   const smooth=fraction*fraction*(3-2*fraction);
   // small -> large -> small, independent of the scroll direction
   const scale=1.012+0.19*Math.sin(Math.PI*smooth);
   c.img.style.setProperty('--v57-scale',scale.toFixed(5));
  }
 }
}
function request(){if(!task)task=requestAnimationFrame(render)}
addEventListener('scroll',request,{passive:true});addEventListener('resize',request,{passive:true});addEventListener('pageshow',request,{passive:true});request();
})();