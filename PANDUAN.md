# Website Baru YPISR

Isi website diambil dari https://ypisr.id (27 Nov 2026). Semua teks ada di `data.js` (unit, program, galeri, organ yayasan); teks profil, sejarah, dan kontak ada di `index.html`.

## Pratinjau lokal
`node serve.js` → http://localhost:5181

## Hosting gratis: GitHub Pages (AKTIF)
- Alamat: **https://ypisr.github.io** (online sejak 27 Nov 2026)
- Repositori: https://github.com/ypisr/ypisr.github.io — organisasi `ypisr`, pemilik akun GitHub **kalisnagul26-ops**
- Memperbarui website: ubah berkas di folder ini, lalu
  `git add -A && git commit -m "pesan" && git -c credential.username=kalisnagul26-ops push`
  (situs ikut berubah sekitar 1 menit kemudian)

## Pindah ke domain ypisr.id (setelah desain disetujui)
1. Tambahkan berkas `CNAME` berisi `ypisr.id`, lalu push.
2. Di pengelola DNS domain ypisr.id, ubah record:
   - `A` @ → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` www → ypisr.github.io
3. GitHub → repo → Settings → Pages → Custom domain `ypisr.id` → centang **Enforce HTTPS**.

Foto unit dan galeri sudah disalin ke `assets/foto/` (27 Nov 2026), tidak lagi bergantung pada server lama.

## Temuan di website lama
Website WordPress lama berisi spam judi/kasino (kategori menu "ufavip777", "casino", dan "Recent Posts" asing). Situs lama kemungkinan diretas; pindah ke situs statis baru ini menutup masalah tersebut.
