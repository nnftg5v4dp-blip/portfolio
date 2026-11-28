(()=>{'use strict';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-auto-strip]').forEach(strip=>{
   const track=strip.querySelector('.v18-strip-track'),controls=strip.querySelectorAll('[data-strip-dir]');
   if(!track||track.children.length<2)return;
   const slides=[...track.children];
   slides.forEach(el=>{const c=el.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('img').forEach(img=>{img.alt='';img.loading='lazy'});track.append(c)});
   let pausedUntil=performance.now()+1100, onscreen=false, previous=0, lastScroll=0;
   function midway(){const first=slides[0],duplicate=track.children[slides.length];return duplicate.offsetLeft-first.offsetLeft}
   function resetWithin(){const m=midway();if(m>0 && track.scrollLeft>=m)track.scrollLeft-=m}
   if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>onscreen=es[0].isIntersecting,{rootMargin:'150px'});io.observe(strip)}else onscreen=true;
   track.addEventListener('pointerdown',()=>{pausedUntil=performance.now()+8500},{passive:true});
   track.addEventListener('wheel',()=>{pausedUntil=performance.now()+6000},{passive:true});
   track.addEventListener('touchstart',()=>{pausedUntil=performance.now()+8000},{passive:true});
   track.addEventListener('focusin',()=>{pausedUntil=performance.now()+7000});
   strip.addEventListener('mouseenter',()=>{pausedUntil=performance.now()+2000});
   controls.forEach(btn=>btn.addEventListener('click',()=>{
     pausedUntil=performance.now()+7500;resetWithin();const first=slides[0],spacing=parseFloat(getComputedStyle(track).columnGap)||0;const distance=first.getBoundingClientRect().width+spacing;
     if(btn.dataset.stripDir==='prev'&&track.scrollLeft<distance){track.scrollLeft+=midway();}
     track.scrollBy({left:btn.dataset.stripDir==='prev'?-distance:distance,behavior:reduce?'instant':'smooth'});
   }));
   function tick(now){const elapsed=Math.min(48,now-previous||0);previous=now;
     if(!reduce&&onscreen&&now>pausedUntil&&document.visibilityState==='visible'){
       const m=midway();if(m>0){track.scrollLeft+=(elapsed/1000)*19;if(track.scrollLeft>=m)track.scrollLeft-=m;}
     }
     requestAnimationFrame(tick);
   }
   if(!reduce)requestAnimationFrame(tick);
 });
})();
