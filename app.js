(function(){
  var q = document.getElementById('q');
  var sort = document.getElementById('sort');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var grid = document.getElementById('grid');
  var toolbar = document.querySelector('.toolbar');
  var header = document.querySelector('.site-header');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var activeCat = 'all';

  // 헤더가 고정(sticky)일 때만 그 높이만큼 아래에서 카테고리 바를 고정합니다.
  function syncStickyTop(){
    if(!toolbar || !header) return;
    var h = header.currentStyle ? header.currentStyle : getComputedStyle(header);
    var top = (h.position === 'sticky' || h.position === '-webkit-sticky') ? header.offsetHeight : 0;
    document.documentElement.style.setProperty('--sticky-top', top + 'px');
  }
  function barOffset(){
    if(!toolbar) return 0;
    return (parseFloat(getComputedStyle(toolbar).top) || 0) + toolbar.offsetHeight;
  }
  // 카테고리를 고르면 상품 목록을 카테고리 바 바로 아래로 올립니다.
  function revealList(){
    var r = grid.getBoundingClientRect();
    var delta = r.top - barOffset() - 8;
    if (Math.abs(delta) < 40) return;
    var y = window.pageYOffset + delta;
    window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
  }
  syncStickyTop();
  window.addEventListener('resize', syncStickyTop);

  function apply(){
    var term = (q.value || '').toLowerCase().split(' ').join('');
    var shown = 0;
    cards.forEach(function(el){
      var okCat = activeCat === 'all' || el.dataset.cat === activeCat;
      var okTerm = !term || el.dataset.search.indexOf(term) !== -1;
      var ok = okCat && okTerm;
      el.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = '총 ' + shown + '개';
    empty.hidden = shown !== 0;
  }

  function reorder(){
    var mode = sort.value;
    var ordered = cards.slice();
    if (mode === 'low' || mode === 'high'){
      ordered.sort(function(a, b){
        var pa = parseInt(a.querySelector('.p-now').textContent.replace(/[^0-9]/g,''), 10);
        var pb = parseInt(b.querySelector('.p-now').textContent.replace(/[^0-9]/g,''), 10);
        return mode === 'low' ? pa - pb : pb - pa;
      });
    } else {
      ordered.sort(function(a, b){ return a.dataset.no.localeCompare(b.dataset.no); });
    }
    ordered.forEach(function(el){ grid.appendChild(el); });
  }

  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      tabs.forEach(function(t){ t.classList.remove('is-active'); });
      tab.classList.add('is-active');
      activeCat = tab.dataset.cat;
      apply();
      revealList();
    });
  });

  q.addEventListener('input', apply);
  sort.addEventListener('change', function(){ reorder(); apply(); });
  apply();
})();
