/* Luma Beauty — корпоративные подарки: данные, страница corporate.html и блок на главной.
   Чтобы поменять цену или состав, правьте список BOX. Заявка уходит в partner_requests → Telegram. */
(function (W, D) {
  'use strict';
  // k — фото img/corp/<k>.jpg, p — цена, c — кому (her/him/any), ids — товары сайта для расчёта выгоды
  var BOX = [
    { k: 'carori', p: 150000, c: 'any', t: 'Carori Rabbit', d: 'Аромат в подарочной коробке' },
    { k: 'zeitun-liquid-gold', p: 200000, c: 'her', t: 'Zeitun Liquid Gold', d: '3 мерцающих масла для тела и мыло бельди' },
    { k: 'ethereal', p: 250000, c: 'her', t: 'Ethereal Path', d: 'Парфюм 30 мл, один из трёх ароматов на выбор' },
    { k: 'zeitun-revival', p: 300000, c: 'her', t: 'Zeitun Sense of Revival', d: 'Шампунь, кондиционер и массажное масло' },
    { k: 'zeitun-lamination', p: 300000, c: 'her', t: 'Zeitun Wellness', d: 'Кондиционер с эффектом ламинирования и 2 средства ухода' },
    { k: 'sophy-soapy', p: 350000, c: 'any', t: 'Duft&Doft Sophy Soapy', d: 'Гель для душа, скраб и шампунь по 500 мл' },
    { k: 'bright-rainbow', p: 350000, c: 'her', t: 'Bright Rainbow', d: 'Парфюмерная вода Sellion, 75 мл' },
    { k: 'milowi-unni', p: 400000, c: 'any', t: 'Milowi + UNNI BOMNAL', d: 'Пилинг-скатка, пенка для умывания и тонер', ids: [282, 286, 277] },
    { k: 'aloe-coconut', p: 400000, c: 'any', t: 'Алоэ, ромашка и кокос', d: 'Скраб для тела, успокаивающий гель и лосьон' },
    { k: 'pink-breeze-mask', p: 400000, c: 'her', t: 'Pink Breeze Collagen', d: 'Парфюм, 2 спрея и коллагеновая маска Duft&Doft' },
    { k: 'uazan-bear', p: 400000, c: 'her', t: 'UAZAN с мишкой', d: '3 средства в подарочных коробках и мягкая игрушка' },
    { k: 'uazan-trio', p: 400000, c: 'any', t: 'UAZAN Perfume Trio', d: '3 парфюмированных средства ухода' },
    { k: 'uazan-blue', p: 400000, c: 'any', t: 'UAZAN Royal Blue', d: 'Гель для душа, шампунь и средство ухода' },
    { k: 'wraith', p: 400000, c: 'him', t: 'Spectre Wraith', d: 'Мужская парфюмерная вода, 80 мл' },
    { k: 'pink-breeze', p: 500000, c: 'her', t: 'Pink Breeze Big Box', d: 'Парфюм, спрей, гель для душа, лосьон и крем для рук' },
    { k: 'periline', p: 550000, c: 'her', t: 'Periline Gold Prestige', d: 'Пенка, тонер, крем и солнцезащитный крем SPF 50+' },
    { k: 'zeitun-body', p: 600000, c: 'her', t: 'Zeitun SPA', d: 'Молочко, мерцающее масло, баттер, бельди и масло для волос' },
    { k: 'diamond-gold', p: 600000, c: 'her', t: 'Diamond & Gold', d: 'Крем для глаз, сыворотка с коллагеном, ампула 24K Gold и крем Vifoxxi' },
    { k: 'zeitun-men', p: 650000, c: 'him', t: 'Zeitun для мужчин', d: 'Шампуни, гель для душа и сыворотки, 6 средств' },
    { k: 'zeitun-wedding', p: 700000, c: 'her', t: 'Zeitun Wedding Day', d: 'Тоник, гель, кремы, маска и масло Glow Gold' },
    { k: 'zeitun-saida', p: 850000, c: 'her', t: 'Zeitun Premium Saida', d: 'Гель, тонер, эссенция, дневной крем и ночной бальзам' },
    { k: 'zeitun-luxury', p: 1000000, c: 'her', t: 'Luxury Beauty Ritual', d: 'Премиальный набор Zeitun для лица, крем и бальзам Saida' },
    { k: 'dessi-glow', p: 1200000, c: 'her', t: 'DESSI Glow', d: 'Тени, румяна, хайлайтер, тональная основа и блеск' },
    { k: 'dessi-big', p: 1700000, c: 'her', t: 'DESSI Total Look', d: 'Большая палетка, румяна, пудра, тинт для лица и блеск' },
    { k: 'ottie-gold', p: 1850000, c: 'her', t: 'Ottie Gold Prestige', d: 'Вся линия с золотом: 6 средств для лица', ids: [305, 304, 296, 298, 307, 306] },
    { k: 'ottie-platinum', p: 2000000, c: 'her', t: 'Ottie Platinum Aura', d: 'Платиновая линия: 5 средств для лица' }
  ];
  var TR = [
    ['Подарочные боксы', 'Gift boxes', 'Sovg‘a to‘plamlari', 'Сыйлық жинақтары', '선물 세트'],
    ['Для корпоратива', 'Corporate gifts', 'Korporativ uchun', 'Корпоративке', '기업 선물'],
    ['Корпоративные подарки', 'Corporate gifts', 'Korporativ sovg‘alar', 'Корпоративтік сыйлықтар', '기업 선물'],
    ['Подарки для вашей команды', 'Gifts for your team', 'Jamoangiz uchun sovg‘alar', 'Командаңызға сыйлықтар', '팀을 위한 선물'],
    ['Подарки для', 'Gifts for', 'Sovg‘alar', 'Сыйлықтар', '선물'], ['вашей команды', 'your team', 'jamoangiz uchun', 'командаңызға', '우리 팀을 위한'],
    ['Готовые боксы с косметикой и парфюмом для сотрудников и партнёров. Выберите бюджет, а мы соберём и доставим.', 'Ready boxes of cosmetics and perfume for staff and partners. Choose a budget, we pack and deliver.', 'Xodimlar va hamkorlar uchun kosmetika va atirli tayyor to‘plamlar. Byudjetni tanlang, yig‘ib yetkazib beramiz.', 'Қызметкерлер мен серіктестерге арналған дайын жинақтар. Бюджетті таңдаңыз, біз жинап жеткіземіз.', '직원과 파트너를 위한 화장품·향수 선물 세트. 예산만 고르면 포장과 배송은 저희가 합니다.'],
    ['Выбрать бокс', 'Choose a box', 'To‘plam tanlash', 'Жинақ таңдау', '세트 고르기'], ['Смотреть все боксы', 'See all boxes', 'Barcha to‘plamlar', 'Барлық жинақтар', '모든 세트 보기'],
    ['Получить расчёт', 'Get a quote', 'Hisob-kitob olish', 'Есептеме алу', '견적 받기'],
    ['Все', 'All', 'Hammasi', 'Барлығы', '전체'], ['до 300 000', 'up to 300 000', '300 000 gacha', '300 000 дейін', '300 000 이하'], ['от 1 200 000', 'from 1 200 000', '1 200 000 dan', '1 200 000 бастап', '1 200 000 이상'],
    ['Для неё', 'For her', 'Ayollar uchun', 'Әйелдерге', '여성용'], ['Для него', 'For him', 'Erkaklar uchun', 'Ерлерге', '남성용'], ['Кому угодно', 'All', 'Hammaga', 'Барлығына', '전체 대상'],
    ['Бюджет на человека, сум', 'Budget per person, sum', 'Bir kishiga byudjet, so‘m', 'Бір адамға бюджет, сум', '1인당 예산 (숨)'], ['Кому', 'For whom', 'Kimga', 'Кімге', '대상'],
    ['Добавить', 'Add', 'Qo‘shish', 'Қосу', '담기'], ['Ваша подборка', 'Your selection', 'Tanlovingiz', 'Таңдауыңыз', '선택 목록'],
    ['Выберите бокс выше, и здесь появится расчёт. Или просто оставьте телефон, поможем подобрать.', 'Choose a box above to see the estimate here. Or leave your phone and we will help.', 'Yuqoridan to‘plam tanlang, hisob shu yerda chiqadi. Yoki telefon qoldiring, yordam beramiz.', 'Жоғарыдан жинақ таңдаңыз, есеп осында шығады. Немесе телефон қалдырыңыз, көмектесеміз.', '위에서 세트를 고르면 견적이 여기 표시됩니다. 연락처만 남기셔도 도와드립니다.'],
    ['Итого', 'Total', 'Jami', 'Барлығы', '합계'], ['При большом заказе договоримся о цене.', 'For large orders we will agree on a price.', 'Katta buyurtmada narx bo‘yicha kelishamiz.', 'Үлкен тапсырыста баға туралы келісеміз.', '대량 주문은 가격을 협의합니다.'],
    ['Отправить заявку', 'Send request', 'So‘rov yuborish', 'Өтінім жіберу', '문의 보내기'], ['Ваше имя', 'Your name', 'Ismingiz', 'Атыңыз', '이름'], ['Компания', 'Company', 'Kompaniya', 'Компания', '회사'], ['Телефон', 'Phone', 'Telefon', 'Телефон', '전화'],
    ['Пожелания: сколько человек, к какому числу', 'Notes: how many people, by what date', 'Istaklar: necha kishi, qaysi sanaga', 'Тілектер: қанша адам, қай күнге', '요청사항: 인원, 희망 날짜'],
    ['Как это работает', 'How it works', 'Qanday ishlaydi', 'Қалай жұмыс істейді', '진행 방법'],
    ['Выбираете боксы', 'You choose boxes', 'To‘plamlarni tanlaysiz', 'Жинақтарды таңдайсыз', '세트 선택'], ['Можно разные: одни сотрудникам, другие партнёрам.', 'Mix them: some for staff, others for partners.', 'Har xil bo‘lishi mumkin: xodimlarga va hamkorlarga.', 'Әртүрлі болады: қызметкерлерге және серіктестерге.', '직원용과 파트너용을 섞어도 됩니다.'],
    ['Мы звоним', 'We call you', 'Biz qo‘ng‘iroq qilamiz', 'Біз қоңырау шаламыз', '전화 상담'], ['Уточняем количество, цену и дату доставки.', 'We confirm quantity, price and delivery date.', 'Soni, narxi va yetkazish sanasini aniqlaymiz.', 'Санын, бағасын және жеткізу күнін нақтылаймыз.', '수량, 가격, 배송일을 확인합니다.'],
    ['Собираем и привозим', 'We pack and deliver', 'Yig‘ib yetkazamiz', 'Жинап жеткіземіз', '포장 및 배송'], ['По Ташкенту и в регионы Узбекистана.', 'In Tashkent and across Uzbekistan.', 'Toshkent va O‘zbekiston viloyatlariga.', 'Ташкентке және Өзбекстан аймақтарына.', '타슈켄트와 우즈베키스탄 전역.'],
    ['Спасибо! Заявка отправлена, скоро позвоним.', 'Thank you! We will call you soon.', 'Rahmat! So‘rov yuborildi, tez orada qo‘ng‘iroq qilamiz.', 'Рақмет! Өтінім жіберілді, жақында қоңырау шаламыз.', '감사합니다! 곧 연락드리겠습니다.'],
    ['Укажите ваше имя.', 'Enter your name.', 'Ismingizni kiriting.', 'Атыңызды жазыңыз.', '이름을 입력하세요.'], ['Укажите номер телефона.', 'Enter your phone number.', 'Telefon raqamini kiriting.', 'Телефон нөмірін жазыңыз.', '전화번호를 입력하세요.'],
    ['Не удалось отправить. Позвоните нам: +998 91 001 01 84', 'Could not send. Call us: +998 91 001 01 84', 'Yuborilmadi. Qo‘ng‘iroq qiling: +998 91 001 01 84', 'Жіберілмеді. Қоңырау шалыңыз: +998 91 001 01 84', '전송 실패. 전화 주세요: +998 91 001 01 84']
  ];
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';' }) };
  var num = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ' ') };
  var pic = function (k) { return 'img/corp/' + k + '.jpg' };
  function i18n(n) { if (W.LUMA_I18N_ADD) { try { W.LUMA_I18N_ADD(TR) } catch (e) { } } else if (n) setTimeout(function () { i18n(n - 1) }, 150) }
  var B = [['all', 'Все', 0, 1e9], ['b1', 'до 300 000', 0, 300000], ['b2', '350 000 – 500 000', 300001, 500000], ['b3', '550 000 – 1 000 000', 500001, 1000000], ['b4', 'от 1 200 000', 1000001, 1e9]];

  /* слайд главного баннера: luma-plus.js берёт его отсюда */
  W.CORP_SLIDE = { k: 'corp', cls: 'hp-corp', html: '<div class="hp-copy"><span class="hp-eye">ДЛЯ КОМПАНИЙ</span><h2 class="hp-t">Подарки для <em>вашей команды</em></h2><p class="hp-p">Готовые боксы с косметикой и парфюмом для сотрудников и партнёров. Выберите бюджет, а мы соберём и доставим.</p><div class="hp-btns"><a class="hp-cta" href="corporate.html"><b>Выбрать бокс</b> <span>→</span></a><a class="hp-ghost" href="corporate.html#order">Получить расчёт</a></div></div><div class="hp-art"><figure class="hp-ph hp-ph1"><img src="' + pic('ottie-gold') + '" alt="Бокс Ottie Gold Prestige" loading="lazy"></figure><figure class="hp-ph hp-ph2"><img src="' + pic('periline') + '" alt="Бокс Periline" loading="lazy"></figure><figure class="hp-ph hp-ph3"><img src="' + pic('dessi-big') + '" alt="Бокс DESSI" loading="lazy"></figure></div>' };

  /* блок на главной под преимуществами */
  function band() {
    if (D.getElementById('corpBand')) return true;
    var a = D.querySelector('.lw-trust'); if (!a) return false;
    var s = D.createElement('section'); s.id = 'corpBand'; s.className = 'cb';
    s.innerHTML = '<div class="cb-pics">' + ['zeitun-luxury', 'milowi-unni', 'wraith', 'dessi-glow'].map(function (k) { return '<a href="corporate.html" tabindex="-1" aria-hidden="true"><img src="' + pic(k) + '" alt="" loading="lazy" width="360" height="360"></a>' }).join('') + '</div>' +
      '<div class="cb-tx"><h2>Подарки для вашей команды</h2><p>Готовые боксы с косметикой и парфюмом для сотрудников и партнёров. Выберите бюджет, а мы соберём и доставим.</p><small>Бюджет на человека, сум</small><div class="cb-chips">' + B.slice(1).map(function (b) { return '<a href="corporate.html#' + b[0] + '">' + b[1] + '</a>' }).join('') + '</div><a class="cb-btn" href="corporate.html">Смотреть все боксы</a></div>';
    a.appendChild ? a.parentNode.insertBefore(s, a.nextSibling) : 0; return true;
  }

  /* ---------- страница ---------- */
  function page() {
    var fB = 'all', fC = 'all', sel = {}, base = {}, L = D.getElementById('cpGrid');
    try { sel = JSON.parse(sessionStorage.getItem('luma_corp') || '{}') || {} } catch (e) { }
    if (/^#b[1-4]$/.test(location.hash)) fB = location.hash.slice(1);
    var by = {}; BOX.forEach(function (b) { by[b.k] = b }); Object.keys(sel).forEach(function (k) { if (!by[k]) delete sel[k] });
    function chips() {
      D.getElementById('cpB').innerHTML = B.map(function (b) { return '<button type="button" data-b="' + b[0] + '" aria-pressed="' + (fB === b[0]) + '">' + b[1] + '</button>' }).join('');
      D.getElementById('cpC').innerHTML = [['all', 'Кому угодно'], ['her', 'Для неё'], ['him', 'Для него']].map(function (b) { return '<button type="button" data-c="' + b[0] + '" aria-pressed="' + (fC === b[0]) + '">' + b[1] + '</button>' }).join('');
    }
    function act(b) { var q = sel[b.k]; return q ? '<div class="cp-q" data-k="' + b.k + '"><button type="button" data-d="-1" aria-label="Меньше">−</button><input inputmode="numeric" value="' + q + '" aria-label="Количество ' + esc(b.t) + '"><button type="button" data-d="1" aria-label="Больше">+</button></div>' : '<button type="button" class="cp-add" data-k="' + b.k + '">Добавить</button>' }
    function save(b) { if (!b.ids) return ''; var s = 0; for (var i = 0; i < b.ids.length; i++) { if (!base[b.ids[i]]) return ''; s += base[b.ids[i]] } return s > b.p ? '<s>' + num(s) + '</s>' : '' }
    function grid() {
      var r = B.filter(function (b) { return b[0] === fB })[0];
      var l = BOX.filter(function (b) { return b.p >= r[2] && b.p <= r[3] && (fC === 'all' || b.c === fC || b.c === 'any') });
      L.innerHTML = l.map(function (b, i) { return '<article class="cp-c' + (sel[b.k] ? ' on' : '') + '" data-c="' + b.k + '"><div class="cp-i"><img src="' + pic(b.k) + '" alt="' + esc('Подарочный бокс ' + b.t) + '" width="720" height="720"' + (i > 5 ? ' loading="lazy"' : '') + '></div><div class="cp-b"><h3>' + esc(b.t) + '</h3><p>' + esc(b.d) + '</p><div class="cp-p"><b>' + num(b.p) + ' <i>сум</i></b>' + save(b) + '</div><div class="cp-a">' + act(b) + '</div></div></article>' }).join('');
    }
    function sum() {
      var ks = Object.keys(sel), n = 0, t = 0, h = '';
      ks.forEach(function (k) { var b = by[k]; n += sel[k]; t += sel[k] * b.p; h += '<li><img src="' + pic(k) + '" alt="" width="56" height="56"><span><b>' + esc(b.t) + '</b><small>' + sel[k] + ' × ' + num(b.p) + '</small></span><em>' + num(sel[k] * b.p) + '</em><button type="button" data-x="' + k + '" aria-label="Убрать ' + esc(b.t) + '">×</button></li>' });
      D.getElementById('cpSel').innerHTML = ks.length ? '<ul>' + h + '</ul><div class="cp-tot"><span>Итого</span><b>' + num(t) + ' сум</b></div><p class="cp-note">При большом заказе договоримся о цене.</p>' : '<p class="cp-note">Выберите бокс выше, и здесь появится расчёт. Или просто оставьте телефон, поможем подобрать.</p>';
      var bar = D.getElementById('cpBar'); bar.classList.toggle('on', !!n); bar.querySelector('b').textContent = num(t) + ' сум'; bar.querySelector('small').textContent = n + ' шт.';
      try { sessionStorage.setItem('luma_corp', JSON.stringify(sel)) } catch (e) { }
    }
    function set(k, q) { q = Math.max(0, Math.min(9999, Math.round(q) || 0)); if (q) sel[k] = q; else delete sel[k]; var c = L.querySelector('[data-c="' + k + '"].cp-c'); if (c) { c.classList.toggle('on', !!q); var i = c.querySelector('.cp-q input'); if (q && i) { if (+i.value !== q) i.value = q } else c.querySelector('.cp-a').innerHTML = act(by[k]) } sum() }
    D.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
      if (d.b) { fB = d.b; chips(); grid() } else if (d.c) { fC = d.c; chips(); grid() }
      else if (b.classList.contains('cp-add')) set(d.k, 1) // первый клик — 1 шт.
      else if (d.d) { var k = b.parentNode.dataset.k; set(k, (sel[k] || 0) + (+d.d)) } else if (d.x) set(d.x, 0);
    });
    L.addEventListener('change', function (e) { var q = e.target.closest('.cp-q'); if (q) set(q.dataset.k, parseInt(e.target.value.replace(/\D/g, ''), 10)) });
    L.addEventListener('focusin', function (e) { if (e.target.matches('.cp-q input')) e.target.select() });
    var f = D.getElementById('cpF'), st = D.getElementById('cpSt'), say = function (m, c) { st.textContent = m; st.className = c || '' };
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var v = {}; new FormData(f).forEach(function (x, k) { v[k] = String(x).trim() });
      if (v.website) return say('Спасибо! Заявка отправлена, скоро позвоним.', 'ok');
      if (v.name.length < 2) return say('Укажите ваше имя.', 'er'); if (v.phone.replace(/\D/g, '').length < 7) return say('Укажите номер телефона.', 'er');
      var t = 0, l = Object.keys(sel).map(function (k) { t += sel[k] * by[k].p; return '• ' + by[k].t + ' — ' + sel[k] + ' шт. × ' + num(by[k].p) });
      var msg = 'КОРПОРАТИВНЫЕ ПОДАРКИ\n' + (l.length ? l.join('\n') + '\nИтого: ' + num(t) + ' сум' : 'Боксы не выбраны, нужна помощь с подбором') + (v.message ? '\n\n' + v.message : '');
      var btn = f.querySelector('button[type=submit]'); btn.disabled = true; say('');
      fetch(CFG.SUPABASE_URL + '/rest/v1/partner_requests', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CFG.SUPABASE_KEY, Authorization: 'Bearer ' + CFG.SUPABASE_KEY, Prefer: 'return=minimal' }, body: JSON.stringify({ name: v.name, company: v.company, email: '', phone: v.phone, message: msg.slice(0, 1990) }) })
        .then(function (r) { if (!r.ok) throw 0; try { W.ym && ym(114302709, 'reachGoal', 'corp_request') } catch (e) { } f.reset(); sel = {}; grid(); sum(); say('Спасибо! Заявка отправлена, скоро позвоним.', 'ok') })
        .catch(function () { say('Не удалось отправить. Позвоните нам: +998 91 001 01 84', 'er') }).then(function () { btn.disabled = false });
    });
    chips(); grid(); sum();
    var ids = []; BOX.forEach(function (b) { if (b.ids) ids = ids.concat(b.ids) });
    if (W.CFG && CFG.SUPABASE_URL) fetch(CFG.SUPABASE_URL + '/rest/v1/products?select=id,price,discount_percent&active=eq.true&id=in.(' + ids + ')', { headers: { apikey: CFG.SUPABASE_KEY } }).then(function (r) { return r.json() }).then(function (l) { l.forEach(function (p) { base[p.id] = Math.round(p.price * (100 - (p.discount_percent || 0)) / 100) }); grid() }).catch(function () { });
  }
  function init() {
    i18n(60);
    if (D.getElementById('cpGrid')) page();
    else if (D.querySelector('.luma-hero')) { var n = 0, t = setInterval(function () { if (band() || ++n > 100) clearInterval(t) }, 150) }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})(window, document);
