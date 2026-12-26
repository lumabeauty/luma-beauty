/* Luma Beauty — приветствие и регистрация при запуске приложения.
   Аккаунт создаётся так же, как на сайте: телефон + пароль (phoneEmail, sb, loadUser из index.html). */
(function (W, D) {
  'use strict';
  var H = D.documentElement; if (!H.classList.contains('aw-on') || W.LUMA_AW) return; W.LUMA_AW = 1;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, NY = Date.now() < Date.parse('2027-01-15T00:00:00+05:00');
  var TR = [
    ['Добро пожаловать в Luma', 'Welcome to Luma', 'Luma’ga xush kelibsiz', 'Luma-ға қош келдіңіз', 'Luma에 오신 것을 환영합니다'],
    ['Кэшбэк с каждого заказа и история покупок в одном месте', 'Cashback on every order and your purchase history in one place', 'Har bir buyurtmadan keshbek va xaridlar tarixi bir joyda', 'Әр тапсырыстан кэшбэк және сатып алу тарихы бір жерде', '모든 주문 캐시백과 구매 내역을 한곳에서'],
    ['Создать аккаунт', 'Create account', 'Akkaunt yaratish', 'Аккаунт жасау', '계정 만들기'], ['У меня уже есть аккаунт', 'I already have an account', 'Menda akkaunt bor', 'Менде аккаунт бар', '이미 계정이 있어요'],
    ['Посмотреть без регистрации', 'Browse without an account', 'Ro‘yxatdan o‘tmasdan ko‘rish', 'Тіркелмей қарау', '가입 없이 둘러보기'],
    ['Как вас зовут?', 'What’s your name?', 'Ismingiz nima?', 'Атыңыз кім?', '이름이 무엇인가요?'], ['Так мы будем к вам обращаться', 'This is how we’ll address you', 'Sizga shunday murojaat qilamiz', 'Сізге осылай жүгінеміз', '이렇게 불러 드릴게요'],
    ['Приятно познакомиться,', 'Nice to meet you,', 'Tanishganimdan xursandman,', 'Танысқаныма қуаныштымын,', '반가워요,'], ['Укажите номер, по нему вы будете входить', 'Enter your number, you’ll use it to log in', 'Raqamingizni kiriting, u orqali kirasiz', 'Нөміріңізді жазыңыз, сол арқылы кіресіз', '로그인에 사용할 번호를 입력하세요'],
    ['Придумайте пароль', 'Create a password', 'Parol o‘ylab toping', 'Құпиясөз ойлап табыңыз', '비밀번호를 만드세요'], ['Минимум 6 символов', 'At least 6 characters', 'Kamida 6 ta belgi', 'Кемінде 6 таңба', '6자 이상'],
    ['Дальше', 'Next', 'Davom etish', 'Әрі қарай', '다음'], ['С возвращением', 'Welcome back', 'Qaytganingizdan xursandmiz', 'Қайта келуіңізбен', '다시 오셨네요'], ['Войдите по номеру телефона', 'Log in with your phone number', 'Telefon raqami orqali kiring', 'Телефон нөмірімен кіріңіз', '전화번호로 로그인하세요'],
    ['Готово,', 'All set,', 'Tayyor,', 'Дайын,', '완료되었습니다,'], ['Рады видеть,', 'Good to see you,', 'Ko‘rganimizdan xursandmiz,', 'Көргенімізге қуаныштымыз,', '반갑습니다,'], ['Аккаунт создан. Вот подарок к первому заказу:', 'Your account is ready. Here’s a gift for your first order:', 'Akkaunt yaratildi. Birinchi buyurtma uchun sovg‘a:', 'Аккаунт жасалды. Бірінші тапсырысқа сыйлық:', '계정이 만들어졌습니다. 첫 주문 선물입니다:'],
    ['−10% на первый заказ. Нажмите, чтобы скопировать', '−10% on your first order. Tap to copy', 'Birinchi buyurtmaga −10%. Nusxalash uchun bosing', 'Бірінші тапсырысқа −10%. Көшіру үшін басыңыз', '첫 주문 10% 할인. 눌러서 복사'], ['Скопировано. Введите в корзине', 'Copied. Enter it in the cart', 'Nusxalandi. Savatda kiriting', 'Көшірілді. Себетте енгізіңіз', '복사됨. 장바구니에 입력하세요'],
    ['За покупками', 'Start shopping', 'Xaridga', 'Сатып алуға', '쇼핑하기'], ['Ваше имя', 'Your name', 'Ismingiz', 'Атыңыз', '이름'], ['Ваш пароль', 'Your password', 'Parolingiz', 'Құпиясөзіңіз', '비밀번호'], ['Войти', 'Log in', 'Kirish', 'Кіру', '로그인'],
    ['Войти по e-mail или восстановить пароль', 'Log in by e-mail or reset password', 'E-mail orqali kirish yoki parolni tiklash', 'E-mail арқылы кіру немесе құпиясөзді қалпына келтіру', '이메일 로그인 또는 비밀번호 재설정'],
    ['Зарегистрироваться', 'Sign up', 'Ro‘yxatdan o‘tish', 'Тіркелу', '가입하기'], ['Нажимая кнопку, вы соглашаетесь на обработку персональных данных.', 'By tapping the button you agree to personal data processing.', 'Tugmani bosib, shaxsiy ma’lumotlarni qayta ishlashga rozilik bildirasiz.', 'Түймені басу арқылы жеке деректерді өңдеуге келісесіз.', '버튼을 누르면 개인정보 처리에 동의하게 됩니다.'],
    ['Введите ваше имя', 'Enter your name', 'Ismingizni kiriting', 'Атыңызды енгізіңіз', '이름을 입력하세요'], ['Введите номер полностью', 'Enter the full number', 'Raqamni to‘liq kiriting', 'Нөмірді толық енгізіңіз', '번호를 모두 입력하세요'], ['Пароль должен быть не короче 6 символов', 'Password must be at least 6 characters', 'Parol kamida 6 ta belgidan iborat bo‘lsin', 'Құпиясөз кемінде 6 таңба болуы керек', '비밀번호는 6자 이상이어야 합니다'], ['Введите пароль', 'Enter your password', 'Parolni kiriting', 'Құпиясөзді енгізіңіз', '비밀번호를 입력하세요'],
    ['Этот номер уже зарегистрирован.', 'This number is already registered.', 'Bu raqam allaqachon ro‘yxatdan o‘tgan.', 'Бұл нөмір тіркелген.', '이미 등록된 번호입니다.'], ['Неверный номер или пароль', 'Wrong number or password', 'Raqam yoki parol noto‘g‘ri', 'Нөмір немесе құпиясөз қате', '번호 또는 비밀번호가 올바르지 않습니다'],
    ['Слишком простой пароль. Придумайте пароль посложнее.', 'Password is too weak. Try a stronger one.', 'Parol juda oddiy. Murakkabroq parol tanlang.', 'Құпиясөз тым оңай. Күрделірек ойлап табыңыз.', '비밀번호가 너무 쉽습니다. 더 복잡하게 만드세요.'], ['Слишком много попыток. Повторите чуть позже.', 'Too many attempts. Try again a bit later.', 'Urinishlar ko‘p. Birozdan keyin qayta urining.', 'Әрекет тым көп. Сәл кейінірек қайталаңыз.', '시도가 너무 많습니다. 잠시 후 다시 시도하세요.'], ['Нет соединения с интернетом. Проверьте сеть и попробуйте снова.', 'No internet connection. Check the network and try again.', 'Internet yo‘q. Tarmoqni tekshirib, qayta urining.', 'Интернет жоқ. Желіні тексеріп, қайталаңыз.', '인터넷 연결이 없습니다. 확인 후 다시 시도하세요.'], ['Что-то пошло не так. Попробуйте ещё раз.', 'Something went wrong. Please try again.', 'Xatolik yuz berdi. Qayta urinib ko‘ring.', 'Бірдеңе дұрыс болмады. Қайталап көріңіз.', '문제가 발생했습니다. 다시 시도하세요.']
  ];
  (function f(n) { if (W.LUMA_I18N_ADD) { try { W.LUMA_I18N_ADD(TR) } catch (e) { } } else if (n) setTimeout(function () { f(n - 1) }, 100) })(80);
  var eye = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var tel = function (id) { return '<div class="aw-in"><span class="aw-cc">+998</span><input id="' + id + '" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="90 123 45 67" aria-label="Телефон" maxlength="17"></div>' };
  var pw = function (id, ac, ph) { return '<div class="aw-in"><input id="' + id + '" type="password" autocomplete="' + ac + '" placeholder="' + ph + '" aria-label="' + ph + '" maxlength="72"><button type="button" class="aw-eye" aria-label="Показать пароль" aria-pressed="false">' + eye + '</button></div>' };
  var er = '<p class="aw-er" role="alert"></p>', A = D.createElement('div');
  A.className = 'aw'; A.dataset.s = 'splash'; A.setAttribute('role', 'dialog'); A.setAttribute('aria-modal', 'true'); A.setAttribute('aria-label', 'Luma Beauty');
  A.innerHTML = '<canvas aria-hidden="true"></canvas><div class="aw-top"><button type="button" class="aw-back" aria-label="Назад"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><div class="aw-logo" role="img" aria-label="Luma Beauty"><i></i></div><select class="langsel aw-lang" aria-label="Language"><option value="ru">RU</option><option value="uz">UZ</option><option value="en">EN</option><option value="kk">KZ</option><option value="ko">KR</option></select></div>' +
    '<div class="aw-scene" aria-hidden="true"><div class="aw-ring"><div class="g"></div><svg class="o" viewBox="0 0 100 100"><defs><linearGradient id="awg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6DC"/><stop offset="1" stop-color="#D8B062"/></linearGradient></defs><circle class="t" cx="50" cy="50" r="49"/><circle class="p" cx="50" cy="50" r="49" pathLength="100"/></svg><div class="f"></div>' +
    [['p1', 'pl-foam'], ['p2', 'pl-toner'], ['p3', 'pl-sun'], ['p4', 'pl-cream']].map(function (x) { return '<div class="aw-pr ' + x[0] + '"><img src="img/aw/' + x[1] + '.webp?v=2" alt=""></div>' }).join('') + (NY ? '<svg class="s" viewBox="0 0 24 24"><path d="M12 1.6l3 6.9 7.4.7-5.6 4.9 1.7 7.3L12 17.5l-6.5 3.9 1.7-7.3L1.6 9.2 9 8.5z" fill="#F4CF7C" stroke="#FFF6DC" stroke-width=".7" stroke-linejoin="round"/></svg>' : '') + '</div></div>' +
    '<div class="aw-panel"><section class="aw-p" data-p="hello"><h2>Добро пожаловать в Luma</h2><p>Кэшбэк с каждого заказа и история покупок в одном месте</p><button type="button" class="aw-b" data-go="name">Создать аккаунт</button><button type="button" class="aw-o" data-go="login">У меня уже есть аккаунт</button><button type="button" class="aw-l" data-skip>Посмотреть без регистрации</button></section>' +
    '<form class="aw-p" data-p="name" novalidate><h2>Как вас зовут?</h2><p>Так мы будем к вам обращаться</p><div class="aw-in"><input id="awN" autocomplete="given-name" autocapitalize="words" maxlength="60" placeholder="Ваше имя" aria-label="Ваше имя"></div>' + er + '<button class="aw-b">Дальше</button></form>' +
    '<form class="aw-p" data-p="phone" novalidate><h2><span>Приятно познакомиться,</span> <em data-n></em></h2><p>Укажите номер, по нему вы будете входить</p>' + tel('awT') + er + '<button class="aw-b">Дальше</button></form>' +
    '<form class="aw-p" data-p="pass" novalidate><h2>Придумайте пароль</h2><input class="aw-hp" id="awU" autocomplete="username" tabindex="-1" aria-hidden="true">' + pw('awP', 'new-password', 'Минимум 6 символов') + er + '<button class="aw-b">Зарегистрироваться</button><small>Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</small></form>' +
    '<form class="aw-p" data-p="login" novalidate><h2>С возвращением</h2><p>Войдите по номеру телефона</p>' + tel('awLT') + pw('awLP', 'current-password', 'Ваш пароль') + er + '<button class="aw-b">Войти</button><button type="button" class="aw-l" data-more>Войти по e-mail или восстановить пароль</button></form>' +
    '<section class="aw-p" data-p="done"><h2><span data-hi>Готово,</span> <em data-n></em></h2><div data-new><p>Аккаунт создан. Вот подарок к первому заказу:</p><button type="button" class="aw-tk"><b data-noi18n>NEW</b><span>−10% на первый заказ. Нажмите, чтобы скопировать</span></button></div><button type="button" class="aw-b" data-end>За покупками</button></section></div>';
  var q = function (s, r) { return (r || A).querySelector(s) }, qa = function (s) { return [].slice.call(A.querySelectorAll(s)) };
  var hid = [].filter.call(D.body.children, function (x) { return !/SCRIPT|STYLE|LINK/.test(x.tagName) && !x.inert }); hid.forEach(function (x) { x.inert = true });
  D.body.appendChild(A);
  var lang = q('.aw-lang'); lang.value = W.LUMA_LANG || 'ru'; lang.onchange = function () { W.setLang && W.setLang(lang.value) };
  function goal(n) { try { W.ym && ym(114302709, 'reachGoal', n) } catch (e) { } }

  /* ---- золотая пыль и снег ---- */
  var cv = q('canvas'), x = cv.getContext('2d'), P = [], F = [], live = true, dp = Math.min(2, W.devicePixelRatio || 1), cw, ch;
  function size() { cw = A.clientWidth; ch = Math.max(A.clientHeight, 300); cv.width = cw * dp; cv.height = ch * dp }
  function spark(n) { var r = q('.aw-ring').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = 2 + Math.random() * 6; F.push({ x: cx + Math.cos(a) * r.width * .48, y: cy + Math.sin(a) * r.width * .48, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, l: 1, s: 1.5 + Math.random() * 3.5, c: ['#FFF3CF', '#EBCB86', '#D8B062', '#E8485F'][i % (NY ? 4 : 3)], r: Math.random() * 6 }) } }
  size(); W.addEventListener('resize', size);
  if (!calm) {
    for (var i = 0; i < 46; i++) P.push({ x: Math.random(), y: Math.random(), s: .7 + Math.random() * 2, v: .0004 + Math.random() * .0011, w: Math.random() * 6.3, g: i % (NY ? 2 : 99) });
    (function fr() {
      if (!live) return; requestAnimationFrame(fr); if (D.hidden) return; x.setTransform(dp, 0, 0, dp, 0, 0); x.clearRect(0, 0, cw, ch);
      P.forEach(function (p) { p.w += .015; p.y += p.g ? p.v : -p.v; if (p.y > 1.02) p.y = -.02; if (p.y < -.02) p.y = 1.02; x.globalAlpha = .35 + .35 * Math.sin(p.w * 1.7); x.fillStyle = p.g ? '#fff' : '#F6DDA0'; x.beginPath(); x.arc(p.x * cw + Math.sin(p.w) * 10, p.y * ch, p.s, 0, 6.3); x.fill() });
      F = F.filter(function (f) { f.x += f.vx; f.y += f.vy; f.vx *= .97; f.vy = f.vy * .97 + .11; f.l -= .011; f.r += .15; if (f.l <= 0) return false; x.globalAlpha = Math.min(1, f.l * 1.6); x.fillStyle = f.c; x.save(); x.translate(f.x, f.y); x.rotate(f.r); x.fillRect(-f.s, -f.s * .5, f.s * 2, f.s); x.restore(); return true }); x.globalAlpha = 1;
    })();
  }

  /* ---- шаги ---- */
  var ORDER = ['splash', 'hello', 'login', 'name', 'phone', 'pass', 'done'], RING = { splash: 100, hello: 100, login: 100, name: 6, phone: 38, pass: 70, done: 100 }, cur = 'splash', busy = false, S = { name: '', phone: '' };
  function ring(p) { q('.aw-ring').style.setProperty('--p', p) }
  function go(s) {
    qa('.aw-p').forEach(function (p) { p.classList.toggle('on', p.dataset.p === s); p.classList.toggle('was', ORDER.indexOf(p.dataset.p) < ORDER.indexOf(s)) });
    cur = s; A.dataset.s = s; ring(RING[s]); qa('[data-n]').forEach(function (e) { e.textContent = S.name });
    var f = q('.aw-p.on input:not(.aw-hp)'); if (f) f.focus({ preventScroll: true }); else { var h = q('.aw-p.on h2'); if (h && s === 'done') { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }) } if (D.activeElement && /INPUT/.test(D.activeElement.tagName)) D.activeElement.blur() }
  }
  function err(m, inp, act) {
    var p = q('.aw-p.on'), e = q('.aw-er', p); e.textContent = ''; var s = D.createElement('span'); s.textContent = m; e.appendChild(s);
    if (act) { var b = D.createElement('button'); b.type = 'button'; b.textContent = act[0]; b.onclick = act[1]; e.append(' ', b) }
    var w = inp ? inp.closest('.aw-in') : q('.aw-in', p); w.classList.add('bad'); w.classList.remove('aw-shake'); void w.offsetWidth; w.classList.add('aw-shake'); if (inp) inp.focus({ preventScroll: true });
    p.addEventListener('input', function () { e.textContent = ''; w.classList.remove('bad') }, { once: true });
  }
  function fail(e, login) {
    try { console.warn('[auth]', e && (e.code || e.message)) } catch (z) { } var c = String((e && (e.code || e.error_code)) || ''), m = String((e && e.message) || e || '').toLowerCase();
    if (c === 'user_already_exists' || c === 'phone_exists' || m.indexOf('already') > -1) return err('Этот номер уже зарегистрирован.', null, ['Войти', function () { q('#awLT').value = q('#awT').value; go('login'); q('#awLP').focus() }]);
    if (c === 'invalid_credentials' || m.indexOf('invalid login') > -1) return err('Неверный номер или пароль', q('#awLP'));
    if (c === 'weak_password' || m.indexOf('password should') > -1) return err('Слишком простой пароль. Придумайте пароль посложнее.', q('#awP'));
    if (c.indexOf('over_') === 0 || m.indexOf('rate limit') > -1 || m.indexOf('security purposes') > -1) return err('Слишком много попыток. Повторите чуть позже.');
    if (m.indexOf('fetch') > -1 || m.indexOf('network') > -1 || m.indexOf('load failed') > -1) return err('Нет соединения с интернетом. Проверьте сеть и попробуйте снова.');
    err('Что-то пошло не так. Попробуйте ещё раз.');
  }
  function digits(i) { return i.value.replace(/\D/g, '') }
  qa('input[type=tel]').forEach(function (i) { i.addEventListener('input', function () { var d = digits(i); if (d.length > 9 && d.indexOf('998') === 0) d = d.slice(3); i.value = fmtPhone(d) }) });
  qa('.aw-eye').forEach(function (b) { b.onclick = function () { var i = b.previousElementSibling, s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.setAttribute('aria-pressed', s); i.focus() } });
  async function enter(fresh) {
    await loadUser(); if (!user) throw { message: 'no session' }; S.name = user.name || S.name;
    q('[data-hi]').textContent = fresh ? 'Готово,' : 'Рады видеть,'; q('[data-new]').hidden = !fresh; go('done'); setTimeout(function () { if (!calm) spark(120) }, 700); goal(fresh ? 'app_signup' : 'app_login'); try { sessionStorage.setItem('luma_aw', 1) } catch (e) { }
  }
  async function run(fn, login) { if (busy) return; busy = true; var b = q('.aw-p.on .aw-b'); b.disabled = true; b.setAttribute('aria-busy', 'true'); try { await fn() } catch (e) { b.disabled = false; fail(e, login) } finally { busy = false; b.disabled = false; b.removeAttribute('aria-busy') } }
  qa('form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var s = f.dataset.p, i, d;
      if (s === 'name') { i = q('#awN'); S.name = i.value.trim().replace(/\s+/g, ' '); return S.name.length < 2 ? err('Введите ваше имя', i) : go('phone') }
      if (s === 'phone') { i = q('#awT'); S.phone = digits(i); if (S.phone.length !== 9) return err('Введите номер полностью', i); q('#awU').value = '+998' + S.phone; return go('pass') }
      if (s === 'pass') {
        i = q('#awP'); var w = i.value; if (w.length < 6) return err('Пароль должен быть не короче 6 символов', i);
        return run(async function () {
          var r = await sb.auth.signUp({ email: phoneEmail(S.phone), password: w, options: { data: { name: S.name, phone: '+998' + S.phone } } }); if (r.error) throw r.error;
          var u = r.data && r.data.user; if (u && Array.isArray(u.identities) && !u.identities.length) throw { code: 'user_already_exists' };
          if (!r.data.session) { var t = await sb.auth.signInWithPassword({ email: phoneEmail(S.phone), password: w }); if (t.error) throw t.error }
          await enter(true);
        });
      }
      i = q('#awLT'); d = digits(i); if (d.length !== 9) return err('Введите номер полностью', i); var k = q('#awLP'); if (!k.value) return err('Введите пароль', k);
      run(async function () { var r = await sb.auth.signInWithPassword({ email: phoneEmail(d), password: k.value }); if (r.error) throw r.error; await enter(false) }, 1);
    });
  });
  function close(cb) {
    try { sessionStorage.setItem('luma_aw', 1) } catch (e) { } if (D.activeElement) D.activeElement.blur(); H.classList.remove('aw-on'); hid.forEach(function (y) { y.inert = false }); A.classList.add('bye');
    setTimeout(function () { live = false; A.remove(); W.removeEventListener('resize', size); if (cb) cb() }, calm ? 50 : 750);
  }
  A.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || busy) return;
    if (t.dataset.go) return go(t.dataset.go);
    if (t.classList.contains('aw-back')) return go({ name: 'hello', login: 'hello', phone: 'name', pass: 'phone' }[cur]);
    if (t.hasAttribute('data-skip')) { goal('app_skip'); return close() } if (t.hasAttribute('data-end')) return close();
    if (t.hasAttribute('data-more')) return close(function () { LA.emailMode = true; acct('in') });
    if (t.classList.contains('aw-tk')) { try { navigator.clipboard.writeText('NEW').catch(function () { }) } catch (z) { } q('span', t).textContent = 'Скопировано. Введите в корзине' }
  });
  /* клавиатура: держим поле и кнопку над ней */
  var vv = W.visualViewport; function fit() { if (!vv) return; var kb = W.innerHeight - vv.height > 140 || vv.height < 430; A.style.height = vv.height + 'px'; A.style.top = vv.offsetTop + 'px'; A.classList.toggle('kb', kb && /name|phone|pass|login/.test(cur)) }
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit) }
  requestAnimationFrame(function () { requestAnimationFrame(function () { ring(100) }) }); setTimeout(function () { go('hello') }, calm ? 100 : 2100); goal('app_open_guest');
})(window, document);
