/* site-data.js를 읽어 목록을 그립니다. 최근 사용과 즐겨찾기는 이 브라우저에만 저장합니다. */
(function(root){
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function norm(s){return String(s==null?'':s).toLowerCase().replace(/[\s·,:?()'"-]/g,'')}
  function map(S){var m={};S.tools.concat(S.guides).forEach(function(x){m[x.id]=x});return m}
  function topicItems(S,t){
    var m=map(S),ids=t.steps.map(function(s){return s[0]});
    S.tools.concat(S.guides).forEach(function(x){if((x.topic||[]).indexOf(t.id)>-1&&ids.indexOf(x.id)<0)ids.push(x.id)});
    return ids.map(function(i){return m[i]}).filter(Boolean);
  }
  function href(x){return esc(x.id)+'.html'}
  function toolRow(x){return '<li data-i="'+esc(x.id)+'" data-c="'+esc(x.cat)+'"'+(x.rec?' data-r':'')+'><a href="'+href(x)+'">'+esc(x.name)+'</a><button type="button" class="star" data-s="'+esc(x.id)+'" aria-pressed="false" aria-label="'+esc(x.name)+' 즐겨찾기" hidden>☆</button></li>'}
  function guideRow(x,desc){return '<li data-i="'+esc(x.id)+'"><a href="'+href(x)+'"><span>'+esc(x.label)+'</span>'+esc(x.name)+(desc?'<small>'+esc(x.desc)+'</small>':'')+'</a></li>'}
  function newest(a){return a.map(function(x,i){return{x:x,i:i}}).sort(function(p,q){return(q.x.date||'').localeCompare(p.x.date||'')||p.i-q.i}).map(function(o){return o.x})}
  var FIRST=6;
  var V={
    topics:function(S){return S.topics.map(function(t,n){
      var m=map(S),more=topicItems(S,t).length-t.steps.length;
      return '<article'+(n>=FIRST?' class="later"':'')+'><h3>'+esc(t.title)+'</h3><ol>'+t.steps.slice(0,4).filter(function(s){return m[s[0]]}).map(function(s){return '<li><a href="'+esc(s[0])+'.html">'+esc(s[1])+'</a></li>'}).join('')+'</ol>'+(more>0?'<a class="rel" href="tools.html?topic='+esc(t.id)+'">관련 글·도구 '+more+'개 더 보기</a>':'')+'</article>'}).join('')},
    cats:function(S){return S.cats.map(function(c){return '<button type="button" data-f="'+esc(c.id)+'" aria-pressed="false">'+esc(c.name)+'</button>'}).join('')},
    topicChips:function(S){return S.topics.map(function(t){return '<button type="button" data-t="'+esc(t.id)+'" aria-pressed="false">'+esc(t.short)+'</button>'}).join('')},
    groups:function(S){return S.cats.map(function(c){var L=S.tools.filter(function(x){return x.cat===c.id});return L.length?'<section class="grp" id="'+esc(c.id)+'"><h2>'+esc(c.name)+' <small>'+L.length+'개</small></h2><ul class="rows">'+L.map(toolRow).join('')+'</ul></section>':''}).join('')},
    guideGroup:function(S){return '<section class="grp" id="guides"><h2>해설 글 <small>'+S.guides.length+'개</small></h2><ul class="plain cols">'+newest(S.guides).map(function(x){return guideRow(x)}).join('')+'</ul></section>'},
    guidesNew:function(S){return newest(S.guides).slice(0,5).map(function(x){return guideRow(x)}).join('')},
    guidesAll:function(S){var seen={},out='';
      S.topics.forEach(function(t){var L=topicItems(S,t).filter(function(x){return S.guides.indexOf(x)>-1&&!seen[x.id]});L.forEach(function(x){seen[x.id]=1});if(L.length)out+=sec(t.title,L)});
      var rest=S.guides.filter(function(x){return!seen[x.id]});if(rest.length)out+=sec('그 밖의 글',rest);return out;
      function sec(h,L){return '<section class="grp"><h2>'+esc(h)+' <small>'+L.length+'개</small></h2><ul class="plain cols">'+newest(L).map(function(x){return guideRow(x,1)}).join('')+'</ul></section>'}},
    news:function(S){var m=map(S);
      return newest(S.tools.concat(S.guides).filter(function(x){return x.date}).map(function(x){return{date:x.date,id:x.id,text:(S.guides.indexOf(x)>-1?'새 글: ':'새 도구: ')+x.name}}).concat(S.updates)).filter(function(u){return m[u.id]}).slice(0,4)
        .map(function(u){var d=u.date.split('-');return '<li><a href="'+esc(u.id)+'.html"><time datetime="'+esc(u.date)+'">'+(+d[0])+'년 '+(+d[1])+'월 '+(+d[2])+'일</time>'+esc(u.text)+'</a></li>'}).join('')},
    nTools:function(S){return String(S.tools.length)},nGuides:function(S){return String(S.guides.length)}
  };
  if(typeof module!=='undefined'&&module.exports){module.exports=V;return}

  var S=root.SITE;if(!S)return;
  try{var made=[].map.call(document.querySelectorAll('[data-view]'),function(e){return[e,V[e.getAttribute('data-view')](S)]});made.forEach(function(p){p[0].innerHTML=p[1]})}
  catch(e){if(root.console)console.error('site-data.js를 확인하세요',e);return}
  var M=map(S);
  function get(k){try{var a=JSON.parse(localStorage.getItem(k));return Array.isArray(a)?a.filter(function(x){return M.hasOwnProperty(x)}):[]}catch(e){return[]}}
  function put(k,a){try{if(a.length)localStorage.setItem(k,JSON.stringify(a));else localStorage.removeItem(k)}catch(e){}}
  function stars(){var f=get('itFav');document.querySelectorAll('.star').forEach(function(s){var on=f.indexOf(s.dataset.s)>-1;s.hidden=false;s.setAttribute('aria-pressed',on);s.textContent=on?'★':'☆'})}
  function match(x,q){q=norm(q);if(!q)return 1;var n=norm(x.name);return n.indexOf(q)===0?3:n.indexOf(q)>-1?2:norm(x.words).indexOf(q)>-1||norm(x.label).indexOf(q)>-1?1:0}
  root.ItTools={
    norm:norm,match:match,map:M,items:S.tools.concat(S.guides),isGuide:function(x){return S.guides.indexOf(x)>-1},cat:function(x){var c=S.cats.filter(function(c){return c.id===x.cat})[0];return c?c.name:'해설 글'},
    topic:function(i){return S.topics.filter(function(t){return t.id===i})[0]},topicItems:function(t){return topicItems(S,t)},
    recent:function(){return get('itRecent')},fav:function(){return get('itFav')},clearRecent:function(){put('itRecent',[])},stars:stars,onfav:null
  };
  document.addEventListener('click',function(e){
    var s=e.target.closest('.star');
    if(s){var a=get('itFav'),n=a.indexOf(s.dataset.s);if(n>-1)a.splice(n,1);else a.push(s.dataset.s);put('itFav',a);stars();if(root.ItTools.onfav)root.ItTools.onfav();return}
    var l=e.target.closest('a[href]'),m=l&&/^([a-z0-9-]+)\.html/.exec(l.getAttribute('href'));if(!m||!M.hasOwnProperty(m[1]))return;
    put('itRecent',[m[1]].concat(get('itRecent').filter(function(x){return x!==m[1]})).slice(0,6));
  });
  stars();
})(this);
