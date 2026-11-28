(()=>{'use strict';
const section=document.getElementById('statement'),video=document.getElementById('v62QuoteVideo');if(!section||!video)return;
const sound=document.getElementById('v62Sound'),replay=document.getElementById('v62Replay'),fallback=document.getElementById('v62Play'),quote=section.querySelector('.v29-quote');
let active=false,started=false,enterTimer=0,hideTimer=0,controlsTimer=0;const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
video.muted=true;
function safePlay(){if(!active)return;const promise=video.play();promise?.catch?.(()=>{if(fallback)fallback.hidden=false})}
function start(){if(started||!active)return;started=true;section.classList.add('v62-video-on');requestAnimationFrame(safePlay);
 // Fade at three seconds of actual playback.

}
function setVisible(v){active=v;if(v){if(started){if(!video.ended)safePlay()}else if(!enterTimer)enterTimer=setTimeout(()=>{enterTimer=0;start()},reduced?0:1550)}
 else{clearTimeout(enterTimer);enterTimer=0;video.pause()}}
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{
 for(const e of entries){const r=section.getBoundingClientRect(),seen=Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0));setVisible(e.isIntersecting&&seen>=Math.min(280,innerHeight*.26));}
},{threshold:[0,.1,.25,.4,.6]});obs.observe(section)}else setVisible(true);
sound?.addEventListener('click',()=>{video.muted=!video.muted;sound.classList.toggle('is-unmuted',!video.muted);sound.setAttribute('aria-label',video.muted?'开启声音':'静音');sound.title=video.muted?'开启声音':'静音'});
replay?.addEventListener('click',()=>{video.currentTime=0;active=true;if(!started)start();if(fallback)fallback.hidden=true;safePlay()});
fallback?.addEventListener('click',()=>{active=true;if(video.ended){video.currentTime=0;section.classList.remove('v65-ended')}if(!started)start();fallback.hidden=true;safePlay()});
video.addEventListener('timeupdate',()=>{if(video.currentTime>=3&&!section.classList.contains('v64-quote-away')){section.classList.add('v64-quote-away');quote?.setAttribute('aria-hidden','true')}});
video.addEventListener('ended',()=>{section.classList.add('v65-ended');if(fallback){fallback.hidden=false;fallback.textContent='↻';fallback.setAttribute('aria-label','重播视频')}});
video.addEventListener('playing',()=>{section.classList.remove('v65-ended');if(fallback)fallback.hidden=true});video.addEventListener('error',()=>{if(fallback){fallback.hidden=false;fallback.textContent='视频无法加载'}});
// Do not remove any remaining sections or interfere with their scroll observers.
})();