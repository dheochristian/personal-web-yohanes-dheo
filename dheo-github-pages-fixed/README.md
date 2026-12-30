# Website Profil & Portofolio Dheo Christian

Dibuat dengan React, Vite, dan Tailwind CSS.

## Menjalankan di komputer

Perlu [Node.js](https://nodejs.org) versi 22 (atau minimal 20.19).

```bash
npm install     # cukup sekali
npm run dev     # buka alamat yang muncul di terminal
```

## Deploy

```bash
npm run build   # hasilnya ada di folder dist/
npm run preview # cek hasil build sebelum diunggah
```

- **Vercel / Netlify / Cloudflare Pages**: hubungkan repositori, isi *build command* `npm run build` dan *output directory* `dist`.
- **Hosting biasa (cPanel, dll.)**: unggah **isi** folder `dist/`.

Website ini saat ini **tidak diindeks Google**. Untuk mengubahnya, hapus `public/robots.txt` dan baris `<meta name="robots">` di `index.html`.

## Struktur folder

```
public/            gambar, favicon, dan file yang disalin apa adanya
src/
  main.jsx         titik awal aplikasi
  App.jsx          memilih halaman sesuai alamat (#profil, #blog, ...)
  index.css        warna, font, dan gaya dasar
  pages/           satu file untuk satu halaman
  components/      potongan tampilan
    layout/        header, footer, logo
    ui/            ikon, foto, banner, hiasan
    home/ portfolio/ blog/ study/ contact/
  data/            SEMUA ISI: teks, artikel, kontak, materi belajar
  utils/           fungsi bantu kecil
  styles/          class Tailwind yang dipakai berulang
```

## Mau mengubah sesuatu?

| Yang diubah | File |
| --- | --- |
| Nomor WhatsApp, email, media sosial | `src/data/contact.js` |
| Pendidikan, pekerjaan, hobi | `src/data/profile.js` |
| Artikel blog | `src/data/articles.js` |
| Menu header | `src/data/navigation.js` (halaman baru juga perlu ditambahkan di `src/App.jsx`) |
| Soal kuis | `src/data/lessons.js` |
| Tata bahasa | `src/data/grammar/` |
| Kosakata dan kanji | `src/data/vocabulary/` |
| Teks perkenalan di Beranda | `src/components/home/Hero.jsx` |
| Kartu portofolio | `src/components/portfolio/Portfolio.jsx` |
| Warna dan font | `src/index.css` (sebagian warna ditulis langsung di class komponen) |
