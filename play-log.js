/* 게임 도구 공통: 도전 기록 목록. 이 브라우저 안에만 저장합니다. */
(function(){
  var box = document.getElementById('playLog'); if (!box) return;
  var KEY = 'playlog_' + (location.pathname.split('/').pop().replace(/\.html$/, '') || 'game'), MAX = 50;
  var d = {n:0, list:[]}, sort = 'new', set = '', all = false, ask = false;
  try { var o = JSON.parse(localStorage.getItem(KEY)); if (o && o.list) d = o; } catch(e){}
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(d)); } catch(e){} }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function two(n){ return (n < 10 ? '0' : '') + n; }
  function day(t){ var x = new Date(t); return x.getFullYear() + '-' + x.getMonth() + '-' + x.getDate(); }
  function when(r){
    if (r.when) return r.when;
    var x = new Date(r.t), hm = two(x.getHours()) + ':' + two(x.getMinutes());
    return day(r.t) === day(Date.now()) ? '오늘 ' + hm : (x.getMonth() + 1) + '/' + x.getDate() + ' ' + hm;
  }
  function better(a, b){ return a.low ? a.v - b.v : b.v - a.v; }
  function draw(){
    if (!d.list.length){ box.innerHTML = ''; return; }
    var sets = [], top = {};
    d.list.forEach(function(r){ if (sets.indexOf(r.set) < 0) sets.push(r.set); if (!top[r.set] || better(r, top[r.set]) < 0) top[r.set] = r; });
    if (set && sets.indexOf(set) < 0) set = '';
    // 설정이 다르면 점수를 견줄 수 없어서, 잘한 순은 한 가지 설정 안에서만 보여 줍니다
    if (sort === 'best' && !set) set = d.list[0].set;
    var l = d.list.filter(function(r){ return !set || r.set === set; });
    if (sort === 'best') l.sort(better);
    var today = d.list.filter(function(r){ return r.t && day(r.t) === day(Date.now()); }).length, show = all ? l : l.slice(0, 10);
    box.innerHTML = '<div class="plhead"><b>도전 기록</b><span>오늘 ' + today + '번 · 모두 ' + d.n + '번</span></div>' +
      '<div class="pltools"><button type="button" data-s="new" aria-pressed="' + (sort === 'new') + '">최근 순</button><button type="button" data-s="best" aria-pressed="' + (sort === 'best') + '">잘한 순</button>' +
      (sets.length > 1 ? '<select aria-label="설정 고르기"><option value="">모든 설정</option>' + sets.map(function(s){ return '<option' + (s === set ? ' selected' : '') + ' value="' + esc(s) + '">' + esc(s) + '</option>'; }).join('') + '</select>' : '') + '</div>' +
      '<ol>' + show.map(function(r, i){
        return '<li><span class="plno">' + (sort === 'best' ? (i + 1) + '위' : r.n + '번째') + '</span><span class="plmain"><b>' + (top[r.set] === r ? '🏆 ' : '') + esc(r.text) + '</b><small>' + (r.sub ? esc(r.sub) + ' · ' : '') + (set ? '' : esc(r.set) + ' · ') + when(r) + '</small></span>' +
          '<input type="text" maxlength="8" autocomplete="off" placeholder="이름" aria-label="' + r.n + '번째 기록 이름" data-n="' + r.n + '" value="' + esc(r.name || '') + '"></li>';
      }).join('') + '</ol>' +
      (l.length > 10 ? '<button type="button" class="plbtn" data-a="all">' + (all ? '접기' : (l.length - 10) + '개 더 보기') + '</button>' : '') +
      '<button type="button" class="plbtn" data-a="del">' + (ask ? '정말 지울까요? 한 번 더 누르면 지워져요' : '도전 기록 지우기') + '</button>' +
      '<p>🏆는 같은 설정에서 가장 좋은 기록이에요. 여럿이 할 때는 오른쪽 칸에 이름을 적어 두세요. 최근 ' + MAX + '번까지 이 브라우저에만 저장돼요.</p>';
  }
  box.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    var a = b.getAttribute('data-a');
    if (a === 'del'){ if (ask){ d = {n:0, list:[]}; save(); ask = false; } else ask = true; draw(); return; }
    ask = false;
    if (a === 'all') all = !all; else { sort = b.getAttribute('data-s'); if (sort === 'new') set = ''; }
    draw();
  });
  box.addEventListener('change', function(e){ if (e.target.tagName === 'SELECT'){ set = e.target.value; if (!set) sort = 'new'; draw(); } });
  box.addEventListener('input', function(e){
    var n = Number(e.target.getAttribute('data-n')); if (!n) return;
    d.list.forEach(function(r){ if (r.n === n) r.name = e.target.value; }); save();
  });
  // 이름을 적는 동안 누른 키가 게임으로 넘어가지 않게 합니다
  box.addEventListener('keydown', function(e){ e.stopPropagation(); });
  var css = document.createElement('style');
  css.textContent = '#playLog:empty{display:none}#playLog{background:#fff;border:1px solid #d9e0ec;border-radius:10px;padding:14px;margin:14px 0;color:#17243a;text-align:left}' +
    '#playLog .plhead{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:16px}#playLog .plhead span{font-size:13px;color:#53627a}' +
    '#playLog .pltools{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 4px}#playLog button,#playLog select{background:#fff!important;color:#17243a!important;border:1px solid #c9d3e3!important;border-radius:8px!important;padding:9px 12px!important;font-size:13px!important;font-family:inherit;font-weight:400;box-shadow:none!important;cursor:pointer;width:auto;margin:0;min-height:0}' +
    '#playLog select{flex:1 1 130px;min-width:0;max-width:100%}#playLog button[aria-pressed=true]{background:#2446e8!important;border-color:#2446e8!important;color:#fff!important;font-weight:700}' +
    '#playLog ol{list-style:none;margin:0;padding:0}#playLog li{display:flex;align-items:center;gap:10px;padding:9px 0;margin:0;border-bottom:1px solid #e6ebf3}' +
    '#playLog .plno{flex:0 0 44px;font-size:13px;color:#53627a}#playLog .plmain{flex:1;min-width:0}#playLog .plmain b{display:block;font-size:15px}#playLog .plmain small{display:block;font-size:12px;line-height:1.5;color:#53627a;word-break:keep-all;overflow-wrap:anywhere}' +
    '#playLog input{flex:0 0 76px;width:76px;min-width:0;margin:0;padding:7px 8px;font-size:13px;font-family:inherit;border:1px solid #d9e0ec;border-radius:7px;background:#fff;color:#17243a;box-sizing:border-box}' +
    '#playLog button.plbtn{display:block;width:100%;margin-top:8px}#playLog p{font-size:12px;line-height:1.6;color:#53627a;margin:10px 0 0}';
  document.head.appendChild(css);
  window.PLAYLOG = {
    // r = {set:설정, v:비교할 숫자, low:낮을수록 좋으면 true, text:보여 줄 기록, sub:덧붙일 말}
    add: function(r){ r.n = ++d.n; r.t = Date.now(); d.list.unshift(r); d.list = d.list.slice(0, MAX); if (set && set !== r.set) set = ''; if (sort === 'best') set = r.set; ask = false; save(); draw(); },
    seed: function(rows){ if (d.n) return; rows.slice().reverse().forEach(function(r){ r.n = ++d.n; d.list.unshift(r); }); save(); draw(); },
    draw: draw
  };
  draw();
})();
