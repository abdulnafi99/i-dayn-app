# i-Dayn Shield X — Penjejak BNPL

PWA untuk menjejak semua komitmen **Beli Sekarang, Bayar Kemudian (BNPL)** di satu tempat:
TikTok PayLater, SPayLater (Shopee), Atome, Grab PayLater — dan sebarang aplikasi BNPL lain di Malaysia
(Lazada PayLater, ShopBack PayLater, Boost PayFlex, Split, Rely, MobyPay, atau tambah sendiri).

## Ciri
- **Utama** — komitmen bulan ini, kesihatan kewangan (% pendapatan, skala 20/35/50%), bayaran 7 hari akan datang, ringkasan setiap aplikasi, anggaran tarikh bebas BNPL.
- **Komitmen** — senarai pelan dengan penapis aplikasi, jadual ansuran, tanda dibayar / batal, sunting, padam.
- **Amaran** — tertunggak & akan datang, notifikasi peringatan (sehari sebelum).
- **Tabung i-Dayn** — tabung dana kecemasan dengan matlamat & sejarah simpanan.
- **Tetapan** — pendapatan, urus aplikasi BNPL, pasang app, eksport/import JSON.
- UI glassmorphism, navigasi terapung dengan label aktif, animasi masuk / count-up / meter.
- Berfungsi luar talian (service worker); data kekal dalam peranti (localStorage).

## Jalankan
Tiada build step — hos fail statik ini sahaja:

```bash
python3 -m http.server 8080
# buka http://localhost:8080
```

Deploy ke mana-mana hos statik HTTPS (Vercel, Netlify, GitHub Pages) supaya boleh dipasang sebagai PWA.

## Struktur
```
index.html            shell aplikasi
styles.css            tema glassmorphism
app.js                logik, paparan, storan
sw.js                 service worker (offline)
manifest.webmanifest  manifest PWA
icons/                ikon SVG + PNG (192, 512, maskable, apple-touch)
```
