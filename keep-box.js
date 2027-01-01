/* 기록이 남는 도구 공통: 저장 여부 표시, 파일 보관·불러오기, 모두 지우기.
   <details id="keepBox" data-key="저장 이름" data-name="기록 이름" data-sw="1(켜고 끄기)" data-def="0(처음에 꺼짐)"> 가 있는 화면에서 동작합니다. */
(function(){
  var B=document.getElementById('keepBox');if(!B)return;
  var KEY=B.getAttribute('data-key'),NAME=B.getAttribute('data-name')||'기록',SW=B.getAttribute('data-sw')==='1',OFFDEF=B.getAttribute('data-def')==='0';
  var $=function(i){return document.getElementById(i)},pass=false,mem=null,count='',when='',stale=false,failed=false;
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
  function del(k){try{localStorage.removeItem(k)}catch(e){}}
  var f=get(KEY+'_keep'),on=!SW||(f?f==='1':!OFFDEF),X=null;
  function size(n){return n<1024?n+'B':n<1048576?Math.round(n/1024)+'KB':(n/1048576).toFixed(1)+'MB'}
  function say(t){$('kpM').textContent=t}
  function todo(){if(window.Todo&&window.KeepTodo)try{Todo.set(KEY,on&&get(KEY)?KeepTodo():[])}catch(e){}}
  async function show(){todo();
    var raw=get(KEY),n=raw?raw.length*2:0;
    if(X&&X.size)try{n+=await X.size()}catch(e){}
    var has=!!raw&&(!SW||!!count);
    if(!SW){$('kpB').textContent=raw?'이 기기에만 저장':'저장된 기록 없음';B.className='keep '+(raw?'on':'off');$('kpS').textContent=raw?size(n)+' 남아 있어요':'밖으로 보내지 않아요';return}
    $('kpB').textContent=on?'이 기기에만 저장':'저장 안 함';B.className='keep '+(on?'on':'off');
    $('kpS').textContent=failed?'저장하지 못했습니다. 파일로 보관해 주세요':!on?(count?count+' · 화면을 닫으면 사라져요':'남은 기록 없음'):has?(count?count+' · ':'')+size(n)+(when?' · '+when+' 저장':''):'남은 기록 없음';
    if(SW)$('kpT').checked=on;
  }
  window.Keep={
    get on(){return on},
    load:function(){var v=null;try{v=on?JSON.parse(get(KEY)):null}catch(e){}mem=v;return v},
    save:function(v,c){mem=v;count=c||'';if(stale){say('다른 창에서 이 기록이 바뀌었습니다. 새로고침한 뒤 이어서 적어 주세요.');return false}
      if(on){failed=!put(KEY,JSON.stringify(v));var d=new Date();when=d.getHours()+':'+('0'+d.getMinutes()).slice(-2)}show();return on&&!failed},
    count:function(c){count=c||'';show()},
    extra:function(o){X=o;show()},refresh:show
  };
  window.addEventListener('storage',function(e){if(e.key===KEY&&SW&&on){stale=true;B.open=true;say('다른 창에서 이 기록이 바뀌었습니다. 새로고침한 뒤 이어서 적어 주세요.')}});
  window.addEventListener('beforeunload',function(e){if(!pass&&SW&&!on&&count){e.preventDefault();e.returnValue=''}});
  // 남이 고친 보관 파일에 실행되는 코드가 섞여 있어도 글자로만 남게 한다
  function clean(v){return typeof v==='string'?v.replace(/<(?=[a-z\/!?])/gi,'＜').replace(/"/g,'”'):Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.keys(v).reduce(function(o,k){if(k!=='__proto__')o[clean(k)]=clean(v[k]);return o},{}):v}
  function reload(){pass=true;location.reload()}
  if(SW)$('kpT').onchange=async function(){on=this.checked;put(KEY+'_keep',on?'1':'0');
    if(on){if(mem!=null&&count)failed=!put(KEY,JSON.stringify(mem));if(X&&X.on)await X.on();say('저장을 켰습니다. 이 기기의 이 브라우저에만 남습니다.')}
    else{del(KEY);if(X&&X.clear)await X.clear();say('저장을 끄고 이 기기에 남은 기록을 지웠습니다. 지금 화면의 내용은 닫을 때까지 보입니다.')}show()};
  $('kpO').onclick=async function(){
    var raw=SW?(mem==null?null:JSON.stringify(mem)):get(KEY);if(!raw||SW&&!count)return say('아직 보관할 기록이 없습니다.');
    var o={site:'막막할땐',key:KEY,name:NAME,date:new Date().toISOString(),data:raw};
    if(X&&X.out)o.extra=await X.out();
    var d=new Date(),n=NAME.replace(/\s/g,'')+'-'+d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2)+'.json',u=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'})),a=document.createElement('a');
    a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},20000);
    say('“'+n+'” 파일을 만들었습니다. 내려받기 폴더에서 찾아 안전한 곳에 두세요. 파일은 잠겨 있지 않으니 아무에게나 보내지 마세요.')};
  $('kpI').onchange=function(){var file=this.files[0],me=this;if(!file)return;var r=new FileReader();
    r.onerror=function(){say('파일을 읽지 못했습니다.')};
    r.onload=async function(){me.value='';var o=null;try{o=JSON.parse(r.result);o.data=JSON.stringify(clean(JSON.parse(o.data)));o.extra=clean(o.extra||{})}catch(e){o=null}
      if(!o||o.key!==KEY)return say('이 도구에서 만든 보관 파일이 아닙니다.');
      if(!confirm(((SW?count:get(KEY))?'지금 기록을 지우고 파일의 기록으로 바꿉니다. ':'')+'불러온 기록은 이 기기에 저장됩니다. 계속할까요?'))return;
      var old=get(KEY);if(!put(KEY,o.data)){return say('저장 공간이 부족하거나 저장이 막혀 있어 불러오지 못했습니다.')}
      try{if(X&&X.put)await X.put(o.extra||{})}catch(e){if(old!=null)put(KEY,old);return say('사진을 저장할 공간이 부족해 불러오지 못했습니다.')}
      if(SW)put(KEY+'_keep','1');reload()};r.readAsText(file)};
  $('kpD').onclick=async function(){if(!confirm('이 기기에 남은 '+NAME+'을(를) 모두 지웁니다. 되돌릴 수 없습니다. 지울까요?'))return;del(KEY);if(X&&X.clear)await X.clear();reload()};
  if(!SW)['input','change','click'].forEach(function(e){document.addEventListener(e,function(){setTimeout(show,400)})});
  // 옆 사람이 보지 못하게 적은 내용을 흐리게 가린다 (개인 내용을 적는 도구에만)
  if(/^(caseTimeline|clinicNote|workLog|homeRecord|familyNote|noiseLog|careSplit|giftLedger|scamHelp|lendNote|abuseLog|careStart|refundNote)$/.test(KEY)||B.hasAttribute('data-veil')){
    var c=document.createElement('style'),v=document.createElement('button'),m=document.querySelector('main')||document.body,hid=false;
    c.textContent='.veilbtn{align-self:flex-end;min-height:44px;padding:8px 14px!important;border:1px solid #8a94a8!important;border-radius:99px;background:#fff!important;color:#14213d!important;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer}.veilbtn.on{position:sticky;top:60px;z-index:15;background:#14213d!important;color:#fff!important}.veil .panel{filter:blur(11px);pointer-events:none;user-select:none;-webkit-user-select:none}@media print{.veilbtn{display:none!important}.veil .panel{filter:none}}';
    document.head.appendChild(c);v.type='button';v.className='veilbtn';v.textContent='🙈 적은 내용 가리기';
    v.onclick=function(){hid=!hid;m.classList.toggle('veil',hid);[].forEach.call(m.querySelectorAll('.panel'),function(p){p.inert=hid});v.classList.toggle('on',hid);v.textContent=hid?'👀 다시 보기':'🙈 적은 내용 가리기';v.setAttribute('aria-pressed',hid)};
    document.addEventListener('DOMContentLoaded',function(){B.after(v)});
  }
  show();
})();
