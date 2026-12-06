# iOS 26 Web

Simulator tampilan iOS 26 untuk browser, dibuat agar pas di layar iPhone XR. Ini bukan sistem operasi atau firmware, dan tidak mengubah versi iOS yang terpasang.

## Pasang di iPhone

1. Buka URL HTTPS situs di Safari.
2. Ketuk **Bagikan** lalu **Tambahkan ke Layar Utama**.
3. Jika ada opsi **Buka sebagai App Web**, aktifkan, lalu ketuk **Tambah**.

Gesek ke atas pada layar kunci, ke kiri atau kanan untuk berganti halaman, dan ke bawah dari sudut atas kanan untuk Pusat Kontrol atau dari kiri untuk Notifikasi. Gesek ke atas pada garis bawah untuk menutup aplikasi. Tombol status dan garis bawah juga bisa diketuk. Wi-Fi, volume, dan kontrol lainnya adalah simulasi; penggeser kecerahan hanya meredupkan halaman. Kamera meminta izin browser dan tidak menyimpan rekaman.

## Jalankan dan uji secara lokal

Tidak perlu build atau memasang dependensi. Dari direktori proyek:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Untuk uji Chrome pada 414 × 896, jalankan Chrome for Testing dengan `--headless=new --remote-debugging-port=9333` dan profil pengujian terpisah, lalu jalankan `node test-browser.mjs` dengan Node 22 atau lebih baru. Gunakan `TEST_ARTIFACTS` untuk menentukan direktori tangkapan layar atau `TEST_ORIGIN` untuk menguji URL lain. Uji ini menghapus data situs pada profil pengujian.

## Deploy ke Netlify

Upload aset statis saja:

```sh
mkdir -p dist
cp index.html style.css app.js wallpaper.svg manifest.webmanifest sw.js icon-192.png icon-512.png dist/
netlify deploy --prod --no-build --dir dist
```
