(()=>{'use strict';
 const runways=[...document.querySelectorAll('.v34-stage-runway')];
 if(!runways.length)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=n=>Math.max(0,Math.min(1,n));
 const ease=t=>t*t*(3-2*t);
 let ticking=false;
 function paint(){ticking=false;
  const viewport=window.innerHeight;
  for(const runway of runways){
   const stage=runway.querySelector('.v16-feature-hero');if(!stage)continue;
   const box=runway.getBoundingClientRect();
   if(box.bottom<=-viewport||box.top>=viewport*2)continue;
   const distance=Math.max(1,runway.offsetHeight-viewport);
   // Zero image translation; scroll distance inside the pinned runway controls ONLY scale.
   const progress=ease(clamp(-box.top/distance));
   const scale=reduced.matches?1:(1.24-.24*progress);
   stage.style.setProperty('--v34-photo-scale',scale.toFixed(4));
   stage.dataset.scrollPhase=progress.toFixed(3);
  }
 }
 function schedule(){if(!ticking){ticking=true;requestAnimationFrame(paint)}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});reduced.addEventListener('change',schedule);schedule();
})();