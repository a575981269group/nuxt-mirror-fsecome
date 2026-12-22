/* fsecome 镜像站公共脚本：站内搜索前端兜底（静态归档，无 WP 搜索结果页） */
(function () {
  var CAT_URL = '/fsecome/assets/products-catalog.json';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function loadCatalog() {
    return fetch(CAT_URL).then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).catch(function(){ return []; });
  }
  function renderResults(kw) {
    var q = (kw||'').trim();
    loadCatalog().then(function(items){
      var matches = !q ? items : items.filter(function(it){
        return (it.title+' '+it.category+' '+it.slug+' '+ (it.alt||'')).toLowerCase().indexOf(q.toLowerCase()) >= 0;
      });
      var sec = document.querySelector('.search-results');
      if (!sec) { sec = document.createElement('section'); sec.className = 'search-results'; document.body.insertBefore(sec, document.body.firstChild); }
      var html = '<h2 class="search-result-title" style="padding:18px 28px 0">Search for: <span class="search-query">' + esc(q) + '</span></h2>';
      if (matches.length) {
        html += '<div class="search-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px;padding:18px 28px">';
        matches.slice(0, 12).forEach(function(it){
          html += '<article class="post product-card" style="border:1px solid #eceff2;border-radius:10px;overflow:hidden">'
            + '<a href="' + esc(it.href) + '" style="display:block;text-decoration:none;color:inherit">'
            + '<img src="' + esc(it.img) + '" alt="' + esc(it.title) + '" loading="lazy" style="display:block;width:100%;height:200px;object-fit:contain;background:#f7f8fa">'
            + '<h3 style="font-size:16px;line-height:1.45;margin:12px 14px 16px;font-weight:600">' + esc(it.title) + '</h3></a></article>';
        });
        html += '</div>';
      } else {
        html += '<div class="search-no-results" style="padding:18px 28px">No results found for “' + esc(q) + '”. Please try another keyword.</div>';
      }
      sec.innerHTML = html;
    });
  }
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.classList || !f.classList.contains('search-form')) return;
    e.preventDefault();
    var input = f.querySelector('input[name="s"]');
    var kw = input ? input.value : '';
    history.replaceState(null, '', location.pathname + (kw ? '?s=' + encodeURIComponent(kw) : ''));
    renderResults(kw);
  });
  // 轮播幻灯片：把 “1 of 10” 这类序号 aria-label 替换为幻灯片可见标题，避免 axe label-content-name-mismatch
  function fixSlideLabels() {
    document.querySelectorAll('.swiper-slide[aria-label]').forEach(function (s) {
      var lab = s.getAttribute('aria-label') || '';
      if (!/^\d+\s+(of|\/)\s*\d+/.test(lab)) return;
      var cap = s.querySelector('figcaption, h1, h2, h3, h4, .elementor-heading-title');
      var img = s.querySelector('img');
      var label = cap ? (cap.textContent || '').trim() : (img && img.getAttribute('alt') || '').trim();
      if (label) s.setAttribute('aria-label', label.slice(0, 120));
      else s.removeAttribute('aria-label');
    });
  }
  fixSlideLabels();
  if (typeof MutationObserver !== 'undefined') {
    var mo = new MutationObserver(function () { fixSlideLabels(); });
    mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label'] });
  }

  var initial = new URLSearchParams(location.search).get('s');
  if (initial) renderResults(initial);
})();
