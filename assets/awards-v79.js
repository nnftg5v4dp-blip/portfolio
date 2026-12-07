(()=>{'use strict';
const node=document.querySelector('#v77-award-data'),dialog=document.querySelector('#v77-award-dialog'),content=document.querySelector('#v77-award-dialog-content');
if(!node||!dialog||!content)return;
const records=new Map(JSON.parse(node.textContent).records.map(r=>[r.id,r]));
let active=null,opener=null;const english=()=>document.documentElement.lang.startsWith('en');
const el=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value)n.textContent=value;return n};
const imageFor=(m,en)=>m[en?'imageEn':'imageZh']||m.image;
function marks(){const en=english(),suffix=en?'En':'Zh';document.querySelectorAll('[data-v77-award]').forEach(button=>{const r=records.get(button.dataset.v77Award);if(!r)return;const m=r.media[0],img=button.querySelector('img'),label=[r['festival'+suffix],r['award'+suffix],r.date.slice(0,4)].filter(Boolean).join(' · ');button.setAttribute('aria-label',label);button.title=label;if(img){const src=imageFor(m,en);if(img.getAttribute('src')!==src)img.src=src;img.alt=label}})}
function render(){
 if(!active)return;const r=active,en=english(),suffix=en?'En':'Zh';content.replaceChildren();
 const head=el('header','v77-dialog-head');head.append(el('p','',r['project'+suffix]+' · '+r.date));
 const title=el('h2','',r['festival'+suffix]);title.id='v77-dialog-title';head.append(title);
 if(r['award'+suffix])head.append(el('div','v77-dialog-result',r['award'+suffix]));
 if(r['note'+suffix])head.append(el('p','v77-dialog-note',r['note'+suffix]));content.append(head);
 const m=r.media[0];if(m){const gallery=el('div','v77-dialog-media'),f=el('figure'),a=el('a','v78-image-preview'),img=el('img','v79-dialog-mark v78-'+m.display),src=imageFor(m,en);a.href=src;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',en?'Open full image':'打开完整图片');img.src=src;if(m.display==='scan-mask')img.style.setProperty('--v78-mask','url("../'+src+'")');img.alt=r['project'+suffix]+' · '+m['label'+suffix];img.width=m.width;img.height=m.height;a.append(img);f.append(a,el('figcaption','',m.origin==='typeset'?(en?'Typeset from the award record · Portfolio graphic':'依据获奖记录排版 · 作品集自制月桂'):(en?'Original festival laurel · Open full image':'原版电影节月桂 · 点击查看完整图片')));gallery.append(f);content.append(gallery)}
 const close=dialog.querySelector('.v77-dialog-close');close.textContent=en?'Close':'关闭';
}
function close(){if(dialog.open)dialog.close()}
document.addEventListener('click',event=>{const trigger=event.target.closest('[data-v77-award]');if(!trigger)return;const record=records.get(trigger.dataset.v77Award);if(!record)return;event.preventDefault();opener=trigger;active=record;render();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.documentElement.classList.add('v77-dialog-open')});
dialog.querySelector('.v77-dialog-close').addEventListener('click',close);
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const b=dialog.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)close()});
dialog.addEventListener('close',()=>{document.documentElement.classList.remove('v77-dialog-open');opener?.focus({preventScroll:true});active=null});
new MutationObserver(()=>{marks();if(dialog.open)render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});marks();
})();
