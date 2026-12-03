/* Mướp — logic game (không đụng DOM). */
(function () {
  'use strict';
  var H = 3600 * 1000;
  var KEY = 'muop.v1';

  var FOODS = {
    banhmi: { name: 'Bánh mì pate', price: 8, food: 25, fun: 0, sweet: 0, desc: 'No vừa, rẻ' },
    sua: { name: 'Sữa ấm', price: 6, food: 10, fun: 5, sweet: 1, desc: 'Ngọt nhẹ' },
    comca: { name: 'Cơm cá kho', price: 15, food: 45, fun: 5, sweet: 0, desc: 'Món ruột của mèo' },
    flan: { name: 'Bánh flan', price: 12, food: 15, fun: 20, sweet: 2, desc: 'Ngọt, rất vui' },
    pate: { name: 'Pate cao cấp', price: 30, food: 70, fun: 10, sweet: 0, desc: 'No lâu' },
    thuoc: { name: 'Thuốc', price: 30, food: 0, fun: 0, sweet: 0, desc: 'Chữa ốm', medicine: true }
  };
  var DECOR = {
    tham: { name: 'Thảm cói', price: 40, desc: 'Trải dưới chỗ mèo nằm' },
    cay: { name: 'Chậu trầu bà', price: 60, desc: 'Xanh mát góc ban công' },
    nem: { name: 'Nệm tròn', price: 100, desc: 'Ngủ hồi năng lượng nhanh hơn' },
    longden: { name: 'Lồng đèn', price: 80, desc: 'Treo trên cửa sổ' },
    mai: { name: 'Cành mai', price: 120, desc: 'Không khí Tết' }
  };
  var STAGES = {
    box: 'Trong thùng giấy', kitten: 'Mèo con', teen: 'Mèo nhỡ', adult: 'Trưởng thành'
  };
  var FORMS = {
    lucsi: { name: 'Mèo Lực Sĩ', why: 'vì được chơi cùng rất nhiều' },
    mummim: { name: 'Mèo Mũm Mĩm', why: 'vì được ăn nhiều đồ ngọt' },
    bui: { name: 'Mèo Bụi Đời', why: 'vì bị bỏ bê khá lâu' },
    ngoan: { name: 'Mèo Ngoan', why: 'vì được chăm đều tay' }
  };
  var TEEN_AT = 24 * H, ADULT_AT = 72 * H;

  function clamp(v) { return Math.max(0, Math.min(100, v)); }
  function dayKey(t) {
    var d = new Date(t);
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function isNight(t) { var h = new Date(t).getHours(); return h >= 22 || h < 6; }

  function fresh(now) {
    return {
      v: 1, name: 'Mướp', t: now, age: 0, stage: 'box', form: null,
      stats: { food: 70, fun: 70, clean: 90, energy: 80 },
      coins: 50, inv: { banhmi: 2, sua: 1 }, decor: [],
      care: { play: 0, sweet: 0, neglect: 0, good: 0 },
      sick: false, badFor: 0, poops: 0, poopIn: 3 * H, sleeping: false,
      lastPet: 0, streak: { day: '', n: 0 }, events: [], best: { chuot: 0, ca: 0 }
    };
  }

  function Game(opts) {
    opts = opts || {};
    this.store = opts.store || (typeof localStorage !== 'undefined' ? localStorage : null);
    this.listeners = [];
    this.load(opts.now || Date.now());
  }
  var P = Game.prototype;
  P.FOODS = FOODS; P.DECOR = DECOR; P.STAGES = STAGES; P.FORMS = FORMS;
  P.TEEN_AT = TEEN_AT; P.ADULT_AT = ADULT_AT;

  P.on = function (fn) { this.listeners.push(fn); };
  P.emit = function (type, data) {
    var s = this.state;
    s.events.push({ type: type, data: data, t: s.t });
    if (s.events.length > 30) s.events.shift();
    this.listeners.forEach(function (fn) { fn(type, data); });
  };

  P.load = function (now) {
    var raw = null;
    try { raw = this.store && this.store.getItem(KEY); } catch (e) { raw = null; }
    var s = null;
    if (raw) { try { s = JSON.parse(raw); } catch (e) { s = null; } }
    this.state = s && s.v === 1 ? s : fresh(now);
    if (now > this.state.t) this.advance(now - this.state.t);
  };
  P.save = function () {
    try { this.store && this.store.setItem(KEY, JSON.stringify(this.state)); } catch (e) { /* đầy bộ nhớ */ }
  };
  P.reset = function (now) {
    this.state = fresh(now || Date.now());
    this.save();
  };

  /* Tua thời gian dt (ms), chia nhỏ từng bước 5 phút để tính đúng ngày/đêm. Tối đa 7 ngày. */
  P.advance = function (dt) {
    dt = Math.min(dt, 7 * 24 * H);
    var step = 5 * 60 * 1000;
    while (dt > 0) {
      var d = Math.min(step, dt);
      this.tick(d);
      dt -= d;
    }
  };

  P.tick = function (dt) {
    var s = this.state, h = dt / H, st = s.stats;
    s.t += dt;
    if (s.stage === 'box') return;
    s.age += dt;
    var night = isNight(s.t);
    var mult = s.sick ? 1.5 : 1;

    if (s.sleeping) {
      st.food = clamp(st.food - 2 * h * mult);
      st.fun = clamp(st.fun - 0.5 * h);
      st.clean = clamp(st.clean - 1 * h);
      var gain = 22 * (s.decor.indexOf('nem') >= 0 ? 1.4 : 1);
      st.energy = clamp(st.energy + gain * h);
      if (!night && st.energy >= 100) { s.sleeping = false; this.emit('wake', { auto: true }); }
    } else {
      st.food = clamp(st.food - 7 * h * mult);
      st.fun = clamp(st.fun - 5 * h * mult);
      st.clean = clamp(st.clean - 3 * h - s.poops * 2 * h);
      st.energy = clamp(st.energy - 4 * h * mult);
      if ((night && st.energy < 90) || st.energy <= 0) { s.sleeping = true; this.emit('sleep', { auto: true }); }
    }
    if (s.poops && !s.sleeping) st.fun = clamp(st.fun - s.poops * 1.5 * h);

    if (!s.sleeping) s.poopIn -= dt;
    if (s.poopIn <= 0) {
      s.poopIn = (2.5 + Math.random() * 1.5) * H;
      if (s.poops < 3) { s.poops++; this.emit('poop'); }
    }

    var bad = st.food <= 0 || st.clean < 10;
    s.badFor = bad ? s.badFor + dt : 0;
    if (!s.sick && s.badFor >= 2 * H) { s.sick = true; this.emit('sick'); }

    if (s.stage !== 'adult') {
      var low = (st.food < 15) + (st.clean < 15) + (s.sleeping ? 0 : (st.fun < 15) + (st.energy < 5));
      if (low) s.care.neglect += h * low;
      if (s.sick) s.care.neglect += h * 2;
      if (st.food > 60 && st.fun > 60 && st.clean > 60) s.care.good += h;
    }
    this.grow();
  };

  P.grow = function () {
    var s = this.state;
    if (s.stage === 'kitten' && s.age >= TEEN_AT) { s.stage = 'teen'; this.emit('grow', { stage: 'teen' }); }
    if (s.stage === 'teen' && s.age >= ADULT_AT) {
      s.stage = 'adult'; s.form = this.pickForm(); this.emit('evolve', { form: s.form });
    }
  };

  P.pickForm = function () {
    var c = this.state.care;
    if (c.neglect >= 24) return 'bui';
    if (c.sweet >= 10) return 'mummim';
    if (c.play >= 8) return 'lucsi';
    return 'ngoan';
  };

  P.mood = function () {
    var s = this.state, st = s.stats;
    if (s.stage === 'box') return 'box';
    if (s.sleeping) return 'sleep';
    if (s.sick) return 'sick';
    var min = Math.min(st.food, st.fun, st.clean, st.energy);
    if (st.food < 25) return 'hungry';
    if (min < 25) return 'sad';
    if (min > 60) return 'happy';
    return 'ok';
  };

  /* Một câu mèo "nói" theo tình trạng. */
  P.thought = function () {
    var s = this.state, st = s.stats;
    if (s.stage === 'box') return 'Meo meo... (có tiếng kêu trong thùng)';
    if (s.sleeping) return 'Khò... khò...';
    if (s.sick) return 'Mệt quá, cho em thuốc với...';
    if (st.food < 25) return 'Đói bụng quá meo!';
    if (s.poops) return 'Dọn cát giúp em với!';
    if (st.clean < 25) return 'Người em ngứa ngáy quá...';
    if (st.energy < 20) return 'Buồn ngủ ríu mắt rồi...';
    if (st.fun < 25) return 'Chán quá, chơi với em đi!';
    if (Math.min(st.food, st.fun, st.clean, st.energy) > 70) return 'Hôm nay vui ghê!';
    return 'Meo~';
  };

  P.open = function (name) {
    var s = this.state;
    if (s.stage !== 'box') return false;
    var n = (name || '').trim().slice(0, 16);
    if (n) s.name = n;
    s.stage = 'kitten'; s.age = 0; s.poopIn = 3 * H;
    this.emit('born', { name: s.name });
    this.checkin();
    this.save();
    return true;
  };

  /* Điểm danh mỗi ngày: chuỗi ngày liên tiếp được nhiều xu hơn. */
  P.checkin = function () {
    var s = this.state;
    if (s.stage === 'box') return 0;
    var today = dayKey(s.t);
    if (s.streak.day === today) return 0;
    var yest = dayKey(s.t - 24 * H);
    s.streak.n = s.streak.day === yest ? s.streak.n + 1 : 1;
    s.streak.day = today;
    var bonus = Math.min(10 + 5 * (s.streak.n - 1), 40);
    s.coins += bonus;
    this.emit('checkin', { n: s.streak.n, bonus: bonus });
    this.save();
    return bonus;
  };

  function busy(s) {
    if (s.stage === 'box') return 'Mở thùng giấy trước đã';
    if (s.sleeping) return 'Mèo đang ngủ';
    return '';
  }

  P.buy = function (id) {
    var s = this.state, item = FOODS[id] || DECOR[id];
    if (!item) return { ok: false, msg: 'Không có món này' };
    if (DECOR[id] && s.decor.indexOf(id) >= 0) return { ok: false, msg: 'Đã có rồi' };
    if (s.coins < item.price) return { ok: false, msg: 'Chưa đủ xu' };
    s.coins -= item.price;
    if (FOODS[id]) s.inv[id] = (s.inv[id] || 0) + 1;
    else s.decor.push(id);
    this.emit('buy', { id: id });
    this.save();
    return { ok: true, msg: 'Đã mua ' + item.name };
  };

  P.feed = function (id) {
    var s = this.state, f = FOODS[id], b = busy(s);
    if (b) return { ok: false, msg: b };
    if (!f || !s.inv[id]) return { ok: false, msg: 'Hết món này, ghé cửa hàng nhé' };
    if (f.medicine) {
      if (!s.sick) return { ok: false, msg: 'Mèo đang khoẻ, chưa cần thuốc' };
      s.inv[id]--; s.sick = false; s.badFor = 0;
      this.emit('cure'); this.save();
      return { ok: true, msg: s.name + ' khoẻ lại rồi!' };
    }
    if (s.stats.food >= 98) return { ok: false, msg: s.name + ' no căng rồi' };
    s.inv[id]--;
    s.stats.food = clamp(s.stats.food + f.food);
    s.stats.fun = clamp(s.stats.fun + f.fun);
    if (s.stage !== 'adult') s.care.sweet += f.sweet;
    this.emit('eat', { id: id }); this.save();
    return { ok: true, msg: s.name + ' ăn ' + f.name.toLowerCase() + ' ngon lành' };
  };

  P.bathe = function () {
    var s = this.state, b = busy(s);
    if (b) return { ok: false, msg: b };
    if (s.stats.clean >= 95) return { ok: false, msg: 'Đang thơm tho rồi' };
    s.stats.clean = 100;
    s.stats.fun = clamp(s.stats.fun - 8);
    this.emit('bath'); this.save();
    return { ok: true, msg: 'Tắm xong! (mèo hơi dỗi vì sợ nước)' };
  };

  P.cleanPoop = function () {
    var s = this.state;
    if (!s.poops) return { ok: false, msg: 'Cát sạch rồi' };
    s.poops--; s.coins += 1;
    s.stats.clean = clamp(s.stats.clean + 3);
    this.emit('clean'); this.save();
    return { ok: true, msg: 'Dọn sạch! +1 xu' };
  };

  P.pet = function () {
    var s = this.state;
    if (s.stage === 'box') return { ok: false, msg: '' };
    if (s.sleeping) return { ok: false, msg: 'Suỵt, mèo đang ngủ' };
    if (s.t - s.lastPet < 4000) return { ok: false, msg: '' };
    s.lastPet = s.t;
    s.stats.fun = clamp(s.stats.fun + 3);
    this.emit('pet'); this.save();
    return { ok: true, msg: 'Grừ grừ~' };
  };

  P.yarn = function () {
    var s = this.state, b = busy(s);
    if (b) return { ok: false, msg: b };
    if (s.stats.energy < 10) return { ok: false, msg: 'Mệt quá rồi, cho mèo ngủ đã' };
    s.stats.fun = clamp(s.stats.fun + 12);
    s.stats.energy = clamp(s.stats.energy - 6);
    if (s.stage !== 'adult') s.care.play += 0.25;
    this.emit('yarn'); this.save();
    return { ok: true, msg: 'Vờn cuộn len vui quá!' };
  };

  P.sleepToggle = function () {
    var s = this.state;
    if (s.stage === 'box') return { ok: false, msg: '' };
    s.sleeping = !s.sleeping;
    if (!s.sleeping) s.stats.fun = clamp(s.stats.fun - (isNight(s.t) ? 5 : 0));
    this.emit(s.sleeping ? 'sleep' : 'wake', { auto: false }); this.save();
    return { ok: true, msg: s.sleeping ? 'Tắt đèn, chúc ngủ ngon' : 'Dậy thôi!' };
  };

  P.canPlay = function () {
    var s = this.state, b = busy(s);
    if (b) return b;
    if (s.stats.energy < 15) return 'Mèo mệt rồi, cho ngủ trước nhé';
    return '';
  };

  /* Kết thúc mini-game: điểm thành xu (tối đa 30). */
  P.finishGame = function (kind, score) {
    var s = this.state;
    var coins = Math.max(0, Math.min(30, Math.round(score)));
    s.coins += coins;
    s.stats.fun = clamp(s.stats.fun + 20);
    s.stats.energy = clamp(s.stats.energy - 10);
    if (s.stage !== 'adult') s.care.play += 1.5;
    var record = score > (s.best[kind] || 0);
    if (record) s.best[kind] = score;
    this.emit('game', { kind: kind, score: score, coins: coins });
    this.save();
    return { coins: coins, record: record };
  };

  P.season = function () {
    var d = new Date(this.state.t), m = d.getMonth() + 1, day = d.getDate(), y = d.getFullYear();
    if (m === 12 && day >= 15 && day <= 31) return 'noel';
    var tet = { 2027: [1, 30, 2, 14], 2028: [1, 19, 2, 3], 2029: [2, 6, 2, 20] }[y];
    if (tet) {
      var a = new Date(y, tet[0] - 1, tet[1]), b = new Date(y, tet[2] - 1, tet[3], 23, 59);
      if (d >= a && d <= b) return 'tet';
    }
    var tt = { 2027: [9, 10, 9, 18], 2028: [9, 27, 10, 5] }[y];
    if (tt) {
      var c = new Date(y, tt[0] - 1, tt[1]), e = new Date(y, tt[2] - 1, tt[3], 23, 59);
      if (d >= c && d <= e) return 'trungthu';
    }
    return '';
  };

  P.ageText = function () {
    var s = this.state;
    if (s.stage === 'box') return '';
    var hrs = s.age / H;
    if (hrs < 24) return Math.floor(hrs) + ' giờ tuổi';
    return 'Ngày ' + (Math.floor(hrs / 24) + 1);
  };
  P.nextStage = function () {
    var s = this.state;
    if (s.stage === 'kitten') return { label: 'Lớn thành mèo nhỡ', pct: s.age / TEEN_AT, left: TEEN_AT - s.age };
    if (s.stage === 'teen') return { label: 'Trưởng thành', pct: (s.age - TEEN_AT) / (ADULT_AT - TEEN_AT), left: ADULT_AT - s.age };
    return null;
  };
  P.isNight = function () { return isNight(this.state.t); };

  window.MuopGame = Game;
})();
