// media270 — bant metinlerini doldurur, görünür olunca öğeleri açar.
(function () {
  document.querySelectorAll('.tape[data-t]').forEach(function (el, i) {
    var t = el.getAttribute('data-t');
    var sep = el.getAttribute('data-sep') || '·';
    var unit = t + ' ' + sep + ' ';
    var s = '';
    for (var k = 0; k < 24; k++) s += unit;
    var span = document.createElement('span');
    span.textContent = s + s; // iki kopya: kesintisiz döngü
    if (el.dataset.off) span.style.marginLeft = el.dataset.off;
    else span.style.marginLeft = (-((i * 137) % 300)) + 'px';
    if (el.dataset.sure) span.style.setProperty('--sure', el.dataset.sure);
    el.appendChild(span);
  });
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal,.route').forEach(function (e) { e.classList.add('in', 'on'); });
    return;
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in', 'on'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal,.route').forEach(function (e) { io.observe(e); });
})();
