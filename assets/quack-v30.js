(()=>{'use strict';
const walk=document.querySelector('#v30-book-walk'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(walk){
  const pages=JSON.parse(walk.dataset.pages||'[]'),sticky=walk.querySelector('.v30-book-sticky'), left=walk.querySelector('.v30-book-left img'),right=walk.querySelector('.v30-book-right img'),front=walk.querySelector('.v30-book-front img'),back=walk.querySelector('.v30-book-back img'),flip=walk.querySelector('.v30-book-flip'),title=walk.querySelector('.v30-book-current'),counter=walk.querySelector('.v30-book-progress'),bar=walk.querySelector('.v30-book-progress-track span'),groupEls=[...walk.querySelectorAll('[data-label]')];
  if(pages.length>1){walk.style.height=`${Math.max(450,(pages.length-1)*64+100)}vh`;}
  const all=[left,right,front,back];const change=(img,src)=>{if(!img||!src)return;if(img.dataset.current!==src){img.src=src;img.dataset.current=src}};
  let scheduled=false,lastGroup='';
  function update(){scheduled=false;if(!pages.length)return;
    const total=Math.max(1,walk.offsetHeight-window.innerHeight);const pct=Math.max(0,Math.min(1,(window.scrollY+1-(walk.getBoundingClientRect().top+scrollY))/total));let pos=pct*(pages.length-1);let i=Math.floor(pos),part=pos-i;if(i>=pages.length-1){i=Math.max(0,pages.length-2);part=1;}
    const current=pages[i],next=pages[Math.min(i+1,pages.length-1)],nextNext=pages[Math.min(i+2,pages.length-1)];
    if(matchMedia('(max-width:540px)').matches){const selected=pages[Math.min(pages.length-1,Math.round(pos))];change(left,selected.src)}
    else{change(left,current.src);change(right,nextNext.src);change(front,next.src);change(back,next.src);flip.style.transform=`rotateY(${-180*part}deg)`;}
    const activeIdx=Math.min(pages.length-1,Math.round(pos)),active=pages[activeIdx];
    if(active.group!==lastGroup){title.textContent=active.group;lastGroup=active.group;groupEls.forEach(x=>x.classList.toggle('is-active',x.dataset.label===active.group));}
    counter.textContent=`${String(activeIdx+1).padStart(2,'0')} / ${String(pages.length).padStart(2,'0')}`;
    bar.style.width=(pct*100).toFixed(2)+'%';
  }
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}};
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});requestAnimationFrame(update);
  // Predecode all tiny WebP document pages in the background, so forward page turns don't blink.
  if(!reduce){for(const p of pages){const im=new Image();im.src=p.src;}}
  // Book pages can be opened in original full-resolution lightbox.
  walk.querySelector('.v30-book-shell')?.addEventListener('click',()=>{const idx=Math.max(0,Math.min(pages.length-1,Math.round(Math.max(0,Math.min(1,(window.scrollY-walk.offsetTop)/Math.max(1,walk.offsetHeight-window.innerHeight)))*(pages.length-1)))); const modal=document.querySelector('#lightbox'),large=document.querySelector('#lightbox-image');if(modal&&large){large.src=pages[idx].src;modal.classList.add('active');modal.setAttribute('aria-hidden','false')}});
}
// Single owner for BTS endless scrolling. Don't stop on hover; drag or touch, then immediately resume.
const rails=[];
for(const el of document.querySelectorAll('.behind .motion-rail')){
 const track=el.querySelector('.rail-track');if(!track)continue;
 const originals=[...track.children];if(originals.length<2)continue;
 for(let j=0;j<2;j++)for(const node of originals){const clone=node.cloneNode(true);clone.setAttribute('aria-hidden','true');track.appendChild(clone)}
 const width=()=>track.children[originals.length]?.offsetLeft-track.children[0]?.offsetLeft||0;
 const st={el,track,num:originals.length,pos:0,down:false,startX:0,startPos:0,touched:0,width:0,speed:0.049};
 const initialise=()=>{const w=width();if(w>40){st.width=w;st.pos=w*1.5;el.scrollLeft=st.pos}};
 requestAnimationFrame(initialise);addEventListener('load',initialise,{once:true});
 el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){st.down=true;st.startX=e.clientX;st.startPos=el.scrollLeft;st.touched=performance.now()}});
 el.addEventListener('pointermove',e=>{if(!st.down)return;const dx=e.clientX-st.startX;if(Math.abs(dx)>5){try{el.setPointerCapture(e.pointerId)}catch(_){}el.scrollLeft=st.startPos-dx;st.pos=el.scrollLeft;st.touched=performance.now();}});
 const end=()=>{st.down=false;st.pos=el.scrollLeft;st.touched=performance.now()};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end);
 el.addEventListener('touchstart',()=>{st.down=true},{passive:true});el.addEventListener('touchend',end,{passive:true});
 el.addEventListener('scroll',()=>{if(st.down)st.pos=el.scrollLeft},{passive:true});
 rails.push(st);
}
let last=0;function frame(t){const d=Math.min(40,t-last||16);last=t;
 for(const s of rails){let box=s.el.getBoundingClientRect();if(box.bottom<0||box.top>innerHeight||document.visibilityState==='hidden')continue;const w=s.width||s.track.children[s.num]?.offsetLeft-s.track.children[0]?.offsetLeft||0;if(w<50)continue;if(s.width!==w){s.width=w;s.pos=w*1.5;s.el.scrollLeft=s.pos}
 if(!s.down&&t-s.touched>180&&!reduce){s.pos-=s.speed*d;if(s.pos<w*.65)s.pos+=w;else if(s.pos>w*2.35)s.pos-=w;s.el.scrollLeft=s.pos;}
 }
 requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();
