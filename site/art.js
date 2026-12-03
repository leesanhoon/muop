/* Mướp — hình vẽ SVG sinh bằng code (không dùng ảnh ngoài). */
(function () {
  'use strict';

  var C = {
    fur: '#c9a27a', furDark: '#8a6446', stripe: '#7a5538', belly: '#f3e3cf',
    nose: '#e88a8a', ink: '#3b2a20', pink: '#f4b6b6', white: '#fff'
  };

  function eyes(mood, cx, cy, gap) {
    var l = cx - gap, r = cx + gap, s = '';
    if (mood === 'sleep') {
      s += '<path d="M' + (l - 8) + ' ' + cy + ' q8 6 16 0" stroke="' + C.ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      s += '<path d="M' + (r - 8) + ' ' + cy + ' q8 6 16 0" stroke="' + C.ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      return s;
    }
    if (mood === 'happy') {
      s += '<path d="M' + (l - 8) + ' ' + (cy + 2) + ' q8 -10 16 0" stroke="' + C.ink + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
      s += '<path d="M' + (r - 8) + ' ' + (cy + 2) + ' q8 -10 16 0" stroke="' + C.ink + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
      return s;
    }
    var ry = mood === 'sick' ? 5 : 9;
    [l, r].forEach(function (x) {
      s += '<ellipse cx="' + x + '" cy="' + cy + '" rx="7.5" ry="' + ry + '" fill="' + C.ink + '"/>';
      if (mood !== 'sick') s += '<circle cx="' + (x + 2.5) + '" cy="' + (cy - 3) + '" r="2.6" fill="#fff"/>';
    });
    if (mood === 'sad' || mood === 'hungry') {
      s += '<path d="M' + (l - 9) + ' ' + (cy - 14) + ' l14 4" stroke="' + C.ink + '" stroke-width="2.5" stroke-linecap="round"/>';
      s += '<path d="M' + (r + 9) + ' ' + (cy - 14) + ' l-14 4" stroke="' + C.ink + '" stroke-width="2.5" stroke-linecap="round"/>';
    }
    if (mood === 'sad') s += '<path d="M' + (r + 8) + ' ' + (cy + 6) + ' q3 8 0 10 q-3 -2 0 -10" fill="#8fc6ef"/>';
    return s;
  }

  function mouth(mood, cx, cy) {
    var s = '<path d="M' + (cx - 4) + ' ' + (cy - 3) + ' h8 l-4 4 z" fill="' + C.nose + '"/>';
    if (mood === 'happy' || mood === 'ok') {
      s += '<path d="M' + (cx - 9) + ' ' + (cy + 3) + ' q4.5 5 9 0 q4.5 5 9 0" stroke="' + C.ink + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'hungry') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 7) + '" rx="5" ry="6" fill="' + C.ink + '"/><ellipse cx="' + cx + '" cy="' + (cy + 9) + '" rx="3" ry="2.5" fill="' + C.nose + '"/>';
    } else if (mood === 'sleep') {
      s += '<path d="M' + (cx - 5) + ' ' + (cy + 5) + ' q5 3 10 0" stroke="' + C.ink + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    } else {
      s += '<path d="M' + (cx - 7) + ' ' + (cy + 8) + ' q7 -6 14 0" stroke="' + C.ink + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    }
    return s;
  }

  function whiskers(cx, cy) {
    var s = '', w = 'stroke="' + C.ink + '" stroke-width="1.6" stroke-linecap="round" opacity=".55"';
    s += '<path d="M' + (cx - 16) + ' ' + cy + ' l-22 -4 M' + (cx - 16) + ' ' + (cy + 5) + ' l-22 3" ' + w + '/>';
    s += '<path d="M' + (cx + 16) + ' ' + cy + ' l22 -4 M' + (cx + 16) + ' ' + (cy + 5) + ' l22 3" ' + w + '/>';
    return s;
  }

  /* Vẽ mèo. opts: {stage, form, mood, sick} */
  function cat(opts) {
    var stage = opts.stage, form = opts.form, mood = opts.mood;
    var fur = C.fur, stripe = C.stripe;
    if (form === 'bui') { fur = '#a98b70'; stripe = '#5e4330'; }
    if (form === 'lucsi') { fur = '#d1a473'; }
    var scale = stage === 'kitten' ? 0.72 : stage === 'teen' ? 0.86 : 1;
    var bw = form === 'mummim' ? 70 : form === 'lucsi' ? 50 : 46;
    var s = '<g class="cat-body" transform="translate(100 196) scale(' + scale + ') translate(-100 -196)">';
    // bóng
    s += '<ellipse cx="100" cy="192" rx="' + (bw + 12) + '" ry="8" fill="#000" opacity=".12"/>';
    // đuôi
    var tail = mood === 'sleep' ? 'M' + (100 + bw - 6) + ' 180 q36 6 24 -20' : 'M' + (100 + bw - 8) + ' 170 q40 -10 30 -52 q-2 -8 -8 -4';
    s += '<path class="tail" d="' + tail + '" stroke="' + fur + '" stroke-width="13" fill="none" stroke-linecap="round"/>';
    s += '<path d="' + tail + '" stroke="' + stripe + '" stroke-width="13" fill="none" stroke-linecap="round" stroke-dasharray="6 10" opacity=".7"/>';
    // thân
    var bodyTop = mood === 'sleep' ? 150 : 128;
    s += '<ellipse cx="100" cy="' + ((bodyTop + 190) / 2) + '" rx="' + bw + '" ry="' + ((190 - bodyTop) / 2) + '" fill="' + fur + '"/>';
    s += '<ellipse cx="100" cy="' + ((bodyTop + 190) / 2 + 6) + '" rx="' + (bw * 0.55) + '" ry="' + ((190 - bodyTop) / 2 - 8) + '" fill="' + C.belly + '"/>';
    // sọc thân
    for (var i = 0; i < 3; i++) {
      var y = bodyTop + 14 + i * 12;
      s += '<path d="M' + (100 - bw + 4) + ' ' + y + ' q8 4 14 0" stroke="' + stripe + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
      s += '<path d="M' + (100 + bw - 18) + ' ' + y + ' q8 4 14 0" stroke="' + stripe + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    }
    // chân
    if (mood !== 'sleep') {
      s += '<ellipse cx="80" cy="188" rx="13" ry="8" fill="' + fur + '"/><ellipse cx="120" cy="188" rx="13" ry="8" fill="' + fur + '"/>';
      s += '<path d="M76 190 v-4 M80 190 v-5 M84 190 v-4 M116 190 v-4 M120 190 v-5 M124 190 v-4" stroke="' + C.furDark + '" stroke-width="1.5" opacity=".6"/>';
      if (form === 'lucsi') {
        s += '<ellipse cx="' + (100 - bw + 2) + '" cy="150" rx="12" ry="16" fill="' + fur + '"/><ellipse cx="' + (100 + bw - 2) + '" cy="150" rx="12" ry="16" fill="' + fur + '"/>';
      }
    }
    // đầu
    var hy = mood === 'sleep' ? 132 : 92, hr = 44;
    var ear = function (dir) {
      var x = 100 + dir * 30;
      var tip = form === 'bui' && dir > 0 ? (x + dir * 10) + ' ' + (hy - 50) : (x + dir * 8) + ' ' + (hy - 58);
      var e = '<path d="M' + (x - dir * 18) + ' ' + (hy - 24) + ' L' + tip + ' L' + (x + dir * 18) + ' ' + (hy - 12) + ' z" fill="' + fur + '"/>';
      e += '<path d="M' + (x - dir * 9) + ' ' + (hy - 26) + ' L' + (x + dir * 6) + ' ' + (hy - 46) + ' L' + (x + dir * 11) + ' ' + (hy - 20) + ' z" fill="' + C.pink + '"/>';
      return e;
    };
    s += ear(-1) + ear(1);
    s += '<ellipse cx="100" cy="' + hy + '" rx="' + (hr + (form === 'mummim' ? 12 : 0)) + '" ry="' + (hr - 4 + (form === 'mummim' ? 4 : 0)) + '" fill="' + fur + '"/>';
    // sọc chữ M trên trán (đặc trưng mèo mướp)
    s += '<path d="M86 ' + (hy - 34) + ' l4 12 l6 -9 l4 9 l6 -9 l4 12" stroke="' + stripe + '" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
    s += '<path d="M' + (100 - hr + 2) + ' ' + (hy - 4) + ' h10 M' + (100 - hr + 4) + ' ' + (hy + 6) + ' h8 M' + (100 + hr - 12) + ' ' + (hy - 4) + ' h10 M' + (100 + hr - 12) + ' ' + (hy + 6) + ' h8" stroke="' + stripe + '" stroke-width="4" stroke-linecap="round"/>';
    // mõm
    s += '<ellipse cx="100" cy="' + (hy + 14) + '" rx="20" ry="13" fill="' + C.belly + '"/>';
    s += eyes(mood, 100, hy - 2, 18);
    if (mood !== 'sleep') s += '<ellipse cx="72" cy="' + (hy + 10) + '" rx="7" ry="4" fill="' + C.pink + '" opacity=".7"/><ellipse cx="128" cy="' + (hy + 10) + '" rx="7" ry="4" fill="' + C.pink + '" opacity=".7"/>';
    s += mouth(mood, 100, hy + 10);
    s += whiskers(100, hy + 12);
    // phụ kiện theo dạng
    if (form === 'lucsi') {
      s += '<path d="M58 ' + (hy - 18) + ' q42 -16 84 0 v9 q-42 -16 -84 0 z" fill="#e53935"/><path d="M142 ' + (hy - 14) + ' l14 -6 l-4 12 z" fill="#e53935"/>';
    }
    if (form === 'ngoan') {
      s += '<path d="M78 ' + (hy + 38) + ' q22 8 44 0" stroke="#e53935" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="100" cy="' + (hy + 46) + '" r="7" fill="#f6c343" stroke="#b8892a" stroke-width="2"/>';
    }
    if (form === 'bui') {
      s += '<rect x="118" y="' + (hy - 40) + '" width="18" height="7" rx="2" fill="#f1e2c3" transform="rotate(35 127 ' + (hy - 36) + ')"/>';
      s += '<path d="M70 ' + (hy - 14) + ' l10 8" stroke="#5e4330" stroke-width="2" stroke-linecap="round"/>';
    }
    if (form === 'mummim') {
      s += '<ellipse cx="66" cy="' + (hy + 14) + '" rx="8" ry="6" fill="' + C.pink + '" opacity=".6"/><ellipse cx="134" cy="' + (hy + 14) + '" rx="8" ry="6" fill="' + C.pink + '" opacity=".6"/>';
    }
    if (opts.sick) {
      s += '<rect x="62" y="' + (hy - 30) + '" width="76" height="12" rx="6" fill="#fff" opacity=".9"/><path d="M96 ' + (hy - 28) + ' h8 v8 h-8 z" fill="#e57373"/>';
    }
    s += '</g>';
    if (mood === 'sleep') s += '<g class="zzz"><text x="150" y="110">z</text><text x="162" y="92">Z</text></g>';
    return s;
  }

  function box(name) {
    return '<g class="box-wiggle">' +
      '<ellipse cx="100" cy="192" rx="70" ry="8" fill="#000" opacity=".12"/>' +
      '<path d="M40 110 h120 v80 h-120 z" fill="#c8945c"/>' +
      '<path d="M40 110 l-14 -26 h54 l20 26 z" fill="#dcaa6e"/><path d="M160 110 l14 -26 h-54 l-20 26 z" fill="#d6a265"/>' +
      '<path d="M40 110 h120" stroke="#9c6c3b" stroke-width="3"/>' +
      '<rect x="64" y="140" width="72" height="26" rx="4" fill="#f3e3cf"/>' +
      '<text x="100" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#7a5538">' + (name || 'MÈO CON') + '</text>' +
      '<path d="M82 96 l6 -16 l8 12 z M118 96 l-6 -16 l-8 12 z" fill="' + C.fur + '"/>' +
      '</g>';
  }

  function poop(i) {
    var x = [62, 352, 118][i] || 90, y = [276, 290, 288][i] || 280;
    return '<g class="poop" data-i="' + i + '" transform="translate(' + x + ' ' + y + ') scale(1.4)"><path d="M-10 0 q0 -8 10 -8 q-4 -6 3 -10 q8 3 4 10 q10 0 10 8 z" fill="#8a5a33"/><circle cx="-1" cy="-6" r="1.4" fill="#fff"/><circle cx="5" cy="-6" r="1.4" fill="#fff"/></g>';
  }

  /* Ảnh nhân vật vẽ sẵn (img/<bộ>-<tâm trạng>.webp). SPRITES do tools/build_sprites.py ghi ra sprites.js. */
  var SP = window.MUOP_SPRITES || { sets: [], room: false };
  var MOOD_IMG = { happy: 'happy', ok: 'ok', hungry: 'sad', sad: 'sad', sick: 'sad', sleep: 'sleep' };
  function spriteSet(stage, form) {
    if (stage === 'adult' && form && SP.sets.indexOf(form) >= 0) return form;
    return SP.sets.indexOf('kitten') >= 0 ? 'kitten' : '';
  }
  function sprite(opts) {
    var set = spriteSet(opts.stage, opts.form);
    if (!set) return '';
    var m = MOOD_IMG[opts.mood] || 'ok';
    return '<img class="sprite sp-' + opts.stage + (opts.sick ? ' sick' : '') + (m === 'sleep' ? ' slp' : '') + '" src="img/' + set + '-' + m + '.webp?v=' + SP.v + '" alt="" draggable="false">' +
      (opts.sick ? '<svg class="sick-badge" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#3b2a20" stroke-width="3"/><path d="M14 20 h12 M20 14 v12" stroke="#e53935" stroke-width="5" stroke-linecap="round"/></svg>' : '') +
      (opts.mood === 'sleep' ? '<svg class="zzz" viewBox="0 0 60 60"><text x="10" y="40">z</text><text x="28" y="24">Z</text></svg>' : '');
  }

  window.MuopArt = { cat: cat, box: box, poop: poop, C: C, sprite: sprite, spriteSet: spriteSet, SP: SP };
})();
