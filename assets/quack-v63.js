(()=>{'use strict';
 const body=document.body, stills=document.getElementById('stills');
 if(!stills)return;
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 const smooth=t=>t*t*(3-2*t);
 let pending=false;
 function update(){
  pending=false;
  const rect=stills.getBoundingClientRect(),vh=innerHeight||800;
  // Follow scrolling immediately, with eased endpoints but no time delay.
  const arrive=smooth(clamp((.98*vh-rect.top)/(.86*vh)));
  const leave=smooth(clamp((rect.bottom+.12*vh)/(1.03*vh)));
  body.style.setProperty('--v63-blackout',(arrive*leave).toFixed(4));
 }
 function frame(){if(!pending){pending=true;requestAnimationFrame(update)}}
 addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame,{passive:true});
 addEventListener('pageshow',frame,{passive:true});frame();
 const section=document.getElementById('statement');const screen=document.getElementById('v62Screen');
 if(!section||!screen)return;
 let timer;
 // On touch screens controls appear only when the viewer taps the video.
 screen.addEventListener('pointerup',e=>{
  if(e.target.closest('button'))return;
  if(matchMedia('(hover:none)').matches){
   section.classList.toggle('v63-controls-visible');
   clearTimeout(timer);
   if(section.classList.contains('v63-controls-visible'))timer=setTimeout(()=>section.classList.remove('v63-controls-visible'),4300);
  }
 });
})();
