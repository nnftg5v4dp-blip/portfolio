(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Single animation controller, no sliced quote images, no popping characters.
const quote=document.querySelector('.v29-quote');
if(quote){quote.querySelectorAll('.v29-unit').forEach((el,i)=>el.style.setProperty('--n',i));}
const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.classList.contains('story-section')?'v29-visible':'is-visible');io.unobserve(e.target)}})},{threshold:.12});
if(quote)io.observe(quote);
const story=document.querySelector('.story-section');if(story)io.observe(story);
// Endless looping scrollers: create 3 identical sets, keep the scroll position inside the middle copy.
const rails=[];
for(const el of document.querySelectorAll('.production .motion-rail')){
 const track=el.querySelector('.rail-track');if(!track)continue;
 const original=[...track.children];if(original.length<2)continue;
 for(let k=0;k<2;k++)for(const item of original){const copy=item.cloneNode(true);copy.setAttribute('data-duplicate','true');copy.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));track.appendChild(copy)}
 const state={el,track,count:original.length,speed:Number(el.dataset.speed||.25)*1.5,dir:Number(el.dataset.direction||1),down:false,startX:0,startScroll:0,grabbed:false,lastManual:0,width:0};
 const span=()=>{const a=track.children;return a[state.count]?.offsetLeft-a[0]?.offsetLeft||0};
 const wrap=()=>{const w=span();if(w<10)return;if(el.scrollLeft>=w*2)el.scrollLeft-=w;if(el.scrollLeft<w*.4)el.scrollLeft+=w};
 const init=()=>{const w=span();if(w>0){state.width=w;el.scrollLeft=w+(state.dir<0?w*.42:0)}};
 requestAnimationFrame(init);window.addEventListener('load',init,{once:true});
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;state.down=true;state.grabbed=false;state.startX=e.clientX;state.startScroll=el.scrollLeft;state.lastManual=performance.now();},{passive:true});
 el.addEventListener('pointermove',e=>{if(!state.down)return;const dx=e.clientX-state.startX;if(Math.abs(dx)>4){state.grabbed=true;el.classList.add('dragging');try{el.setPointerCapture(e.pointerId)}catch(_){}}if(state.grabbed){el.scrollLeft=state.startScroll-dx;wrap();state.lastManual=performance.now();e.preventDefault()}},{passive:false});
 const end=()=>{state.down=false;el.classList.remove('dragging');state.lastManual=performance.now();if(state.grabbed)el.dataset.suppressClick=String(performance.now()+270);state.grabbed=false};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end);
 el.addEventListener('click',e=>{if(Number(el.dataset.suppressClick||0)>performance.now()){e.stopImmediatePropagation();e.preventDefault()}},true);
 el.addEventListener('wheel',e=>{if(e.shiftKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();el.scrollLeft+=e.deltaY}wrap();state.lastManual=performance.now()},{passive:false});
 el.addEventListener('touchstart',()=>{state.down=true;state.lastManual=performance.now()},{passive:true});el.addEventListener('touchend',()=>{state.down=false;wrap();state.lastManual=performance.now()},{passive:true});
 rails.push(state);
}
let then=0,lastFocus=0;function frame(now){const dt=Math.min(34,then?now-then:16);then=now;
 for(const s of rails){const r=s.el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const w=s.width||s.track.children[s.count]?.offsetLeft-s.track.children[0]?.offsetLeft||0;if(w<40)continue;if(!reduce&&!s.down&&now-s.lastManual>450){s.el.scrollLeft+=s.dir*s.speed*dt/16.7;if(s.el.scrollLeft>=w*2)s.el.scrollLeft-=w;else if(s.el.scrollLeft<w*.4)s.el.scrollLeft+=w}
 if(now-lastFocus>70&&s.el.classList.contains('docs-rail')){const mid=r.left+r.width/2,rad=r.width*.66;for(const item of s.track.children){const b=item.getBoundingClientRect();if(b.right<r.left-80||b.left>r.right+80)continue;const offset=Math.max(-1,Math.min(1,(b.left+b.width/2-mid)/rad));const depth=Math.abs(offset);item.style.setProperty('--v29-scale',(1.05-.18*depth).toFixed(3));item.style.setProperty('--v29-angle',(-11*offset).toFixed(2)+'deg');item.style.setProperty('--v29-opacity',(1-.18*depth).toFixed(3));item.style.setProperty('--v29-blur',(.55*depth).toFixed(2)+'px')}}
 }if(now-lastFocus>70)lastFocus=now;requestAnimationFrame(frame)}requestAnimationFrame(frame);
// Lightbox delegated event: clone buttons have the same zoom support as originals.
const modal=document.querySelector('#lightbox'),modalImg=document.querySelector('#lightbox-image');if(modal&&modalImg){document.addEventListener('click',e=>{const b=e.target.closest('.production-card[data-zoom],.q19-shot[data-zoom]');if(!b)return;if(Number(b.closest('.motion-rail')?.dataset.suppressClick||0)>performance.now())return;modalImg.src=b.getAttribute('data-zoom');modal.classList.add('active');modal.setAttribute('aria-hidden','false')});}
// Trailer only if metadata actually loads, no empty launcher.
const launch=document.getElementById('trailerOpen'),trailer=document.getElementById('trailerVideo'),panel=document.getElementById('trailerModal'),close=document.getElementById('trailerClose');if(launch&&trailer&&panel){trailer.addEventListener('loadedmetadata',()=>launch.hidden=false,{once:true});if(location.protocol.startsWith('http'))fetch('assets/quack-trailer.mp4',{method:'HEAD'}).then(r=>{if(r.ok)launch.hidden=false}).catch(()=>{});launch.addEventListener('click',()=>{panel.hidden=false;trailer.play().catch(()=>{})});const hide=()=>{trailer.pause();panel.hidden=true};close?.addEventListener('click',hide);panel.addEventListener('click',e=>{if(e.target===panel)hide()})}
})();
