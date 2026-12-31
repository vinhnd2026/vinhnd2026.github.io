/* VinhHSK — JS dùng chung: menu, dropdown Học tập, lightbox album. */
(function () {
  'use strict';

  /* Menu điện thoại */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('mainnav');
  function closeNav(returnFocus) {
    if (!nav.classList.contains('open')) return;
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Mở menu');
    if (returnFocus) burger.focus();
  }
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav(false);
    });
  }

  /* Dropdown Học tập */
  var dropBtn = document.getElementById('dropbtn');
  var drop = document.getElementById('drop');
  function closeDrop(returnFocus) {
    if (!drop || drop.hidden) return;
    drop.hidden = true;
    dropBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) dropBtn.focus();
  }
  if (dropBtn && drop) {
    dropBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var willOpen = drop.hidden;
      drop.hidden = !willOpen;
      dropBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', function (e) {
      if (!drop.hidden && !e.target.closest('.has-drop')) closeDrop(false);
    });
  }

  /* Lightbox album */
  var lb = document.getElementById('lb');
  if (lb) {
    var lbImg = document.getElementById('lbimg');
    var lbCount = document.getElementById('lbcount');
    var items = Array.prototype.slice.call(document.querySelectorAll('.gal-item'));
    var idx = 0, lastFocus = null;
    function show(i) {
      idx = (i + items.length) % items.length;
      var img = items[idx].querySelector('img');
      lbImg.src = items[idx].getAttribute('href');
      lbImg.alt = img ? img.alt : 'Ảnh phóng to';
      lbCount.textContent = (idx + 1) + ' / ' + items.length;
    }
    function openLb(i, trigger) {
      lastFocus = trigger;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      show(i);
      document.getElementById('lbx').focus();
    }
    function closeLb() {
      lb.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    items.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); openLb(i, a); });
    });
    document.getElementById('lbx').addEventListener('click', closeLb);
    document.getElementById('lbprev').addEventListener('click', function () { show(idx - 1); });
    document.getElementById('lbnext').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    lb._close = closeLb;
  }

  /* Esc: đóng lớp trên cùng trước */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (lb && !lb.hidden) { lb._close(); return; }
    if (drop && !drop.hidden) { closeDrop(true); return; }
    closeNav(true);
  });
})();
