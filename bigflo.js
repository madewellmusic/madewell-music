/* BIGFLO — 렌더러. 메뉴 라벨은 MADEWELL 사이트와 동일하게 영문 고정. */
(function(){
'use strict';
const IMG='images/bigflo/';
const T={
 ko:{listen:'LISTEN',tl:'TRACKLIST',none:'트랙리스트는 발매 후 공개',soon:'COMING SOON',
     ticket:'TICKET',tsoon:'TICKET INFO SOON',view:'VIEW PROFILE',mw:'MADEWELL'},
 en:{listen:'LISTEN',tl:'TRACKLIST',none:'Tracklist revealed on release',soon:'COMING SOON',
     ticket:'TICKET',tsoon:'TICKET INFO SOON',view:'VIEW PROFILE',mw:'MADEWELL'},
 ja:{listen:'LISTEN',tl:'TRACKLIST',none:'トラックリストは発売後に公開',soon:'COMING SOON',
     ticket:'TICKET',tsoon:'TICKET INFO SOON',view:'VIEW PROFILE',mw:'MADEWELL'}
};
let L='ko'; try{L=localStorage.getItem('mw-lang')||'ko';}catch(e){} if(!T[L])L='ko';
const t=k=>(T[L]||T.ko)[k];
const pick=o=>!o?'':(typeof o==='string'?o:(o[L]||o.ko||''));

function albumURL(a,p,key){
  if(p.k==='melon' && a.melon) return 'https://www.melon.com/album/detail.htm?albumId='+a.melon;
  if(a[p.k]) return a[p.k];
  var artist = (BF.artistOf&&BF.artistOf[key]) || 'BIGFLO';
  if(a.wea) artist = 'WE:A 위아';
  return p.s + encodeURIComponent(artist+' '+a.t);
}
function listen(a,key){
  return '<div class="listen-row"><div class="listen-k">Listen on</div><div class="listen-btns">'+
    BF.platforms.map(function(p){
      return '<a class="sv" href="'+albumURL(a,p,key)+'" target="_blank" rel="noopener">'+p.name+'</a>';
    }).join('')+'</div></div>';
}
function discoHTML(a,i,key){
  let tag='';
  if(a.wea) tag='<span class="disco-tag">as WE:A</span>';
  else if(a.jp) tag='<span class="disco-tag">Japan</span>';
  else if(a.soon) tag='<span class="disco-tag">'+t('soon')+'</span>';
  return '<div class="disco-card" data-set="'+key+'" data-i="'+i+'">'+
   '<div class="disco-cover" style="background-image:url(\''+IMG+a.img+'\')">'+tag+
     '<div class="disco-hint">'+t('tl')+' &middot; LISTEN</div></div>'+
   '<div class="disco-meta"><div class="disco-meta-no">'+a.no+'</div>'+
     '<div class="disco-meta-t">'+a.t+'</div>'+(a.ko?'<div class="disco-meta-ko">'+a.ko+'</div>':'')+
     '<div class="disco-meta-d">'+a.d+'</div>'+
     '</div></div>';
}
function renderDisco(id,key){
  const el=document.getElementById(id); if(!el) return;
  el.innerHTML=BF[key].map((a,i)=>discoHTML(a,i,key)).join('');
  el.querySelectorAll('.disco-card').forEach(c=>c.addEventListener('click',()=>openLB(c.dataset.set,+c.dataset.i)));
}
function renderMembers(id){
  const el=document.getElementById(id); if(!el) return;
  el.innerHTML=BF.members.map(m=>'<a class="member-card" data-c="'+m.id+'" href="'+m.href+'">'+
   '<div class="member-cover" style="background-image:url(\''+IMG+m.img+'\')"></div>'+
   '<div class="member-body"><div class="member-name">'+m.en+'</div>'+
   '<div class="member-ko">'+m.ko+'</div>'+
   '<div class="member-role">'+pick(m.pos)+'</div></div></a>').join('');
}
var tlKey='group';
function tlHTML(a){
  var rows=(a.tr||[]).map(function(r){
    var b = r[2]==='T' ? '<div class="track-badge">Title</div>'
          : r[2]==='I' ? '<div class="track-badge inst">Inst.</div>'
          : r[2]==='H' ? '<div class="track-badge">Hot</div>' : '';
    return '<div class="track-item"><div class="track-num">'+r[0]+'</div>'+
           '<div class="track-info"><div class="track-name">'+r[1]+'</div></div>'+b+'</div>';
  }).join('');
  return '<div class="tracklist-header">'+
      '<div class="tracklist-album">'+a.t+'</div>'+
      '<div class="tracklist-meta">'+a.no+' &nbsp;·&nbsp; '+a.d+' &nbsp;·&nbsp; '+(a.tr?a.tr.length:0)+' tracks</div>'+
    '</div>'+
    '<div class="track-list">'+rows+'</div>'+
    listen(a, tlKey)+
    '<button class="tl-close" onclick="tlClose()">CLOSE &times;</button>';
}
var tlCur=null;
function openLB(key,i){
  var a=BF[key][i], p=document.getElementById('tlpanel'); if(!a||!p) return;
  tlKey=key;
  var id=key+i;
  if(tlCur===id){ tlClose(); return; }
  tlCur=id; p.innerHTML=tlHTML(a); p.classList.add('open');
  document.querySelectorAll('.disco-card').forEach(function(c){
    c.classList.toggle('sel', c.dataset.set===key && +c.dataset.i===i); });
  var y=p.getBoundingClientRect().top+window.scrollY-90;
  window.scrollTo({top:y,behavior:'smooth'});
}
function tlClose(){
  var p=document.getElementById('tlpanel'); if(!p) return;
  p.classList.remove('open'); p.innerHTML=''; tlCur=null;
  document.querySelectorAll('.disco-card.sel').forEach(function(c){c.classList.remove('sel');});
}
function closeLB(){var e=document.getElementById('lb'); if(e){e.classList.remove('on');document.body.style.overflow='';}}
function renderLive(){
  const c=BF.concert;
  ['live-btn','live-btn2'].forEach(function(id){
    const el=document.getElementById(id); if(!el) return;
    el.outerHTML=c.ticket
     ?'<a id="'+id+'" class="btn-primary" href="'+c.ticket+'" target="_blank" rel="noopener">'+t('ticket')+' →</a>'
     :'<span id="'+id+'" class="btn-secondary" style="cursor:default">'+t('tsoon')+'</span>';
  });
}
function setLang(l){
  if(!T[l]) return; L=l;
  try{localStorage.setItem('mw-lang',l);}catch(e){}
  document.querySelectorAll('.lang-bar button').forEach(b=>{
    const v=b.textContent.trim().toLowerCase(); b.classList.toggle('on',(v==='jp'?'ja':v)===l);});
  document.querySelectorAll('[data-lang]').forEach(e=>{e.hidden=(e.dataset.lang!==l);});
  if(window.BF_PAGE) window.BF_PAGE();
}
/* ── 공연 팝업 ── */
function popClose(){var p=document.getElementById('pop');if(p){p.classList.add('out');setTimeout(function(){p.classList.remove('on','out');},380);}}
function popSkip(){try{localStorage.setItem('bf-pop-skip',String(Date.now()));}catch(e){}popClose();}
function popInit(){
  var p=document.getElementById('pop'); if(!p) return;
  var skip=0; try{skip=+(localStorage.getItem('bf-pop-skip')||0);}catch(e){}
  if(Date.now()-skip < 864e5) return;              /* 하루 동안 안 뜸 */
  var c=BF.concert, btn=document.getElementById('pop-btn');
  if(btn) btn.outerHTML = c.ticket
    ? '<a id="pop-btn" class="btn-primary" href="'+c.ticket+'" target="_blank" rel="noopener">'+t('ticket')+' \u2192</a>'
    : '<span id="pop-btn" class="btn-secondary" style="cursor:default">'+t('tsoon')+'</span>';
  function show(){ if(p.classList.contains('on'))return; p.classList.add('on'); }
  var hero=document.querySelector('.hero');
  if(hero && 'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){
      en.forEach(function(x){ if(!x.isIntersecting){ show(); io.disconnect(); } });
    },{threshold:0});
    setTimeout(function(){ io.observe(hero); }, 1200);      /* 최초 진입 직후엔 감시 안 함 */
    setTimeout(show, 25000);                                /* 스크롤 안 해도 결국 한 번은 */
  } else { setTimeout(show, 4000); }
  p.addEventListener('click',function(e){ if(e.target===p) popClose(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') popClose(); });
}
window.popClose=popClose; window.popSkip=popSkip;

function renderNotices(id){
  var el=document.getElementById(id); if(!el||!BF.notices) return;
  el.innerHTML=BF.notices.map(function(n,i){
    var rows=(n.rows||[]).map(function(r){
      return '<div class="nt-row"><span>'+r[0]+'</span><strong>'+r[1]+'</strong></div>';}).join('');
    var cta = n.cta ? '<a class="btn-primary" href="'+n.cta.url+'" target="_blank" rel="noopener">'+pick(n.cta.label)+' &rarr;</a>' : '';
    var poster = n.poster ? '<a class="nt-poster" href="'+IMG+n.poster+'" target="_blank" rel="noopener"><img src="'+IMG+n.poster+'" alt=""/></a>' : '';
    return '<article class="nt'+(n.gold?' notice-live':'')+(i===0?' open':'')+'" data-i="'+i+'">'+
      '<button class="nt-head" onclick="ntToggle('+i+')">'+
        '<span class="nt-cat">'+n.cat+'</span>'+
        '<span class="nt-title">'+pick(n.title)+'</span>'+
        '<span class="nt-date">'+n.date+'</span>'+
        '<span class="nt-arrow">+</span>'+
      '</button>'+
      '<div class="nt-body"><div class="nt-inner">'+poster+
        '<div class="nt-txt"><p>'+pick(n.body)+'</p>'+(rows?'<div class="nt-rows">'+rows+'</div>':'')+cta+'</div>'+
      '</div></div></article>';
  }).join('');
}
function ntToggle(i){
  var a=document.querySelector('.nt[data-i="'+i+'"]'); if(!a) return;
  a.classList.toggle('open');
}
window.ntToggle=ntToggle;

window.BF_UI={renderDisco,renderMembers,renderLive,renderNotices,t,pick,get lang(){return L;}};
window.setLang=setLang; window.lbClose=closeLB; window.tlClose=tlClose;
document.addEventListener('DOMContentLoaded',function(){
  const lb=document.getElementById('lb');
  if(lb) lb.addEventListener('click',e=>{if(e.target===lb)closeLB();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLB();});
  setLang(L);
  popInit();
});
})();
