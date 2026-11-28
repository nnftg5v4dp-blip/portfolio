(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Reveals work only when observed, and their default CSS state is always visible (no JS = no blank sections).
if(!reduce&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(list=>{for(const a of list)if(a.isIntersecting){a.target.classList.add('is-visible');io.unobserve(a.target)}},{rootMargin:'0px 0px 85px 0px',threshold:.07});
 document.querySelectorAll('[data-reveal],.production-row').forEach(el=>io.observe(el));
 document.body.classList.add('js-ready');
}else document.querySelectorAll('[data-reveal],.production-row').forEach(el=>el.classList.add('is-visible'));
// Only accent characters respond to cursor proximity; they transition from white to logo red.
const accentGlyphs=[];
for(const parent of document.querySelectorAll('[data-interactive]')){
 let value=parent.dataset.interactive||'';parent.textContent='';
 for(const c of [...value]){const item=document.createElement('span');item.className='character'+(c===' '?' space':'');item.textContent=c===' '? '\u00a0':c;item.dataset.currentWeight='550';item.style.setProperty('--char-weight','550');parent.append(item);if(c!==' ')accentGlyphs.push(item)}
}
let point=null,hover=false,prev=0;
const pointerZone=document.querySelector('.statement-lines');
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine&&!reduce&&pointerZone){
 pointerZone.addEventListener('pointermove',e=>{point={x:e.clientX,y:e.clientY};hover=true},{passive:true});
 pointerZone.addEventListener('pointerleave',()=>{hover=false;point=null},{passive:true});
 function updateChars(now){
  if(document.visibilityState!=='hidden'){
   for(const ch of accentGlyphs){let goal=550;if(hover&&point){const r=ch.getBoundingClientRect(),d=Math.hypot(point.x-(r.left+r.width/2),point.y-(r.top+r.height/2));const t=Math.max(0,1-d/180);goal=Math.round(550+300*t*t*(3-2*t));}else goal=550;
   let curr=Number(ch.dataset.currentWeight)||550;const next=curr+(goal-curr)*Math.min(1,Math.max(.14,(now-prev)/90));if(Math.abs(next-curr)>.1){ch.style.setProperty('--char-weight',next.toFixed(1));ch.dataset.currentWeight=next.toFixed(1);ch.style.setProperty('--char-scale',(1+Math.max(0,next-400)/8000).toFixed(4));ch.style.setProperty('--dynamic-color',next>575?`rgb(${Math.round(255-(next-550)/300*25)},${Math.round(255-(next-550)/300*168)},${Math.round(255-(next-550)/300*169)})`:'#fff')}
   }
  }
  prev=now;requestAnimationFrame(updateChars);
 }
 requestAnimationFrame(updateChars);
}

// The poster lettering is traced from the user's own supplied design, not substituted with a generic typeface.
// Each glyph is individually overlaid in a deep-red version and responds continuously to pointer distance.
const quoteArt=document.querySelector('.q24-quote-art');
if(quoteArt){
 const layers=[...quoteArt.querySelectorAll('.q24-accent-glyph')];
 let lastPoint=null,active=false;
 const paint=()=>{
  for(const layer of layers){
   const rect=layer.getBoundingClientRect();
   const dx=lastPoint?lastPoint.x-(rect.left+rect.width/2):10000;
   const dy=lastPoint?lastPoint.y-(rect.top+rect.height/2):10000;
   const range=Math.max(95,Math.min(215,quoteArt.getBoundingClientRect().width*.21));
   const t=active?Math.max(0,1-Math.hypot(dx,dy)/range):0;
   const ease=t*t*(3-2*t);
   layer.style.opacity=(ease*.97).toFixed(3);
   layer.style.setProperty('--q24-thickness',(ease*1.05).toFixed(3)+'px');
  }
 };
 quoteArt.addEventListener('pointermove',e=>{lastPoint={x:e.clientX,y:e.clientY};active=true;paint()},{passive:true});
 quoteArt.addEventListener('pointerleave',()=>{lastPoint=null;active=false;paint()},{passive:true});
 quoteArt.addEventListener('pointercancel',()=>{lastPoint=null;active=false;paint()},{passive:true});
 quoteArt.addEventListener('focusout',()=>{lastPoint=null;active=false;paint()});
}

