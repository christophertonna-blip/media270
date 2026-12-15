// media270 — bant metinlerini doldurur, şeritleri kaydırır, görünür olunca öğeleri açar.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 0 · Sayfanın arkasında sabit, kesintisiz akan tek şerit duvarı; bölümler üstünden kayar.
  var words = document.body.getAttribute('data-wall');
  if (words) {
    var renk = ['', 'pembe', 'camgobegi', 'beyaz'];
    var w = document.createElement('div');
    w.className = 'wall sabit';
    w.setAttribute('aria-hidden', 'true');
    words.split('|').forEach(function (t, i, arr) {
      var d = document.createElement('div');
      d.className = 'tape ' + renk[i % 4];
      d.setAttribute('data-t', t);
      d.setAttribute('data-sure', '180s');
      d.style.top = (-6 + i * (112 / arr.length)) + '%';
      w.appendChild(d);
    });
    document.body.insertBefore(w, document.body.firstChild);
  }

  // 1 · Bantlar: metni doldur. Dış span kaydırmayla, iç span sürekli akışla hareket eder.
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
    // arka plan şeritleri biraz daha hızlı akar, ön bantlar sakin
    span.style.setProperty('--sure', el.dataset.sure || '160s');
    outer.appendChild(span);
    el.appendChild(outer);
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

})();
