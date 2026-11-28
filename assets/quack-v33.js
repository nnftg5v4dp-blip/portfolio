(()=>{'use strict';
const walk=document.getElementById('v30-book-walk');const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(walk){const pages=JSON.parse(walk.dataset.pages||'[]'),cover=walk.querySelector('.v33-book-cover'),left=walk.querySelector('.v30-book-left img'),right=walk.querySelector('.v30-book-right img'),front=walk.querySelector('.v30-book-front img'),back=walk.querySelector('.v30-book-back img'),flip=walk.querySelector('.v30-book-flip'),title=walk.querySelector('.v30-book-current'),count=walk.querySelector('.v30-book-progress'),progress=walk.querySelector('.v30-book-progress-track span'),groupEls=[...walk.querySelectorAll('[data-label]')];
 const small=()=>window.matchMedia('(max-width:540px)').matches;
 const load=(img,url)=>{if(img&&url&&img.dataset.srcNow!==url){img.dataset.srcNow=url;img.src=url}};
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 // One book spread per ~0.40 viewport. This avoids the old 1000-viewport blank corridor.
 const setLength=()=>{walk.style.height=`${Math.max(250,(pages.length+2)*42+100)}vh`};setLength();
 let raf=0;function render(){raf=0;if(!pages.length)return;
  const r=walk.getBoundingClientRect(),total=Math.max(1,walk.offsetHeight-innerHeight),pct=clamp(-r.top/total,0,1);
  const end=pages.length+1,raw=pct*end,open=clamp(raw/1.05,0,1);
  walk.classList.toggle('v33-cover-open',open>.96);
  if(cover){cover.style.transform=small()?`rotateY(${-154*open}deg)`:`rotateY(${-177*open}deg)`;cover.style.opacity=open>.985?'0':'1';cover.style.visibility=open>.995?'hidden':'visible'}
  const position=clamp(raw-1,0,pages.length-1);const i=Math.floor(position),part=position-i;
  const here=pages[Math.min(i,pages.length-1)],next=pages[Math.min(i+1,pages.length-1)],after=pages[Math.min(i+2,pages.length-1)];
  if(small()){load(left,here.src)}else{load(left,here.src);load(right,after.src);load(front,next.src);load(back,next.src);if(flip)flip.style.transform=`rotateY(${-180*part}deg)`}
  const active=pages[clamp(Math.round(position),0,pages.length-1)];title.textContent=open<.58?'封面':active.group;
  count.textContent=open<.58?'00 / '+String(pages.length).padStart(2,'0'):`${String(Math.round(position)+1).padStart(2,'0')} / ${String(pages.length).padStart(2,'0')}`;
  progress.style.width=(pct*100).toFixed(2)+'%';groupEls.forEach(x=>x.classList.toggle('is-active',x.dataset.label===active.group));
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(render)}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{setLength();schedule()},{passive:true});schedule();
 if(!reduce)pages.forEach(p=>{const img=new Image();img.src=p.src});
 walk.querySelector('.v30-book-shell')?.addEventListener('click',()=>{const pct=clamp(-walk.getBoundingClientRect().top/Math.max(1,walk.offsetHeight-innerHeight),0,1),i=clamp(Math.round(pct*(pages.length+1)-1),0,pages.length-1);const box=document.getElementById('lightbox'),img=document.getElementById('lightbox-image');if(box&&img){img.src=pages[i].src;box.classList.add('open')}});
}
// Crew list entrance by row, independent of other previous reveal scripts.
const credit=document.querySelector('.q33 .credits');
if(credit && !reduce && 'IntersectionObserver' in window){
 const rows=[...credit.querySelectorAll('.c-item')];
 const io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){const index=rows.indexOf(e.target);e.target.style.transitionDelay=`${Math.min(150,(index%10)*23)}ms`;e.target.classList.add('v33-in');io.unobserve(e.target)}}},{rootMargin:'0px 0px 55px 0px',threshold:.02});
 credit.classList.add('v33-credit-ready');rows.forEach(e=>io.observe(e));
}
// Two truly endless backstage rails — opposite directions, offset start, and no stop on hover.
let states=[];
for(const rail of document.querySelectorAll('.behind .motion-rail')){const track=rail.querySelector('.rail-track');if(!track)continue;const originals=[...track.children];if(originals.length<2)continue;
 for(let k=0;k<3;k++)for(const o of originals){const c=o.cloneNode(true);c.setAttribute('aria-hidden','true');track.appendChild(c)}
 const direction=Number(rail.dataset.direction)||1, speed=Number(rail.dataset.speed)||.35;
 const st={rail,track,n:originals.length,dir:direction,speed:speed*.035,width:0,position:0,interacting:false,lastTouch:0};
 const updateWidth=()=>{const children=track.children;if(children.length>st.n){const w=children[st.n].offsetLeft-children[0].offsetLeft;if(w>40&&Math.abs(w-st.width)>1){st.width=w;st.position=w*(rail.classList.contains('bts-second')?1.7:1.18);rail.scrollLeft=st.position}}};
 requestAnimationFrame(updateWidth);addEventListener('load',updateWidth,{once:true});
 rail.addEventListener('pointerdown',()=>{st.interacting=true;st.lastTouch=performance.now()});const release=()=>{st.interacting=false;st.position=rail.scrollLeft;st.lastTouch=performance.now()};rail.addEventListener('pointerup',release);rail.addEventListener('pointercancel',release);rail.addEventListener('touchstart',()=>{st.interacting=true},{passive:true});rail.addEventListener('touchend',release,{passive:true});
 rail.addEventListener('scroll',()=>{if(st.interacting)st.position=rail.scrollLeft},{passive:true});states.push({st,updateWidth});
}
let last=0;function tick(t){const dt=Math.min(48,t-last||16);last=t;for(const {st,updateWidth} of states){if(st.width<40)updateWidth();if(st.width<40)continue;const rect=st.rail.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight||document.hidden)continue;
 if(!reduce&&!st.interacting&&t-st.lastTouch>180){st.position+=st.dir*st.speed*dt;if(st.position<st.width*.6)st.position+=st.width;else if(st.position>st.width*2.5)st.position-=st.width;st.rail.scrollLeft=st.position}
}requestAnimationFrame(tick)}requestAnimationFrame(tick);
})();
