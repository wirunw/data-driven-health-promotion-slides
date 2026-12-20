/* In-deck table of contents: lists every slide of this deck, grouped by its section label. */
(function(){
  function init(){
    var deck=document.getElementById('deck'),nav=document.querySelector('nav.nav');
    if(!deck||!nav)return;
    var slides=[].slice.call(deck.querySelectorAll('.s'));if(!slides.length)return;
    var clean=function(t){return String(t||'').replace(/\s+/g,' ').trim()};
    var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    var items=slides.map(function(s,i){var h=s.querySelector('h2,h1'),k=s.querySelector('[data-k]');
      var t=clean(h?h.textContent:'')||s.getAttribute('aria-label')||('สไลด์ '+(i+1));
      var g=k?clean(k.getAttribute('data-k')).replace(/\s*·\s*[\d.]+\s*นาที$/,'').replace(/\s*·\s*ก่อนเริ่ม$/,'').replace(/\s*\d+\/\d+$/,''):(s.classList.contains('cover')?(i===0?'เปิด':'ปิด'):'');
      return {t:t,g:g,lab:s.classList.contains('lab'),cover:s.classList.contains('cover'),extra:/สำรอง/.test(g)}});
    var css=document.createElement('style');css.textContent=
      '.tocbtn{font:inherit;font-size:13.5px;color:#eee;background:transparent;border:1px solid rgba(255,255,255,.35);border-radius:8px;padding:5px 11px;cursor:pointer;white-space:nowrap}'+
      '.tocbtn:hover{background:rgba(255,255,255,.1)}'+
      '#tocpane{position:fixed;inset:0;z-index:9000;display:none}#tocpane.on{display:block}'+
      '#tocpane .bk{position:absolute;inset:0;background:rgba(0,0,0,.45)}'+
      '#tocpane .pn{position:absolute;left:0;top:0;bottom:0;width:min(400px,90vw);background:#FDF8EE;color:#2C2C2C;display:flex;flex-direction:column;box-shadow:4px 0 24px rgba(0,0,0,.35);font-family:"Sarabun","Noto Sans Thai",Tahoma,sans-serif}'+
      '#tocpane .hd{background:#C8102E;color:#fff;padding:14px 16px;border-bottom:4px solid #F4CD00;display:flex;align-items:flex-start;gap:10px}'+
      '#tocpane .hd b{display:block;font-size:17px;line-height:1.3}#tocpane .hd span{font-size:12.5px;opacity:.9}'+
      '#tocpane .hd button{margin-left:auto;white-space:nowrap;flex:none;background:rgba(0,0,0,.2);color:#fff;border:1px solid rgba(255,255,255,.6);border-radius:8px;font:inherit;font-size:13px;padding:4px 10px;cursor:pointer}'+
      '#tocpane .home{display:block;padding:9px 16px;font-size:13.5px;color:#1D2D5F;text-decoration:none;border-bottom:1px solid #E2DFD8;background:#fff}'+
      '#tocpane .home:hover{background:#F1EFEA}'+
      '#tocpane ol{list-style:none;margin:0;padding:6px 0 20px;overflow:auto;flex:1}'+
      '#tocpane .g{font-size:11.5px;font-weight:800;color:#8B0000;letter-spacing:.03em;padding:12px 16px 4px;text-transform:uppercase}'+
      '#tocpane .g.x{color:#9E9E9E}'+
      '#tocpane li button{display:flex;gap:10px;width:100%;text-align:left;background:none;border:0;border-left:4px solid transparent;padding:7px 14px 7px 12px;font:inherit;font-size:14px;line-height:1.4;color:inherit;cursor:pointer}'+
      '#tocpane li button:hover{background:#F1EFEA}'+
      '#tocpane li button.cur{background:#FBE9EC;border-left-color:#C8102E;font-weight:700}'+
      '#tocpane li button.x{color:#777}'+
      '#tocpane .no{flex:0 0 24px;color:#9E9E9E;font-size:12.5px;padding-top:1px;text-align:right}'+
      '@media (max-width:600px){.tocbtn .tx{display:none}nav.nav{gap:6px!important;padding:0 6px!important}nav.nav button{white-space:nowrap;padding-left:8px!important;padding-right:8px!important;font-size:12.5px!important}}'+
      '#tocpane .lb{display:inline-block;margin-left:6px;font-size:11px;font-weight:700;background:#006838;color:#fff;border-radius:999px;padding:0 7px;vertical-align:1px}';
    document.head.appendChild(css);
    var title=document.title.split(' · ');
    var pane=document.createElement('div');pane.id='tocpane';pane.setAttribute('role','dialog');pane.setAttribute('aria-modal','true');pane.setAttribute('aria-label','สารบัญของหัวข้อนี้');
    var html='',last=null;
    items.forEach(function(it,i){if(it.g!==last){html+='<li class="g'+(it.extra?' x':'')+'">'+esc(it.g||'')+'</li>';last=it.g}
      html+='<li><button type="button" data-i="'+i+'" class="'+(it.extra?'x':'')+'"><span class="no">'+(i+1)+'</span><span>'+esc(it.t)+(it.lab?'<span class="lb">ลองทำ</span>':'')+'</span></button></li>'});
    pane.innerHTML='<div class="bk"></div><div class="pn"><div class="hd"><div><span>สารบัญ · '+slides.length+' หน้า</span><b>'+esc(title[0])+(title[1]?' · '+esc(title[1]):'')+'</b></div><button type="button" class="cl" aria-label="ปิดสารบัญ">ปิด ✕</button></div>'+
      '<a class="home" href="../">⌂ กลับหน้าแรก (สไลด์ทุกหัวข้อ)</a><ol>'+html+'</ol></div>';
    document.body.appendChild(pane);
    var btn=document.createElement('button');btn.type='button';btn.className='tocbtn';btn.innerHTML='☰<span class="tx"> สารบัญ</span>';btn.setAttribute('aria-label','เปิดสารบัญของหัวข้อนี้');
    nav.insertBefore(btn,nav.firstChild);
    var cur=0,list=pane.querySelector('ol');
    function mark(){[].forEach.call(list.querySelectorAll('button[data-i]'),function(b){b.classList.toggle('cur',+b.dataset.i===cur)})}
    function open(){mark();pane.classList.add('on');var c=list.querySelector('.cur');if(c)c.scrollIntoView({block:'center'});pane.querySelector('.cl').focus()}
    function close(){pane.classList.remove('on');btn.focus()}
    btn.addEventListener('click',open);
    pane.querySelector('.bk').addEventListener('click',close);pane.querySelector('.cl').addEventListener('click',close);
    list.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;var i=+b.dataset.i;close();slides[i].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})});
    document.addEventListener('keydown',function(e){if(pane.classList.contains('on')){if(e.key==='Escape'){e.preventDefault();close()}e.stopPropagation()}
      else if((e.key==='t'||e.key==='T')&&!(e.target.closest&&e.target.closest('input,textarea'))){open()}},true);
    try{var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting&&en.intersectionRatio>.6){cur=slides.indexOf(en.target)}})},{root:deck,threshold:[.6]});slides.forEach(function(s){io.observe(s)})}catch(x){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
