(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Reveals work only when observed, and their default CSS state is always visible (no JS = no blank sections).
if(!reduce&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(list=>{for(const a of list)if(a.isIntersecting){a.target.classList.add('is-visible');io.unobserve(a.target)}},{rootMargin:'0px 0px 85px 0px',threshold:.07});
 document.querySelectorAll('[data-reveal],.production-row').forEach(el=>io.observe(el));
 document.body.classList.add('js-ready');
}else document.querySelectorAll('[data-reveal],.production-row').forEach(el=>el.classList.add('is-visible'));
// Only the six red Chinese characters (and corresponding English emphasis) respond to cursor proximity.
const accentGlyphs=[];
for(const parent of document.querySelectorAll('[data-interactive]')){
 let value=parent.dataset.interactive||'';parent.textContent='';
 for(const c of [...value]){const item=document.createElement('span');item.className='character'+(c===' '?' space':'');item.textContent=c===' '? '\u00a0':c;item.dataset.currentWeight='400';item.style.setProperty('--char-weight','400');parent.append(item);if(c!==' ')accentGlyphs.push(item)}
}
let point=null,hover=false,prev=0;
const pointerZone=document.querySelector('.statement-lines');
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine&&!reduce&&pointerZone){
 pointerZone.addEventListener('pointermove',e=>{point={x:e.clientX,y:e.clientY};hover=true},{passive:true});
 pointerZone.addEventListener('pointerleave',()=>{hover=false;point=null},{passive:true});
 function updateChars(now){
  if(document.visibilityState!=='hidden'){
   for(const ch of accentGlyphs){let goal=400;if(hover&&point){const r=ch.getBoundingClientRect(),d=Math.hypot(point.x-(r.left+r.width/2),point.y-(r.top+r.height/2));const t=Math.max(0,1-d/180);goal=Math.round(300+500*t*t*(3-2*t));}else goal=400;
   let curr=Number(ch.dataset.currentWeight)||400;const next=curr+(goal-curr)*Math.min(1,Math.max(.14,(now-prev)/90));if(Math.abs(next-curr)>.1){ch.style.setProperty('--char-weight',next.toFixed(1));ch.dataset.currentWeight=next.toFixed(1);ch.style.setProperty('--char-scale',(1+Math.max(0,next-400)/8000).toFixed(4));ch.style.setProperty('--char-stroke',(Math.max(0,next-400)/380*1.85).toFixed(3)+'px')}
   }
  }
  prev=now;requestAnimationFrame(updateChars);
 }
 requestAnimationFrame(updateChars);
}
// Stable endless rails with exact measured repeat widths; users can drag, scroll, or swipe.
const rails=[];let activeDrag=null;
for(const el of document.querySelectorAll('.motion-rail')){
 const track=el.querySelector('.rail-track');if(!track)continue;
 const children=[...track.children];for(const child of children){const duplicate=child.cloneNode(true);duplicate.setAttribute('aria-hidden','true');duplicate.querySelectorAll('button').forEach(b=>{b.tabIndex=-1;b.removeAttribute('data-zoom')});if(duplicate.matches('button')){duplicate.tabIndex=-1;duplicate.removeAttribute('data-zoom')}track.appendChild(duplicate)}
 const state={el,track,count:children.length,direction:Number(el.dataset.direction)||1,speed:Number(el.dataset.speed)||.25,pos:0,paused:false,dragging:false,holdUntil:0};
 // Track children are fixed width; the first cloned item's offset supplies the true repeat span.
 const span=()=>track.children[state.count].offsetLeft-track.children[0].offsetLeft;
 if(state.direction<0){state.pos=span();el.scrollLeft=state.pos}
 if(!el.classList.contains('bts-rail')){el.addEventListener('mouseenter',()=>state.paused=true);el.addEventListener('mouseleave',()=>state.paused=false);}
 if(!el.classList.contains('bts-rail')){el.addEventListener('focusin',()=>state.paused=true);el.addEventListener('focusout',()=>state.paused=false);}
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;state.dragging=true;state.paused=true;state.startX=e.clientX;state.startScroll=el.scrollLeft;state.moved=false;el.classList.add('dragging')});
 el.addEventListener('pointermove',e=>{if(!state.dragging)return;let dx=e.clientX-state.startX;if(Math.abs(dx)>7)state.moved=true;if(state.moved){el.scrollLeft=state.startScroll-dx;state.pos=el.scrollLeft}state.holdUntil=performance.now()+(el.classList.contains('bts-rail')?0:600)});
 const end=()=>{if(!state.dragging)return;state.dragging=false;state.paused=false;state.pos=el.scrollLeft;state.holdUntil=performance.now()+(el.classList.contains('bts-rail')?0:650);el.classList.remove('dragging');if(state.moved)state.cancelClickUntil=performance.now()+420};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('mouseleave',end);
 el.addEventListener('click',e=>{if((state.cancelClickUntil||0)>performance.now()){e.preventDefault();e.stopImmediatePropagation()}},true);
 el.addEventListener('touchstart',()=>{state.paused=true;state.holdUntil=performance.now()+(el.classList.contains('bts-rail')?0:800)},{passive:true});
 el.addEventListener('touchend',()=>{state.paused=false;state.pos=el.scrollLeft;state.holdUntil=performance.now()+(el.classList.contains('bts-rail')?0:800)},{passive:true});
 el.addEventListener('wheel',()=>{state.pos=el.scrollLeft;state.holdUntil=performance.now()+(el.classList.contains('bts-rail')?0:850)},{passive:true});
 el.addEventListener('scroll',()=>{if(performance.now()-(state.lastAutoWrite||0)<110&&!state.dragging)return;state.pos=el.scrollLeft;state.holdUntil=performance.now()+(el.classList.contains('bts-rail')?0:650)},{passive:true});
 rails.push(state);
}
let lastFrame=0;
function nextFrame(now){const dt=Math.min(36,Math.max(0,now-lastFrame)||16.7);lastFrame=now;
 if(!reduce&&document.visibilityState==='visible')for(const state of rails){const box=state.el.getBoundingClientRect();if(box.bottom<0||box.top>innerHeight||state.dragging||state.paused||(!state.el.classList.contains('bts-rail')&&state.el.matches(':hover'))||now<state.holdUntil||(!state.el.classList.contains('bts-rail')&&state.el.contains(document.activeElement)))continue;
 const span=state.track.children[state.count].offsetLeft-state.track.children[0].offsetLeft;if(span<30)continue;
 let pos=state.pos+(state.speed*dt/16.7)*state.direction;
 if(pos>=span)pos-=span;if(pos<0)pos+=span;
 state.pos=pos;state.lastAutoWrite=now;state.el.scrollLeft=pos;
 }
 // A measured soft-focus scale follows the viewport centre during both manual and automatic scrolling.
 for(const state of rails){if(!state.el.classList.contains('docs-rail'))continue;
  const r=state.el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;
  const centre=r.left+r.width*.5;const radius=Math.max(r.width*.64,290);
  for(const card of state.track.querySelectorAll('.production-card')){
   const box=card.getBoundingClientRect();const c=box.left+box.width*.5;
   const amount=Math.max(0,1-Math.abs(c-centre)/radius);
   card.style.setProperty('--focus-scale',(0.80+0.40*amount*amount).toFixed(4));
   card.style.setProperty('--focus-opacity',(0.67+0.33*amount).toFixed(3));
  }
 }
 requestAnimationFrame(nextFrame);
}
requestAnimationFrame(nextFrame);
// Optional local trailer: the button appears only when assets/quack-trailer.mp4 really loads.
const open=document.getElementById('trailerOpen'),modal=document.getElementById('trailerModal'),close=document.getElementById('trailerClose'),video=document.getElementById('trailerVideo');
if(video&&open&&modal){
 video.addEventListener('loadedmetadata',()=>{open.hidden=false},{once:true});
 video.addEventListener('error',()=>{if(!open.dataset.verified)open.hidden=true},{once:true});
 // iOS Safari may ignore preload=metadata; a same-origin HEAD request enables the button on a deployed site.
 if(location.protocol==='https:'||location.protocol==='http:'){fetch('assets/quack-trailer.mp4',{method:'HEAD'}).then(r=>{if(r.ok){open.dataset.verified='yes';open.hidden=false}}).catch(()=>{})}
 const show=()=>{modal.hidden=false;document.body.style.overflow='hidden';video.currentTime=0;video.play().catch(()=>{});close.focus()};
 const hide=()=>{video.pause();modal.hidden=true;document.body.style.overflow='';open.focus()};
 open.addEventListener('click',show);close.addEventListener('click',hide);modal.addEventListener('click',e=>{if(e.target===modal)hide()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)hide()});
 }
})();
