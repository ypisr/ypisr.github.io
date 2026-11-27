(function () {
  var D = window.YPISR, $ = function (s) { return document.querySelector(s); };
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function waLink(n, unit) { var x = n.replace(/\D/g, "").replace(/^0/, "62"); return "https://wa.me/" + x + "?text=" + encodeURIComponent("Halo " + unit + ", saya ingin bertanya informasi sekolah."); }
  function fmt(n) { return n.replace(/^(\d{4})(\d{4})(\d+)$/, "$1-$2-$3"); }

  // Unit cards
  $("#units").innerHTML = D.units.map(function (u, i) {
    var media = u.foto
      ? '<img src="' + u.foto + '" alt="' + esc(u.singkat) + '" loading="lazy" onerror="this.remove()">'
      : "";
    return '<button class="unit reveal d' + (i % 3) + '" data-u="' + u.id + '" style="--c:' + u.warna + '">' +
      '<div class="unit-media">' + media + '<span class="lvl">' + u.jenjang + '</span>' +
      (u.logo ? '<img class="unit-logo" src="' + u.logo + '" alt="">' : "") + '</div>' +
      '<div class="unit-body"><small>Sejak ' + u.berdiri + '</small><h3>' + esc(u.singkat) + '</h3><p>' + esc(u.ringkas) + '</p>' +
      '<span class="more">Lihat profil →</span></div></button>';
  }).join("");

  // Programs
  $("#programs").innerHTML = D.programs.map(function (p, i) {
    return '<div class="prog reveal d' + (i % 3) + '"><span class="pi">' + p.ikon + '</span><b>0' + (i + 1) + '</b><h3>' + esc(p.judul) + '</h3><p>' + esc(p.isi) + '</p></div>';
  }).join("");

  // Gallery
  $("#gallery").innerHTML = D.gallery.map(function (g, i) {
    return '<figure class="g' + i + ' reveal"><img src="' + g.src + '" alt="' + esc(g.ket) + '" loading="lazy" onerror="this.parentNode.classList.add(\'off\')"><figcaption>' + esc(g.ket) + '</figcaption></figure>';
  }).join("");

  // Organ
  $("#organ").innerHTML = D.organ.map(function (g) {
    return '<div class="og reveal"><h3>' + g.grup + '</h3>' + g.orang.map(function (o) {
      var kata = o[0].split(",")[0].replace(/\(.*?\)/g, "").split(/\s+/).filter(function (w) { return w && !/\.$/.test(w) && !/^(Romo|Mayjen|TNI)$/.test(w); });
      var ini = kata.slice(0, 2).map(function (w) { return w[0]; }).join("");
      return '<div class="person"><span class="av">' + esc(ini) + '</span><div><b>' + esc(o[0]) + '</b><small>' + esc(o[1]) + '</small></div></div>';
    }).join("") + '</div>';
  }).join("");

  // Kontak SPMB, footer, WA
  $("#cp").innerHTML = D.units.map(function (u) {
    return '<li><div><b>' + u.singkat + '</b><small>Telp ' + u.telp + '</small></div><a class="btn-wa" target="_blank" rel="noopener" href="' + waLink(u.wa, u.singkat) + '">WA ' + fmt(u.wa) + '</a></li>';
  }).join("");
  $("#foot-units").innerHTML = D.units.map(function (u) { return '<li><a href="#unit" data-u="' + u.id + '">' + esc(u.nama.replace("Ignatius Slamet Riyadi", "ISR")) + '</a></li>'; }).join("");
  $("#wa-list").innerHTML += D.units.map(function (u) { return '<a target="_blank" rel="noopener" href="' + waLink(u.wa, u.singkat) + '"><span style="background:' + u.warna + '"></span>' + u.singkat + '</a>'; }).join("");
  $("#wa-btn").onclick = function () { $("#wa").classList.toggle("open"); };
  $("#yr").textContent = new Date().getFullYear();

  // Modal unit
  function openUnit(id) {
    var u = D.units.filter(function (x) { return x.id === id; })[0]; if (!u) return;
    var chips = function (a) { return a.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join(""); };
    $("#m-body").innerHTML =
      '<div class="m-head" style="--c:' + u.warna + '">' + (u.foto ? '<img src="' + u.foto + '" alt="" onerror="this.remove()">' : "") +
      '<div class="m-cap">' + (u.logo ? '<img class="m-logo" src="' + u.logo + '" alt="">' : "") + '<small>' + u.jenjang + ' · Sejak ' + u.berdiri + '</small><h3 id="m-title">' + esc(u.nama) + '</h3></div></div>' +
      '<div class="m-in"><p class="m-lead">' + esc(u.ringkas) + '</p>' +
      (u.moto ? '<p class="m-moto">“' + esc(u.moto) + '”</p>' : "") +
      (u.kepala ? '<div class="m-kep"><span>Kepala Sekolah</span><b>' + esc(u.kepala) + '</b>' + (u.catatan ? '<small>' + esc(u.catatan) + '</small>' : "") + '</div>' : "") +
      '<h4>Keunggulan</h4><ul class="m-list">' + u.poin.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ul>' +
      (u.ekskul.length ? '<h4>Ekstrakurikuler</h4><div class="chips">' + chips(u.ekskul) + '</div>' : "") +
      (u.kegiatan ? '<h4>Kegiatan</h4><div class="chips">' + chips(u.kegiatan) + '</div>' : "") +
      '<h4>Kontak</h4><div class="m-kontak">' +
      '<a href="tel:' + u.telp.replace(/\D/g, "") + '">☎️ ' + u.telp + '</a>' +
      '<a target="_blank" rel="noopener" href="' + waLink(u.wa, u.singkat) + '">💬 WA ' + fmt(u.wa) + '</a>' +
      (u.email ? '<a href="mailto:' + u.email + '">✉️ ' + u.email + '</a>' : "") +
      (u.ig ? '<a target="_blank" rel="noopener" href="' + (u.igUrl || "https://www.instagram.com/" + u.ig + "/") + '">📷 @' + u.ig + '</a>' : "") +
      (u.tiktok ? '<a target="_blank" rel="noopener" href="https://www.tiktok.com/@' + u.tiktok + '">🎵 @' + u.tiktok + '</a>' : "") +
      '</div><a class="btn btn-gold full" target="_blank" rel="noopener" href="' + waLink(u.wa, u.singkat) + '">Tanya SPMB ' + u.singkat + '</a></div>';
    $("#modal").classList.add("show"); $("#modal").setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
  }
  function closeModal() { $("#modal").classList.remove("show"); $("#modal").setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-u]"); if (t) { e.preventDefault(); openUnit(t.getAttribute("data-u")); }
    if (e.target.closest("[data-close]")) closeModal();
    if (!e.target.closest("#wa")) $("#wa").classList.remove("open");
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  // Menu mobile & nav shadow
  $("#burger").onclick = function () { document.body.classList.toggle("menu-open"); };
  [].forEach.call(document.querySelectorAll("#menu a"), function (a) { a.addEventListener("click", function () { document.body.classList.remove("menu-open"); }); });
  function onScroll() { $("#nav").classList.toggle("solid", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Reveal
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: 0.12 });
    [].forEach.call(els, function (el) { io.observe(el); });
  } else [].forEach.call(els, function (el) { el.classList.add("in"); });

  // Hitung angka
  [].forEach.call(document.querySelectorAll("[data-count]"), function (el) {
    var end = +el.dataset.count, start = end > 100 ? 1900 : 0, t0 = null;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  });
})();
