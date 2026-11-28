(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// All images in the story enter as ONE card, without left/right split and without hidden final state.
const story=document.querySelector('.q38 .story-section');
if(story){
 const show=()=>story.classList.add('v38-visible');
 if(!('IntersectionObserver' in window)||reduced)show();
 else{const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){show();io.disconnect();}},{threshold:.15,rootMargin:'0px 0px -6% 0px'});io.observe(story);}
}
const stills=document.querySelectorAll('.q38 .film-stills .q19-shot');
if(stills.length&&'IntersectionObserver' in window&&!reduced){
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}},{threshold:.13});
 stills.forEach(el=>io.observe(el));
}
// One owner for BTS auto-scroll. Infinite tracks, staggered starting positions, opposite direction.
const rails=[];
for(const rail of document.querySelectorAll('.q38 .behind .motion-rail')){
 const track=rail.querySelector('.rail-track');if(!track)continue;const original=[...track.children];if(original.length<2)continue;
 for(let n=0;n<3;n++){for(const node of original){const copy=node.cloneNode(true);copy.setAttribute('aria-hidden','true');copy.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));track.append(copy);}}
 const st={rail,track,n:original.length,width:0,x:0,last:0,down:false,dir:Number(rail.dataset.direction)||1,speed:(Number(rail.dataset.speed)||.4)*.052};
 function init(){const w=track.children[st.n]?.offsetLeft-track.children[0]?.offsetLeft||0;if(w>30){if(Math.abs(st.width-w)>2){st.width=w;st.x=w*(rail.classList.contains('bts-second')?1.47:1.26);rail.scrollLeft=st.x}}}
 requestAnimationFrame(init);window.addEventListener('load',init,{once:true});window.addEventListener('resize',()=>{st.width=0;requestAnimationFrame(init)},{passive:true});
 rail.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){st.down=true;st.startX=e.clientX;st.startPos=rail.scrollLeft;st.last=performance.now()}});
 rail.addEventListener('pointermove',e=>{if(!st.down)return;const dx=e.clientX-st.startX;if(Math.abs(dx)>3){try{rail.setPointerCapture(e.pointerId)}catch(err){}rail.scrollLeft=st.startPos-dx;st.x=rail.scrollLeft;st.last=performance.now()}});
 const release=()=>{st.down=false;st.x=rail.scrollLeft;st.last=performance.now()};
 ['pointerup','pointercancel','lostpointercapture'].forEach(n=>rail.addEventListener(n,release));
 rail.addEventListener('touchstart',()=>{st.down=true;st.last=performance.now()},{passive:true});rail.addEventListener('touchend',release,{passive:true});
 rail.addEventListener('scroll',()=>{if(st.down)st.x=rail.scrollLeft},{passive:true});
 rails.push(st);
}
let lastTime=0;
function autoScroll(t){const dt=Math.min(50,t-lastTime||16);lastTime=t;
 for(const st of rails){const r=st.rail.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||document.hidden)continue;if(st.width<50){const w=st.track.children[st.n]?.offsetLeft-st.track.children[0]?.offsetLeft||0;if(w>50){st.width=w;st.x=w*(st.rail.classList.contains('bts-second')?1.47:1.26);st.rail.scrollLeft=st.x}}if(st.width<50)continue;
 if(!reduced&&!st.down&&t-st.last>160){st.x+=st.dir*st.speed*dt;if(st.x<st.width*.65)st.x+=st.width;else if(st.x>st.width*2.48)st.x-=st.width;st.rail.scrollLeft=st.x;}
 }
 requestAnimationFrame(autoScroll);
}
requestAnimationFrame(autoScroll);

})();
