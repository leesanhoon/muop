/* Mướp — 2 mini-game: Bắt chuột và Hứng cá. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  var MOUSE = '<svg viewBox="0 0 60 60"><path d="M14 22 a8 8 0 1 1 10 -6 z M46 22 a8 8 0 1 0 -10 -6 z" fill="#9e9e9e"/><circle cx="17" cy="15" r="4" fill="#f4b6b6"/><circle cx="43" cy="15" r="4" fill="#f4b6b6"/><ellipse cx="30" cy="38" rx="20" ry="22" fill="#b0b0b0"/><circle cx="23" cy="32" r="3.2" fill="#222"/><circle cx="37" cy="32" r="3.2" fill="#222"/><circle cx="24" cy="31" r="1" fill="#fff"/><circle cx="38" cy="31" r="1" fill="#fff"/><ellipse cx="30" cy="40" rx="3.5" ry="2.6" fill="#e88a8a"/><path d="M22 42 l-12 -2 M22 45 l-12 2 M38 42 l12 -2 M38 45 l12 2" stroke="#555" stroke-width="1.2"/></svg>';
  var BROOM = '<svg viewBox="0 0 60 60"><rect x="27" y="2" width="6" height="30" rx="3" fill="#a0703f"/><path d="M14 58 l6 -28 h20 l6 28 z" fill="#e8c35a"/><path d="M20 30 h20 v5 h-20 z" fill="#c0392b"/><path d="M22 40 l-2 16 M30 40 v16 M38 40 l2 16" stroke="#b8922f" stroke-width="2"/></svg>';

  var cur = null;

  function setHead(title, score, time) {
    $('mgTitle').textContent = title;
    $('mgScore').textContent = score + ' điểm';
    $('mgTime').textContent = Math.max(0, Math.ceil(time)) + 's';
  }

  function finishView(score, onEnd) {
    var area = $('mgArea');
    var o = document.createElement('div');
    o.className = 'mg-over show';
    var res = onEnd(score);
    o.innerHTML = '<div>Hết giờ!</div><div class="big">' + score + ' điểm</div>' +
      '<div>Nhận <b>+' + res.coins + ' xu</b>' + (res.record ? ' · <b>Kỷ lục mới!</b>' : '') + '</div>' +
      '<button class="btn" id="mgDone">Về nhà</button>';
    area.appendChild(o);
    $('mgDone').onclick = close;
  }

  function close() {
    if (cur && cur.stop) cur.stop();
    cur = null;
    $('mg').classList.remove('show');
    $('mgArea').innerHTML = '';
    if (window.MuopMini.onClose) window.MuopMini.onClose();
  }

  /* --- Bắt chuột --- */
  function mice(onEnd) {
    var area = $('mgArea'), score = 0, t = 25, last = performance.now(), spawnIn = 0.6, raf, done = false;
    area.style.background = '#a7d08c';
    var html = '<div class="holes">';
    for (var i = 0; i < 9; i++) html += '<div class="hole" data-i="' + i + '"><div class="pop"></div></div>';
    area.innerHTML = html + '</div>';
    var holes = [].slice.call(area.querySelectorAll('.hole')).map(function (el) {
      return { el: el, pop: el.querySelector('.pop'), kind: '', until: 0 };
    });
    holes.forEach(function (h) {
      h.el.addEventListener('pointerdown', function () {
        if (done || !h.kind) return;
        if (h.kind === 'mouse') { score += 1; fx(h.el, '+1'); }
        else { score = Math.max(0, score - 2); fx(h.el, '-2'); }
        h.kind = ''; h.el.classList.remove('up');
        setHead('Bắt chuột', score, t);
      });
    });
    function fx(el, txt) {
      var f = document.createElement('div');
      f.className = 'fx'; f.textContent = txt;
      f.style.left = (el.offsetLeft + el.offsetWidth / 2 - 10) + 'px';
      f.style.top = (el.offsetTop + 10) + 'px';
      area.appendChild(f);
      setTimeout(function () { f.remove(); }, 900);
    }
    function frame(now) {
      var dt = Math.min(0.1, (now - last) / 1000); last = now;
      t -= dt;
      var speed = 1 + (25 - t) / 25;
      spawnIn -= dt * speed;
      var nowS = now / 1000;
      holes.forEach(function (h) { if (h.kind && nowS > h.until) { h.kind = ''; h.el.classList.remove('up'); } });
      if (spawnIn <= 0) {
        spawnIn = 0.55 + Math.random() * 0.4;
        var free = holes.filter(function (h) { return !h.kind; });
        if (free.length) {
          var h = free[Math.floor(Math.random() * free.length)];
          h.kind = Math.random() < 0.2 ? 'broom' : 'mouse';
          h.pop.innerHTML = h.kind === 'mouse' ? MOUSE : BROOM;
          h.until = nowS + (1.1 - 0.4 * (speed - 1));
          h.el.classList.add('up');
        }
      }
      setHead('Bắt chuột', score, t);
      if (t <= 0) { done = true; holes.forEach(function (h) { h.el.classList.remove('up'); }); finishView(score, onEnd); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      stop: function () { done = true; cancelAnimationFrame(raf); },
      test: { holes: holes, end: function () { t = 0; } }
    };
  }

  /* --- Hứng cá --- */
  function fish(onEnd) {
    var area = $('mgArea');
    area.style.background = '#bfe3f2';
    area.innerHTML = '<canvas></canvas>';
    var cv = area.querySelector('canvas'), ctx = cv.getContext('2d');
    var W, Hh, dpr = Math.min(2, window.devicePixelRatio || 1);
    function size() { W = area.clientWidth; Hh = area.clientHeight; cv.width = W * dpr; cv.height = Hh * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size();
    var bowl = { x: W / 2, w: W * 0.24 }, items = [], score = 0, t = 30, spawnIn = 0.4, last = performance.now(), raf, done = false;
    function move(e) {
      var r = cv.getBoundingClientRect();
      bowl.x = Math.max(bowl.w / 2, Math.min(W - bowl.w / 2, e.clientX - r.left));
    }
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerdown', move);
    var keys = {};
    function kd(e) { keys[e.key] = e.type === 'keydown'; }
    window.addEventListener('keydown', kd); window.addEventListener('keyup', kd);

    function drawFish(x, y, s, gold) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = gold ? '#f2b632' : '#6fa8dc';
      ctx.beginPath(); ctx.ellipse(0, 0, 16, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(24, -8); ctx.lineTo(24, 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(-8, -2, 2, 0, 7); ctx.fill();
      ctx.restore();
    }
    function drawSandal(x, y, s) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.ellipse(0, 0, 10, 18, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1e88e5'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(0, -12); ctx.lineTo(8, -4); ctx.stroke();
      ctx.restore();
    }
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      t -= dt;
      if (keys.ArrowLeft) bowl.x -= W * 1.1 * dt;
      if (keys.ArrowRight) bowl.x += W * 1.1 * dt;
      bowl.x = Math.max(bowl.w / 2, Math.min(W - bowl.w / 2, bowl.x));
      var lvl = 1 + (30 - t) / 30;
      spawnIn -= dt * lvl;
      if (spawnIn <= 0) {
        spawnIn = 0.5 + Math.random() * 0.35;
        var r = Math.random();
        items.push({ x: 20 + Math.random() * (W - 40), y: -20, v: Hh * (0.35 + Math.random() * 0.2) * lvl, k: r < 0.22 ? 'sandal' : r < 0.32 ? 'gold' : 'fish', a: Math.random() * 6 });
      }
      var by = Hh - Hh * 0.1, s = W / 400;
      items.forEach(function (it) {
        it.y += it.v * dt; it.a += dt * 3;
        if (!it.gone && it.y > by - 16 * s && it.y < by + 10 * s && Math.abs(it.x - bowl.x) < bowl.w / 2 + 8) {
          it.gone = true;
          if (it.k === 'fish') score += 1; else if (it.k === 'gold') score += 3; else score = Math.max(0, score - 3);
        }
      });
      items = items.filter(function (it) { return !it.gone && it.y < Hh + 30; });
      // vẽ
      ctx.clearRect(0, 0, W, Hh);
      ctx.fillStyle = '#9fd0e6'; ctx.fillRect(0, Hh * 0.82, W, Hh * 0.18);
      items.forEach(function (it) {
        if (it.k === 'sandal') drawSandal(it.x, it.y, s * 1.3);
        else drawFish(it.x, it.y, s * 1.3 * (it.k === 'gold' ? 1.1 : 1), it.k === 'gold');
      });
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#4a90d9'; ctx.lineWidth = 4 * s;
      ctx.beginPath(); ctx.moveTo(bowl.x - bowl.w / 2, by - 12 * s);
      ctx.quadraticCurveTo(bowl.x, by + 34 * s, bowl.x + bowl.w / 2, by - 12 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#4a90d9'; ctx.lineWidth = 3 * s;
      ctx.beginPath(); ctx.moveTo(bowl.x - bowl.w / 2 + 8, by); ctx.lineTo(bowl.x + bowl.w / 2 - 8, by); ctx.stroke();
      setHead('Hứng cá', score, t);
      if (t <= 0) { done = true; finishView(score, onEnd); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      stop: function () { done = true; cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', kd); },
      test: { end: function () { t = 0; }, bowl: bowl, get items() { return items; } }
    };
  }

  function start(kind, onEnd) {
    $('mg').classList.add('show');
    $('mgQuit').onclick = close;
    cur = kind === 'chuot' ? mice(onEnd) : fish(onEnd);
    return cur;
  }

  window.MuopMini = { start: start, close: close, current: function () { return cur; } };
})();
