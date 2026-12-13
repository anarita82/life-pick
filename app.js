(function(){
  var q = document.getElementById('q');
  var sort = document.getElementById('sort');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var grid = document.getElementById('grid');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var activeCat = 'all';

  function apply(){
    var term = (q.value || '').toLowerCase().replace(/\s+/g, '');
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
    });
  });

  q.addEventListener('input', apply);
  sort.addEventListener('change', function(){ reorder(); apply(); });
  apply();
})();
