/* 尚津 · 职业生涯全景 — interactions (v3) */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile nav ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.nav-toggle');
    if (t) document.querySelector('.nav-links').classList.toggle('open');
  });

  /* ---------- nav theme over hero + sticky ---------- */
  var nav = document.querySelector('.nav');
  var hero = document.querySelector('.hero');
  if (nav && hero) {
    var onScroll = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var h = hero.offsetHeight - 72;
      if (y > h) {
        nav.classList.remove('transparent', 'dark');
        nav.classList.add('solid');
      } else {
        nav.classList.add('transparent', 'dark');
        nav.classList.remove('solid');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('load', onScroll);
    requestAnimationFrame(onScroll);
    setTimeout(onScroll, 300);
  }

  /* ---------- scroll spy ---------- */
  var links = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if (targets.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (t) { spy.observe(t); });
  }

  /* ---------- reveal ---------- */
  var rv = [].slice.call(document.querySelectorAll('.rv'));
  var sweep = function () {
    var vh = window.innerHeight;
    rv = rv.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.94) { el.classList.add('in'); return false; }
      return true;
    });
  };
  if (!('IntersectionObserver' in window) || reduce) {
    rv.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
    window.addEventListener('scroll', sweep, { passive: true });
    window.addEventListener('load', sweep);
  }

  /* ============================================================
     WATERMARK — 隐形署名水印（盗图自带广告）
     ============================================================ */
  var wm = document.querySelector('.wm');
  if (wm && !reduce) {
    var txt = '尚津 · 182 2856 2597';
    var rows = 9, cols = 5;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var s = document.createElement('span');
        s.textContent = txt;
        s.style.left = (-60 + c * 300 + (r % 2 ? 150 : 0)) + 'px';
        s.style.top = (r * 120 - 40) + 'px';
        wm.appendChild(s);
      }
    }
  }

  /* ============================================================
     STATS — 单栏聚焦
     ============================================================ */
  var stats = document.getElementById('stats');
  if (stats) {
    var sItems = [].slice.call(stats.querySelectorAll('.stat'));
    sItems.forEach(function (it) {
      it.addEventListener('mouseenter', function () {
        stats.classList.add('focus');
        sItems.forEach(function (x) { x.classList.remove('on'); });
        it.classList.add('on');
      });
    });
    stats.addEventListener('mouseleave', function () {
      stats.classList.remove('focus');
      sItems.forEach(function (x) { x.classList.remove('on'); });
    });
  }

  /* ============================================================
     TIMELINE — 横向轨道（方案 D）
     ============================================================ */
  var tlx = document.getElementById('tlx');
  if (tlx) {
    var tNodes = [].slice.call(tlx.querySelectorAll('.tlx-node'));
    var tPanels = [].slice.call(tlx.querySelectorAll('.tlx-panel'));
    var tDetail = tlx.querySelector('.tlx-detail');
    var tRail = tlx.querySelector('.tlx-rail');
    var tCur = 6;
    var place = function (i) {
      if (!tDetail || !tRail || !tNodes[i]) return;
      var rr = tRail.getBoundingClientRect(), nr = tNodes[i].getBoundingClientRect();
      var cx = nr.left + nr.width / 2 - rr.left;
      var W = tDetail.clientWidth || rr.width;
      var bw = Math.min(620, W);
      var left = Math.max(0, Math.min(W - bw, cx - bw / 2));
      tDetail.style.setProperty('--cx', left + 'px');
      tDetail.style.setProperty('--px', Math.max(14, Math.min(bw - 14, cx - left)) + 'px');
    };
    var act = function (i) {
      tCur = i;
      tNodes.forEach(function (n) { n.classList.toggle('on', +n.getAttribute('data-i') === i); });
      tPanels.forEach(function (p) { p.classList.toggle('on', +p.getAttribute('data-p') === i); });
      place(i);
    };
    window.addEventListener('resize', function () { place(tCur); }, { passive: true });
    window.addEventListener('load', function () { place(tCur); });
    setTimeout(function () { place(tCur); }, 300);
    tNodes.forEach(function (n) {
      var i = +n.getAttribute('data-i');
      n.addEventListener('mouseenter', function () { act(i); tlx.classList.add('dim'); });
      n.addEventListener('focus', function () { act(i); tlx.classList.add('dim'); });
      n.addEventListener('click', function (e) { e.preventDefault(); act(i); });
    });
    tlx.addEventListener('mouseleave', function () { tlx.classList.remove('dim'); });
  }

  /* ---------- accordion ---------- */
  document.addEventListener('click', function (e) {
    var q = e.target.closest('.acc .q');
    if (q) q.parentElement.classList.toggle('open');
  });

  /* ---------- hero video ---------- */
  var vid = document.querySelector('.hero video[data-src]');
  if (vid) {
    var src = vid.getAttribute('data-src');
    var probe = document.createElement('video');
    probe.muted = true;
    probe.preload = 'metadata';
    probe.onloadedmetadata = function () {
      vid.src = src;
      vid.play().then(function () { vid.classList.add('on'); }).catch(function () {});
    };
    probe.onerror = function () {};
    probe.src = src;
  }

  /* ============================================================
     T3 WATERFALL — 打平前后毛利结构动效
     数据来源：脱敏复盘材料（单城示例）
     ============================================================ */
  var wf = document.getElementById('wfall');
  if (wf) {
    var W = 560, H = 150, ZERO = 78, SCALE = 2.6, BW = 58, GAP = 22;
    var X0 = 10;

    var BEFORE = [
      { k: '客单价', v: 21.0, t: '21.0', type: 'plus' },
      { k: '补贴', v: -7.3, t: '7.3', type: 'minus' },
      { k: '司机成本', v: -16.7, t: '16.7', type: 'minus' },
      { k: '渠道', v: -0.8, t: '0.8', type: 'minus' },
      { k: '车辆', v: -5.2, t: '5.2', type: 'minus' },
      { k: '税', v: -1.3, t: '1.3', type: 'minus' }
    ];
    var AFTER = [
      { k: '客单价', v: 22.0, t: '21~23', type: 'plus' },
      { k: '补贴', v: -3.5, t: '3~4', type: 'minus' },
      { k: '司机成本', v: -14.5, t: '14~15', type: 'minus' },
      { k: '渠道', v: -1.65, t: '1.3~2.0', type: 'minus' },
      { k: '车辆', v: -2.75, t: '2~3.5', type: 'minus' },
      { k: '税', v: -0.65, t: '0.4~0.9', type: 'minus' }
    ];
    var GROSS_BEFORE = { v: -10.3, t: '-10.3' };
    var GROSS_AFTER = { v: 0.12, t: '+0.07~+0.17' };

    var g = document.getElementById('wfBars');
    var NS = 'http://www.w3.org/2000/svg';
    function el(tag, attrs) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      return e;
    }
    function vset(v, txt) { v.innerHTML = txt + '<tspan class="u" dx="1">元</tspan>'; }
    function layout(state) {
      var items = state === 'after' ? AFTER : BEFORE;
      var gross = state === 'after' ? GROSS_AFTER : GROSS_BEFORE;
      var cum = 0, out = [];
      items.forEach(function (it, i) {
        var x = X0 + i * (BW + GAP);
        var y0 = ZERO - cum * SCALE;
        cum += it.v;
        var y1 = ZERO - cum * SCALE;
        var top = Math.min(y0, y1), h = Math.max(Math.abs(y1 - y0), 1.5);
        out.push({ x: x, top: top, h: h, it: it, label: it.t, isGross: false });
      });
      var gx = X0 + items.length * (BW + GAP);
      var gtop = Math.min(ZERO, ZERO - gross.v * SCALE);
      out.push({ x: gx, top: gtop, h: Math.max(Math.abs(gross.v * SCALE), 3), it: gross, label: gross.t, isGross: true });
      return out;
    }

    var bars = [], labs = [], vlabs = [];
    var L = layout('before');
    L.forEach(function (b, i) {
      var rect = el('rect', { class: 'bar', x: b.x, y: ZERO, width: BW, height: 0, fill: b.isGross ? '#C0392B' : 'rgba(11,13,16,.62)' });
      g.appendChild(rect);
      bars.push(rect);

      var vlab = el('text', { class: 'vlab', x: b.x + BW / 2, y: ZERO - 6, 'text-anchor': 'middle' });
      vset(vlab, b.label);
      g.appendChild(vlab);
      vlabs.push(vlab);

      var lab = el('text', { class: 'vlab', x: b.x + BW / 2, y: 132, 'text-anchor': 'middle' });
      lab.textContent = b.it.k;
      g.appendChild(lab);
      labs.push(lab);
    });

    function paint(state, animate) {
      var lay = layout(state);
      var grossIdx = lay.length - 1;
      lay.forEach(function (b, i) {
        var rect = bars[i];
        if (!animate) rect.style.transition = 'none';
        rect.setAttribute('y', b.top);
        rect.setAttribute('height', b.h);
        if (!animate) {
          void rect.getBoundingClientRect();
          rect.style.transition = '';
        }
        if (b.isGross) {
          rect.setAttribute('fill', state === 'after' ? '#F5C518' : '#C0392B');
        }
        // 数值标签跟随柱顶
        var v = vlabs[i];
        var above = b.top < ZERO;
        v.setAttribute('y', above ? b.top - 6 : b.top + b.h + 11);
        vset(v, b.label);
        v.classList.toggle('on', state === 'after');
      });
    }

    var phase = document.getElementById('wfPhase');
    var before = layout('before');
    // 初始：柱体从零生长
    bars.forEach(function (r) { r.setAttribute('y', ZERO); r.setAttribute('height', 0); });
    vlabs.forEach(function (v) { v.setAttribute('y', ZERO - 6); });

    var state = 'before';
    function toBefore() {
      state = 'before';
      if (phase) { phase.textContent = 'Before · 2020.12'; phase.classList.remove('on'); }
      var lay = layout('before');
      lay.forEach(function (b, i) {
        bars[i].setAttribute('y', b.top);
        bars[i].setAttribute('height', b.h);
        bars[i].setAttribute('fill', b.isGross ? '#C0392B' : 'rgba(11,13,16,.62)');
        vset(vlabs[i], b.label);
        vlabs[i].setAttribute('y', b.top < ZERO ? b.top - 6 : b.top + b.h + 11);
        vlabs[i].classList.remove('on');
      });
    }
    function toAfter() {
      state = 'after';
      if (phase) { phase.textContent = 'After · 2021.7'; phase.classList.add('on'); }
      paint('after', true);
    }

    /* 初始：从前态柱体逐级生长 */
    function growBefore() {
      var lay = layout('before');
      bars.forEach(function (r) { r.style.transition = 'none'; r.setAttribute('y', ZERO); r.setAttribute('height', 0); });
      vlabs.forEach(function (v) { v.setAttribute('y', ZERO - 6); });
      void g.getBoundingClientRect();
      lay.forEach(function (b, i) {
        var r = bars[i];
        r.style.transition = 'y .62s var(--ease),height .62s var(--ease),fill .62s var(--ease)';
        setTimeout(function () {
          r.setAttribute('y', b.top);
          r.setAttribute('height', b.h);
          r.setAttribute('fill', b.isGross ? '#C0392B' : 'rgba(11,13,16,.62)');
          vset(vlabs[i], b.label);
          vlabs[i].setAttribute('y', b.top < ZERO ? b.top - 6 : b.top + b.h + 11);
        }, 90 + i * 110);
      });
      if (phase) { phase.textContent = 'Before · 2020.12'; phase.classList.remove('on'); }
    }

    /* 循环：前态停 1.5s → 后态停 3s → 回前态（前态 1.5s 后再次切换）
       始终保持柱体存在，不会出现空白帧 */
    function loop() {
      setTimeout(toAfter, 1500);
      setTimeout(toBefore, 1500 + 3000);
      setTimeout(loop, 1500 + 3000 + 1500);
    }

    var started = false;
    function start() {
      if (started) return;
      started = true;
      if (reduce) { paint('after', false); return; }
      growBefore();
      setTimeout(loop, 90 + layout('before').length * 110);
    }
    /* 三重保险：观察器 + 滚动探测 + 定时兜底。
       观察器在部分环境（无头浏览器、微信内置、部分移动端）不派发，
       若无兜底，卡片会永远停在空帧 —— 所以定时器必须存在。 */
    function probeStart() {
      if (started) return;
      var r = wf.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.top < vh * 0.92 && r.bottom > 0) start();
    }
    if ('IntersectionObserver' in window) {
      var wio = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { start(); wio.disconnect(); } });
      }, { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });
      wio.observe(wf);
      window.addEventListener('scroll', probeStart, { passive: true });
      window.addEventListener('resize', probeStart, { passive: true });
    }
    setTimeout(probeStart, 250);
    setTimeout(start, 2200);
  }

  /* ============================================================
     齿轮音（Web Audio 合成 · 首次点击解锁 · 可静音）— 全局能力
     ============================================================ */
  var AC = null, audioUnlocked = false, muted = false, lastTick = 0;
  document.addEventListener('pointerdown', function () {
    audioUnlocked = true;
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (AC && AC.state === 'suspended') AC.resume();
  }, { once: false });
  function gearTick() {
    if (muted || reduce || !audioUnlocked || !AC) return;
    var now = performance.now();
    if (now - lastTick < 90) return;
    lastTick = now;
    var t = AC.currentTime;
    var len = Math.floor(AC.sampleRate * 0.06);
    var buf = AC.createBuffer(1, len, AC.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    var src = AC.createBufferSource(); src.buffer = buf;
    var bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1700 + Math.random() * 700; bp.Q.value = 1.4;
    var g = AC.createGain(); g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    src.connect(bp); bp.connect(g); g.connect(AC.destination); src.start(t);
  }

  /* ============================================================
     PPT 竖向滚轮阅读器 — 全局能力（案例页无 lightbox 也可用）
     顶行焦点 · 渐进字号 · 磁吸 · 齿轮音 · 画幅自适应 · 滚轮阻尼
     ============================================================ */
  function createDeck(host, files, titles, cap, opts) {
    opts = opts || {};
    host.innerHTML = '';
    var N = files.length;
    var ROW = window.innerWidth <= 880 ? 36 : 44;
    var dk = document.createElement('div'); dk.className = 'dk';
    var rail = document.createElement('div'); rail.className = 'dk-rail';
    var railIn = document.createElement('div'); railIn.className = 'dk-rail-in';
    rail.appendChild(railIn);
    var main = document.createElement('div'); main.className = 'dk-main';
    var stage = document.createElement('div'); stage.className = 'dk-stage';
    var img = document.createElement('img'); img.className = 'dk-img'; img.alt = '';
    stage.appendChild(img);
    var capBar = document.createElement('div'); capBar.className = 'dk-cap';
    capBar.innerHTML = '<b></b><span class="dk-hint">滚轮 / 方向键翻页 · 点击标题跳转</span><span class="pg"></span><button class="dk-mute" aria-label="声音开关">♪</button>';
    main.appendChild(stage); main.appendChild(capBar);
    dk.appendChild(rail); dk.appendChild(main);
    host.appendChild(dk);
    var capB = capBar.querySelector('b'), pg = capBar.querySelector('.pg'), muteBtn = capBar.querySelector('.dk-mute');
    muteBtn.addEventListener('click', function () { muted = !muted; muteBtn.classList.toggle('off', muted); });
    muteBtn.classList.toggle('off', muted);

    /* 画幅自适应（v5.5）：按本套材料原生比例给「PPT 正文」最大空间
       标题轨按屏幕宽度收窄（230 → 186 → 移动端 132），其余宽度全部让给幻灯片 */
    var ar = 16 / 9;
    var CAPH = 52;
    function fitWidth() {
      if (window.innerWidth <= 880) {
        dk.style.width = ''; dk.style.height = ''; dk.style.maxWidth = ''; dk.style.margin = '0 auto';
        rail.style.flex = ''; stage.style.width = ''; stage.style.height = ''; stage.style.flex = '';
        return;
      }
      var railW = window.innerWidth <= 1200 ? 186 : 230;
      var availH = Math.max(340, Math.min(window.innerHeight * 0.82, 960)) - CAPH - 4;
      var hostW = host.clientWidth || window.innerWidth;
      var availW = Math.min(hostW, window.innerWidth * 0.95, 1680) - railW - 8;
      var w = Math.max(280, Math.min(availW, ar * availH));
      var h = w / ar;
      rail.style.flex = '0 0 ' + railW + 'px';
      stage.style.flex = '0 0 auto';
      stage.style.width = Math.round(w) + 'px';
      stage.style.height = Math.round(h) + 'px';
      dk.style.width = Math.round(railW + w + 8) + 'px';
      dk.style.height = Math.round(h + CAPH + 2) + 'px';
      dk.style.maxWidth = 'none';
      dk.style.margin = '0 auto';
      dk.classList.toggle('narrow', (railW + w + 8) < 780);
    }
    var probe = new Image();
    probe.onload = function () { ar = probe.naturalWidth / probe.naturalHeight; fitWidth(); };
    probe.src = files[0];
    window.addEventListener('resize', fitWidth, { passive: true });
    fitWidth();
    requestAnimationFrame(function () { requestAnimationFrame(fitWidth); });

    var items = [];
    for (var i = 0; i < N; i++) {
      (function (i) {
        var b = document.createElement('button');
        b.className = 'dk-it';
        b.innerHTML = '<span class="no">' + (i + 1 < 10 ? '0' + (i + 1) : i + 1) + '</span><span class="tt"></span>';
        b.querySelector('.tt').textContent = titles[i] || ('第 ' + (i + 1) + ' 页');
        b.addEventListener('click', function () { go(i); });
        railIn.appendChild(b); items.push(b);
      })(i);
    }
    var offset = 0, cur = -1, snapT = null, tween = null;
    function clampOff(o) { return Math.max(-(N - 1) * ROW, Math.min(0, o)); }
    function sizes() {
      for (var i = 0; i < N; i++) {
        var d = (i * ROW + offset) / ROW;
        var f = Math.max(0, Math.min(1, 1 - d / 3));
        items[i].style.fontSize = (13 + 4 * f) + 'px';
        items[i].style.opacity = d < -0.2 ? 0 : (0.42 + 0.58 * f);
      }
    }
    function paint() { railIn.style.transform = 'translateY(' + offset + 'px)'; sizes(); }
    function setPage(i) {
      i = Math.max(0, Math.min(N - 1, i));
      if (i === cur) return;
      cur = i;
      items.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      img.style.opacity = 0;
      var pre = new Image(); pre.src = files[i];
      setTimeout(function () {
        img.src = files[i];
        img.onload = function () { img.style.opacity = 1; };
        if (img.complete) img.style.opacity = 1;
      }, 110);
      pg.textContent = (i + 1) + ' / ' + N;
      capB.textContent = titles[i] || ('第 ' + (i + 1) + ' 页');
      if (files[i + 1]) { var n = new Image(); n.src = files[i + 1]; }
      fitWidth();
    }
    function tweenTo(target, done) {
      if (tween) cancelAnimationFrame(tween);
      var from = offset, to = clampOff(-target * ROW), t0 = performance.now(), D = reduce ? 0 : 200;
      function step(t) {
        var k = D ? Math.min(1, (t - t0) / D) : 1;
        k = 1 - Math.pow(1 - k, 3);
        offset = from + (to - from) * k; paint();
        if (k < 1) tween = requestAnimationFrame(step); else { tween = null; if (done) done(); }
      }
      tween = requestAnimationFrame(step);
    }
    function go(i) {
      i = Math.max(0, Math.min(N - 1, i));
      setPage(i); gearTick(); tweenTo(i);
    }
    function settle() {
      clearTimeout(snapT);
      snapT = setTimeout(function () { var f = Math.round(-offset / ROW); setPage(f); tweenTo(f); }, 150);
    }
    /* 滚轮阻尼：0.35 系数 + 单事件限幅 ±1.5 行，轻滑不跳行 */
    rail.addEventListener('wheel', function (e) {
      e.preventDefault();
      if (tween) { cancelAnimationFrame(tween); tween = null; }
      var dy = e.deltaY;
      if (e.deltaMode === 1) dy *= ROW;
      dy = Math.max(-ROW * 1.5, Math.min(ROW * 1.5, dy * 0.35));
      offset = clampOff(offset - dy);
      paint();
      var f = Math.round(-offset / ROW);
      if (f !== cur) { setPage(f); gearTick(); }
      settle();
    }, { passive: false });
    /* 触摸/鼠标拖动标题轨：移动 >4px 才捕获指针，纯点击直达按钮 */
    var rd = null;
    rail.addEventListener('pointerdown', function (e) { rd = { y: e.clientY, start: e.clientY, captured: false }; });
    rail.addEventListener('pointermove', function (e) {
      if (!rd) return;
      if (!rd.captured) {
        if (Math.abs(e.clientY - rd.start) <= 4) return;
        rail.setPointerCapture(e.pointerId); rd.captured = true;
      }
      if (tween) { cancelAnimationFrame(tween); tween = null; }
      offset = clampOff(offset + (e.clientY - rd.y)); rd.y = e.clientY; paint();
      var f = Math.round(-offset / ROW);
      if (f !== cur) { setPage(f); gearTick(); }
    });
    rail.addEventListener('pointerup', function () { if (rd && rd.captured) settle(); rd = null; });
    rail.addEventListener('pointercancel', function () { rd = null; });
    /* 主舞台：滚轮缩放 + 拖动 + 双击复位 + 手机横滑翻页 */
    var zs = 1, zx = 0, zy = 0, sd = null, sw = null;
    function zapply() { img.style.transform = 'translate(' + zx + 'px,' + zy + 'px) scale(' + zs + ')'; }
    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = stage.getBoundingClientRect();
      var ns = Math.max(1, Math.min(6, zs * (e.deltaY < 0 ? 1.16 : 1 / 1.16)));
      var cx = e.clientX - r.left - r.width / 2, cy = e.clientY - r.top - r.height / 2;
      var k = ns / zs; zx = cx - (cx - zx) * k; zy = cy - (cy - zy) * k; zs = ns;
      if (zs === 1) { zx = 0; zy = 0; }
      zapply();
    }, { passive: false });
    stage.addEventListener('pointerdown', function (e) { sd = { x: e.clientX, y: e.clientY, zx: zx, zy: zy }; sw = { x: e.clientX, t: performance.now() }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', function (e) { if (!sd || zs === 1) return; zx = sd.zx + (e.clientX - sd.x); zy = sd.zy + (e.clientY - sd.y); zapply(); });
    stage.addEventListener('pointerup', function (e) {
      if (sw && zs === 1 && window.innerWidth <= 880) {
        var dx = e.clientX - sw.x;
        if (Math.abs(dx) > 48) go(cur + (dx < 0 ? 1 : -1));
      }
      sd = null; sw = null;
    });
    stage.addEventListener('dblclick', function () { zs = 1; zx = 0; zy = 0; zapply(); });

    /* 键盘翻页：组件自有，案例页（无 lightbox）同样可用 */
    function onKey(e) {
      if (!host.isConnected) return;
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); go(cur - 1); }
      else if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); go(cur + 1); }
      else if (k === 'Home') { e.preventDefault(); go(0); }
      else if (k === 'End') { e.preventDefault(); go(N - 1); }
      else if (k === 'PageDown') { e.preventDefault(); go(cur + 1); }
      else if (k === 'PageUp') { e.preventDefault(); go(cur - 1); }
    }
    document.addEventListener('keydown', onKey);

    paint(); setPage(0);
    return {
      go: go,
      next: function () { go(cur + 1); },
      prev: function () { go(cur - 1); },
      destroy: function () { if (tween) cancelAnimationFrame(tween); clearTimeout(snapT); document.removeEventListener('keydown', onKey); window.removeEventListener('resize', fitWidth); host.innerHTML = ''; }
    };
  }
  window.__buildDeck = function (host, files, titles, opts) { return createDeck(host, files, titles, '', opts); };

  /* ============================================================
     LIGHTBOX
     ============================================================ */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbStage = lb.querySelector('.lb-stage');
    var lbGal = lb.querySelector('.lb-gal');
    var lbMain = lb.querySelector('.lb-gal-main');
    var lbThumbs = lb.querySelector('.lb-thumbs');
    var lbCap = lb.querySelector('.lb-cap');
    var lbPrev = lb.querySelector('.lb-prev');
    var lbNext = lb.querySelector('.lb-next');
    var lbClose = lb.querySelector('.lb-close');
    var lbVideo = lb.querySelector('.lb-video');
    var lbVideoEl = lb.querySelector('.lb-video video');
    var lbGalCap = lb.querySelector('.lb-gal-cap');
    var galImgs = [], galIdx = 0, closeTimer = null, openTimer = null;
    var deck = null;

    /* ---------- 放大层缩放容器（滚轮/拖动/双击/按钮/双指；长图原生滚动） ---------- */
    function makeZoom(img, long) {
      var wrap = document.createElement('div');
      wrap.className = 'lb-zoomwrap' + (long ? ' long' : '');
      var z = document.createElement('div');
      z.className = 'lb-zoom' + (long ? ' long' : '');
      z.appendChild(img);
      wrap.appendChild(z);
      var tools = document.createElement('div');
      tools.className = 'lb-tools';
      tools.innerHTML = '<button data-z="in" aria-label="放大">＋</button><button data-z="out" aria-label="缩小">－</button><button data-z="reset" aria-label="复位">⟲</button>';
      wrap.appendChild(tools);
      var scale = 1, tx = 0, ty = 0, base = 1;
      function apply() { img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')'; }
      function fit() {
        if (long) { scale = 1; img.style.width = '100%'; img.style.transform = 'none'; z.scrollTop = 0; return; }
        var r = z.getBoundingClientRect(), iw = img.naturalWidth || 1, ih = img.naturalHeight || 1;
        base = Math.min(r.width / iw, r.height / ih, 1);
        scale = base; tx = (r.width - iw * base) / 2; ty = (r.height - ih * base) / 2; apply();
      }
      function zoomAt(cx, cy, f) {
        if (long) {
          scale = Math.max(1, Math.min(6, scale * f));
          img.style.width = (scale * 100) + '%';
          return;
        }
        var ns = Math.max(base, Math.min(base * 6, scale * f));
        var k = ns / scale;
        tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; scale = ns; apply();
      }
      img.addEventListener('load', fit);
      if (img.complete) setTimeout(fit, 0);
      z.addEventListener('wheel', function (e) {
        if (long) return; /* 长图：滚轮=原生纵向滚动 */
        e.preventDefault();
        var r = z.getBoundingClientRect();
        zoomAt(e.clientX - r.left, e.clientY - r.top, e.deltaY < 0 ? 1.16 : 1 / 1.16);
      }, { passive: false });
      var drag = null;
      z.addEventListener('pointerdown', function (e) {
        if (long && scale === 1) return;
        if (e.target.closest('.lb-tools')) return;
        drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
        z.setPointerCapture(e.pointerId);
      });
      z.addEventListener('pointermove', function (e) {
        if (!drag) return;
        if (long) { z.scrollLeft -= (e.clientX - drag.x); z.scrollTop -= (e.clientY - drag.y); drag.x = e.clientX; drag.y = e.clientY; return; }
        tx = drag.tx + (e.clientX - drag.x); ty = drag.ty + (e.clientY - drag.y); apply();
      });
      z.addEventListener('pointerup', function () { drag = null; });
      z.addEventListener('dblclick', function (e) {
        if (long) { scale = scale > 1 ? 1 : 2.5; img.style.width = (scale * 100) + '%'; return; }
        var r = z.getBoundingClientRect();
        if (scale > base * 1.05) fit(); else zoomAt(e.clientX - r.left, e.clientY - r.top, 2.5);
      });
      tools.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var r = z.getBoundingClientRect();
        if (b.getAttribute('data-z') === 'in') zoomAt(r.width / 2, r.height / 2, 1.3);
        else if (b.getAttribute('data-z') === 'out') zoomAt(r.width / 2, r.height / 2, 1 / 1.3);
        else fit();
      });
      /* 双指捏合 */
      var pts = new Map(), pd = 0;
      z.addEventListener('pointerdown', function (e) { pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { var a = [].slice.call(pts.values()); pd = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); } });
      z.addEventListener('pointermove', function (e) {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, [e.clientX, e.clientY]);
        if (pts.size === 2) {
          var a = [].slice.call(pts.values());
          var nd = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
          if (pd) { var r = z.getBoundingClientRect(); zoomAt((a[0][0] + a[1][0]) / 2 - r.left, (a[0][1] + a[1][1]) / 2 - r.top, nd / pd); }
          pd = nd;
        }
      });
      z.addEventListener('pointerup', function (e) { pts.delete(e.pointerId); pd = 0; });
      z.addEventListener('pointercancel', function (e) { pts.delete(e.pointerId); pd = 0; });
      return wrap;
    }

    function show(node) {
      lbStage.style.display = '';
      lbGal.style.display = 'none';
      lbStage.innerHTML = '';
      lbStage.appendChild(node);
    }
    function hideStage() {
      lbStage.style.display = 'none';
      lbStage.innerHTML = '';
      lbGal.style.display = 'none';
    }

    function openImage(src, title, cap, sub, long) {
      clearTimeout(closeTimer);
      var wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      var img = document.createElement('img');
      img.className = 'lb-img';
      img.src = src;
      img.alt = title || '';
      wrap.appendChild(makeZoom(img, long));
      var c = document.createElement('div');
      c.className = 'lb-cap';
      c.innerHTML = '<b>' + (title || '') + '</b>' + (sub ? '<span class="sep">·</span><span>' + sub + '</span>' : '') +
        (cap ? '<span class="sep">·</span><span>' + cap + '</span>' : '') +
        '<span class="x">' + (long ? '滚动查看 · 双击/按钮缩放 · ESC 关闭' : '滚轮缩放 · 拖动平移 · ESC 关闭') + '</span>';
      wrap.appendChild(c);
      show(wrap);
      lb.classList.add('on');
      document.body.style.overflow = 'hidden';
    }

    function openVideo(src, poster, title, cap) {
      clearTimeout(closeTimer);
      var wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      // 竖版视频：原比例居中 + 两侧同源模糊填充
      var frame = document.createElement('div');
      frame.className = 'lb-vframe';
      if (poster) {
        var blur = document.createElement('div');
        blur.className = 'lb-vblur';
        blur.style.backgroundImage = 'url(' + poster + ')';
        frame.appendChild(blur);
      }
      var v = document.createElement('video');
      v.className = 'lb-video';
      v.src = src;
      v.poster = poster || '';
      v.controls = true;
      v.autoplay = true;
      v.muted = false;
      v.playsInline = true;
      v.setAttribute('preload', 'auto');
      frame.appendChild(v);
      wrap.appendChild(frame);
      var c = document.createElement('div');
      c.className = 'lb-cap';
      c.innerHTML = '<b>' + (title || '') + '</b>' + (cap ? '<span class="sep">·</span><span>' + cap + '</span>' : '') +
        '<span class="x">点击视频区暂停 / 继续 · 点空白处返回</span>';
      var sb = document.createElement('button');
      sb.className = 'lb-sound';
      sb.textContent = '声音：开';
      sb.addEventListener('click', function () {
        v.muted = !v.muted;
        sb.textContent = v.muted ? '声音：关 · 点击开启' : '声音：开';
        if (!v.muted) v.play().catch(function () {});
      });
      c.appendChild(sb);
      wrap.appendChild(c);
      show(wrap);
      lb.classList.add('on');
      document.body.style.overflow = 'hidden';
      /* 有声自动播放降级链：浏览器拦截（首次点击前）→ 静音兜底＋提示 */
      v.play().catch(function () {
        v.muted = true;
        sb.textContent = '声音：关 · 点击开启';
        v.play().catch(function () {});
      });
    }

    /* PPT 竖向滚轮阅读器 */
    function buildDeck(files, titles, title, cap) {
      if (deck) { deck.destroy(); deck = null; }
      deck = createDeck(lbGal, files, titles, cap);
      lbStage.style.display = 'none';
      lbGal.style.display = 'flex';
      lb.classList.add('on');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      clearTimeout(closeTimer);
      lb.classList.remove('on');
      lb.removeAttribute('data-href');
      document.body.style.overflow = '';
      [].slice.call(lb.querySelectorAll('video')).forEach(function (v) { try { v.pause(); } catch (e) {} });
      hideStage();
      if (deck) { deck.destroy(); deck = null; }
      if (lbVideoEl) { try { lbVideoEl.pause(); } catch (e) {} }
      galImgs = [];
    }

    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lb-bg')) { close(); return; }
      var href = lb.getAttribute('data-href');
      if (href && e.target.closest('.lb-stage')) {
        if (href.indexOf('http') === 0) window.open(href, '_blank', 'noopener');
        else window.location.href = href;
      }
    });
    if (lbClose) lbClose.addEventListener('click', close);
    if (lbPrev) lbPrev.addEventListener('click', function () { if (deck) deck.prev(); });
    if (lbNext) lbNext.addEventListener('click', function () { if (deck) deck.next(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      /* 方向键由 PPT 阅读器组件自行处理（案例页无 lightbox 也能用） */
    });
    /* 鼠标移出放大层 → 关闭（图片类） */
    lb.addEventListener('mouseleave', function () {
      if (lb.getAttribute('data-mode') === 'hover') {
        closeTimer = setTimeout(close, 240);
      }
    });
    lb.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });

    /* ---------- 触发器 ---------- */
    var COMM_PAGES = [];
    for (var j = 1; j <= 32; j++) COMM_PAGES.push('assets/deck/p' + (j < 10 ? '0' + j : j) + '.jpg');
    var COMM_TITLES = ["封面 · 商业化方案", "网约车市场高光时刻", "定制化车型稀缺", "新租赁模式机遇", "智能座舱设计", "上下车便捷设计", "空间与视野", "座椅可躺可坐", "沉浸式座舱", "车载大屏", "司机休息区", "座椅通风按摩", "提升有效运营时长", "模块化车身快修快换", "越坐越舒适", "补贴驱动现状", "新租赁经济降本增效", "车辆降本", "金融保险降本", "司机招募降本", "管理降本", "订单渠道多元化", "开辟出行新场景", "月增收测算", "改变出行行业链路", "数字屏零售柜小程序", "全新链路式营销", "特色推荐", "AIGC 内容", "多方共享运营收益", "探索下一程", "结尾页"];

    /* 悬停触发：仅时间轴证据 —— 项目卡与作品集只走点击（v5.7） */
    var HOVER_SEL = '.lb-item';
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest(HOVER_SEL);
      if (!t) return;
      clearTimeout(openTimer);
      openTimer = setTimeout(function () {
        lb.setAttribute('data-mode', 'hover');
        lb.removeAttribute('data-href');
        if (t.classList.contains('prj-card')) {
          lb.setAttribute('data-href', t.getAttribute('href'));
          if (t.querySelector('#wfall')) {
            openImage('assets/card/t3-wf.png', 'T3 出行 · 四城毛利打平', '单城示例 · 脱敏复盘材料', '点击进入案例');
          } else {
            var pm = t.querySelector('.prj-visual .mock');
            var ph = t.querySelector('h3');
            openImage(pm.getAttribute('src'), ph ? ph.textContent.replace(/\s+/g, ' ') : '', '真实交付物拼贴', '点击进入案例');
          }
        } else {
          openImage(t.getAttribute('href'), t.getAttribute('data-lb'), t.getAttribute('data-cap'), t.getAttribute('data-sub'));
        }
      }, 260);
    });
    document.addEventListener('mouseout', function (e) {
      var t = e.target.closest(HOVER_SEL);
      if (!t) return;
      if (t.contains(e.relatedTarget)) return;
      clearTimeout(openTimer);
    });

    document.addEventListener('click', function (e) {
      var ext = e.target.closest('.gitem[data-ext]');
      if (ext) {
        e.preventDefault();
        var u = ext.getAttribute('data-ext');
        if (u.indexOf('http') === 0) window.open(u, '_blank', 'noopener');
        else window.location.href = u;
        return;
      }
      var it = e.target.closest('.gitem.lb-open');
      if (!it) return;
      e.preventDefault();
      var mode = it.getAttribute('data-lb');
      lb.setAttribute('data-mode', 'click');
      lb.removeAttribute('data-href');
      if (mode === 'video') {
        openVideo(it.getAttribute('data-src'), it.getAttribute('data-poster'), it.getAttribute('data-title'), it.getAttribute('data-cap'));
      } else if (mode === 'deck') {
        buildDeck(COMM_PAGES, COMM_TITLES, it.getAttribute('data-title'), it.getAttribute('data-cap'));
      } else if (mode === 'bi') {
        openImage('assets/work/bi-template.png', it.getAttribute('data-title'), it.getAttribute('data-cap'), it.getAttribute('data-sub'), true);
      }
    });

    /* 视频区点击 → 暂停/播放 */
    lb.addEventListener('click', function (e) {
      var v = e.target.closest('video');
      if (v) { if (v.paused) { v.play(); } else { v.pause(); } }
    });
  }

  /* ============================================================
     ANTI-SAVE — 媒体禁右键 / 禁拖拽 / 禁选择
     ============================================================ */
  document.addEventListener('contextmenu', function (e) {
    if (e.target.closest('.nosave, .lb, .gvis, .evshot, .wfall, .deck-stage')) e.preventDefault();
  });
  document.addEventListener('dragstart', function (e) {
    if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO') e.preventDefault();
  });
  document.addEventListener('selectstart', function (e) {
    if (e.target.closest('.nosave, .lb, .gvis, .evshot, .wfall, .deck-stage')) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
      if (document.querySelector('.lb.on')) e.preventDefault();
    }
  });

  /* ---------- offline-hours calculator ---------- */
  var shiftBox = document.getElementById('calc-shift');
  var ratio = document.getElementById('calc-ratio');
  if (shiftBox && ratio) {
    var shiftVal = 8, ratioVal = 90;
    var out = document.getElementById('calc-out');
    var ratioValEl = document.getElementById('calc-ratio-val');
    var tierCells = [].slice.call(document.querySelectorAll('.tier .v[data-h]'));

    var render = function () {
      var mins = shiftVal * 60 * (1 - ratioVal / 100);
      if (out) out.textContent = Math.round(mins);
      if (ratioValEl) ratioValEl.textContent = ratioVal + '%';
      tierCells.forEach(function (el) {
        var h = parseFloat(el.getAttribute('data-h'));
        el.textContent = Math.round(h * 60 * (1 - ratioVal / 100)) + '′';
      });
    };

    shiftBox.addEventListener('click', function (e) {
      var c = e.target.closest('.chip');
      if (!c) return;
      [].slice.call(shiftBox.querySelectorAll('.chip')).forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
      shiftVal = parseFloat(c.getAttribute('data-h'));
      render();
    });
    ratio.addEventListener('input', function () { ratioVal = parseInt(ratio.value, 10); render(); });
    render();
  }

  /* ---------- funnel draw ---------- */
  var funnel = document.getElementById('funnel');
  if (funnel) {
    var rows = [].slice.call(funnel.querySelectorAll('.fstage'));
    var max = parseFloat(rows[0].getAttribute('data-v')) || 1;
    rows.forEach(function (r, i) {
      var v = parseFloat(r.getAttribute('data-v'));
      var bar = r.querySelector('.bar');
      bar.style.width = '0%';
      setTimeout(function () {
        bar.style.width = Math.max(6, (v / max) * 100) + '%';
      }, 120 + i * 90);
    });
  }
})();

