/* Luma Beauty — New Year Edition: гирлянда и отсчёт. Подключается после winter.js */
(function (W, D) {
  'use strict'; var H = D.documentElement, T = Date.parse('2027-01-01T00:00:00+05:00');
  if (!H.classList.contains('ny')) return;           // сезон закончился — winter.js не поставил класс
  function garland() {
    var h = D.querySelector('body>header'); if (!h) return; var o = D.getElementById('nyG'); if (o) o.remove();
    var w = innerWidth, m = w < 761, n = Math.max(3, Math.round(w / (m ? 130 : 205))), s = w / n, dip = m ? 15 : 22, p = '', b = '';
    for (var i = 0; i < n; i++) {
      p += 'M' + i * s + ' 0Q' + (i + .5) * s + ' ' + dip * 2 + ' ' + (i + 1) * s + ' 0';
      for (var k = 1; k < 6; k++) { var t = (k - .5) / 5, x = (i + t) * s, y = 2 * t * (1 - t) * dip * 2; b += '<g><circle class="h" cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" r="' + (m ? 10 : 13) + '"/><ellipse class="b" cx="' + x.toFixed(1) + '" cy="' + (y + 5).toFixed(1) + '" rx="' + (m ? 2.3 : 3) + '" ry="' + (m ? 3.6 : 4.6) + '"/></g>' }
    }
    var e = D.createElement('i'); e.id = 'nyG'; e.setAttribute('aria-hidden', 'true');
    e.innerHTML = '<svg width="' + w + '" height="46"><defs><radialGradient id="nyB"><stop offset="0" stop-color="#FFF2C4"/><stop offset=".5" stop-color="#FFC24A"/><stop offset="1" stop-color="#B9781A"/></radialGradient><radialGradient id="nyH"><stop offset="0" stop-color="#FFB63E" stop-opacity=".9"/><stop offset="1" stop-color="#FFB63E" stop-opacity="0"/></radialGradient></defs><path d="' + p + '"/>' + b + '</svg>';
    h.insertBefore(e, h.firstChild); // первым: сайт добавляет свои кнопки в конец шапки
  }
  function tick() {
    var e = D.querySelector('.ny-cd'); if (!e) return; var l = Math.max(0, T - Date.now()); if (!l) { e.remove(); return }
    var v = [Math.floor(l / 864e5), Math.floor(l % 864e5 / 36e5), Math.floor(l % 36e5 / 6e4), Math.floor(l % 6e4 / 1e3)], c = e.children;
    for (var i = 0; i < 4; i++) { var t = i ? ('0' + v[i]).slice(-2) : String(v[0]), b = c[i].firstChild; if (b.textContent !== t) b.textContent = t }
  }
  var q; addEventListener('resize', function () { clearTimeout(q); q = setTimeout(function () { var g = D.querySelector('#nyG svg'); if (g && +g.getAttribute('width') !== innerWidth) garland() }, 150) });
  function init() { garland(); tick(); setInterval(tick, 1000) }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})(window, document);
