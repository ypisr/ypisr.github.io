# Website Baru YPISR

Isi website diambil dari https://ypisr.id (27 Nov 2026). Semua teks ada di `data.js` (unit, program, galeri, organ yayasan); teks profil, sejarah, dan kontak ada di `index.html`.

## Pratinjau lokal
`node serve.js` → http://localhost:5181

## Hosting gratis: GitHub Pages dengan nama YPISR
1. Masuk GitHub (akun Kalisnagul) → https://github.com/organizations/plan → pilih **Free** → nama organisasi **ypisr**.
2. Di organisasi `ypisr`, buat repositori publik bernama **ypisr.github.io** (kosong).
3. Unggah isi folder ini (git push). Website tampil di **https://ypisr.github.io**.

## Pindah ke domain ypisr.id (setelah desain disetujui)
1. Tambahkan berkas `CNAME` berisi `ypisr.id`, lalu push.
2. Di pengelola DNS domain ypisr.id, ubah record:
   - `A` @ → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` www → ypisr.github.io
3. GitHub → repo → Settings → Pages → Custom domain `ypisr.id` → centang **Enforce HTTPS**.

**Penting:** foto galeri dan foto unit masih diambil dari server WordPress lama (`ypisr.id/wp-content/...`). Sebelum DNS dipindah, foto harus disalin ke `assets/foto/` agar tidak hilang.

## Temuan di website lama
Website WordPress lama berisi spam judi/kasino (kategori menu "ufavip777", "casino", dan "Recent Posts" asing). Situs lama kemungkinan diretas; pindah ke situs statis baru ini menutup masalah tersebut.
