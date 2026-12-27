/* 숫자 입력칸 위에 콤마와 한글 단위를 표시합니다. 사용법: <input type="number" data-amt="won|man|num"> */
(function(){
  var U=['','만','억','조'];
  function korean(n){
    var out=[],i=0;
    while(n>0&&i<4){var p=i===3?n:n%10000;if(p)out.unshift(p.toLocaleString('ko-KR')+U[i]);n=Math.floor(n/10000);i++;}
    var s=out.join(' ');return s+(/[만억조]$/.test(s)?' 원':'원');
  }
  function text(kind,raw){
    var v=parseFloat(raw);
    if(raw===''||!isFinite(v))return '';
    if(kind==='num')return Math.abs(v)>=1000?v.toLocaleString('ko-KR',{maximumFractionDigits:4}):'';
    if(kind==='man')v*=10000;
    if(v<0)return '0보다 큰 금액을 입력하세요';
    v=Math.round(v);
    if(v>=1e16)return v.toLocaleString('ko-KR')+'원';
    var c=v.toLocaleString('ko-KR')+'원';
    return v>=10000?korean(v)+' ('+c+')':c;
  }
  function refresh(){
    document.querySelectorAll('input[data-amt]').forEach(function(el){
      var h=el._amt;
      if(!h){
        h=el._amt=document.createElement('div');h.className='amt-hint';
        var at=el.closest('.inputrow')||el;at.parentNode.insertBefore(h,at);
      }
      var t=text(el.getAttribute('data-amt'),el.value);
      if(h.textContent!==t)h.textContent=t;
    });
  }
  var st=document.createElement('style');
  st.textContent='.amt-hint{min-height:1.5em;margin:0 0 4px;font-size:13px;line-height:1.5;font-weight:700;color:var(--blue,var(--accent,#2747e8));word-break:keep-all;overflow-wrap:anywhere}.fieldgrid,.fieldrow3{align-items:end}';
  document.head.appendChild(st);
  ['input','change','click'].forEach(function(e){document.addEventListener(e,function(){setTimeout(refresh,0);});});
  refresh();
})();
