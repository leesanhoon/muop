/* Mướp — giao diện. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var qs = new URLSearchParams(location.search);
  if (qs.get('reset') === '1') { try { localStorage.removeItem('muop.v1'); } catch (e) { /* */ } }
  var speed = Math.max(1, Math.min(3600, Number(qs.get('speed')) || 1)); // tua nhanh để thử
  var Art = window.MuopArt;

  // Đồng hồ game: mặc định là giờ thật; ?speed=N cho thời gian trôi nhanh N lần.
  var realStart = Date.now();
  var clock = function () { return realStart + (Date.now() - realStart) * speed; };

  var game = new window.MuopGame({ now: clock() });
  window.game = game;

  /* ---------- Biểu tượng ---------- */
  var IC = {
    feed: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="26" rx="16" ry="8" fill="#e07a3f"/><path d="M4 24 q16 14 32 0 z" fill="#b85a25"/><path d="M9 22 q11 -10 22 0" fill="#f5e6c8"/><path d="M16 18 q6 -6 10 0" stroke="#6fa8dc" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
    bath: '<svg viewBox="0 0 40 40"><path d="M4 20 h32 v4 q0 10 -16 10 q-16 0 -16 -10 z" fill="#4a90d9"/><rect x="2" y="18" width="36" height="4" rx="2" fill="#2f6db3"/><circle cx="12" cy="12" r="4" fill="#bfe3f2"/><circle cx="21" cy="8" r="3" fill="#bfe3f2"/><circle cx="28" cy="13" r="4.5" fill="#bfe3f2"/></svg>',
    yarn: '<svg viewBox="0 0 40 40"><circle cx="18" cy="20" r="13" fill="#e6748b"/><path d="M8 14 q10 6 20 -2 M6 22 q12 4 24 -6 M10 29 q10 0 18 -12" stroke="#c4506a" stroke-width="2" fill="none"/><path d="M30 26 q6 4 6 10" stroke="#e6748b" stroke-width="2.5" fill="none"/></svg>',
    game: '<svg viewBox="0 0 40 40"><rect x="3" y="11" width="34" height="20" rx="10" fill="#4caf7a"/><path d="M12 16 v10 M7 21 h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="27" cy="18" r="2.5" fill="#fff"/><circle cx="31" cy="24" r="2.5" fill="#fff"/></svg>',
    sleep: '<svg viewBox="0 0 40 40"><path d="M26 6 a14 14 0 1 0 8 22 a11 11 0 0 1 -8 -22 z" fill="#6d7fb8"/><text x="27" y="15" font-size="9" font-weight="800" fill="#6d7fb8">z</text></svg>',
    wake: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="8" fill="#f2b632"/><path d="M20 4 v5 M20 31 v5 M4 20 h5 M31 20 h5 M8 8 l4 4 M28 28 l4 4 M8 32 l4 -4 M28 12 l4 -4" stroke="#f2b632" stroke-width="3" stroke-linecap="round"/></svg>',
    shop: '<svg viewBox="0 0 40 40"><path d="M6 14 h28 l-3 20 h-22 z" fill="#e07a3f"/><path d="M13 14 v-3 a7 7 0 0 1 14 0 v3" stroke="#b85a25" stroke-width="3" fill="none"/><circle cx="20" cy="24" r="4" fill="#f2b632"/></svg>',
    banhmi: '<svg viewBox="0 0 48 48"><path d="M4 28 q2 -14 20 -16 q18 2 20 16 q-20 10 -40 0 z" fill="#e2a65a"/><path d="M10 22 l4 4 M18 18 l4 4 M26 18 l4 4 M34 22 l4 4" stroke="#b97a2f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 29 q16 6 32 0" stroke="#6aa84f" stroke-width="3" fill="none"/></svg>',
    sua: '<svg viewBox="0 0 48 48"><path d="M14 10 h20 l-2 30 h-16 z" fill="#fff" stroke="#bbb" stroke-width="2"/><path d="M15 22 h18 l-1 18 h-16 z" fill="#f7f1e3"/><path d="M14 10 h20" stroke="#4a90d9" stroke-width="4"/></svg>',
    comca: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="30" rx="20" ry="10" fill="#fff" stroke="#ccc" stroke-width="2"/><ellipse cx="17" cy="26" rx="10" ry="6" fill="#fafafa"/><ellipse cx="30" cy="27" rx="10" ry="5" fill="#a0522d"/><path d="M38 27 l6 -4 v8 z" fill="#a0522d"/></svg>',
    flan: '<svg viewBox="0 0 48 48"><path d="M12 36 l4 -20 h16 l4 20 z" fill="#f6d27a"/><path d="M16 16 h16 l1 5 h-18 z" fill="#8b4513"/><ellipse cx="24" cy="37" rx="16" ry="4" fill="#ddd"/></svg>',
    pate: '<svg viewBox="0 0 48 48"><rect x="8" y="16" width="32" height="20" rx="6" fill="#c0392b"/><rect x="8" y="12" width="32" height="8" rx="4" fill="#d5d5d5"/><path d="M18 26 q6 -6 12 0 q-6 6 -12 0 z M30 26 l4 -3 v6 z" fill="#fff"/></svg>',
    thuoc: '<svg viewBox="0 0 48 48"><rect x="10" y="18" width="28" height="14" rx="7" fill="#fff" stroke="#e57373" stroke-width="2" transform="rotate(-30 24 25)"/><path d="M17 31 l7 -12" stroke="#e57373" stroke-width="2"/><path d="M11 33 l10 -6 l4 7 q-6 6 -11 3 z" fill="#e57373"/></svg>',
    tham: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="30" rx="20" ry="9" fill="#d9b779"/><ellipse cx="24" cy="30" rx="14" ry="6" fill="none" stroke="#b8924f" stroke-width="2"/></svg>',
    cay: '<svg viewBox="0 0 48 48"><path d="M14 30 h20 l-3 14 h-14 z" fill="#c1693c"/><path d="M24 30 q-14 -6 -12 -20 q8 6 12 20 q4 -16 14 -20 q2 14 -14 20" fill="#4caf7a"/></svg>',
    nem: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="30" rx="20" ry="11" fill="#6d7fb8"/><ellipse cx="24" cy="28" rx="13" ry="6" fill="#a9b6e0"/></svg>',
    longden: '<svg viewBox="0 0 48 48"><path d="M24 4 v6" stroke="#555" stroke-width="2"/><path d="M24 10 l14 14 l-14 14 l-14 -14 z" fill="#e53935"/><path d="M24 10 v28 M10 24 h28" stroke="#f2b632" stroke-width="2"/><path d="M22 38 h4 v6 h-4 z" fill="#f2b632"/></svg>',
    mai: '<svg viewBox="0 0 48 48"><path d="M8 42 q14 -10 18 -34 M18 34 q10 -4 18 -10" stroke="#5d4037" stroke-width="3" fill="none"/><g fill="#f2c200"><circle cx="24" cy="12" r="4"/><circle cx="16" cy="28" r="4"/><circle cx="32" cy="26" r="4"/><circle cx="36" cy="22" r="3"/><circle cx="21" cy="21" r="3"/></g></svg>'
  };

  /* ---------- Cảnh ban công ---------- */
  function room() {
    var s = game.state, night = game.isNight(), d = s.decor, season = game.season();
    var useImg = Art.SP.room;
    $('stage').classList.toggle('painted', !!useImg);
    $('stage').style.backgroundImage = useImg ? 'url(img/room-' + (night ? 'night' : 'day') + '.webp?v=' + Art.SP.v + ')' : '';
    var sky = night ? '<rect x="40" y="26" width="150" height="120" fill="#24345e"/><circle cx="160" cy="54" r="12" fill="#fff6c8"/><circle cx="80" cy="50" r="1.6" fill="#fff"/><circle cx="110" cy="80" r="1.4" fill="#fff"/><circle cx="62" cy="96" r="1.2" fill="#fff"/>'
      : '<rect x="40" y="26" width="150" height="120" fill="#bfe3f2"/><circle cx="160" cy="54" r="14" fill="#ffd54f"/><ellipse cx="80" cy="66" rx="22" ry="8" fill="#fff"/><ellipse cx="96" cy="60" rx="14" ry="8" fill="#fff"/>';
    var g = '';
    if (!useImg) {
    g += '<rect width="400" height="310" fill="#f3dcc0"/>';
    g += '<rect y="0" width="400" height="200" fill="#f6e3c9"/>';
    // cửa sổ
    g += sky + '<rect x="40" y="26" width="150" height="120" fill="none" stroke="#5aa08a" stroke-width="8"/><path d="M115 26 v120 M40 86 h150" stroke="#5aa08a" stroke-width="5"/>';
    g += '<path d="M40 30 h150" stroke="#5aa08a" stroke-width="2"/>';
    for (var i = 0; i < 8; i++) g += '<rect x="' + (46 + i * 18) + '" y="148" width="6" height="0" fill="#5aa08a"/>';
    // lan can sắt
    g += '<rect x="230" y="40" width="150" height="10" rx="3" fill="#47695e"/>';
    for (var j = 0; j < 9; j++) g += '<rect x="' + (236 + j * 17) + '" y="50" width="4" height="150" fill="#47695e"/>';
    g += '<rect x="226" y="0" width="160" height="40" fill="#bfe3f2" opacity="' + (night ? 0 : .5) + '"/>';
    // sàn gạch bông
    g += '<rect y="200" width="400" height="110" fill="#e8d2b4"/>';
    for (var x = 0; x < 400; x += 40) for (var y = 200; y < 310; y += 40) {
      g += '<rect x="' + x + '" y="' + y + '" width="40" height="40" fill="' + (((x + y) / 40) % 2 ? '#ecd7b9' : '#e2c9a6') + '" stroke="#d7bd99" stroke-width="1"/>';
      g += '<circle cx="' + (x + 20) + '" cy="' + (y + 20) + '" r="7" fill="none" stroke="#c9a37a" stroke-width="2"/><path d="M' + (x + 20) + ' ' + (y + 8) + ' v24 M' + (x + 8) + ' ' + (y + 20) + ' h24" stroke="#d9b98f" stroke-width="1.5"/>';
    }
    g += '<rect y="196" width="400" height="6" fill="#c9a37a"/>';
    // khay cát
    g += '<rect x="20" y="258" width="70" height="22" rx="6" fill="#4a90d9"/><rect x="26" y="254" width="58" height="10" rx="4" fill="#e8d6a8"/>';
    // chén ăn
    g += '<ellipse cx="320" cy="282" rx="24" ry="8" fill="#e07a3f"/><path d="M296 278 q24 16 48 0 z" fill="#b85a25"/>';
    }
    // đồ trang trí
    if (d.indexOf('tham') >= 0) g += '<ellipse cx="200" cy="272" rx="108" ry="22" fill="#d9b779" opacity=".95"/><ellipse cx="200" cy="272" rx="80" ry="15" fill="none" stroke="#b8924f" stroke-width="3"/>';
    if (d.indexOf('nem') >= 0) g += '<ellipse cx="200" cy="270" rx="82" ry="20" fill="#6d7fb8"/><ellipse cx="200" cy="266" rx="62" ry="12" fill="#a9b6e0"/>';
    if (d.indexOf('cay') >= 0) g += '<path d="M352 206 h34 l-5 34 h-24 z" fill="#c1693c"/><path d="M369 206 q-30 -10 -26 -50 q16 14 26 50 q8 -40 30 -50 q4 30 -30 50" fill="#4caf7a"/>';
    if (d.indexOf('longden') >= 0 || season === 'trungthu') g += '<path d="M115 0 v30" stroke="#555" stroke-width="2"/><path d="M115 30 l18 18 l-18 18 l-18 -18 z" fill="#e53935"/><path d="M115 30 v36 M97 48 h36" stroke="#f2b632" stroke-width="2"/>';
    if (d.indexOf('mai') >= 0 || season === 'tet') g += '<path d="M228 200 h24 l-4 -26 h-16 z" fill="#c62828"/><path d="M240 176 q-6 -40 -26 -60 M240 160 q14 -20 34 -26" stroke="#5d4037" stroke-width="3" fill="none"/><g fill="#f2c200"><circle cx="220" cy="126" r="4"/><circle cx="230" cy="142" r="4"/><circle cx="262" cy="138" r="4"/><circle cx="272" cy="134" r="3"/><circle cx="214" cy="116" r="3"/></g>';
    if (season === 'noel') g += '<g><path d="M30 0 q85 26 170 0" stroke="#2e7d32" stroke-width="4" fill="none"/>' + [50, 80, 110, 140, 170].map(function (x, k) { return '<circle cx="' + x + '" cy="' + (10 + (k % 2) * 4) + '" r="4" fill="' + ['#e53935', '#f2b632', '#4a90d9'][k % 3] + '"/>'; }).join('') + '</g>';
    $('room').innerHTML = g;
    $('tint').style.opacity = night && !useImg ? 1 : 0;
  }

  /* ---------- Vẽ lại trạng thái ---------- */
  var STAT_DEF = [
    { k: 'food', n: 'No bụng', c: '#e07a3f' },
    { k: 'fun', n: 'Vui vẻ', c: '#e6748b' },
    { k: 'clean', n: 'Sạch sẽ', c: '#4a90d9' },
    { k: 'energy', n: 'Năng lượng', c: '#4caf7a' }
  ];
  function color(v, c) { return v < 25 ? '#e53935' : c; }
  function fmtLeft(ms) {
    var h = Math.max(0, ms) / 3600000;
    if (h >= 24) return Math.ceil(h / 24) + ' ngày nữa';
    if (h >= 1) return Math.ceil(h) + ' giờ nữa';
    return Math.max(1, Math.ceil(h * 60)) + ' phút nữa';
  }
  var lastKey = '';
  function render() {
    var s = game.state, mood = game.mood();
    $('coins').textContent = s.coins;
    $('streak').textContent = s.streak.n + ' ngày liên tiếp';
    $('name').textContent = s.name;
    var formName = s.form ? game.FORMS[s.form].name : '';
    $('stageTxt').textContent = s.stage === 'box' ? 'Một chiếc thùng giấy đang kêu meo meo' :
      (formName || game.STAGES[s.stage]) + ' · ' + game.ageText() + (s.sick ? ' · Đang ốm' : '');

    var key = [s.stage, s.form, mood, s.sick, s.decor.join(), game.isNight(), game.season(), s.poops].join('|');
    if (key !== lastKey) {
      lastKey = key;
      room();
      var opt = { stage: s.stage, form: s.form, mood: mood, sick: s.sick };
      var sp = s.stage === 'box' ? '' : Art.sprite(opt);
      $('cat').innerHTML = sp || '<svg viewBox="0 0 200 200">' + (s.stage === 'box' ? Art.box() : Art.cat(opt)) + '</svg>';
      $('cat').className = 'cat' + (sp ? ' has-sprite st-' + s.stage : '');
      var p = '';
      for (var i = 0; i < s.poops; i++) p += Art.poop(i);
      $('poops').innerHTML = p;
    }
    $('bubble').textContent = game.thought();
    var se = game.season();
    $('season').hidden = !se;
    $('season').textContent = { noel: 'Mùa Giáng sinh', tet: 'Tết đến rồi!', trungthu: 'Trung thu' }[se] || '';

    $('stats').innerHTML = s.stage === 'box' ? '<p class="grow">Mở thùng để đón mèo về nhà. Các chỉ số sẽ hiện ở đây.</p>' : STAT_DEF.map(function (d) {
      var v = Math.round(s.stats[d.k]);
      return '<div class="stat"><span>' + d.n + '</span><span class="bar"><i style="width:' + v + '%;background:' + color(v, d.c) + '"></i></span><span class="num">' + v + '</span></div>';
    }).join('');
    var nx = game.nextStage();
    $('grow').innerHTML = nx ? nx.label + ' sau ' + fmtLeft(nx.left) + '<div class="bar"><i style="width:' + Math.round(nx.pct * 100) + '%"></i></div>' : (s.form ? 'Đã lớn thành <b>' + game.FORMS[s.form].name + '</b> ' + game.FORMS[s.form].why + '.' : '');
    renderActions();
    renderLog();
  }

  function renderActions() {
    var s = game.state, a = $('actions');
    if (s.stage === 'box') {
      a.innerHTML = '<button class="btn" id="btnOpen" style="grid-column:1/-1">Mở thùng giấy</button>';
      $('btnOpen').onclick = openBox;
      return;
    }
    var foodCount = Object.keys(game.FOODS).reduce(function (n, k) { return n + (k === 'thuoc' ? 0 : (s.inv[k] || 0)); }, 0);
    var btns = [
      ['feed', 'Cho ăn', IC.feed, s.sleeping, foodCount],
      ['bath', 'Tắm', IC.bath, s.sleeping],
      ['yarn', 'Cuộn len', IC.yarn, s.sleeping],
      ['game', 'Chơi game', IC.game, s.sleeping],
      ['sleep', s.sleeping ? 'Đánh thức' : 'Đi ngủ', s.sleeping ? IC.wake : IC.sleep, false],
      ['shop', 'Cửa hàng', IC.shop, false]
    ];
    a.innerHTML = btns.map(function (b) {
      return '<button class="act" data-a="' + b[0] + '"' + (b[3] ? ' disabled' : '') + '>' + b[2] + '<span>' + b[1] + (b[4] !== undefined ? ' <span class="badge">' + b[4] + '</span>' : '') + '</span></button>';
    }).join('');
  }
  $('actions').addEventListener('click', function (e) {
    var b = e.target.closest('.act');
    if (!b || b.disabled) return;
    var k = b.dataset.a;
    if (k === 'feed') return sheetFeed();
    if (k === 'shop') return sheetShop('food');
    if (k === 'game') return sheetGames();
    var r = k === 'bath' ? game.bathe() : k === 'yarn' ? game.yarn() : game.sleepToggle();
    toast(r.msg);
    if (r.ok) bounce();
    render();
  });

  var LOGTXT = {
    born: function (d) { return 'Đón <b>' + d.name + '</b> về nhà'; },
    checkin: function (d) { return 'Điểm danh ngày thứ ' + d.n + ' liên tiếp: <b>+' + d.bonus + ' xu</b>'; },
    eat: function (d) { return 'Ăn ' + game.FOODS[d.id].name.toLowerCase(); },
    bath: function () { return 'Được tắm'; },
    poop: function () { return 'Đi vệ sinh, cần dọn cát'; },
    sick: function () { return '<b>Bị ốm</b> vì đói hoặc bẩn quá lâu'; },
    cure: function () { return 'Uống thuốc, khoẻ lại'; },
    grow: function () { return '<b>Lớn thành mèo nhỡ!</b>'; },
    evolve: function (d) { return '<b>Trưởng thành: ' + game.FORMS[d.form].name + '</b>'; },
    game: function (d) { return (d.kind === 'chuot' ? 'Bắt chuột' : 'Hứng cá') + ' được ' + d.score + ' điểm (+' + d.coins + ' xu)'; },
    sleep: function (d) { return d && d.auto ? 'Buồn ngủ, tự đi ngủ' : 'Đi ngủ'; },
    wake: function (d) { return d && d.auto ? 'Ngủ đủ, tự thức dậy' : 'Thức dậy'; }
  };
  function renderLog() {
    var ev = game.state.events.filter(function (e) { return LOGTXT[e.type]; }).slice(-6).reverse();
    $('log').innerHTML = ev.map(function (e) {
      var d = new Date(e.t);
      var hh = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
      return '<div>' + hh + ' · ' + LOGTXT[e.type](e.data || {}) + '</div>';
    }).join('');
  }

  /* ---------- Tương tác ---------- */
  var toastT;
  function toast(msg) {
    if (!msg) return;
    var t = $('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2000);
  }
  function bounce() {
    var c = $('cat'); c.classList.remove('bounce'); c.getBoundingClientRect(); c.classList.add('bounce');
  }
  function heart(x, y) {
    var f = document.createElement('div'); f.className = 'fx'; f.textContent = '♥';
    f.style.left = x + 'px'; f.style.top = y + 'px';
    $('stage').appendChild(f); setTimeout(function () { f.remove(); }, 900);
  }
  $('cat').addEventListener('click', function (e) {
    var s = game.state;
    if (s.stage === 'box') return openBox();
    var r = game.pet(), rect = $('stage').getBoundingClientRect();
    if (r.ok) { heart(e.clientX - rect.left - 6, e.clientY - rect.top - 20); bounce(); }
    toast(r.msg); render();
  });
  $('stage').addEventListener('click', function (e) {
    if (e.target.closest('#cat')) return;
    if (!game.state.poops) return;
    // khay cát + phân nằm phía dưới; chạm vào vùng phân để dọn
    var rect = $('stage').getBoundingClientRect(), y = (e.clientY - rect.top) / rect.height;
    if (y > 0.72) { var r = game.cleanPoop(); toast(r.msg); render(); }
  });
  $('poops').style.pointerEvents = 'none';

  /* ---------- Hộp thoại ---------- */
  function sheet(html) {
    $('sheet').innerHTML = html;
    $('sheetBg').classList.add('show');
    var x = $('sheet').querySelector('.x'); if (x) x.onclick = closeSheet;
  }
  function closeSheet() { $('sheetBg').classList.remove('show'); }
  $('sheetBg').addEventListener('click', function (e) { if (e.target === $('sheetBg')) closeSheet(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

  function itemCard(id, it, extra, dis) {
    return '<button class="item" data-id="' + id + '"' + (dis ? ' disabled' : '') + '>' + IC[id] + '<span class="n">' + it.name + '</span><span class="d">' + it.desc + '</span>' + extra + '</button>';
  }

  function openBox() {
    sheet('<h2>Một chú mèo con!<button class="x" aria-label="Đóng">×</button></h2>' +
      '<p class="hint">Có ai bỏ chú mèo mướp nhỏ trong thùng giấy trước cửa nhà bạn. Đặt cho bé một cái tên nhé.</p>' +
      '<input class="field" id="petName" maxlength="16" value="Mướp" aria-label="Tên mèo">' +
      '<div class="center"><button class="btn" id="btnAdopt">Đón về nuôi</button></div>');
    var f = $('petName'); f.focus(); f.select();
    var go = function () { game.open(f.value); closeSheet(); render(); bounce(); toast('Chào mừng ' + game.state.name + ' về nhà!'); };
    $('btnAdopt').onclick = go;
    f.onkeydown = function (e) { if (e.key === 'Enter') go(); };
  }

  function sheetFeed() {
    var s = game.state, ids = Object.keys(game.FOODS).filter(function (k) { return s.inv[k]; });
    sheet('<h2>Cho ăn<button class="x" aria-label="Đóng">×</button></h2><p class="hint">Chọn món trong tủ. Hết món thì ghé cửa hàng.</p>' +
      (ids.length ? '<div class="items" id="feedList">' + ids.map(function (k) {
        var f = game.FOODS[k];
        return itemCard(k, f, '<span class="p">Còn ' + s.inv[k] + '</span>');
      }).join('') + '</div>' : '<p>Tủ trống trơn!</p>') +
      '<p class="center" style="margin-top:14px"><button class="btn ghost" id="toShop">Đi cửa hàng</button></p>');
    $('toShop').onclick = function () { sheetShop('food'); };
    var list = $('feedList');
    if (list) list.onclick = function (e) {
      var b = e.target.closest('.item'); if (!b) return;
      var r = game.feed(b.dataset.id); toast(r.msg);
      if (r.ok) { bounce(); closeSheet(); }
      render();
    };
  }

  function sheetShop(tab) {
    var s = game.state;
    var isFood = tab === 'food', src = isFood ? game.FOODS : game.DECOR;
    sheet('<h2>Cửa hàng<button class="x" aria-label="Đóng">×</button></h2><p class="hint">Bạn có <b>' + s.coins + ' xu</b>. Chơi mini-game và điểm danh mỗi ngày để kiếm thêm.</p>' +
      '<div class="tabs"><button class="tab' + (isFood ? ' on' : '') + '" data-t="food">Đồ ăn, thuốc</button><button class="tab' + (!isFood ? ' on' : '') + '" data-t="decor">Trang trí</button></div>' +
      '<div class="items" id="shopList">' + Object.keys(src).map(function (k) {
        var it = src[k], owned = !isFood && s.decor.indexOf(k) >= 0;
        var tail = owned ? '<span class="p">Đã có</span>' : '<span class="p"><i class="coin"></i>' + it.price + (isFood && s.inv[k] ? ' · có ' + s.inv[k] : '') + '</span>';
        return itemCard(k, it, tail, owned || s.coins < it.price).replace('class="item"', 'class="item' + (owned ? ' owned' : '') + '"');
      }).join('') + '</div>');
    $('sheet').querySelectorAll('.tab').forEach(function (t) { t.onclick = function () { sheetShop(t.dataset.t); }; });
    $('shopList').onclick = function (e) {
      var b = e.target.closest('.item'); if (!b || b.disabled) return;
      var r = game.buy(b.dataset.id); toast(r.msg); render(); sheetShop(tab);
    };
  }

  function sheetGames() {
    var s = game.state, why = game.canPlay();
    sheet('<h2>Chơi cùng ' + s.name + '<button class="x" aria-label="Đóng">×</button></h2>' +
      '<p class="hint">Mỗi lượt: mèo vui hơn, tốn chút năng lượng, nhận xu theo điểm (tối đa 30 xu).</p>' +
      (why ? '<p><b>' + why + '</b></p>' : '') +
      '<div class="items">' +
      '<button class="item" data-g="chuot"' + (why ? ' disabled' : '') + '><svg viewBox="0 0 48 48"><circle cx="24" cy="30" r="14" fill="#b0b0b0"/><circle cx="14" cy="18" r="6" fill="#9e9e9e"/><circle cx="34" cy="18" r="6" fill="#9e9e9e"/><circle cx="19" cy="28" r="2" fill="#222"/><circle cx="29" cy="28" r="2" fill="#222"/></svg><span class="n">Bắt chuột</span><span class="d">Chạm chuột thò lên, tránh cây chổi. 25 giây.</span><span class="p">Kỷ lục ' + (s.best.chuot || 0) + '</span></button>' +
      '<button class="item" data-g="ca"' + (why ? ' disabled' : '') + '><svg viewBox="0 0 48 48"><ellipse cx="22" cy="24" rx="14" ry="8" fill="#6fa8dc"/><path d="M34 24 l10 -7 v14 z" fill="#6fa8dc"/><circle cx="15" cy="22" r="2" fill="#222"/></svg><span class="n">Hứng cá</span><span class="d">Kéo chén hứng cá, cá vàng 3 điểm, né dép. 30 giây.</span><span class="p">Kỷ lục ' + (s.best.ca || 0) + '</span></button>' +
      '</div>');
    $('sheet').querySelectorAll('[data-g]').forEach(function (b) {
      b.onclick = function () {
        if (b.disabled) return;
        closeSheet();
        var kind = b.dataset.g;
        window.MuopMini.start(kind, function (score) { var r = game.finishGame(kind, score); render(); return r; });
      };
    });
  }
  window.MuopMini.onClose = render;

  function sheetInfo() {
    var s = game.state, seen = {};
    s.events.forEach(function (e) { if (e.type === 'evolve') seen[e.data.form] = 1; });
    if (s.form) seen[s.form] = 1;
    var forms = Object.keys(game.FORMS).map(function (k) {
      var f = game.FORMS[k], got = seen[k];
      var pic = Art.spriteSet('adult', k) === k ? Art.sprite({ stage: 'adult', form: k, mood: 'happy' }) : '<svg viewBox="0 0 200 200">' + Art.cat({ stage: 'adult', form: k, mood: 'happy' }) + '</svg>';
      return '<div class="form-card' + (got ? '' : ' locked') + '">' + pic + '<b>' + (got ? f.name : '???') + '</b>' + (got ? f.why.replace('vì ', 'Khi ') : 'Chưa mở khoá') + '</div>';
    }).join('');
    sheet('<h2>Sổ tay nuôi mèo<button class="x" aria-label="Đóng">×</button></h2>' +
      '<ul class="help">' +
      '<li><b>Mèo sống theo giờ thật.</b> Tắt máy thì mèo vẫn đói, vẫn ngủ. Ghé vài lần mỗi ngày.</li>' +
      '<li>Chạm vào mèo để vuốt ve. Chạm vào chỗ phân trên sàn để dọn cát.</li>' +
      '<li>Từ 22h đến 6h mèo tự đi ngủ khi mệt. Đánh thức lúc đêm làm mèo hơi dỗi.</li>' +
      '<li>Bỏ đói hoặc để bẩn hơn 2 giờ mèo sẽ ốm. Mua thuốc ở cửa hàng để chữa.</li>' +
      '<li>Mèo lớn sau 1 ngày, trưởng thành sau 3 ngày. <b>Dạng trưởng thành tuỳ cách bạn chăm.</b></li>' +
      '<li>Vào game mỗi ngày để nhận xu điểm danh, chuỗi càng dài càng nhiều xu.</li>' +
      '</ul><h2 style="margin-top:14px">Bộ sưu tập dạng trưởng thành</h2><div class="forms">' + forms + '</div>');
  }
  $('btnInfo').onclick = sheetInfo;
  $('btnReset').onclick = function (e) {
    e.preventDefault();
    sheet('<h2>Nuôi lại từ đầu?<button class="x" aria-label="Đóng">×</button></h2><p class="hint">Mèo, xu và đồ đạc hiện tại sẽ bị xoá hết.</p><div class="center"><button class="btn" id="yesReset">Xoá và nuôi lại</button> <button class="btn ghost" id="noReset">Thôi</button></div>');
    $('noReset').onclick = closeSheet;
    $('yesReset').onclick = function () { game.reset(clock()); lastKey = ''; closeSheet(); render(); };
  };

  /* ---------- Vòng lặp ---------- */
  function loop() {
    var now = clock();
    if (now > game.state.t) game.advance(now - game.state.t);
    game.checkin();
    game.save();
    render();
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) loop(); });
  render();
  loop();
  setInterval(loop, speed > 1 ? 1000 : 10000);

  window.muopUI = { render: render, clock: clock, openBox: openBox, sheetShop: sheetShop, sheetGames: sheetGames, sheetInfo: sheetInfo };
})();
