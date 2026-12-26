/* Luma Beauty — установка сайта на экран телефона */
(function (W, D) {
  'use strict';
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(function () { });
  /* новогодняя иконка: до 15 января, потом сама возвращается обычная */
  var NY = Date.now() < Date.parse('2027-01-15T00:00:00+05:00'), ICON = NY ? '/img/app-ny-192.png' : '/img/logo-icon-192.png';
  if (NY) { var ml = D.querySelector('link[rel=manifest]'), al = D.querySelector('link[rel=apple-touch-icon]'); if (ml) ml.href = '/manifest-ny.webmanifest'; if (al) al.href = '/img/app-ny-180.png' }
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), inapp = /Instagram|FBAN|FBAV|Telegram/i.test(ua);
  var alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, phone = ios || /Android/.test(ua), ev = null;
  if (alone || !phone) return;
  var get = function (k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set = function (k, v) { try { localStorage.setItem(k, v) } catch (e) { } };
  var TR = [
    ['Luma на экране телефона', 'Luma on your phone', 'Luma telefoningizda', 'Luma телефоныңызда', '휴대폰에 Luma'],
    ['Открывается одним нажатием, как приложение. Скачивать ничего не нужно.', 'Opens in one tap, like an app. Nothing to download.', 'Ilova kabi bir bosishda ochiladi. Hech narsa yuklash shart emas.', 'Қосымша сияқты бір басумен ашылады. Ештеңе жүктеудің қажеті жоқ.', '앱처럼 한 번에 열립니다. 다운로드가 필요 없습니다.'],
    ['Приложение', 'App', 'Ilova', 'Қосымша', '앱'],
    ['Установите Luma на телефон', 'Install Luma on your phone', 'Luma’ni telefoningizga o‘rnating', 'Luma-ны телефонға орнатыңыз', 'Luma를 휴대폰에 설치하세요'],
    ['Иконка на экране, всегда под рукой', 'An icon on your screen, always at hand', 'Ekrandagi belgi, doim qo‘l ostida', 'Экрандағы белгіше, әрдайым қол астында', '홈 화면에서 바로 실행'],
    ['Открывается быстро и на весь экран', 'Opens fast, full screen', 'Tez va to‘liq ekranda ochiladi', 'Жылдам әрі толық экранда ашылады', '빠르게 전체 화면으로 열림'],
    ['Бесплатно, почти не занимает память', 'Free, takes almost no storage', 'Bepul, xotirani deyarli band qilmaydi', 'Тегін, жадты дерлік алмайды', '무료, 저장 공간 거의 없음'],
    ['Установить приложение', 'Install the app', 'Ilovani o‘rnatish', 'Қосымшаны орнату', '앱 설치'],
    ['Установить', 'Install', 'O‘rnatish', 'Орнату', '설치'],
    ['Как установить Luma', 'How to install Luma', 'Luma’ni qanday o‘rnatish', 'Luma-ны қалай орнату', 'Luma 설치 방법'],
    ['Нажмите «Поделиться» в браузере', 'Tap “Share” in the browser', 'Brauzerda “Ulashish” tugmasini bosing', 'Браузерде «Бөлісу» түймесін басыңыз', '브라우저에서 ‘공유’를 누르세요'],
    ['Выберите «На экран „Домой“»', 'Choose “Add to Home Screen”', '“Bosh ekranga” bandini tanlang', '«Негізгі экранға» дегенді таңдаңыз', '‘홈 화면에 추가’를 선택하세요'],
    ['Нажмите «Добавить»', 'Tap “Add”', '“Qo‘shish” tugmasini bosing', '«Қосу» түймесін басыңыз', '‘추가’를 누르세요'],
    ['Откройте меню браузера: три точки вверху', 'Open the browser menu: three dots at the top', 'Brauzer menyusini oching: tepadagi uch nuqta', 'Браузер мәзірін ашыңыз: жоғарыдағы үш нүкте', '상단의 점 3개 메뉴를 여세요'],
    ['Выберите «Добавить на главный экран»', 'Choose “Add to Home screen”', '“Bosh ekranga qo‘shish” bandini tanlang', '«Негізгі экранға қосу» дегенді таңдаңыз', '‘홈 화면에 추가’를 선택하세요'],
    ['Подтвердите установку', 'Confirm the installation', 'O‘rnatishni tasdiqlang', 'Орнатуды растаңыз', '설치를 확인하세요'],
    ['Сначала откройте lumabeauty.uz в Safari или Chrome: из Instagram и Telegram установить нельзя.', 'First open lumabeauty.uz in Safari or Chrome: it can’t be installed from Instagram or Telegram.', 'Avval lumabeauty.uz saytini Safari yoki Chrome’da oching: Instagram va Telegramdan o‘rnatib bo‘lmaydi.', 'Алдымен lumabeauty.uz сайтын Safari немесе Chrome-да ашыңыз: Instagram мен Telegram-нан орнату мүмкін емес.', '먼저 Safari나 Chrome에서 lumabeauty.uz를 여세요. Instagram과 Telegram에서는 설치할 수 없습니다.'],
    ['Понятно', 'Got it', 'Tushunarli', 'Түсінікті', '확인']
  ];
  (function f(n) { if (W.LUMA_I18N_ADD) { try { W.LUMA_I18N_ADD(TR) } catch (e) { } } else if (n) setTimeout(function () { f(n - 1) }, 150) })(60);
  var css = D.createElement('style');
  css.textContent = '.ap{display:flex;align-items:center;gap:14px;background:#0A2B21;color:#F4ECDB;border-radius:22px;padding:14px;margin:18px 12px;font-family:Jost,Arial,sans-serif;text-align:left}.ap img{width:58px;height:58px;border-radius:15px;flex:none}.ap-t{flex:1;min-width:0}.ap b{display:block;font-weight:500;font-size:17px;line-height:1.2;color:#FFF9EC}.ap span{display:block;font-size:14px;line-height:1.35;color:#D3DED4;margin-top:3px}.ap-go,.aps-ok{border:0!important;border-radius:99px;background:linear-gradient(110deg,#E9C77F,#F9EBC2 45%,#D8B062)!important;color:#2B2008!important;font:500 15px Jost,Arial,sans-serif;min-height:44px;padding:0 17px;flex:none;cursor:pointer}' +
    '.ap-f{position:fixed;z-index:95;left:0;right:0;bottom:calc(70px + env(safe-area-inset-bottom,0px));margin:0 10px;padding:12px 6px 12px 12px;gap:11px;box-shadow:0 0 0 1px #D8B06288,0 24px 44px -16px #04180fe0;animation:apin .45s cubic-bezier(.2,.8,.2,1)}.ap-f img{width:46px;height:46px;border-radius:12px}.ap-f .ap-t span{display:none}.ap-x{border:0!important;background:none!important;color:#D3DED4!important;width:40px;height:44px;font-size:22px;padding:0;flex:none;cursor:pointer}body.ap-on :is(#lwFab,#lwLbl,.lp-chat,.skin-fab){display:none!important}@keyframes apin{from{transform:translateY(120%)}}' +
    '.aps{position:fixed;inset:0;z-index:10050;background:#04180fb3;display:flex;align-items:flex-end}.aps>div{width:100%;box-sizing:border-box;background:#0A2B21;color:#F4ECDB;border-radius:26px 26px 0 0;padding:26px 22px calc(24px + env(safe-area-inset-bottom,0px));font-family:Jost,Arial,sans-serif}.aps h2{margin:0 0 14px;font:500 30px/1.1 "Cormorant Garamond",Georgia,serif;color:#FFF9EC}.aps ol{margin:0 0 20px;padding:0;list-style:none;counter-reset:a}.aps li{counter-increment:a;display:flex;align-items:center;gap:14px;padding:11px 0;font-size:17px;line-height:1.35}.aps li:before{content:counter(a);flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#F6E3B4;color:#2B2008;font-weight:500}.aps p{margin:0 0 16px;font-size:16px;line-height:1.45;color:#F6E3B4}.aps svg{flex:none;margin-left:auto}.aps-ok{width:100%;min-height:50px!important;font-size:16px!important}main>.ap,.ap-acc{margin:14px 0}.lp-st.ap-st .lp-stc img{object-fit:cover}.ap-sv{position:relative;width:min(430px,100%);height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:calc(60px + env(safe-area-inset-top,0px)) 26px calc(34px + env(safe-area-inset-bottom,0px));background:radial-gradient(circle at 50% 28%,#2C6B55 0,transparent 58%),#071F18;color:#F4ECDB;font-family:Jost,Arial,sans-serif}.ap-sv>i{position:absolute;left:14px;right:14px;top:calc(12px + env(safe-area-inset-top,0px));height:3px;border-radius:3px;background:#F6E3B4}.ap-sv>button.ap-sx{position:absolute;right:8px;top:calc(22px + env(safe-area-inset-top,0px));width:48px;height:48px;border:0!important;background:none!important;color:#F4ECDB!important;font-size:30px;cursor:pointer}.ap-sv>img{width:138px;height:138px;border-radius:32px;box-shadow:0 26px 50px -18px #000c,0 0 0 1px #F6E3B455;margin-bottom:28px}.ap-sv h2{margin:0 0 20px;font:500 clamp(34px,10vw,42px)/1.05 "Cormorant Garamond",Georgia,serif;color:#FFF9EC;text-wrap:balance}.ap-sv ul{list-style:none;margin:0 0 30px;padding:0;text-align:left}.ap-sv li{padding:7px 0 7px 32px;position:relative;font-size:17px;line-height:1.35}.ap-sv li:before{content:"";position:absolute;left:3px;top:11px;width:13px;height:7px;border:solid #EBCB86;border-width:0 0 2px 2px;transform:rotate(-45deg)}.ap-sv .ap-go{width:100%;min-height:54px;font-size:17px}@media(prefers-reduced-motion:reduce){.ap-f{animation:none}}';
  D.head.appendChild(css);
  function goal(n) { try { W.ym && ym(114302709, 'reachGoal', n) } catch (e) { } }
  function sheet() {
    var s = D.createElement('div'); s.className = 'aps'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', 'Как установить Luma');
    var share = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#EBCB86" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M8 7.5 12 3.5l4 4M7 11H5.5v9.5h13V11H17"/></svg>';
    var st = ios ? ['<span>Нажмите «Поделиться» в браузере</span>' + share, '<span>Выберите «На экран „Домой“»</span>', '<span>Нажмите «Добавить»</span>'] : ['<span>Откройте меню браузера: три точки вверху</span>', '<span>Выберите «Добавить на главный экран»</span>', '<span>Подтвердите установку</span>'];
    s.innerHTML = '<div><h2>Как установить Luma</h2>' + (inapp ? '<p>Сначала откройте lumabeauty.uz в Safari или Chrome: из Instagram и Telegram установить нельзя.</p>' : '') + '<ol>' + st.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ol><button type="button" class="aps-ok">Понятно</button></div>';
    s.addEventListener('click', function (e) { if (e.target === s || e.target.closest('.aps-ok')) s.remove() }); D.body.appendChild(s); s.querySelector('.aps-ok').focus();
  }
  function install() { closeBar(); goal('app_install_click'); if (ev) { var p = ev; ev = null; p.prompt(); p.userChoice.then(function (r) { if (r.outcome === 'accepted') done() }) } else sheet() }
  function done() { set('luma_app', 'yes'); goal('app_installed'); D.querySelectorAll('.ap').forEach(function (x) { x.remove() }); D.body.classList.remove('ap-on') }
  function closeBar() { var b = D.querySelector('.ap-f'); if (b) b.remove(); D.body.classList.remove('ap-on'); set('luma_app_no', Date.now()) }
  function make(fl) {
    var c = D.createElement('section'); c.className = 'ap' + (fl ? ' ap-f' : '');
    c.innerHTML = '<img src="' + ICON + '" alt="" width="58" height="58"><div class="ap-t"><b>Luma на экране телефона</b><span>Открывается одним нажатием, как приложение. Скачивать ничего не нужно.</span></div><button type="button" class="ap-go">Установить</button>' + (fl ? '<button type="button" class="ap-x" aria-label="Закрыть">×</button>' : '');
    c.querySelector('.ap-go').onclick = install; if (fl) c.querySelector('.ap-x').onclick = closeBar; return c;
  }
  /* история-кружок на главной, как в Instagram */
  function story() {
    set('luma_app_st', 1); var c = D.querySelector('.ap-st'); if (c) c.classList.add('seen'); goal('app_story');
    var v = D.createElement('div'); v.className = 'lp-story on ap-story'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Установите Luma на телефон');
    v.innerHTML = '<div class="ap-sv"><i></i><button type="button" class="ap-sx" aria-label="Закрыть">×</button><img src="' + ICON.replace('192', '512') + '" alt="" width="138" height="138"><h2>Установите Luma на телефон</h2><ul><li>Иконка на экране, всегда под рукой</li><li>Открывается быстро и на весь экран</li><li>Бесплатно, почти не занимает память</li></ul><button type="button" class="ap-go">Установить приложение</button></div>';
    function close() { v.remove(); D.body.classList.remove('lp-lock'); D.removeEventListener('keydown', key); if (c) c.focus() }
    function key(e) { if (e.key === 'Escape') close() }
    v.addEventListener('click', function (e) { if (e.target.closest('.ap-go')) { close(); install() } else if (e.target === v || e.target.closest('.ap-sx')) close() });
    D.addEventListener('keydown', key); D.body.appendChild(v); D.body.classList.add('lp-lock'); v.querySelector('.ap-go').focus();
  }
  function circle(k) {
    if (get('luma_app')) return; var r = D.querySelector('#lpStories .lp-stories');
    if (!r) { if (k) setTimeout(function () { circle(k - 1) }, 250); return }
    if (r.querySelector('.ap-st')) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'lp-st ap-st' + (get('luma_app_st') ? ' seen' : ''); b.setAttribute('role', 'listitem');
    b.innerHTML = '<span class="lp-stc"><img src="' + ICON + '" alt=""></span><small>Приложение</small>'; b.onclick = story; r.prepend(b);
  }
  /* аккаунт: карточка сразу под шапкой профиля; страница перерисовывается, поэтому следим за ней */
  function account() {
    var m = D.querySelector('main'); if (!m) return;
    var moves = 0;
    function put() { if (get('luma_app')) return; var a = m.querySelector('.hero,.guest'), c = m.querySelector('.ap-acc'); if (!a) return; if (c) { if (a.nextElementSibling !== c && moves++ < 20) a.after(c); return } c = make(0); c.classList.add('ap-acc'); c.querySelector('b').textContent = 'Установите Luma на телефон'; a.after(c) }
    new MutationObserver(put).observe(m, { childList: true, subtree: true }); put();
  }
  W.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ev = e; if (get('luma_app')) { set('luma_app', ''); start() } bar() });
  W.addEventListener('appinstalled', done);
  /* плашка снизу: с третьей открытой страницы, после закрытия не беспокоит 30 дней */
  var n = (+get('luma_app_n') || 0) + 1; set('luma_app_n', n);
  function bar() {
    if (n < 3 || inapp || get('luma_app') || Date.now() - (+get('luma_app_no') || 0) < 2592e6 || D.querySelector('.ap-f') || bar.t || /corporate|product|account/.test(location.pathname)) return;
    var tries = 0, busy = function () { return [].some.call(D.querySelectorAll('#dr.open,#md.on,.lp-sheet.on,.aps,.lw-ck,.wl-pill'), function (x) { return getComputedStyle(x).display !== 'none' }) };
    bar.t = setTimeout(function go() { if (busy()) { if (++tries < 20) setTimeout(go, 5000); return } D.body.appendChild(make(1)); D.body.classList.add('ap-on') }, 12000);
  }
  function inline(k) { if (get('luma_app')) return; var f = D.getElementById('lpFoot'); if (f) f.parentNode.insertBefore(make(0), f); else if (k) setTimeout(function () { inline(k - 1) }, 200) }
  function start() { if (/account/.test(location.pathname)) account(); else { inline(50); circle(80) } }
  start(); if (ios) bar();
})(window, document);
