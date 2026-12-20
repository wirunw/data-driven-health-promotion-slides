/* Download fallback outside claude.ai: claude.use("downloads") saves via a normal browser download. */
(function(){if(window.claude&&typeof window.claude.use==='function')return;
  function save(o){var d=o.data,b=d instanceof Blob?d:new Blob([d],{type:typeof d==='string'?'text/plain;charset=utf-8':'application/octet-stream'});
    var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=o.filename||'download';document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);return Promise.resolve()}
  window.claude={use:function(n){return Promise.resolve(n==='downloads'?{save:save}:null)}};})();
