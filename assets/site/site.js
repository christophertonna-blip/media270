// media270 — bant metinlerini doldurur, şeritleri kaydırır, görünür olunca öğeleri açar.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1 · Bantlar: metni doldur. Dış span kaydırmayla, iç span sürekli akışla hareket eder.
  var tapes = [];
  document.querySelectorAll('.tape[data-t]').forEach(function (el, i) {
    var t = el.getAttribute('data-t');
    var sep = el.getAttribute('data-sep') || '·';
    var unit = t + ' ' + sep + ' ';
    var s = '';
    for (var k = 0; k < 24; k++) s += unit;
    var outer = document.createElement('span');
    outer.className = 'k';
    var span = document.createElement('span');
    span.textContent = s + s; // iki kopya: kesintisiz döngü
    if (el.dataset.off) outer.style.marginLeft = el.dataset.off;
    else outer.style.marginLeft = (-((i * 137) % 300)) + 'px';
    var inWall = !!el.closest('.wall');
    // arka plan şeritleri biraz daha hızlı akar, ön bantlar sakin
    span.style.setProperty('--sure', el.dataset.sure || (inWall ? (110 + (i % 4) * 15) + 's' : '140s'));
    outer.appendChild(span);
    el.appendChild(outer);
    tapes.push({ el: outer, f: inWall ? (i % 2 ? 0.18 : 0.12) : 0.08 });
  });

  // PDF kaynağı gibi statik sayfalarda yalnızca bant metni doldurulur
  if (document.documentElement.hasAttribute('data-static')) return;

  // 2 · Kademeli açılış: liste ve ızgara öğelerine sırayla gecikme ver.
  var groups = '.steps > li, .kanit .items > div, .kim .cards > div, .format .cards > .card, .wallgrid figure, .spec tr, .uses > *, .chips > *, .sgrid > *';
  document.querySelectorAll(groups).forEach(function (e) {
    e.classList.add('reveal');
    var idx = Array.prototype.indexOf.call(e.parentNode.children, e);
    e.style.transitionDelay = Math.min(idx * 90, 540) + 'ms';
  });
  // başlıklar ve mono satırlar da kendi başına açılsın
  document.querySelectorAll('section .wrap > .mono, section .wrap > .h, section .wrap > .lead, .framed, .cap').forEach(function (e) {
    if (!e.closest('.reveal') && !e.closest('.hero')) e.classList.add('reveal');
  });

  if (reduce || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal,.route').forEach(function (e) { e.classList.add('in', 'on'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in', 'on'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.reveal,.route').forEach(function (e) { io.observe(e); });
  }
  document.documentElement.classList.add('js');
  if (reduce) return;

  // 3 · Kaydırmaya bağlı hareket: şeritler kayar, arka plan duvarı hafif paralaks yapar.
  var walls = Array.prototype.slice.call(document.querySelectorAll('.wall'));
  var ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;
    for (var i = 0; i < tapes.length; i++) tapes[i].el.style.transform = 'translate3d(' + (-y * tapes[i].f) + 'px,0,0)';
    for (var j = 0; j < walls.length; j++) {
      var r = walls[j].parentNode.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      var c = (r.top + r.height / 2 - vh / 2);
      walls[j].style.transform = 'translate3d(0,' + (c * -0.08) + 'px,0)';
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();
