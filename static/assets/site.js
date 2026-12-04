document.querySelectorAll('.copy').forEach(function (b) {
  b.addEventListener('click', function () {
    var pre = b.closest('.code').querySelector('pre');
    navigator.clipboard.writeText(pre.innerText.trim()).then(function () {
      b.textContent = 'Скопійовано'; setTimeout(function () { b.textContent = 'Копіювати'; }, 1500);
    }).catch(function () {});
  });
});
if (window.matchMedia('(max-width: 860px)').matches) {
  document.querySelectorAll('.sidebar details').forEach(function (d) { d.open = false; });
}
(function () {
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
    e.target.querySelectorAll('[data-n]').forEach(function (n) { var t = +n.dataset.n, s = performance.now(); (function f(now) { var k = Math.min((now - s) / 1200, 1); n.textContent = Math.round(t * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(s); }); }); }, { threshold: .15 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  document.querySelectorAll('.cell').forEach(function (c) { c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }); });
  var pre = document.getElementById('cmd'), tabs = document.querySelectorAll('.tabs button');
  tabs.forEach(function (b) { b.addEventListener('click', function () { tabs.forEach(function (x) { x.setAttribute('aria-selected', x === b); }); pre.innerHTML = '<b>$</b>' + b.dataset.cmd; }); });
  var hdr = document.querySelector('.site-header');
  if (hdr) {
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y <= 64) { hdr.classList.remove('hidden'); }
      else if (y > lastY + 6) { hdr.classList.add('hidden'); }
      else if (y < lastY - 6) { hdr.classList.remove('hidden'); }
      lastY = y;
    }, { passive: true });
  }
})();