/* ================= v5.7 UE：点阵 / 自定义光标 / 倾斜卡 ================= */
(function(){
  if(!document.body.classList.contains('ue'))return;
  if(window.matchMedia&&matchMedia('(pointer:coarse)').matches)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var hero=document.querySelector('.hero');

  /* ---- 点阵场工厂：hero（亮白）+ 全局置底（弱墨） ---- */
  var ACC=[245,197,24];
  function makeField(cv,opts){
    var ctx=cv.getContext('2d'),W=0,H=0,dots=[],mx=-9e4,my=-9e4;
    function build(){
      dots=[];
      var ox=(W%opts.SP)/2,oy=(H%opts.SP)/2;
      for(var y=oy;y<H;y+=opts.SP)for(var x=ox;x<W;x+=opts.SP)dots.push({x:x,y:y,dx:0,dy:0,vx:0,vy:0});
    }
    function size(){
      var d=Math.min(window.devicePixelRatio||1,2);
      W=opts.fixed?window.innerWidth:cv.parentElement.clientWidth;
      H=opts.fixed?window.innerHeight:cv.parentElement.clientHeight;
      cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';
      ctx.setTransform(d,0,0,d,0,0);build();
    }
    window.addEventListener('resize',size);size();
    var host=opts.fixed?window:cv.parentElement;
    host.addEventListener('mousemove',function(e){
      if(opts.fixed){mx=e.clientX;my=e.clientY;}
      else{var r=host.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;}
    });
    host.addEventListener('mouseleave',function(){mx=-9e4;my=-9e4;});
    return {step:function(){
      ctx.clearRect(0,0,W,H);
      for(var i=0;i<dots.length;i++){
        var d=dots[i];
        var dx=mx-d.x,dy=my-d.y,d2=dx*dx+dy*dy,tx=0,ty=0,heat=0;
        if(d2<opts.R*opts.R){
          var dist=Math.sqrt(d2)||1,f=(opts.R-dist)/opts.R;
          tx=-dx/dist*f*f*24;ty=-dy/dist*f*f*24;heat=f;
        }
        d.vx+=(tx-d.dx)*0.15;d.vy+=(ty-d.dy)*0.15;
        d.vx*=0.76;d.vy*=0.76;d.dx+=d.vx;d.dy+=d.vy;
        var a=opts.base+heat*0.62;
        var cr=Math.round(opts.c0[0]+(ACC[0]-opts.c0[0])*heat);
        var cg=Math.round(opts.c0[1]+(ACC[1]-opts.c0[1])*heat);
        var cb=Math.round(opts.c0[2]+(ACC[2]-opts.c0[2])*heat);
        ctx.fillStyle='rgba('+cr+','+cg+','+cb+','+a.toFixed(3)+')';
        ctx.beginPath();ctx.arc(d.x+d.dx,d.y+d.dy,opts.rad+heat*1.35,0,6.283);ctx.fill();
      }
    }};
  }
  /* 全局：fixed 置底，浅墨弱点阵，推开变黄不变 */
  var gd=document.createElement('canvas');gd.id='dotglobal';gd.setAttribute('aria-hidden','true');
  document.body.appendChild(gd);
  var fields=[ makeField(gd,{fixed:true,SP:30,R:96,base:0.055,rad:1.0,c0:[16,20,24]}) ];
  /* hero：白点亮阵 */
  if(hero){
    var cv=document.createElement('canvas');cv.id='dotfield';cv.setAttribute('aria-hidden','true');
    hero.appendChild(cv);
    fields.push(makeField(cv,{fixed:false,SP:27,R:96,base:0.14,rad:1.15,c0:[255,255,255]}));
  }
  var raf=0;
  function tick(){
    for(var i=0;i<fields.length;i++)fields[i].step();
    raf=requestAnimationFrame(tick);
  }
  raf=requestAnimationFrame(tick);
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){cancelAnimationFrame(raf);raf=0;}
    else if(!raf)raf=requestAnimationFrame(tick);
  });

  /* ---- 自定义光标：可点卡片上 小手+查看 ---- */
  var qc=document.createElement('div');qc.id='qcursor';qc.setAttribute('aria-hidden','true');
  qc.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11.5V5.2a1.6 1.6 0 0 1 3.2 0v5.3"/><path d="M10.2 10.5V4.4a1.6 1.6 0 0 1 3.2 0v6.1"/><path d="M13.4 10.8V6.2a1.6 1.6 0 0 1 3.2 0v6.4"/><path d="M16.6 12.6v-2a1.6 1.6 0 0 1 3.2 0v5.1a5.6 5.6 0 0 1-5.6 5.6h-2.4a5.2 5.2 0 0 1-4-1.9l-3.2-4a1.7 1.7 0 0 1 2.6-2.1l1.6 1.7V11.5"/></svg>查看';
  document.body.appendChild(qc);
  var qx=0,qy=0,px=qx,py=qy;
  addEventListener('mousemove',function(e){
    qx=e.clientX;qy=e.clientY;
    if(px===0&&py===0){px=qx;py=qy;}
    var t=e.target.closest('.qc-target');
    qc.classList.toggle('on',!!t);
  });
  (function follow(){px+=(qx-px)*0.4;py+=(qy-py)*0.4;qc.style.left=px+'px';qc.style.top=py+'px';requestAnimationFrame(follow);})();

  /* ---- 倾斜卡片：角沉 + 反光 + 进入方向铺色 ---- */
  var MAX=7.5;
  document.querySelectorAll('.stat,.prj-card,.gitem,.eng-col,.ai-nav-item').forEach(function(card){
    card.classList.add('tilt');
    if(card.matches('a,.gitem'))card.classList.add('qc-target');
    var fill=document.createElement('span');fill.className='tf-fill';
    var glare=document.createElement('span');glare.className='tf-glare';
    card.appendChild(fill);card.appendChild(glare);
    var rid=0,pend=null;
    card.addEventListener('mouseenter',function(e){
      var r=card.getBoundingClientRect();
      var x=e.clientX-r.left,y=e.clientY-r.top;
      var l=x,rr=r.width-x,t2=y,b=r.height-y,m=Math.min(l,rr,t2,b);
      var ex=50,ey=50;
      if(m===l)ex=0;else if(m===rr)ex=100;else if(m===t2)ey=0;else ey=100;
      card.style.setProperty('--ex',ex+'%');
      card.style.setProperty('--ey',ey+'%');
      card.classList.add('tilting');
    });
    card.addEventListener('mousemove',function(e){
      pend=e;
      if(!rid)rid=requestAnimationFrame(function(){
        rid=0;var ev=pend;if(!ev)return;
        var r=card.getBoundingClientRect();
        var x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
        x=Math.max(0,Math.min(1,x));y=Math.max(0,Math.min(1,y));
        card.style.setProperty('--rx',((0.5-y)*2*MAX).toFixed(2)+'deg');
        card.style.setProperty('--ry',((0.5-x)*2*MAX).toFixed(2)+'deg');
        card.style.setProperty('--gx',(x*100).toFixed(1)+'%');
        card.style.setProperty('--gy',(y*100).toFixed(1)+'%');
      });
    });
    card.addEventListener('mouseleave',function(){
      card.classList.remove('tilting');
      card.style.setProperty('--rx','0deg');
      card.style.setProperty('--ry','0deg');
      card.style.setProperty('--gx','-200px');
      card.style.setProperty('--gy','-200px');
    });
  });
})();
