(()=>{'use strict';
const section=document.getElementById('more');if(!section)return;
const list=section.querySelector('.v16-more-grid');
const stage=section.querySelector('.v52-more-stage');
const cards=[...(list?.querySelectorAll('.v16-work-card')||[])];
const gallery=section.querySelector('#v32-detail-gallery');
// Intrinsic still ratios in the exact original project order, so we can lay out
// images before they decode (no jump when fast-scrolling). No image is cropped.
const ratios=[
 [3.129,1.511,1.507,1.511],
 Array(9).fill(1280/547),
 Array(8).fill(2048/858),
 [1037/582,708/256,523/286,1199/940],
 [899/1277,614/246,614/246,499/294],
 [1698/443,496/294,495/294,495/294],
 [1916/1440,1916/1440,1916/1440,1916/1440,2048/872]
];
const groupsFor=n=> n===9?[1,2,3,3]:n===8?[1,2,2,3]:n===5?[1,2,2]:n===4?[1,3]:n===3?[1,2]:[1,...Array(Math.floor((n-1)/2)).fill(2),...((n-1)%2?[1]:[])];
const galleries=[];
if(gallery){
 for(const [projectIndex,set] of [...gallery.querySelectorAll('.v46-gallery-set')].entries()){
  const figures=[...set.querySelectorAll('figure.v32-detail-photo')];if(!figures.length)continue;
  const grid=document.createElement('div');grid.className='v63-image-grid';
  const rowGroups=groupsFor(figures.length);let cursor=0;const rows=[];
  rowGroups.forEach(groupCount=>{
   const row=document.createElement('div');row.className='v63-gallery-row';
   const items=figures.slice(cursor,cursor+groupCount);
   items.forEach((figure,j)=>{
    const img=figure.querySelector('img');
    figure.style.setProperty('--v68-delay',Math.min(cursor+j,8)*85+'ms');
    figure.dataset.v63Ratio=String(ratios[projectIndex]?.[cursor+j]||(img?.naturalWidth/img?.naturalHeight)||16/9);
    if(img){img.loading='eager';img.decoding='async'}
    row.appendChild(figure);
   });
   cursor+=groupCount;grid.appendChild(row);rows.push({row,items});
  });
  set.replaceChildren(grid);set.classList.add('v63-work-set');galleries.push({grid,rows});
 }
}
let requested=false;
function layout(){
 requested=false;
 for(const {grid,rows} of galleries){
  const width=grid.clientWidth,height=grid.clientHeight;
  if(width<20||height<20)continue;
  const gap=6;
  const ratio=el=>{const im=el.querySelector("img");return im?.naturalWidth&&im?.naturalHeight?im.naturalWidth/im.naturalHeight:parseFloat(el.dataset.v63Ratio)||1.78};
  const natural=rows.map(({items})=>{
   const sum=items.reduce((s,el)=>s+ratio(el),0);
   return {sum,h:(width-gap*(items.length-1))/sum};
  });
  const available=Math.max(1,height-gap*(rows.length-1));
  const inv=natural.reduce((s,x)=>s+1/x.sum,0);
  const correction=rows.reduce((s,x,i)=>s+gap*(x.items.length-1)/natural[i].sum,0);
  const commonWidth=Math.max(1,Math.min(width,(available+correction)/inv));
  grid.style.setProperty('--v63-actual-gap',gap+'px');
  rows.forEach(({row,items},i)=>{
   const rowWidth=commonWidth;
   const rowHeight=(rowWidth-gap*(items.length-1))/natural[i].sum;
   row.style.setProperty("--v65-row-width",rowWidth.toFixed(3)+"px");
   row.style.setProperty('--v63-row-height',rowHeight.toFixed(3)+'px');
   row.style.setProperty('--v63-row-gap',gap+'px');
   items.forEach(el=>el.style.setProperty('--v63-item-width',(rowHeight*ratio(el)).toFixed(3)+'px'));
  });
 }
}
function queueLayout(){if(!requested){requested=true;requestAnimationFrame(layout)}}
gallery?.querySelectorAll("img").forEach(im=>im.addEventListener("load",queueLayout,{once:true}));
queueLayout();addEventListener('resize',queueLayout,{passive:true});
if('ResizeObserver' in window&&gallery)new ResizeObserver(queueLayout).observe(gallery);
if(stage&&list&&cards.length){
 for(const [i,card] of cards.entries()){
  card.setAttribute('tabindex','0');card.setAttribute('role','button');
  const title=card.querySelector('.v16-card-title b')?.textContent.trim()||'作品';
  card.setAttribute('aria-label','查看'+title+'的全部静帧');
  function jump(){
   const top=stage.getBoundingClientRect().top+window.scrollY;
   const viewport=innerHeight;
   const browser=stage.querySelector('.v32-work-browser');
   const stickyTop=parseFloat(getComputedStyle(browser).top)||56;
   const travel=Math.max(1,stage.offsetHeight-browser.offsetHeight);
   const progress=(i+.5)/cards.length;
   window.scrollTo({top:top+progress*travel-stickyTop,
    behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
  card.addEventListener('click',jump);
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();jump()}});
 }
}
})();
