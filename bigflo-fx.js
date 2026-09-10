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

/* ══════════ 브랜드 필름 — 은색 별 궤도 + 재생 제어 ══════════ */
(function(){
'use strict';
function boot(){
  var cv=document.getElementById('film-stars'), stage=cv&&cv.closest('.film-sec');
  var v=document.getElementById('film'), pb=document.getElementById('film-play'), sb=document.getElementById('film-sound');

  /* 재생 / 사운드 */
  if(v&&pb){
    v.muted=true; v.loop=true;
    pb.addEventListener('click',function(){ v.play(); pb.classList.add('hide'); if(sb) sb.classList.add('on'); });
    v.addEventListener('pause',function(){ pb.classList.remove('hide'); });
    if(sb) sb.addEventListener('click',function(e){
      e.stopPropagation(); v.muted=!v.muted; sb.textContent=v.muted?'MUTED':'SOUND ON';
    });
    /* 화면에 들어오면 무음 자동재생 (브랜드 영상답게) */
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(en){
        en.forEach(function(x){
          if(x.isIntersecting){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); pb.classList.add('hide'); if(sb) sb.classList.add('on'); }
          else { v.pause(); }
        });
      },{threshold:.4}).observe(v);
    }
  }

  if(!cv||!stage) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var ctx=cv.getContext('2d'), W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2);
  var stars=[], t=0, mx=0, my=0, raf=0, visible=true;

  function make(){
    var n = window.innerWidth<700 ? 60 : 140;
    stars=[];
    for(var i=0;i<n;i++){
      var edge = i%3!==0;                       /* 2/3 은 프레임 바깥 궤도 */
      stars.push({
        a: Math.random()*Math.PI*2,             /* 궤도상의 각도 */
        rx: (edge?0.62:0.30)+Math.random()*0.38,/* 타원 반지름 비율 */
        ry: (edge?0.68:0.34)+Math.random()*0.34,
        sp: (Math.random()*0.5+0.18)*(Math.random()<0.5?-1:1)*0.0016,
        r: Math.random()*1.8+0.5,
        tw: Math.random()*Math.PI*2,            /* 반짝임 위상 */
        tws: Math.random()*0.03+0.012,
        d: Math.random()*0.5+0.5                /* 깊이(패럴랙스) */
      });
    }
  }
  function size(){
    var b=cv.getBoundingClientRect();
    W=b.width; H=b.height;
    cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    var cx=W/2, cy=H/2;
    for(var i=0;i<stars.length;i++){
      var s=stars[i];
      s.a+=s.sp; s.tw+=s.tws;
      var x=cx+Math.cos(s.a)*W*s.rx*0.5 + mx*18*s.d;
      var y=cy+Math.sin(s.a)*H*s.ry*0.5 + my*18*s.d;
      var al=(0.34+0.66*(0.5+0.5*Math.sin(s.tw)))*s.d;
      var r=s.r*(0.85+0.35*Math.sin(s.tw));
      var g=ctx.createRadialGradient(x,y,0,x,y,r*4.5);
      g.addColorStop(0,'rgba(238,243,250,'+al+')');
      g.addColorStop(0.35,'rgba(206,216,228,'+(al*0.45)+')');
      g.addColorStop(1,'rgba(206,216,228,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r*4.5,0,6.283); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,'+al+')'; ctx.beginPath(); ctx.arc(x,y,r*0.55,0,6.283); ctx.fill();
    }
    raf=requestAnimationFrame(draw);
  }
  function start(){ if(!raf){ raf=requestAnimationFrame(draw); } }
  function stop(){ if(raf){ cancelAnimationFrame(raf); raf=0; } }

  size(); make(); start();
  window.addEventListener('resize',function(){ size(); make(); },{passive:true});
  stage.addEventListener('pointermove',function(e){
    var b=stage.getBoundingClientRect();
    mx=(e.clientX-b.left)/b.width-0.5; my=(e.clientY-b.top)/b.height-0.5;
  });
  stage.addEventListener('pointerleave',function(){ mx=0; my=0; });
  /* 화면 밖이면 멈춰서 배터리 아끼기 */
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(en){
      en.forEach(function(x){ x.isIntersecting?start():stop(); });
    },{threshold:0}).observe(stage);
  }
  document.addEventListener('visibilitychange',function(){ document.hidden?stop():start(); });
}
if(document.readyState!=='loading') boot(); else document.addEventListener('DOMContentLoaded',boot);
})();
