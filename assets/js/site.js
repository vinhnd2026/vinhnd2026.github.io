/* VinhHSK — JS dùng chung: menu, dropdown Học tập, hiện dần khi cuộn,
   lightbox album, tìm nhanh ở trang học tập. Không hiệu ứng trang trí chạy nền. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menu điện thoại */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('mainnav');
  if (burger && nav) {
    var setNav = function (open) {
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    burger.addEventListener('click', function () {
      setNav(!nav.classList.contains('open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setNav(false);
        burger.focus();
      }
    });
  }

  /* Dropdown Học tập */
  var dropBtn = document.getElementById('dropbtn');
  var drop = document.getElementById('drop');
  if (dropBtn && drop) {
    var setDrop = function (open) {
      drop.classList.toggle('open', open);
      dropBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    dropBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setDrop(!drop.classList.contains('open'));
    });
    document.addEventListener('click', function (e) {
      if (!drop.contains(e.target)) setDrop(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drop.classList.contains('open')) {
        setDrop(false);
        dropBtn.focus();
      }
    });
  }

  /* Hiện dần một lần khi cuộn tới; tắt hẳn nếu người dùng giảm chuyển động */
  var rvEls = document.querySelectorAll('.ch-inner,.next-inner,.gallery a,.study-band .wrap');
  if (!reduced && 'IntersectionObserver' in window) {
    rvEls.forEach(function (el) { el.classList.add('rv'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('vis');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    rvEls.forEach(function (el) { io.observe(el); });
  }

  /* Lightbox album ảnh */
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  var lb = document.getElementById('lb');
  if (lb && items.length) {
    var limg = document.getElementById('lbimg');
    var count = document.getElementById('lbcount');
    var cur = 0;
    var lastFocus = null;
    var show = function (i) {
      cur = (i + items.length) % items.length;
      limg.src = items[cur].getAttribute('href');
      var thumb = items[cur].querySelector('img');
      limg.alt = thumb ? thumb.alt : 'Ảnh phóng to';
      count.textContent = (cur + 1) + ' / ' + items.length;
    };
    var openLb = function (i) {
      lastFocus = document.activeElement;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      show(i);
      document.getElementById('lbx').focus();
    };
    var closeLb = function () {
      lb.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };
    items.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); openLb(i); });
    });
    document.getElementById('lbx').addEventListener('click', closeLb);
    document.getElementById('lbprev').addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
    document.getElementById('lbnext').addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 42) show(cur + (dx < 0 ? 1 : -1));
      tx = null;
    }, { passive: true });
  }

  /* Tìm nhanh ở trang học tập */
  var q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', function () {
      var s = q.value.trim().toLowerCase();
      document.querySelectorAll('a.card').forEach(function (c) {
        c.classList.toggle('hidden', !!s && c.textContent.toLowerCase().indexOf(s) === -1);
      });
      document.querySelectorAll('[data-group]').forEach(function (g) {
        g.classList.toggle('hidden', !g.querySelector('a.card:not(.hidden)'));
      });
    });
  }
})();
