/* 막막할땐 공통 보조: 입력칸 이름 연결, 복사가 막힌 화면에서의 대체 복사 */
(function(){
  'use strict';
  // 1. 메신저 안 화면처럼 복사 권한이 막힌 곳에서도 복사되게 한다
  function oldCopy(t){
    var a=document.createElement('textarea'),f=document.activeElement,ok=false;
    a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);
    try{ok=document.execCommand('copy');}catch(e){}
    a.remove();if(f&&f.focus)try{f.focus({preventScroll:true});}catch(e){}
    if(ok)return Promise.resolve();
    window.prompt('자동 복사가 막혀 있습니다. 아래 글을 길게 눌러 복사하세요.',t);
    return new Promise(function(){});
  }
  var c=navigator.clipboard,real=c&&c.writeText?c.writeText.bind(c):null;
  function write(t){t=String(t);return real?real(t).catch(function(){return oldCopy(t);}):oldCopy(t);}
  try{if(c)c.writeText=write;else Object.defineProperty(navigator,'clipboard',{value:{writeText:write},configurable:true});}catch(e){}

  // 2. 화면을 읽어 주는 기능이 칸 이름을 말하고, 글자를 눌러도 칸이 선택되게 한다
  var n=0,busy=false;
  function txt(e){return e.textContent.replace(/\s+/g,' ').trim();}
  function named(e){return e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||e.title||(e.labels&&e.labels.length);}
  function link(l,e){if(!e.id)e.id='fld'+(++n);l.htmlFor=e.id;}
  function free(l){return l&&l.tagName==='LABEL'&&!l.htmlFor&&!l.control;}
  function run(){
    busy=false;
    var a=[].slice.call(document.querySelectorAll('label,input:not([type=hidden]),select,textarea')),last='';
    a.forEach(function(e,i){
      if(e.tagName==='LABEL'){last=txt(e);return;}
      if(named(e))return;
      var p=a[i-1],x=a[i+1],box=e.type==='checkbox'||e.type==='radio';
      if(box&&free(x)&&e.parentNode.contains(x))return link(x,e);
      if(free(p)&&!(box&&!e.parentNode.contains(p)))return link(p,e);
      var u=e.nextElementSibling,s=u&&u.className==='unit'?txt(u):'',h=e.tagName==='SELECT'?'단위 선택':(e.placeholder||s||'값');
      e.setAttribute('aria-label',e.placeholder?h:(last?last+' ':'')+h);
    });
  }
  function start(){run();new MutationObserver(function(){if(!busy){busy=true;setTimeout(run,60);}}).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
