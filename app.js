/* Kerangka bersama semua halaman YPISR: header, footer, liturgi, WA, dan isi halaman. */
(function () {
  var D = window.YPISR, Y = D.yayasan, PAGE = document.body.getAttribute("data-page");
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function wa(n, unit) { return "https://wa.me/" + n.replace(/\D/g, "").replace(/^0/, "62") + "?text=" + encodeURIComponent("Halo " + unit + ", saya ingin bertanya informasi sekolah."); }
  function fmtWa(n) { return n.replace(/^(\d{4})(\d{4})(\d+)$/, "$1-$2-$3"); }
  function unitBy(id) { return D.units.filter(function (u) { return u.id === id; })[0]; }
  var IC = {
    cross: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M10.5 2h3v6h6v3h-6v11h-3V11h-6V8h6z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    wa: '<svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8 1 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.5z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  window.YPISR_IC = IC;

  /* ---------- Kalender liturgi (otomatis dari tanggal hari ini) ---------- */
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function easter(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); }
  function advent1(y) { var x = new Date(y, 11, 25), dw = x.getDay(); return addDays(x, -(dw === 0 ? 7 : dw) - 21); }
  function baptism(y) { var j = new Date(y, 0, 6), dw = j.getDay(); return addDays(j, dw === 0 ? 7 : 7 - dw); }
  function liturgi(now) {
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate()), y = t.getFullYear(), E = easter(y), A = advent1(y);
    var natal = new Date(y, 11, 25), hari = Math.round((natal - t) / 864e5);
    if (t >= A && t < natal) return { masa: "Masa Adven", warna: "ungu", hex: "#6b2c91", ket: "Natal " + hari + " hari lagi" };
    if (t >= natal || t <= baptism(y)) return { masa: "Masa Natal", warna: "putih", hex: "#c9a227", ket: "Selamat Natal" };
    if (t >= addDays(E, -46) && t < addDays(E, -7)) return { masa: "Masa Prapaskah", warna: "ungu", hex: "#6b2c91", ket: "Paskah " + Math.round((E - t) / 864e5) + " hari lagi" };
    if (t >= addDays(E, -7) && t < E) return { masa: "Pekan Suci", warna: "merah", hex: "#b3202a", ket: "Menuju Paskah" };
    if (t >= E && t <= addDays(E, 49)) return { masa: "Masa Paskah", warna: "putih", hex: "#c9a227", ket: "Kristus telah bangkit" };
    var keA = Math.round((A - t) / 864e5);
    return { masa: "Masa Biasa", warna: "hijau", hex: "#1e7b45", ket: keA > 0 && keA <= 7 ? "Adven mulai " + (keA === 1 ? "besok" : keA + " hari lagi") : "Tumbuh dalam iman" };
  }
  var L = liturgi(new Date());
  document.documentElement.style.setProperty("--lit", L.hex);
  window.YPISR_LIT = L;

  /* ---------- Header ---------- */
  var nav = [["index.html", "Beranda", "beranda"], ["profil.html", "Profil", "profil"], ["unit.html", "Unit Sekolah", "unit"], ["spmb.html", "SPMB", "spmb"], ["kontak.html", "Kontak", "kontak"]];
  var dd = D.units.map(function (u) { return '<a href="unit.html?u=' + u.id + '"><b style="background:' + u.warna + '">' + u.jenjang + '</b><span>' + esc(u.singkat) + '<small>' + esc(u.usia) + '</small></span></a>'; }).join("");
  $("#hdr").innerHTML =
    '<div class="topbar"><div class="wrap tb-in">' +
      '<a class="lit" href="profil.html#iman" title="Kalender liturgi Gereja Katolik"><i style="background:' + L.hex + '"></i>' + L.masa + ' · <span>' + L.ket + '</span></a>' +
      '<div class="tb-r"><a href="tel:' + Y.telp.replace(/\D/g, "") + '">' + IC.phone + ' ' + Y.telp + '</a><a href="mailto:' + Y.email + '">' + IC.mail + ' ' + Y.email + '</a></div>' +
    '</div></div>' +
    '<header class="hd"><div class="wrap hd-in">' +
      '<a class="brand" href="index.html"><img src="assets/logo-ypisr.png" alt="Logo YPISR"><span><b>YPISR</b><small>Yayasan Pendidikan Ignatius Slamet Riyadi</small></span></a>' +
      '<nav class="nav" id="nav">' + nav.map(function (n) {
        var on = n[2] === PAGE ? " on" : "";
        if (n[2] === "unit") return '<div class="has-dd"><a class="nl' + on + '" href="unit.html">Unit Sekolah ▾</a><div class="dd">' + dd + '</div></div>';
        return '<a class="nl' + on + '" href="' + n[0] + '">' + n[1] + '</a>';
      }).join("") + '<a class="btn btn-emas sm" href="spmb.html">Daftar SPMB</a></nav>' +
      '<button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>' +
    '</div></header>';
  $("#burger").onclick = function () { document.body.classList.toggle("nav-open"); };

  /* ---------- Footer ---------- */
  $("#ftr").innerHTML =
    '<div class="amdg"><div class="wrap">' + IC.cross + ' <b>Ad Maiorem Dei Gloriam</b> <span>— semua usaha dan karya demi kemuliaan Tuhan</span></div></div>' +
    '<footer class="ft"><div class="wrap ft-in">' +
      '<div><a class="brand light" href="index.html"><img src="assets/logo-ypisr.png" alt=""><span><b>YPISR</b><small>Lembaga Pendidikan Katolik</small></span></a>' +
      '<p>Yayasan pendidikan parokial di bawah Keuskupan Agung Jakarta, melayani sejak 1967 di Cijantung, Jakarta Timur.</p><p class="motto3">Jujur · Tulus · Amanah</p></div>' +
      '<div><h5>Unit Sekolah</h5><ul>' + D.units.map(function (u) { return '<li><a href="unit.html?u=' + u.id + '">' + esc(u.singkat) + '</a></li>'; }).join("") + '</ul></div>' +
      '<div><h5>Informasi</h5><ul><li><a href="profil.html">Profil & Sejarah</a></li><li><a href="profil.html#iman">Identitas Katolik</a></li><li><a href="profil.html#organ">Organ Yayasan</a></li><li><a href="spmb.html">SPMB</a></li><li><a href="index.html#kegiatan">Kegiatan</a></li></ul></div>' +
      '<div><h5>Kontak Yayasan</h5><p class="ic">' + IC.pin + '<span>' + Y.alamat + '</span></p><p class="ic">' + IC.phone + '<a href="tel:' + Y.telp.replace(/\D/g, "") + '">' + Y.telp + '</a></p><p class="ic">' + IC.mail + '<a href="mailto:' + Y.email + '">' + Y.email + '</a></p></div>' +
    '</div><div class="wrap copy">© ' + new Date().getFullYear() + ' ' + Y.nama + '. Hak cipta dilindungi.</div></footer>' +
    '<div class="fwa" id="fwa"><div class="fwa-list"><p>Chat WhatsApp unit</p>' + D.units.map(function (u) { return '<a target="_blank" rel="noopener" href="' + wa(u.wa, u.singkat) + '"><b style="background:' + u.warna + '">' + u.jenjang + '</b>' + u.singkat + '</a>'; }).join("") + '</div><button class="fwa-btn" aria-label="WhatsApp">' + IC.wa + '<span>Tanya Kami</span></button></div>';
  $(".fwa-btn").onclick = function (e) { e.stopPropagation(); $("#fwa").classList.toggle("open"); };
  document.addEventListener("click", function (e) { if (!e.target.closest("#fwa")) $("#fwa").classList.remove("open"); });

  /* ---------- Komponen ---------- */
  function unitCard(u) {
    return '<a class="uc" href="unit.html?u=' + u.id + '" style="--c:' + u.warna + '">' +
      '<div class="uc-img">' + (u.foto ? '<img src="' + u.foto + '" alt="" loading="lazy">' : '<div class="uc-ph">' + (u.logo ? '<img src="' + u.logo + '" alt="">' : '') + '</div>') + '<span class="badge">' + u.jenjang + '</span></div>' +
      '<div class="uc-b"><h3>' + esc(u.singkat) + '</h3><p class="uc-n">' + esc(u.nama) + '</p>' +
      '<ul class="meta"><li><span>Berdiri</span>' + u.berdiri + '</li><li><span>Peserta didik</span>' + esc(u.usia) + '</li>' + (u.kepala ? '<li><span>Kepala sekolah</span>' + esc(u.kepala) + '</li>' : '') + '<li><span>Telepon</span>' + u.telp + '</li></ul>' +
      '<span class="uc-go">Lihat profil lengkap ' + IC.arrow + '</span></div></a>';
  }
  function newsCard(k) {
    var u = unitBy(k.unit);
    return '<article class="nc">' + (k.foto ? '<img src="' + k.foto + '" alt="" loading="lazy">' : '<div class="nc-ph">' + IC.cross + '</div>') +
      '<div class="nc-b"><div class="nc-t"><span class="tag">' + esc(k.tag) + '</span>' + (u ? '<span class="tag u" style="--c:' + u.warna + '">' + u.singkat + '</span>' : '<span class="tag u">Yayasan</span>') + '</div>' +
      '<time>' + esc(k.tgl) + '</time><h3>' + esc(k.judul) + '</h3><p>' + esc(k.isi) + '</p></div></article>';
  }
  function kontakRows() {
    return D.units.map(function (u) {
      return '<tr><td><b class="jb" style="background:' + u.warna + '">' + u.jenjang + '</b> <a href="unit.html?u=' + u.id + '">' + u.singkat + '</a></td><td><a href="tel:' + u.telp.replace(/\D/g, "") + '">' + u.telp + '</a></td>' +
        '<td><a class="wa-pill" target="_blank" rel="noopener" href="' + wa(u.wa, u.singkat) + '">' + IC.wa + ' ' + fmtWa(u.wa) + '</a></td><td>' + (u.email ? '<a href="mailto:' + u.email + '">' + u.email + '</a>' : '—') + '</td></tr>';
    }).join("");
  }

  /* ---------- Isi per halaman ---------- */
  var R = {
    beranda: function () {
      $("#lit-box").innerHTML = '<span class="lit-dot" style="background:' + L.hex + '"></span><div><small>Kalender Liturgi Hari Ini</small><b>' + L.masa + '</b><span>Warna liturgi: ' + L.warna + ' · ' + L.ket + '</span></div>';
      $("#units").innerHTML = D.units.map(unitCard).join("");
      $("#news").innerHTML = D.kegiatan.slice(0, 6).map(newsCard).join("");
      $("#prog").innerHTML = D.programs.map(function (p, i) { return '<div class="pg"><b>' + (i + 1) + '</b><div><h4>' + esc(p[0]) + '</h4><p>' + esc(p[1]) + '</p></div></div>'; }).join("");
      $("#gal").innerHTML = D.galeri.map(function (g) { return '<figure><img src="' + g[0] + '" alt="' + esc(g[1]) + '" loading="lazy"><figcaption>' + esc(g[1]) + '</figcaption></figure>'; }).join("");
      $("#kontak-rows").innerHTML = kontakRows();
    },
    profil: function () {
      $("#organ-list").innerHTML = D.organ.map(function (g) {
        return '<div class="card og"><h3>' + g.grup + '</h3>' + g.orang.map(function (o) {
          var ini = o[0].split(",")[0].replace(/\(.*?\)/g, "").split(/\s+/).filter(function (w) { return w && !/\.$/.test(w) && !/^(Romo|Mayjen|TNI)$/.test(w); }).slice(0, 2).map(function (w) { return w[0]; }).join("");
          return '<div class="ps"><span class="av">' + ini + '</span><div><b>' + esc(o[0]) + '</b><small>' + esc(o[1]) + '</small></div></div>';
        }).join("") + '</div>';
      }).join("");
      $("#prog").innerHTML = D.programs.map(function (p, i) { return '<div class="pg"><b>' + (i + 1) + '</b><div><h4>' + esc(p[0]) + '</h4><p>' + esc(p[1]) + '</p></div></div>'; }).join("");
      $("#lit-box").innerHTML = '<span class="lit-dot" style="background:' + L.hex + '"></span><div><small>Hari ini dalam kalender liturgi</small><b>' + L.masa + '</b><span>Warna liturgi: ' + L.warna + ' · ' + L.ket + '</span></div>';
    },
    unit: function () {
      var id = new URLSearchParams(location.search).get("u"), u = unitBy(id);
      $("#tabs").innerHTML = D.units.map(function (x) { return '<a href="unit.html?u=' + x.id + '" class="' + (u && x.id === u.id ? "on" : "") + '" style="--c:' + x.warna + '"><b>' + x.jenjang + '</b>' + x.singkat + '</a>'; }).join("");
      if (!u) { $("#unit-body").innerHTML = '<div class="sec-h"><span class="eb">Unit Sekolah</span><h2>Lima unit, satu kawasan pendidikan</h2><p>Pilih unit untuk melihat profil lengkap, ekstrakurikuler, kegiatan, dan kontak.</p></div><div class="units">' + D.units.map(unitCard).join("") + '</div>'; return; }
      document.title = u.singkat + " — YPISR";
      var keg = D.kegiatan.filter(function (k) { return k.unit === u.id; });
      var hasJadwal = u.ekskul.some(function (e) { return e[1]; });
      $("#unit-body").innerHTML =
        '<div class="u-hero" style="--c:' + u.warna + '">' + (u.foto ? '<img src="' + u.foto + '" alt="">' : '') +
          '<div class="u-cap">' + (u.logo ? '<img class="u-logo" src="' + u.logo + '" alt="">' : '<img class="u-logo" src="assets/logo-ypisr.png" alt="">') +
          '<div><span class="badge">' + u.jenjang + ' · ' + esc(u.usia) + '</span><h1>' + esc(u.nama) + '</h1><p>' + esc(u.ringkas) + '</p></div></div></div>' +
        '<div class="u-grid">' +
          '<div class="u-main">' +
            (u.moto ? '<div class="card moto">' + IC.cross + '<div><small>Moto sekolah</small><b>“' + esc(u.moto) + '”</b></div></div>' : '') +
            '<div class="card"><h2 class="ch">Keunggulan</h2><ul class="chk">' + u.keunggulan.map(function (k) { return "<li>" + esc(k) + "</li>"; }).join("") + '</ul></div>' +
            '<div class="card"><h2 class="ch">Pembinaan Iman</h2><p class="muted">Sebagai sekolah Katolik, ' + u.singkat + ' menumbuhkan iman peserta didik melalui pendidikan agama, doa bersama, perayaan liturgi, dan nilai Kristiani yang dihidupi sehari-hari: <b>Unggul, Kasih, Peduli</b>.</p></div>' +
            (u.ekskul.length ? '<div class="card"><h2 class="ch">Ekstrakurikuler</h2>' + (hasJadwal ? '<table class="tbl"><thead><tr><th>Kegiatan</th><th>Jadwal</th></tr></thead><tbody>' + u.ekskul.map(function (e) { return '<tr><td>' + esc(e[0]) + '</td><td>' + (e[1] || "—") + '</td></tr>'; }).join("") + '</tbody></table>' : '<div class="chips">' + u.ekskul.map(function (e) { return "<span>" + esc(e[0]) + "</span>"; }).join("") + '</div>') + '</div>' : '') +
            (u.kegiatan ? '<div class="card"><h2 class="ch">Kegiatan</h2><div class="chips">' + u.kegiatan.map(function (e) { return "<span>" + esc(e) + "</span>"; }).join("") + '</div></div>' : '') +
            (keg.length ? '<div><h2 class="ch out">Kegiatan & Prestasi</h2><div class="news sm">' + keg.map(newsCard).join("") + '</div></div>' : '') +
          '</div>' +
          '<aside class="u-side">' +
            '<div class="card"><h3 class="ch">Data Sekolah</h3><ul class="meta col"><li><span>Jenjang</span>' + u.jenjang + '</li><li><span>Berdiri</span>' + u.berdiri + '</li><li><span>Peserta didik</span>' + esc(u.usia) + '</li>' + (u.kepala ? '<li><span>Kepala sekolah</span>' + esc(u.kepala) + (u.catatanKepala ? '<em>' + esc(u.catatanKepala) + '</em>' : '') + '</li>' : '') + '<li><span>Naungan</span>YPISR · Keuskupan Agung Jakarta</li></ul></div>' +
            '<div class="card"><h3 class="ch">Hubungi ' + u.singkat + '</h3><div class="ctc">' +
              '<a href="tel:' + u.telp.replace(/\D/g, "") + '">' + IC.phone + u.telp + '</a>' +
              '<a target="_blank" rel="noopener" href="' + wa(u.wa, u.singkat) + '">' + IC.wa + 'WA ' + fmtWa(u.wa) + '</a>' +
              (u.email ? '<a href="mailto:' + u.email + '">' + IC.mail + u.email + '</a>' : '') +
              (u.ig ? '<a target="_blank" rel="noopener" href="https://www.instagram.com/' + u.ig + '/">' + IC.ig + '@' + u.ig + '</a>' : '') +
              (u.tiktok ? '<a target="_blank" rel="noopener" href="https://www.tiktok.com/@' + u.tiktok + '">♪ @' + u.tiktok + '</a>' : '') +
              '<a href="' + Y.peta + '" target="_blank" rel="noopener">' + IC.pin + 'Jl. Raya Bogor Km. 24, Cijantung</a>' +
            '</div><a class="btn btn-emas full" target="_blank" rel="noopener" href="' + wa(u.wa, u.singkat) + '">Tanya SPMB ' + u.singkat + '</a><a class="btn btn-line full" href="spmb.html">Lihat alur SPMB</a></div>' +
          '</aside></div>';
    },
    spmb: function () {
      $("#kontak-rows").innerHTML = kontakRows();
      $("#pilih").innerHTML = D.units.map(function (u) { return '<a target="_blank" rel="noopener" href="' + wa(u.wa, u.singkat) + '" style="--c:' + u.warna + '"><b>' + u.jenjang + '</b><span>' + u.singkat + '<small>' + esc(u.usia) + '</small></span>' + IC.wa + '</a>'; }).join("");
    },
    kontak: function () {
      $("#kontak-rows").innerHTML = kontakRows();
    }
  };
  if (R[PAGE]) R[PAGE]();

  /* Tutup menu HP setelah klik */
  [].forEach.call(document.querySelectorAll("#nav a"), function (a) { a.addEventListener("click", function () { document.body.classList.remove("nav-open"); }); });
})();
