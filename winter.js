/* Luma Beauty — Winter Luxury Edition: снег, зимний баннер, кнопка снега. Магазин, оплату и базу не трогает. */
(function (W, D) {
  'use strict';
  var END = '2027-01-15T00:00:00+05:00';           // после этой даты сайт сам вернётся к обычному дизайну
  if (Date.now() > Date.parse(END)) return;
  var H = D.documentElement, KEY = 'luma_snow'; H.classList.add('winter', 'ny');
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches, s = null;
  try { s = localStorage.getItem(KEY) } catch (e) { }
  var on = s ? s === '1' : !rm;
  var FL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.6 4.2 12 6.4l2.4-2.2M9.6 19.8l2.4-2.2 2.4 2.2M4 10.6l3.1-.8-.8-3.1M20 13.4l-3.1.8.8 3.1M20 10.6l-3.1-.8.8-3.1M4 13.4l3.1.8-.8 3.1"/></svg>';

  /* ---------- снег ---------- */
  var cv, x, w, h, dpr, fl = [], raf = 0, last = 0, spr = [], mob = innerWidth < 761, step = mob ? 33 : 16;
  function sprite(kind, dark) {
    var S = 64, c = D.createElement('canvas'); c.width = c.height = S; var g = c.getContext('2d'); g.translate(S / 2, S / 2);
    if (kind === 0) {                               // мягкая снежинка с лёгкой серебряной тенью — видна и на кремовом
      var r = g.createRadialGradient(0, 0, 0, 0, 0, 30);
      if (dark) { r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(235,242,250,.7)'); r.addColorStop(1, 'rgba(235,242,250,0)') }
      else { r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(250,251,253,.95)'); r.addColorStop(.52, 'rgba(206,212,223,.62)'); r.addColorStop(.75, 'rgba(188,196,210,.2)'); r.addColorStop(1, 'rgba(188,196,210,0)') }
      g.fillStyle = r; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill();
    } else {                                        // кристалл: серебро или шампань
      g.strokeStyle = dark ? '#EAF1F8' : kind === 1 ? '#A9B3C3' : '#C8A668'; g.lineWidth = 2; g.lineCap = 'round';
      if (!dark) { g.shadowColor = '#fff'; g.shadowBlur = 5 }
      for (var i = 0; i < 6; i++) {
        g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -27); g.moveTo(0, -11); g.lineTo(-6, -17); g.moveTo(0, -11); g.lineTo(6, -17);
        g.moveTo(0, -18); g.lineTo(-5, -23); g.moveTo(0, -18); g.lineTo(5, -23); g.stroke(); g.rotate(Math.PI / 3);
      }
    }
    return c;
  }
  function sprites() { var d = H.classList.contains('dark'); spr = [sprite(0, d), sprite(1, d), sprite(2, d)] }
  function flake(top) {
    var z = Math.random(), k = Math.random(), t = k < .74 ? 0 : k < .92 ? 1 : 2;
    return { x: Math.random() * w, y: top ? -30 : Math.random() * h, t: t, z: z, s: t ? 11 + z * 15 : 4 + z * 10, v: 16 + z * 40, a: t ? .4 + z * .45 : .5 + z * .5, r: Math.random() * 6.3, vr: (Math.random() - .5) * .7, p: Math.random() * 6.3, f: .35 + Math.random() * .6, d: 8 + Math.random() * 22 };
  }
  function size() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, mob ? 1.5 : 1.5);
    cv.width = w * dpr; cv.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function paused() { var d = D.getElementById('dr'); return D.hidden || (d && d.classList.contains('open')) }
  function draw(t) {
    raf = requestAnimationFrame(draw); if (t - last < step - 2) return;
    var dt = Math.min(.06, (t - last) / 1000); last = t; if (paused()) return;
    var wind = Math.sin(t / 7000) * 9 + Math.sin(t / 2900) * 4;
    x.clearRect(0, 0, w, h);
    for (var i = 0; i < fl.length; i++) {
      var f = fl[i]; f.y += f.v * dt; f.x += wind * (.4 + f.z) * dt; f.r += f.vr * dt;
      if (f.y > h + 30) { fl[i] = f = flake(1) } if (f.x < -40) f.x = w + 30; else if (f.x > w + 40) f.x = -30;
      var px = f.x + Math.sin(t / 1000 * f.f + f.p) * f.d; x.globalAlpha = f.a;
      if (f.t) { x.save(); x.translate(px, f.y); x.rotate(f.r); x.drawImage(spr[f.t], -f.s / 2, -f.s / 2, f.s, f.s); x.restore() }
      else x.drawImage(spr[0], px - f.s / 2, f.y - f.s / 2, f.s, f.s);
    }
    x.globalAlpha = 1;
  }
  function snow(v) {
    on = v; D.querySelectorAll('.wx-btn').forEach(function (b) { b.setAttribute('aria-pressed', v ? 'true' : 'false') });
    if (!v) { cancelAnimationFrame(raf); raf = 0; if (cv) { cv.remove(); cv = null } return }
    if (cv) return;
    cv = D.createElement('canvas'); cv.id = 'wxSnow'; cv.setAttribute('aria-hidden', 'true'); x = cv.getContext('2d'); D.body.appendChild(cv);
    size(); sprites(); fl = []; for (var i = 0, n = mob ? 26 : 80; i < n; i++) fl.push(flake()); raf = requestAnimationFrame(draw);
  }
  W.LumaSnow = { toggle: function () { snow(!on); try { localStorage.setItem(KEY, on ? '1' : '0') } catch (e) { } return on } };
  addEventListener('resize', function () { if (cv && Math.abs(innerWidth - w) + Math.max(0, innerHeight - h) > 0) size() });
  new MutationObserver(function () { if (cv) sprites() }).observe(H, { attributes: true, attributeFilter: ['class'] });

  function button() {
    if (D.querySelector('.wx-btn')) return true;
    var t = D.querySelector('.luma-theme-btn'), l = D.getElementById('lang'); if (!t && !l) return false;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'wx-btn'; b.title = 'Снег: включить или выключить'; b.setAttribute('aria-label', 'Снегопад'); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.innerHTML = FL; b.onclick = W.LumaSnow.toggle; (t || l).before(b); return true;
  }

  function scene() {
    if (H.classList.contains('ny')) return '<picture class="wx-scene"><source media="(max-width:760px)" srcset="img/ny-hero-m.jpg"><img src="img/ny-hero.jpg" alt="Новогодние подарки Luma Beauty под ёлкой" fetchpriority="high"></picture>';
    var n = H.classList.contains('dark') ? '-night' : '';
    return '<picture class="wx-scene"><source media="(max-width:760px)" srcset="img/winter-hero-m' + n + '.jpg"><img src="img/winter-hero' + n + '.jpg" alt="Зимняя коллекция ухода Ottie на снегу" fetchpriority="high"></picture>';
  }
  new MutationObserver(function () { var e = D.querySelector('.wx-scene'), n = H.classList.contains('dark'); if (e && !H.classList.contains('ny') && /night/.test(e.innerHTML) !== n) e.outerHTML = scene() }).observe(H, { attributes: true, attributeFilter: ['class'] });

  /* ---------- зимний баннер вместо первого слайда ---------- */
  var WI = '<div class="wx-panel"><div class="wx-eye">' + FL + '<span>Winter Beauty Collection</span></div><h2 class="wx-t">Зимний ритуал <em>сияния</em></h2>' +
      '<p class="wx-p">Питание и увлажнение для холодных дней. Оригинальный корейский уход с доставкой по всему Узбекистану.</p>' +
      '<div class="wx-btns"><a class="wx-cta" href="#catalog" onclick="if(window.LP&&LP.goConcern){LP.goConcern(\'hydra\');return false}"><span>Смотреть коллекцию</span> <i>→</i></a><a class="wx-ghost" href="gifts.html">Подарки</a></div></div>';
  var NY = '<div class="wx-panel"><div class="wx-eye">' + FL + '<span>New Year Collection 2027</span></div><h2 class="wx-t">Сияйте в <em>Новый год</em></h2>' +
      '<p class="wx-p">Корейская косметика в подарок маме, подруге и себе. Успейте выбрать до праздника.</p><div class="ny-cd" aria-label="До Нового года"><span><b>0</b><small>дней</small></span><span><b>00</b><small>часов</small></span><span><b>00</b><small>минут</small></span><span><b>00</b><small>секунд</small></span></div>' +
      '<div class="wx-btns"><a class="wx-cta" href="gifts.html"><span>Выбрать подарок</span> <i>→</i></a><a class="wx-ghost" href="#catalog">Весь каталог</a></div></div>';
  function hero() {
    var a = D.querySelector('#lpHeroP .hp-brand'); if (!a) return false; if (a.classList.contains('wx-hero')) return true;
    var p = null; try { p = P.find(function (q) { return q.id === 307 }) } catch (e) { }
    a.classList.add('wx-hero');
    a.innerHTML = scene() +
      (H.classList.contains('ny') ? NY : WI) +
      (p ? '<a class="wx-spot" href="product.html?id=307" aria-label="Крем Ottie Gold Prestige"><i></i><span>Крем Ottie Gold Prestige<b>' + String(typeof salePrice === 'function' ? salePrice(p) : p.p).replace(/\B(?=(\d{3})+$)/g, ' ') + ' сум</b></span></a>' : '');
    return true;
  }
  var IC = ['<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.400l-5.300 3 1.200-6L3.400 9.300l6-.7z"/>', '<path d="M4 5h16v11H10l-4 4v-4H4z"/><path d="M8.500 10.500h7"/>', '<path d="M3 6h11v10H3zM14 9h4l3 3.500V16h-7z"/><circle cx="7" cy="18" r="1.800"/><circle cx="17.500" cy="18" r="1.800"/>', '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13"/><path d="M12 7c-2-4-6-4-6-1.500S9 7 12 7s6 1 6-1.500S14 3 12 7z"/>'];
  function trust() { var e = D.querySelectorAll('.lw-trust em'); if (e.length < 4) return false; e.forEach(function (n, i) { if (IC[i]) n.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[i] + '</svg>' }); return true }

  /* ---------- переводы: ru, en, uz, kk, ko ---------- */
  var TR = [
    ['Сияйте в', 'Shine into the', 'Porlab kiring', 'Жарқырап кіріңіз', '빛나는'],
    ['Новый год', 'New Year', 'Yangi yilga', 'Жаңа жылға', '새해'],
    ['Корейская косметика в подарок маме, подруге и себе. Успейте выбрать до праздника.', 'Korean cosmetics as a gift for mum, a friend and yourself. Choose before the holiday.', 'Koreya kosmetikasi — onangizga, dugonangizga va o‘zingizga sovg‘a. Bayramgacha tanlab oling.', 'Корей косметикасы — анаңызға, құрбыңызға және өзіңізге сыйлық. Мерекеге дейін таңдап үлгеріңіз.', '엄마, 친구, 그리고 나를 위한 한국 화장품 선물. 연휴 전에 골라 보세요.'],
    ['дней', 'days', 'kun', 'күн', '일'], ['часов', 'hours', 'soat', 'сағат', '시간'], ['минут', 'minutes', 'daqiqa', 'минут', '분'], ['секунд', 'seconds', 'soniya', 'секунд', '초'],
    ['Выбрать подарок', 'Choose a gift', 'Sovg‘a tanlash', 'Сыйлық таңдау', '선물 고르기'],
    ['Весь каталог', 'Full catalogue', 'Butun katalog', 'Бүкіл каталог', '전체 카탈로그'],
    ['Крем Ottie Gold Prestige', 'Ottie Gold Prestige cream', 'Ottie Gold Prestige kremi', 'Ottie Gold Prestige кремі', 'Ottie 골드 프레스티지 크림'],
    ['Снегопад', 'Snowfall', 'Qor yog‘ishi', 'Қар жауу', '눈 효과'],
    ['Снег: включить или выключить', 'Snow on or off', 'Qorni yoqish yoki o‘chirish', 'Қарды қосу немесе өшіру', '눈 켜기/끄기']
  ];
  function i18n() { if (!W.LUMA_I18N_ADD) return false; try { W.LUMA_I18N_ADD(TR) } catch (e) { } return true }

  function until(f, n) { if (!f() && n) setTimeout(function () { until(f, n - 1) }, 120) }
  function init() { if (on) snow(true); until(button, 60); until(hero, 150); until(trust, 100); until(i18n, 100) }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})(window, document);
