/* VinhHSK — JS dùng chung: menu, dropdown Học tập, tìm kiếm, lightbox album. */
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

  /* Tìm kiếm: lọc điểm đến + link học tập, không cần dấu */
  var SEARCH = [{"t": "Thạch Gia Trang — lạc vào cổ trấn Chính Định", "u": "shijiazhuang.html", "k": "Điểm đến · Trung Quốc"}, {"t": "Cao Bằng — điểm trường lưng chừng núi", "u": "cao-bang.html", "k": "Điểm đến · Đông Bắc"}, {"t": "Đà Nẵng – Hội An — cầu Rồng phun lửa, phố cổ lên đèn", "u": "da-nang-hoi-an.html", "k": "Điểm đến · Miền Trung"}, {"t": "Huế — một vòng cố đô", "u": "hue.html", "k": "Điểm đến · Miền Trung"}, {"t": "Y Tý — bếp lửa và những con đường bản", "u": "y-ty.html", "k": "Điểm đến · Tây Bắc"}, {"t": "Tà Xùa — bình minh trên biển mây", "u": "ta-xua.html", "k": "Điểm đến · Tây Bắc"}, {"t": "Nha Trang — làn nước trong veo", "u": "nha-trang.html", "k": "Điểm đến · Biển"}, {"t": "Đà Lạt — hoa, thông và hoàng hôn trên mái nhà", "u": "da-lat.html", "k": "Điểm đến · Cao nguyên"}, {"t": "HSK 1", "u": "https://vinhhsk.io.vn/HSK1/", "k": "Học tập · Tiếng Trung"}, {"t": "HSK 2", "u": "https://vinhhsk.io.vn/HSK2/", "k": "Học tập · Tiếng Trung"}, {"t": "HSK 3", "u": "https://vinhhsk.io.vn/HSK3/", "k": "Học tập · Tiếng Trung"}, {"t": "HSK 4", "u": "https://vinhhsk.io.vn/HSK4/", "k": "Học tập · Tiếng Trung"}, {"t": "Trung cấp 1", "u": "https://vinhhsk.io.vn/TrungCap1/", "k": "Học tập · Tiếng Trung"}, {"t": "Trung cấp 2", "u": "https://vinhhsk.io.vn/TrungCap2/", "k": "Học tập · Tiếng Trung"}, {"t": "Trung cấp 3", "u": "https://vinhhsk.io.vn/TrungCap3/", "k": "Học tập · Tiếng Trung"}, {"t": "Trung cấp 4", "u": "https://vinhhsk.io.vn/TrungCap4/", "k": "Học tập · Tiếng Trung"}, {"t": "Cao cấp 1", "u": "https://vinhhsk.io.vn/CaoCap1/", "k": "Học tập · Nâng cao & nghe"}, {"t": "Cao cấp 2", "u": "https://vinhhsk.io.vn/CaoCap2/", "k": "Học tập · Nâng cao & nghe"}, {"t": "Cao cấp 3", "u": "https://vinhhsk.io.vn/CaoCap3/", "k": "Học tập · Nâng cao & nghe"}, {"t": "Cao cấp 4", "u": "https://vinhhsk.io.vn/CaoCap4/", "k": "Học tập · Nâng cao & nghe"}, {"t": "214 Bộ Thủ", "u": "https://vinhhsk.io.vn/BoThu/", "k": "Học tập · Nâng cao & nghe"}, {"t": "Học qua bài hát", "u": "https://vinhhsk.io.vn/Song/", "k": "Học tập · Nâng cao & nghe"}, {"t": "Listening", "u": "https://vinhhsk.io.vn/Listening/", "k": "Học tập · Nâng cao & nghe"}, {"t": "ENGLISH — B2 + C1", "u": "https://vinhhsk.io.vn/ENGLISH/", "k": "Học tập · Tiếng Anh & công cụ"}, {"t": "Hán Văn Studio", "u": "https://vinhhsk.io.vn/Tool/Writing.html", "k": "Học tập · Tiếng Anh & công cụ"}, {"t": "Smart Reader", "u": "https://vinhhsk.io.vn/Tool/Reader.html", "k": "Học tập · Tiếng Anh & công cụ"}, {"t": "Sổ tay du lịch Trung Quốc", "u": "https://vinhhsk.io.vn/MsHue/", "k": "Học tập · Tiếng Anh & công cụ"}, {"t": "Tính dây xoắn & quấn tape", "u": "https://vinhhsk.io.vn/Tool/Tinh-Chieu-Dai-Day-Xoan-Quan-Tape.html", "k": "Học tập · Tiếng Anh & công cụ"}, {"t": "So Sánh Dữ Liệu", "u": "https://vinhhsk.io.vn/Tool/So-Sanh-Excel.html", "k": "Học tập · Tiếng Anh & công cụ"}];
  var searchBtn = document.getElementById('searchbtn');
  var panel = document.getElementById('searchpanel');
  var input = document.getElementById('searchinput');
  var results = document.getElementById('searchresults');
  var empty = document.getElementById('searchempty');
  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }
  function render(q) {
    var query = norm(q.trim());
    var hits = SEARCH.filter(function (item) {
      return !query || norm(item.t + ' ' + item.k).indexOf(query) !== -1;
    }).slice(0, 10);
    results.innerHTML = hits.map(function (item) {
      return '<li><a href="' + item.u + '"><span>' + item.t + '</span><span class="k">' + item.k + '</span></a></li>';
    }).join('');
    empty.hidden = hits.length !== 0;
  }
  function closeSearch(returnFocus) {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    searchBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) searchBtn.focus();
  }
  if (searchBtn && panel && input) {
    searchBtn.addEventListener('click', function () {
      var willOpen = panel.hidden;
      panel.hidden = !willOpen;
      searchBtn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) { render(input.value); input.focus(); }
    });
    input.addEventListener('input', function () { render(input.value); });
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
    if (panel && !panel.hidden) { closeSearch(true); return; }
    if (drop && !drop.hidden) { closeDrop(true); return; }
    closeNav(true);
  });
})();
