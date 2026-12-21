/* Presenter controls shared by every deck:
   - left-click anywhere on a slide = next slide, Shift+click = previous
     (clicks on buttons, links, copyable prompts, or while text is selected are left alone)
   - clicker "blank screen" button (B or .) toggles a black screen
   - clicker "start show" button (F5 / Shift+F5) toggles full screen instead of reloading */
(function(){
  function key(k){window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}))}
  var SKIP='a,button,input,textarea,select,label,summary,details,[contenteditable],[role=button],nav,.nav,.cp,.tocbtn,#tocpane,.prompt,.pbox,.code,pre,code,.copy,.noclick';
  function init(){
    var deck=document.getElementById('deck');if(!deck)return;
    var css=document.createElement('style');
    css.textContent='#deck .s{cursor:pointer}#deck .s :is(a,button,pre,code,.prompt,.pbox,.code,.cp){cursor:auto}#deck .s :is(a,button,.cp){cursor:pointer}'+
      '#blackout{position:fixed;inset:0;background:#000;z-index:2147483000;display:none;cursor:none}#blackout.on{display:block}';
    document.head.appendChild(css);
    var bo=document.createElement('div');bo.id='blackout';bo.title='กด B หรือคลิกเพื่อกลับ';document.body.appendChild(bo);
    bo.addEventListener('click',function(){bo.classList.remove('on')});
    deck.addEventListener('mousedown',function(e){if(e.shiftKey&&e.target.closest('.s')&&!e.target.closest(SKIP))e.preventDefault()});
    deck.addEventListener('click',function(e){
      if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey)return;
      if(!e.target.closest('.s'))return;
      if(e.target.closest(SKIP))return;
      var pane=document.getElementById('tocpane');if(pane&&pane.classList.contains('on'))return;
      if(e.shiftKey){try{window.getSelection().removeAllRanges()}catch(_){}}
      else{var sel=window.getSelection&&String(window.getSelection());if(sel&&sel.trim())return;}
      key(e.shiftKey?'ArrowLeft':'ArrowRight');
    });
    window.addEventListener('keydown',function(e){
      var t=e.target;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;
      if(e.key==='b'||e.key==='B'||e.key==='.'){e.preventDefault();bo.classList.toggle('on');return}
      if(bo.classList.contains('on')&&(e.key==='Escape')){bo.classList.remove('on');return}
      if(e.key==='F5'){e.preventDefault();var fs=document.getElementById('fs');if(fs)fs.click();return}
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
