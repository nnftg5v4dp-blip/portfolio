(()=>{'use strict';
const walk=document.querySelector('#q38-book-walk'),obj=walk?.querySelector('#q38-book-object'),scene=obj?.querySelector('.q42-book-scene');
if(!walk||!obj||!scene||scene.dataset.initialized)return;scene.dataset.initialized='1';
const leaves=JSON.parse(walk.dataset.leaves||'[]'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const small=()=>matchMedia('(max-width:720px)').matches;
// Keep chapters on separate spreads. The single unpaired storyboard page gets a blank reverse;
// the LAST spread stays full instead of duplicating or losing the final blocking diagram.
const spreads=[],chapterStart={};
for(let i=0;i<leaves.length;){const group=leaves[i].group;chapterStart[group]=spreads.length;const section=[];
 while(i<leaves.length&&leaves[i].group===group)section.push(leaves[i++]);
 for(let j=0;j<section.length;j+=2)spreads.push([section[j],section[j+1]||null]);}
const make=(cls,tag='div')=>{const d=document.createElement(tag);d.className=cls;return d};
const cached=new Map();
function media(leaf){if(!leaf)return null;const key=leaf.images.join('|');if(!cached.has(key)){
 const media=make('q38-page-media'+(leaf.images.length>1?' is-double':''));
 leaf.images.forEach(src=>{const img=new Image();img.alt=leaf.group+'创作资料';img.src=src;img.loading='eager';img.decoding='async';media.append(img);img.decode?.().catch(()=>{});});cached.set(key,media);
}return cached.get(key).cloneNode(true)}
function page(leaf){const pg=make('q42-book-page'+(!leaf?' is-blank':''));const m=media(leaf);if(m)pg.append(m);return pg;}
const pairsContainer=make('q42-book-pairs');
const pairNodes=spreads.map(sp=>{const pair=make('q42-book-pair');pair.append(page(sp[0]),page(sp[1]));pairsContainer.append(pair);return pair;});
// Each turning sheet is created once, with both sides decoded ahead of time.
// No image nodes get removed or recreated during scrolling.
const turns=spreads.slice(0,-1).map((spread,i)=>{
 const t=make('q42-book-flip');const front=make('q42-flip-face q42-flip-front'),back=make('q42-flip-face q42-flip-back');
 const fm=media(spread[1]),bm=media(spreads[i+1][0]);if(fm)front.append(fm);if(bm)back.append(bm);
 t.append(front,back);return t;
});
const mobile=make('q42-book-mobile-pages');const mobilePages=leaves.map(l=>{const pg=make('q42-book-mobile-page');pg.append(media(l));mobile.append(pg);return pg});
scene.append(pairsContainer,...turns,make('q42-book-crease'),mobile);
// A single opaque compositor. All leaves are rasterised once from the existing sources.
// The visible canvas is painted in one frame; its underlying spread is never cleared or swapped.
const bookCanvas=document.createElement('canvas');bookCanvas.className='v71-book-canvas';bookCanvas.width=1800;bookCanvas.height=1080;bookCanvas.setAttribute('aria-hidden','true');scene.append(bookCanvas);
const ctx=bookCanvas.getContext('2d',{alpha:false}),paper='#e9dfd2',pageW=900,pageH=1080;
const leafImages=new Map(),pageCache=new Map();let pagesReady=false;
for(const leaf of leaves)for(const src of leaf.images)if(!leafImages.has(src)){const im=new Image();im.src=src;leafImages.set(src,im)}
function pageSurface(leaf){const key=leaf?leaf.images.join('|'):'blank';if(pageCache.has(key))return pageCache.get(key);const c=document.createElement('canvas');c.width=pageW;c.height=pageH;const g=c.getContext('2d',{alpha:false});g.fillStyle=paper;g.fillRect(0,0,pageW,pageH);if(leaf){const pad=30,gap=15,count=leaf.images.length,slot=(pageH-2*pad-(count-1)*gap)/count;leaf.images.forEach((src,i)=>{const im=leafImages.get(src);if(!im?.naturalWidth)return;const scale=Math.min((pageW-2*pad)/im.naturalWidth,slot/im.naturalHeight),w=im.naturalWidth*scale,h=im.naturalHeight*scale;g.drawImage(im,(pageW-w)/2,pad+i*(slot+gap)+(slot-h)/2,w,h)});}pageCache.set(key,c);return c;}
function drawBook(i,t){if(!pagesReady)return;const current=spreads[i],next=spreads[Math.min(i+1,spreads.length-1)],turning=i<spreads.length-1&&t>.0005;const left=pageSurface(current[0]),right=pageSurface(turning?next[1]:current[1]);ctx.fillStyle=paper;ctx.fillRect(0,0,1800,1080);ctx.drawImage(left,0,0);ctx.drawImage(right,pageW,0);if(turning){const eased=t*t*(3-2*t),back=eased>=.5,w=Math.abs(Math.cos(Math.PI*eased))*pageW;const face=pageSurface(back?next[0]:current[1]);if(w>.1){const x=back?pageW-w:pageW;ctx.drawImage(face,x,0,w,pageH);const grad=ctx.createLinearGradient(x,0,x+w,0);grad.addColorStop(0,'rgba(40,25,15,.19)');grad.addColorStop(.38,'rgba(40,25,15,0)');grad.addColorStop(1,'rgba(40,25,15,.1)');ctx.fillStyle=grad;ctx.fillRect(x,0,w,pageH);}}const crease=ctx.createLinearGradient(pageW-24,0,pageW+24,0);crease.addColorStop(0,'transparent');crease.addColorStop(.5,'rgba(70,45,28,.14)');crease.addColorStop(1,'transparent');ctx.fillStyle=crease;ctx.fillRect(pageW-24,0,48,pageH);}
function ready(){if([...leafImages.values()].some(im=>!im.naturalWidth))return;for(const leaf of leaves)pageSurface(leaf);pagesReady=true;const v=clamp((displayP-openEnd)/(1-openEnd),0,1)*(spreads.length-1),i=Math.min(spreads.length-1,Math.floor(v));drawBook(i,v-i);scene.classList.add('v71-canvas-ready');schedule();}
Promise.all([...leafImages.values()].map(im=>im.decode().catch(()=>{}))).then(ready);

// All page sources are created exactly once before scroll, never swapped in a frame.
let current=-1,mobileCurrent=-1,targetP=0,displayP=0,frame=0;
const openEnd=.125;
function progress(){const r=walk.getBoundingClientRect(),d=Math.max(1,walk.offsetHeight-innerHeight);return clamp(-r.top/d,0,1)}
function stepTo(p){const r=walk.getBoundingClientRect(),d=Math.max(1,walk.offsetHeight-innerHeight);scrollTo({top:scrollY+r.top+clamp(p,0,1)*d,behavior:reduced?'instant':'smooth'});}
function showPair(i){if(current===i)return;pairNodes.forEach((node,j)=>{node.classList.toggle('is-current',j===i);node.classList.toggle('is-next',j===i+1);if(j!==i)node.classList.remove('is-turning')});current=i;}
function showMobile(i){if(mobileCurrent===i)return;mobilePages.forEach((pg,j)=>pg.classList.toggle('is-current',j===i));mobileCurrent=i;}

function render(){frame=0;targetP=progress();displayP+=(targetP-displayP)*(reduced?1:.27);
 if(Math.abs(displayP-targetP)<.00006||targetP>.997)displayP=targetP;
 const closed=displayP<openEnd*.70;obj.classList.toggle('is-closed',closed);
 let slide=clamp((displayP-openEnd)/(1-openEnd),0,1);if(slide>.996)slide=1;
 let activeLeaf;
 if(small()){
  const n=clamp(Math.round(slide*(leaves.length-1)),0,leaves.length-1);showMobile(n);activeLeaf=leaves[n];turns.forEach(t=>t.classList.remove('is-active'));
 }else{
  const v=slide*(spreads.length-1),i=clamp(Math.floor(v),0,spreads.length-1),t=v-i;
  showPair(i);drawBook(i,t);activeLeaf=(t>=.5&&spreads[i+1]?spreads[i+1][0]:spreads[i][0]);
  if(i<spreads.length-1 && t>.0005){turns.forEach((node,j)=>node.classList.toggle('is-active',j===i));pairNodes[i].classList.add('is-turning');const eased=t*t*(3-2*t);const sheet=turns[i],back=eased>=.5,w=Math.abs(Math.cos(Math.PI*eased));sheet.classList.toggle('v66-back-face',back);sheet.style.transform=(back?'translateX('+(-100*w)+'%) ':'')+'scaleX('+Math.max(.0001,w)+')';sheet.style.setProperty('--v66-page-shade',String(Math.sin(Math.PI*eased)*.75));
  }else{turns.forEach(t=>t.classList.remove('is-active'));pairNodes[i].classList.remove('is-turning');}
 }
 for(const b of walk.querySelectorAll('.q38-book-chapter')){let group=activeLeaf?.group||'剧本';// chapter changes follow page grouping
   const active=b.dataset.chapter===group;b.classList.toggle('is-active',active);b.setAttribute('aria-current',active?'step':'false');}
 if(displayP!==targetP)schedule();}
function schedule(){if(!frame)frame=requestAnimationFrame(render)}
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',()=>{current=-1;mobileCurrent=-1;schedule()},{passive:true});
for(const b of walk.querySelectorAll('.q38-book-chapter'))b.addEventListener('click',()=>{
 const li=leaves.findIndex(l=>l.group===b.dataset.chapter);if(li<0)return;
 const count=small()?leaves.length:spreads.length;
 const index=small()?li:chapterStart[b.dataset.chapter];
 stepTo(openEnd+(1-openEnd)*index/Math.max(1,count-1));});
let drag=null;
obj.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};});
obj.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(e.clientY-drag.y)*1.1){obj.classList.add('is-dragging');try{obj.setPointerCapture(e.pointerId)}catch(_){}}});
function release(e){if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;obj.classList.remove('is-dragging');
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.2){const count=small()?leaves.length:spreads.length;const n=clamp(Math.round(clamp((progress()-openEnd)/(1-openEnd),0,1)*(count-1))+(dx<0?1:-1),0,count-1);stepTo(openEnd+(1-openEnd)*n/Math.max(1,count-1));e.preventDefault();}}
obj.addEventListener('pointerup',release);obj.addEventListener('pointercancel',()=>{drag=null;obj.classList.remove('is-dragging')});
// One-time subtle scale-up and focus animation as the book first enters the viewport.
if(reduced){obj.classList.add('q42-entrance-visible');}
else if('IntersectionObserver' in window){
 obj.classList.add('q42-entrance-pending');
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){
  obj.classList.remove('q42-entrance-pending');obj.classList.add('q42-entrance-visible');io.disconnect();
 }},{threshold:.16,rootMargin:'0px 0px -7% 0px'});io.observe(obj);
}else{obj.classList.add('q42-entrance-visible')}
render();})();
