(()=>{'use strict';
 const section=document.getElementById('statement');
 const video=document.getElementById('v62QuoteVideo');
 if(!section||!video)return;
 const quote=section.querySelector('.v29-quote');
 const sound=document.getElementById('v62Sound');
 const replay=document.getElementById('v62Replay');
 const fallback=document.getElementById('v62Play');
 const reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
 let timer=null,started=false,visible=false;
 video.muted=true;
 const safePlay=()=>{
   if(!visible)return;
   const p=video.play();
   if(p&&typeof p.catch==='function')p.catch(()=>{if(fallback)fallback.hidden=false;});
 };
 const begin=()=>{
   if(started||!visible)return;
   started=true;
   section.classList.add('v62-video-on');
   if(quote)quote.setAttribute('aria-hidden','true');
   requestAnimationFrame(safePlay);
 };
 const onView=(isVisible)=>{
   visible=isVisible;
   if(visible){
     if(started){if(!video.ended)safePlay();}
     else if(!timer){timer=setTimeout(()=>{timer=null;begin();},reduced?0:1650);}
   }else{
     if(timer){clearTimeout(timer);timer=null;}
     if(!video.paused)video.pause();
   }
 };
 if('IntersectionObserver' in window){
  const ob=new IntersectionObserver(entries=>{
   for(const entry of entries){if(entry.target!==section)continue;
     const rect=section.getBoundingClientRect();
     const onscreen=Math.min(rect.bottom,innerHeight)-Math.max(rect.top,0);
     onView(entry.isIntersecting && onscreen>=Math.min(innerHeight*.35,rect.height*.4));
   }
  },{threshold:[0,.12,.25,.4,.65]});
  ob.observe(section);
 }else{onView(true);}
 sound?.addEventListener('click',()=>{
   video.muted=!video.muted;
   sound.classList.toggle('is-unmuted',!video.muted);
   sound.title=video.muted?'开启声音':'静音';
   sound.setAttribute('aria-label',video.muted?'开启声音':'静音');
   sound.setAttribute('aria-pressed',String(!video.muted));
 });
 replay?.addEventListener('click',()=>{
   video.currentTime=0;visible=true;
   if(!started)begin();
   fallback.hidden=true;
   safePlay();
 });
 fallback?.addEventListener('click',()=>{
   visible=true;if(!started)begin();
   fallback.hidden=true;video.play().catch(()=>{fallback.hidden=false;});
 });
 video.addEventListener('playing',()=>{if(fallback)fallback.hidden=true;});
 video.addEventListener('error',()=>{if(fallback){fallback.hidden=false;fallback.textContent='视频无法加载';}});
})();
