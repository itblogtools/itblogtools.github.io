/* 결과를 사진으로 저장: 화면에 보이는 입력값과 결과를 그대로 그림으로 옮깁니다. 밖으로 보내지 않습니다.
   개인정보를 적는 도구에는 이 파일을 넣지 않습니다. */
(function(){
  'use strict';
  var ONLY={'mbti-tool':'#resultArea','mindcolor-tool':'#resultArea','menu-tool':'#resultBox,#altList','team-tool':'#teamResultBox,#pickResultBox'};
  var NEED={'pc-game-check':'#result','team-tool':'#teamResultBox,#pickResultBox','menu-tool':'#altList','move-schedule':'#sList','resign-schedule':'#sList','funeral-schedule':'#sList'};
  var page=(location.pathname.split('/').pop()||'').replace('.html','');
  var wrap=document.querySelector('.wrap');if(!wrap)return;
  var st=document.createElement('style');
  st.textContent='.svbar{display:flex;flex-direction:column;gap:6px}.svbtn{width:100%;min-height:48px;padding:12px 16px;border:1px solid #2747e8!important;border-radius:11px;background:#fff!important;color:#2747e8!important;font:inherit;font-size:16px;font-weight:800;cursor:pointer}.svmsg{margin:0;font-size:14px;font-weight:700;color:#8f1d30}.svmsg:empty{display:none}'+
  '.svback{position:fixed;inset:0;z-index:9999;background:rgba(12,20,40,.72);display:flex;align-items:center;justify-content:center;padding:14px}.svbox{background:#fff;color:#14213d;border-radius:16px;width:min(100%,520px);max-height:100%;display:flex;flex-direction:column;gap:10px;padding:16px;box-sizing:border-box}.svbox p{margin:0;font-size:15px;line-height:1.6;word-break:keep-all}.svimg{overflow:auto;border:1px solid #cfd8ea;border-radius:10px;min-height:120px;background:#f6f8fc;-webkit-overflow-scrolling:touch}.svimg img{display:block;width:100%;height:auto}.svrow{display:flex;gap:8px}.svrow button{flex:1;min-height:48px;border-radius:10px;border:1px solid #2747e8;background:#2747e8;color:#fff;font:inherit;font-size:16px;font-weight:800;cursor:pointer}.svrow button.w{background:#fff;color:#2747e8}'+
  '.svon .svhide{display:none!important}.svon table{min-width:0!important;width:100%!important}.svon th,.svon td{min-width:0!important;white-space:normal!important;word-break:keep-all!important;padding-left:6px!important;padding-right:6px!important}.svon .tblwrap,.svon .scroll,.svon .tablewrap{overflow:visible!important}@media print{.svbar{display:none!important}}';
  document.head.appendChild(st);

  function seen(e){return e&&e.getClientRects().length>0&&e.getBoundingClientRect().height>1;}
  function stop(e){return e.matches('article,.article,.infosection,.disclaimer,.minote,footer')||(!e.className&&e.tagName==='SECTION');}
  function skip(e){return e.matches('style,script,h1,nav,.titlebar,.desc,.meta,.jump,.baseline-note,.warnbanner,.svbar,.addbtn,a,p,ins,details,.addon');}
  function mainParts(){
    if(ONLY[page])return [].slice.call(document.querySelectorAll(ONLY[page]));
    var out=[],k=wrap.children;for(var i=0;i<k.length;i++){if(stop(k[i]))break;if(!skip(k[i]))out.push(k[i]);}return out;
  }

  // ---- 화면의 글자와 칸을 그림판에 옮기기 ----
  function draw(parts){
    document.documentElement.classList.add('svon');
    var hid=[];
    try{
      parts.forEach(function(p){[].forEach.call(p.querySelectorAll('button,.btn,.addbtn,[id^=retry],[id^=add][class*=btn],input[type=file],.svbar,a.cta,details:not([open])'),function(b){
        if(!b.matches('.addbtn,[id^=retry],[id^=add],input[type=file]')&&(b.closest('.tabs,.chips,.optwrap,.subtabs,.seg,[role=radiogroup],[role=tablist]')||/(^| )(chip|tab|active|on|sel|optbtn)( |$)/.test(b.className)||b.getAttribute('aria-pressed')==='true'))return;
        b.classList.add('svhide');hid.push(b);});});
      parts=parts.filter(seen);if(!parts.length)return null;
      var L=Infinity,R=0;parts.forEach(function(p){var r=p.getBoundingClientRect();L=Math.min(L,r.left);R=Math.max(R,r.right);
        [].forEach.call(p.querySelectorAll('table'),function(t){R=Math.max(R,t.getBoundingClientRect().right);});});
      var PAD=16,GAP=12,W=Math.ceil(R-L)+PAD*2,y=92,plan=parts.map(function(p){var r=p.getBoundingClientRect(),o={el:p,dy:y-r.top};y+=r.height+GAP;return o;}),H=Math.ceil(y+44);
      var S=Math.min(3,Math.max(2,window.devicePixelRatio||1),Math.sqrt(15e6/(W*H)),15000/H);
      var cv=document.createElement('canvas');cv.width=Math.round(W*S);cv.height=Math.round(H*S);
      var g=cv.getContext('2d');g.scale(S,S);g.fillStyle='#f6f8fc';g.fillRect(0,0,W,H);
      var fam=getComputedStyle(document.body).fontFamily,d=new Date();
      g.textBaseline='alphabetic';g.fillStyle='#2747e8';g.font='800 14px '+fam;g.fillText('막막할땐',PAD,30);
      g.fillStyle='#14213d';var h=document.querySelector('h1').innerText.replace(/\s+/g,' ').trim(),fs=21;do{g.font='800 '+fs+'px '+fam;fs--;}while(g.measureText(h).width>W-PAD*2&&fs>11);g.fillText(h,PAD,57);
      g.fillStyle='#526079';g.font='500 12.5px '+fam;g.fillText('저장한 날 '+d.getFullYear()+'. '+(d.getMonth()+1)+'. '+d.getDate()+'.',PAD,78);
      plan.forEach(function(o){node(g,o.el,PAD-L,o.dy);});
      g.fillStyle='#526079';g.font='500 12px '+fam;g.fillText('itblogtools.github.io · 참고용 결과입니다',PAD,H-20);
      return cv;
    }finally{hid.forEach(function(b){b.classList.remove('svhide');});document.documentElement.classList.remove('svon');}
  }
  function clear(c){return !c||c==='transparent'||/rgba\(.*, ?0\)$/.test(c);}
  function path(g,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
  function font(g,c){g.font=(c.fontStyle==='italic'?'italic ':'')+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;if('letterSpacing' in g)g.letterSpacing=c.letterSpacing==='normal'?'0px':c.letterSpacing;g.fillStyle=c.color;}
  function base(g,top,h){var m=g.measureText('가'),a=m.fontBoundingBoxAscent||m.actualBoundingBoxAscent,b=m.fontBoundingBoxDescent||m.actualBoundingBoxDescent;return top+(h-a-b)/2+a;}
  function node(g,el,dx,dy){
    if(el.nodeType===3)return words(g,el,dx,dy);
    if(el.nodeType!==1||/^(STYLE|SCRIPT|OPTION|DATALIST)$/.test(el.tagName))return;
    var c=getComputedStyle(el);if(c.display==='none'||c.visibility==='hidden'||+c.opacity===0)return;
    var r=el.getBoundingClientRect(),x=r.left+dx,y=r.top+dy,w=r.width,h=r.height,rad=parseFloat(c.borderTopLeftRadius)||0;
    if(/%$/.test(c.borderTopLeftRadius))rad=Math.min(w,h)*rad/100;
    g.save();if(+c.opacity<1)g.globalAlpha*=+c.opacity;
    if(c.display!=='inline'&&c.display!=='contents'&&w&&h){
      var bg=clear(c.backgroundColor)?null:c.backgroundColor,m=c.backgroundImage.match(/rgba?\([^)]+\)/g);
      if(/gradient/.test(c.backgroundImage)&&m){bg=g.createLinearGradient(x,y,x,y+h);m.forEach(function(k,i){bg.addColorStop(m.length>1?i/(m.length-1):0,k);});}
      if(bg){path(g,x,y,w,h,rad);g.fillStyle=bg;g.fill();}
      var T=parseFloat(c.borderTopWidth),B=parseFloat(c.borderBottomWidth),l=parseFloat(c.borderLeftWidth),q=parseFloat(c.borderRightWidth),no=function(s){return s==='none'||s==='hidden';};
      if(no(c.borderTopStyle))T=0;if(no(c.borderBottomStyle))B=0;if(no(c.borderLeftStyle))l=0;if(no(c.borderRightStyle))q=0;
      if(T&&T===B&&T===l&&T===q&&c.borderTopColor===c.borderLeftColor){if(!clear(c.borderTopColor)){path(g,x+T/2,y+T/2,w-T,h-T,rad);g.lineWidth=T;g.strokeStyle=c.borderTopColor;g.stroke();}}
      else{[[T,c.borderTopColor,x,y,w,T],[B,c.borderBottomColor,x,y+h-B,w,B],[l,c.borderLeftColor,x,y,l,h],[q,c.borderRightColor,x+w-q,y,q,h]].forEach(function(s){if(s[0]&&!clear(s[1])){g.fillStyle=s[1];g.fillRect(s[2],s[3],s[4],s[5]);}});}
    }else if(c.display==='inline'&&!clear(c.backgroundColor)){g.fillStyle=c.backgroundColor;[].forEach.call(el.getClientRects(),function(k){g.fillRect(k.left+dx,k.top+dy,k.width,k.height);});}
    if(/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)){field(g,el,c,x,y,w,h);g.restore();return;}
    if(/^(IMG|CANVAS)$/.test(el.tagName)){try{if(w&&h)g.drawImage(el,x,y,w,h);}catch(e){}g.restore();return;}
    if(el.tagName==='LI'&&c.listStyleType!=='none'&&c.display==='list-item'){font(g,c);var t=el.parentNode.tagName==='OL'?([].indexOf.call(el.parentNode.children,el)+1)+'.':'•',f=parseFloat(c.fontSize),lh=parseFloat(c.lineHeight)||f*1.5;g.fillText(t,x-g.measureText(t).width-5,base(g,y+(parseFloat(c.paddingTop)||0),lh));}
    if(c.overflowX!=='visible'&&w&&h){path(g,x,y,w,h,rad);g.clip();}
    for(var i=0;i<el.childNodes.length;i++)node(g,el.childNodes[i],dx,dy);
    g.restore();
  }
  function words(g,t,dx,dy){
    var s=t.nodeValue;if(!s.trim())return;var c=getComputedStyle(t.parentNode),r=document.createRange(),line='',a=null,i=0;
    font(g,c);
    function out(){if(a&&line.trim())g.fillText(line.replace(/[\n\t]/g,' '),a.left+dx,base(g,a.top+dy,a.height));line='';a=null;}
    while(i<s.length){var n=s.codePointAt(i)>65535?2:1;while(i+n<s.length&&/[\u200d\ufe0f]/.test(s[i+n]))n+=s[i+n]==='\u200d'?1+(s.codePointAt(i+n+1)>65535?2:1):1;
      r.setStart(t,i);r.setEnd(t,Math.min(s.length,i+n));var q=r.getClientRects(),k=q[q.length-1];
      if(k&&k.width>0){if(a&&Math.abs(k.top-a.top)>3)out();if(!a){if(!/\s/.test(s[i])){a=k;line=s.substr(i,n);}}else line+=s.substr(i,n);}
      i+=n;}
    out();
  }
  function field(g,el,c,x,y,w,h){
    var t=el.type;if(/^(password|file|hidden)$/.test(t)||w<4)return;
    if(t==='checkbox'||t==='radio'){if(+c.opacity===0)return;path(g,x+1,y+1,w-2,h-2,t==='radio'?w:4);g.fillStyle=el.checked?'#2747e8':'#fff';g.fill();g.lineWidth=1.5;g.strokeStyle=el.checked?'#2747e8':'#8a94a8';g.stroke();
      if(el.checked){g.beginPath();g.strokeStyle='#fff';g.lineWidth=2.2;g.moveTo(x+w*.27,y+h*.52);g.lineTo(x+w*.44,y+h*.69);g.lineTo(x+w*.74,y+h*.34);g.stroke();}return;}
    if(t==='range'){var p=(el.value-(el.min||0))/((el.max||100)-(el.min||0));g.fillStyle='#d3dbea';g.fillRect(x,y+h/2-2,w,4);g.fillStyle='#2747e8';g.fillRect(x,y+h/2-2,w*p,4);g.beginPath();g.arc(x+8+(w-16)*p,y+h/2,8,0,7);g.fill();return;}
    var v=el.tagName==='SELECT'?(el.selectedOptions[0]||{}).textContent||'':el.value;if(!v)return;v=v.trim();
    if(t==='date')v=v.replace(/^(\d+)-0?(\d+)-0?(\d+)$/,'$1. $2. $3.');if(t==='number'&&el.hasAttribute('data-amt')&&isFinite(v))v=(+v).toLocaleString('ko-KR');
    font(g,c);var pl=parseFloat(c.paddingLeft)||8,pr=parseFloat(c.paddingRight)||8;g.save();g.beginPath();g.rect(x+2,y,w-4,h);g.clip();
    if(el.tagName==='TEXTAREA'){var lh=parseFloat(c.lineHeight)||parseFloat(c.fontSize)*1.5,Y=y+(parseFloat(c.paddingTop)||8);v.split('\n').forEach(function(a){g.fillText(a,x+pl,base(g,Y,lh));Y+=lh;});}
    else{var X=c.textAlign==='right'||c.textAlign==='end'?x+w-pr-g.measureText(v).width:c.textAlign==='center'?x+(w-g.measureText(v).width)/2:x+pl;g.fillText(v,X,base(g,y,h));}
    g.restore();
  }

  // ---- 미리 보고 저장하기 ----
  function preview(cv,from){
    var b=null;try{var q=atob(cv.toDataURL('image/png').split(',')[1]),n=q.length,a8=new Uint8Array(n);while(n--)a8[n]=q.charCodeAt(n);b=new Blob([a8],{type:'image/png'});}catch(e){}
      if(!b||!b.size){from.nextSibling.textContent='사진을 만들지 못했습니다. 화면 캡처로 저장해 주세요.';return;}
      var d=new Date(),z=function(n){return('0'+n).slice(-2);},name=document.querySelector('h1').innerText.replace(/[\\\/:*?"<>|]/g,' ').replace(/\s+/g,'')+'-'+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'.png',u=URL.createObjectURL(b),file=null;
      try{file=new File([b],name,{type:'image/png'});}catch(e){}
      var touch=matchMedia('(pointer:coarse)').matches,can=touch&&file&&navigator.canShare&&navigator.canShare({files:[file]});
      var k=document.createElement('div');k.className='svback';
      k.innerHTML='<div class="svbox" role="dialog" aria-modal="true" aria-label="결과 사진 미리 보기"><p><b>결과 사진이 만들어졌습니다.</b><br>'+(touch?'저장이 안 되면 사진을 길게 눌러 저장하세요.':'아래 버튼을 누르면 내려받기 폴더에 저장됩니다.')+'</p><div class="svimg" tabindex="0"><img alt="저장할 결과 사진"></div><div class="svrow"><button type="button" class="go">사진 저장</button><button type="button" class="w">닫기</button></div></div>';
      k.querySelector('img').src=u;
      function close(){k.remove();document.removeEventListener('keydown',key,true);URL.revokeObjectURL(u);from.focus();}
      function key(e){if(e.key==='Escape')close();else if(e.key==='Tab'){var f=[].slice.call(k.querySelectorAll('.svimg,button')),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();}}
      function down(){var a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();}
      k.querySelector('.go').onclick=function(){if(can)navigator.share({files:[file]}).catch(function(e){if(e&&e.name!=='AbortError')down();});else down();};
      k.querySelector('.w').onclick=close;k.onclick=function(e){if(e.target===k)close();};document.addEventListener('keydown',key,true);
      document.body.appendChild(k);k.querySelector('.go').focus();
  }
  function bar(parts,need){
    var b=document.createElement('div');b.className='svbar';b.innerHTML='<button type="button" class="svbtn">📷 결과를 사진으로 저장</button><p class="svmsg" role="status" aria-live="polite"></p>';
    b.firstChild.onclick=function(){var m=b.lastChild,me=this;m.textContent='';
      if(need&&![].some.call(document.querySelectorAll(need),function(e){return seen(e)&&e.textContent.trim();})){m.textContent='먼저 결과를 만든 뒤 눌러 주세요.';return;}
      var go=function(){var c=null;try{c=draw(parts());}catch(e){}if(!c){m.textContent='먼저 결과를 만든 뒤 눌러 주세요.';return;}preview(c,me);};
      if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);else go();};
    return b;
  }
  var P=mainParts(),last=P[P.length-1];
  if(last){var b0=bar(mainParts,NEED[page]||ONLY[page]);if(ONLY[page]&&P.length===1)last.appendChild(b0);else last.after(b0);}
  [].forEach.call(wrap.querySelectorAll('section.addon'),function(s){s.appendChild(bar(function(){return [s];}));});
})();
