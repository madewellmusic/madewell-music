/* BIGFLO — 인터랙션 FX (라이브러리 없음) */
(function(){
'use strict';
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const touch = window.matchMedia('(hover: none)').matches;

/* ── 1. 스크롤 등장 ── */
let revealed=false;
function reveal(){
  if(revealed) return; revealed=true;
  const els=document.querySelectorAll('.section, .about-wrap, .page-header, .live-wrap, .disco-card, .member-card');
  els.forEach(e=>e.classList.add('fx-in'));
  const io=new IntersectionObserver(en=>{
    en.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add('fx-on'); io.unobserve(x.target); } });
  },{threshold:.12, rootMargin:'0px 0px -8% 0px'});
  els.forEach((e,i)=>{ e.style.transitionDelay=(Math.min(i%6,5)*55)+'ms'; io.observe(e); });
  /* 안전장치: 3초 뒤에는 무조건 보이게 (IO 미발동·오류 대비) */
  setTimeout(()=>els.forEach(e=>e.classList.add("fx-on")), 1500);
}

/* ── 2. 히어로 패럴랙스 + 포인터 글로우 ── */
function hero(){
  const h=document.querySelector('.hero'); if(!h) return;
  const img=h.querySelector('.hero-img'), c=h.querySelector('.hero-content');
  const glow=document.createElement('div'); glow.className='hero-glow'; h.appendChild(glow);
  let ry=0;
  function onScroll(){
    const y=window.scrollY;
    if(y>window.innerHeight*1.2) return;
    if(img) img.style.transform='translate3d(0,'+(y*.22)+'px,0) scale('+(1+y*.00016)+')';
    if(c){ c.style.transform='translate3d(0,'+(y*.1)+'px,0)'; c.style.opacity=String(Math.max(0,1-y/(window.innerHeight*.8))); }
  }
  window.addEventListener('scroll',()=>{ if(!ry){ ry=requestAnimationFrame(()=>{onScroll();ry=0;}); }},{passive:true});
  if(!touch){
    h.addEventListener('pointermove',e=>{
      const r=h.getBoundingClientRect();
      glow.style.setProperty('--gx',((e.clientX-r.left)/r.width*100)+'%');
      glow.style.setProperty('--gy',((e.clientY-r.top)/r.height*100)+'%');
      glow.style.opacity='1';
    });
    h.addEventListener('pointerleave',()=>{glow.style.opacity='0';});
  }
}

/* ── 3. 3D 틸트 ── */
function tilt(sel,max){
  if(touch) return;
  document.querySelectorAll(sel).forEach(el=>{
    if(el.dataset.tilt) return; el.dataset.tilt='1';
    el.classList.add('fx-tilt');
    const gl=document.createElement('span'); gl.className='fx-glare'; el.appendChild(gl);
    let raf=0;
    el.addEventListener('pointermove',e=>{
      if(raf) return;
      raf=requestAnimationFrame(()=>{
        const r=el.getBoundingClientRect();
        const px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
        el.style.transform='perspective(900px) rotateX('+((.5-py)*max)+'deg) rotateY('+((px-.5)*max)+'deg) translateZ(14px)';
        gl.style.background='radial-gradient(circle at '+(px*100)+'% '+(py*100)+'%, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 55%)';
        gl.style.opacity='1'; raf=0;
      });
    });
    el.addEventListener('pointerleave',()=>{ el.style.transform=''; gl.style.opacity='0'; });
  });
}

function boot(){ reveal(); hero(); tilt('.member-card',7); tilt('.disco-card',6); tilt('.live-poster',5); }
function boot2(){ tilt('.member-card',7); tilt('.disco-card',6); tilt('.live-poster',5); }
if(document.readyState!=='loading') boot(); else document.addEventListener('DOMContentLoaded',boot);
/* 렌더 이후 생성되는 카드들도 잡는다 */
window.addEventListener('load',()=>setTimeout(boot2,120));
const mo=new MutationObserver(()=>{ tilt('.member-card',7); tilt('.disco-card',6); });
document.addEventListener('DOMContentLoaded',()=>mo.observe(document.body,{childList:true,subtree:true}));
})();
