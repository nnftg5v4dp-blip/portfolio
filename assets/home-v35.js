(()=>{'use strict';
 const scenes=[...document.querySelectorAll('.v35-home .v34-stage-runway')];
 if(!scenes.length)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=n=>Math.min(1,Math.max(0,n));
 const ease=t=>t*t*(3-2*t);
 let pending=false;
 const update=()=>{pending=false;
  const height=window.innerHeight;
  for(const scene of scenes){
   const bounds=scene.getBoundingClientRect();
   if(bounds.bottom<0||bounds.top>height)continue;
   const scrollSpan=Math.max(1,bounds.height-height);
   const progress=ease(clamp(-bounds.top/scrollSpan));
   const scale=reduced.matches?1:1.24-.24*progress;
   // Only the photographic layer reads the variable. Never move the foreground.
   scene.style.setProperty('--v35-photo-scale',scale.toFixed(4));
   scene.dataset.backgroundProgress=progress.toFixed(3);
  }
 };
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update)}};
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule,{passive:true});
 reduced.addEventListener('change',schedule);
 schedule();
})();