// A single measured rail engine: dragging never fights the autoplay loop.
const rails=[];
for(const el of document.querySelectorAll('.motion-rail')){
 const track=el.querySelector('.rail-track');if(!track)continue;
 const original=[...track.children];
 for(const child of original){
  const clone=child.cloneNode(true);clone.setAttribute('aria-hidden','true');
  if(clone.matches('button')){clone.tabIndex=-1;clone.removeAttribute('data-zoom')}
  clone.querySelectorAll('button').forEach(b=>{b.tabIndex=-1;b.removeAttribute('data-zoom')});
  track.append(clone);
 }
 const state={el,track,count:original.length,speed:Number(el.dataset.speed)||.25,direction:Number(el.dataset.direction)||1,pos:0,drag:false,candidate:false,lastUser:0,lastAuto:0,moved:false};
 const span=()=>track.children[state.count]?.offsetLeft-track.children[0]?.offsetLeft||0;
 if(state.direction<0){state.pos=Math.max(0,span());el.scrollLeft=state.pos}
 el.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  state.candidate=true;state.drag=false;state.moved=false;state.pointer=e.pointerId;
  state.startX=e.clientX;state.startY=e.clientY;state.startScroll=el.scrollLeft;
  state.lastUser=performance.now();
 });
 el.addEventListener('pointermove',e=>{
  if(!state.candidate||state.pointer!==e.pointerId)return;
  const dx=e.clientX-state.startX,dy=e.clientY-state.startY;
  if(!state.drag){
   if(Math.abs(dx)<5&&Math.abs(dy)<5)return;
   if(Math.abs(dy)>Math.abs(dx)*1.5){state.candidate=false;return}
   state.drag=true;state.moved=true;el.classList.add('dragging');
   try{el.setPointerCapture(e.pointerId)}catch(_){}
  }
  if(e.cancelable)e.preventDefault();
  state.pos=state.startScroll-dx;el.scrollLeft=state.pos;
  state.lastUser=performance.now();
 });
 const done=e=>{
  if(!state.candidate&&!state.drag)return;
  if(state.drag&&state.pointer===e.pointerId){
   state.suppressUntil=performance.now()+400;
   try{if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId)}catch(_){}
  }
  state.candidate=false;state.drag=false;state.moved=false;el.classList.remove('dragging');
  state.pos=el.scrollLeft;state.lastUser=performance.now();
 };
 el.addEventListener('pointerup',done);el.addEventListener('pointercancel',done);
 el.addEventListener('click',e=>{if(performance.now()<(state.suppressUntil||0)){e.preventDefault();e.stopImmediatePropagation()}},true);
 el.addEventListener('touchstart',()=>{state.lastUser=performance.now();state.touch=true},{passive:true});
 el.addEventListener('touchend',()=>{state.touch=false;state.pos=el.scrollLeft;state.lastUser=performance.now()},{passive:true});
 // Natural trackpad horizontal movement and shift+wheel are both supported.
 el.addEventListener('wheel',e=>{
  if(e.shiftKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){
   if(e.cancelable)e.preventDefault();el.scrollLeft+=e.deltaY;
  }
  state.pos=el.scrollLeft;state.lastUser=performance.now();
 },{passive:false});
 el.addEventListener('scroll',()=>{
  if(performance.now()-state.lastAuto<95&&!state.drag)return;
  state.pos=el.scrollLeft;state.lastUser=performance.now();
 },{passive:true});
 rails.push(state);
}
let priorFrame=0;
function animateRails(now){
 const dt=priorFrame?Math.min(40,Math.max(0,now-priorFrame)):16.7;priorFrame=now;
 if(!reduce&&document.visibilityState==='visible')for(const s of rails){
  const rect=s.el.getBoundingClientRect();
  if(rect.bottom<=0||rect.top>=innerHeight)continue;
  const span=s.track.children[s.count]?.offsetLeft-s.track.children[0]?.offsetLeft||0;
  if(!s.drag&&!s.touch&&now-s.lastUser>480&&span>60){
   s.pos+=s.direction*s.speed*(dt/16.7);
   if(s.pos>=span)s.pos-=span;
   if(s.pos<0)s.pos+=span;
   s.lastAuto=now;s.el.scrollLeft=s.pos;
  }
 }
 for(const s of rails){
  if(!s.el.classList.contains('docs-rail'))continue;
  const area=s.el.getBoundingClientRect();
  if(area.bottom<=0||area.top>=innerHeight)continue;
  const mid=area.left+area.width/2;
  const radius=Math.max(250,area.width*.58);
  for(const card of s.track.querySelectorAll('.production-card')){
   const b=card.getBoundingClientRect();
   // Use layout centre; transformed box centre still represents each card.
   const c=b.left+b.width/2;
   const x=Math.max(-1,Math.min(1,(c-mid)/radius));
   const proximity=Math.max(0,1-Math.abs(x));
   const focus=proximity*proximity*(3-2*proximity);
   card.style.setProperty('--focus-scale',(0.70+.52*focus).toFixed(3));
   card.style.setProperty('--focus-angle',(-15*x).toFixed(2)+'deg');
   card.style.setProperty('--focus-blur',(0.95*(1-focus)).toFixed(2)+'px');
   card.style.setProperty('--focus-opacity',(0.66+.34*focus).toFixed(3));
  }
 }
 requestAnimationFrame(animateRails);
}
requestAnimationFrame(animateRails);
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
