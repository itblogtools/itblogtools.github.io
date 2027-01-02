/* 첫 화면 "내 할 일": 도구에 저장한 마감일을 이 기기에서만 모읍니다. 제목과 날짜만 담고 이름이나 금액은 담지 않습니다.
   항목: {t:제목, d:'2027-01-05', l:마지막 날(선택), e:1(지나면 바로 빠지는 날)} */
(function(){
  'use strict';
  var K='itTodo',OFF='itTodoOff',DAY=864e5,P={moveSchedule:'move-schedule',resignSchedule:'resign-schedule',funeralSchedule:'funeral-schedule',contractDeadline:'deadline-tool',refundNote:'refund-letter',lendNote:'lend-note',careStart:'care-start',scamHelp:'scam-help',oneLinePlan:'one-line-plan'};
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
  function all(){try{var o=JSON.parse(get(K));return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){return{}}}
  function num(s){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s);return m?Date.UTC(+m[1],m[2]-1,+m[3]):NaN}
  function now(){var n=new Date();return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())}
  function set(key,list){var o=all(),a=(list||[]).filter(function(x){return x&&x.t&&!isNaN(num(x.d))});if(a.length)o[key]=a;else if(!o[key])return;else delete o[key];put(K,Object.keys(o).length?JSON.stringify(o):null)}
  function list(){var o=all(),t=now(),R=[];
    Object.keys(P).forEach(function(k){if(!Array.isArray(o[k]))return;if(get(k)==null){set(k,[]);return}
      var A=o[k].map(function(x){var d=num(x&&x.d),l=num(x&&x.l);if(d<t&&l>=d)d=l;return{t:String(x&&x.t||'').slice(0,60),d:d,e:x&&x.e,h:P[k]+'.html'}}).filter(function(x){var n=(x.d-t)/DAY;return x.t&&n>=(x.e?0:-7)&&n<=366}).sort(function(a,b){return a.d-b.d});
      R=R.concat(A.slice(0,2))});
    return R.sort(function(a,b){return a.d-b.d})}
  window.Todo={set:set,list:list};

  // ---- 첫 화면에만 있는 자리 ----
  var box=document.getElementById('todo');if(!box)return;var open=false;
  function el(n,c,t){var e=document.createElement(n);if(c)e.className=c;if(t!=null)e.textContent=t;return e}
  function btn(t,f){var b=el('button','',t);b.type='button';b.onclick=f;return b}
  function draw(focus){var L=list(),t=now(),off=get(OFF)==='1',y=new Date().getFullYear();box.textContent='';box.hidden=!L.length;box.className=off?'todo off':'todo';if(!L.length)return;
    if(off){box.appendChild(btn('내 할 일 '+L.length+'개 보기',function(){put(OFF,null);draw(1)}));if(focus)box.firstChild.focus();return}
    var h=el('h2','','내 할 일 '),u=el('ul');h.appendChild(el('small','',L.length+'개'));h.tabIndex=-1;box.appendChild(h);
    (open?L:L.slice(0,4)).forEach(function(x){var n=Math.round((x.d-t)/DAY),d=new Date(x.d),li=el('li'),a=el('a'),s=el('span','',x.t);a.href=x.h;s.appendChild(el('em','',(d.getUTCFullYear()!==y?d.getUTCFullYear()+'년 ':'')+(d.getUTCMonth()+1)+'월 '+d.getUTCDate()+'일('+'일월화수목금토'[d.getUTCDay()]+')'));a.appendChild(s);a.appendChild(el('b',n<=7?'r':'',n>0?n+'일 남음':n===0?'오늘':-n+'일 지남'));li.appendChild(a);u.appendChild(li)});
    box.appendChild(u);var f=el('div','f');f.appendChild(el('span','','이 기기에 저장한 기록에서만 가져옵니다.'));
    if(L.length>4)f.appendChild(btn(open?'접기':(L.length-4)+'개 더 보기',function(){open=!open;draw(1)}));
    f.appendChild(btn('숨기기',function(){put(OFF,'1');draw(1)}));box.appendChild(f);if(focus)h.focus({preventScroll:true})}
  window.addEventListener('pageshow',function(){draw()});document.addEventListener('visibilitychange',function(){if(!document.hidden)draw()});draw();
})();
