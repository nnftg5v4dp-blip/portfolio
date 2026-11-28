(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Local reveal observer. No extra image layers or background swapping.
const revealed=document.querySelectorAll('.q19-reveal');
if(reduce||!('IntersectionObserver' in window))revealed.forEach(e=>e.classList.add('visible'));
else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px 65px 0px'});revealed.forEach(e=>io.observe(e));}
// One variable-serif font family for *every* word in the sentence. Glyph widths stay fixed to avoid text wobble.
const runs=[...document.querySelectorAll('[data-glyphs]')];
for(const run of runs){const text=run.getAttribute('data-glyphs')||'';run.textContent='';for(const ch of [...text]){const s=document.createElement('span');s.className='q19-char';s.textContent=ch===' '? '\u00a0':ch;s.dataset.em=run.classList.contains('q19-accent')?'1':'0';s.style.setProperty('--weight',s.dataset.em==='1'?'420':'300');run.append(s)}}
const activeChars=[...document.querySelectorAll('.q19-char')];
let px=-10000,py=-10000,frame=0,enabled=false;
const motionOkay=matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce;
function tick(){frame=0;for(const c of activeChars){const r=c.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const d=Math.hypot(px-x,py-y);const t=Math.max(0,1-d/190);const boost=t*t*(3-2*t);const base=c.dataset.em==='1'?420:300;const w=Math.round(base+(800-base)*boost);c.style.setProperty('--weight',String(w));if(c.dataset.em==='1'){const light=Math.round(103+45*boost),green=Math.round(83+60*boost);c.style.setProperty('--color',`rgb(235,${light},${green})`)}else{const light=Math.round(231+24*boost);c.style.setProperty('--color',`rgb(${light},${light-5},${light-9})`)}}}
if(motionOkay){const zone=document.querySelector('.q19-quote');zone?.addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(!frame)frame=requestAnimationFrame(tick)},{passive:true});zone?.addEventListener('pointerleave',()=>{px=-10000;py=-10000;if(!frame)frame=requestAnimationFrame(tick)},{passive:true});}
// Set every word and character within quote to the same font family, including emphasized runs.
// Documentary carousel: lively, footless staggered entrance and gentle continuous scrolling.
const docCards=[...document.querySelectorAll('.q19-doc-card')];docCards.forEach((c,i)=>c.style.setProperty('--i',String(i)));
if(reduce||!('IntersectionObserver' in window)){docCards.forEach(c=>{c.style.opacity='1';c.style.transform='none'})}
else{const docTarget=document.querySelector('.q19-doc-loop');const dio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){docCards.forEach(c=>c.classList.add('walk-in'));dio.disconnect()}}),{threshold:.1});if(docTarget)dio.observe(docTarget)}
// Accessibility & intentional user input: pause tickers on hover/focus/drag and when out of view.
const loops=[...document.querySelectorAll('.q19-loop')];
const states=loops.map(el=>({el,dir:Number(el.dataset.dir||1),speed:Number(el.dataset.speed||.25),shown:false,drag:false,stop:reduce,downX:0,startScroll:0,holdUntil:0}));
const originalChildren=(el)=>el.querySelector('.q19-loop-inner')?.children.length||0;
const docLoop=document.querySelector('.q19-doc-loop');
if(docLoop){const inner=docLoop.querySelector('.q19-loop-inner');if(inner){const all=[...inner.children];for(const child of all){const duplicate=child.cloneNode(true);duplicate.setAttribute('aria-hidden','true');duplicate.tabIndex=-1;duplicate.classList.add('walk-in');duplicate.style.animation='none';duplicate.style.opacity='1';duplicate.style.transform='none';inner.append(duplicate)}}}
for(const s of states){const el=s.el,inner=el.querySelector('.q19-loop-inner');if(!inner)continue;const siblings=[...inner.children];let originalCount=siblings.length/2;if(!Number.isInteger(originalCount))originalCount=Math.floor(siblings.length/2);
  const initial=()=>{if(s.dir<0)el.scrollLeft=inner.scrollWidth/2;};requestAnimationFrame(initial);
  el.addEventListener('mouseenter',()=>s.stop=true);el.addEventListener('mouseleave',()=>{s.stop=reduce;s.drag=false});
  el.addEventListener('focusin',()=>s.stop=true);el.addEventListener('focusout',()=>{s.stop=reduce});
  el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;s.drag=true;s.moved=false;s.stop=true;s.downX=e.clientX;s.startScroll=el.scrollLeft;el.classList.add('dragging')});
  el.addEventListener('pointermove',e=>{if(s.drag){const dx=e.clientX-s.downX;if(Math.abs(dx)>7)s.moved=true;if(s.moved)el.scrollLeft=s.startScroll-dx;s.holdUntil=performance.now()+1800}});
  const end=()=>{if(!s.drag)return;s.drag=false;el.classList.remove('dragging');if(s.moved)s.suppressClickUntil=performance.now()+420;s.holdUntil=performance.now()+1800;s.stop=reduce};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('click',e=>{if((s.suppressClickUntil||0)>performance.now()){e.preventDefault();e.stopImmediatePropagation()}},true);
  el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>0){s.holdUntil=performance.now()+2000}},{passive:true});
}
// Use actual hover/focus/visibility state every frame; recovers even if the pointer was stationary during a scroll.
let last=0;function animate(now){const dt=Math.min(40,Math.max(0,(now-last)||16.7));last=now;if(!reduce){for(const s of states){const rect=s.el.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)continue;if(s.drag||s.el.matches(':hover')||s.el.contains(document.activeElement)||now<s.holdUntil){s.pos=s.el.scrollLeft;continue;}const inner=s.el.querySelector('.q19-loop-inner');if(!inner)continue;const half=inner.scrollWidth/2;if(half<=0)continue;let pos=(s.pos??s.el.scrollLeft)+s.speed*(dt/16.7)*s.dir;if(s.dir>0&&pos>=half)pos-=half;else if(s.dir<0&&pos<=0)pos+=half;s.pos=pos;s.el.scrollLeft=pos;}}requestAnimationFrame(animate)}requestAnimationFrame(animate);
})();
