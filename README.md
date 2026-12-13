# Bali Heritage AR Cards

Aplikasi edukasi berbasis kartu penanda gambar untuk mengenal Keris Bali, Barong, Tari Pendet, Candi Bentar, Rong Tiga, dan Patung Sugriwa. Proyek menggunakan A-Frame 1.5.0 dan MindAR 1.2.5.

## Menjalankan Aplikasi

1. Ekstrak seluruh ZIP. Buka folder yang langsung berisi `index.html` dan `assets/`.
2. Jalankan Live Server di VS Code atau gunakan `python -m http.server 8000` dan buka `http://localhost:8000`. Koneksi internet diperlukan untuk memuat A-Frame dan MindAR dari CDN.
3. Pilih **Mulai Pemindaian** dan izinkan kamera. Gunakan `localhost` pada perangkat yang sama atau HTTPS untuk akses dari perangkat lain. Siapkan salah satu gambar kartu dari `assets/cards/` dan arahkan kamera ke gambar itu.

## Fitur

- **Pemindaian AR** menampilkan satu model sesuai kartu terdeteksi, dengan kontrol rotasi, ukuran, dan reset.
- **Informasi Koleksi** dapat dibuka lewat pemindaian atau menu Koleksi. Pilih **Putar Narasi** untuk membaca materi dengan suara Bahasa Indonesia yang tersedia di peramban. Narasi memiliki kontrol jeda, lanjut, dan berhenti.
- **Heritage Quiz** dapat dibuka dari menu utama tanpa kamera. Bunyi yang berbeda menandai jawaban benar, salah, dan hasil akhir. Tombol **Suara Kuis** menonaktifkan efek suara.
- **Musik Latar** menggunakan trek yang disertakan pada proyek. Musik dijeda ketika narasi dibacakan dan dilanjutkan sesuai pengaturan musik setelah narasi selesai atau panel ditutup.

Jika suara Indonesia belum tersedia, materi tetap dapat dibaca dalam panel. Model 3D mengikuti aset yang diberikan. Sumber dan lisensi aset perlu dicocokkan dengan sumber asli sebelum dipublikasikan ulang.

## Pemindaian Keris dan Sugriwa

Daftar Kartu menampilkan kartu lengkap. Jika sulit terbaca, pilih **Unduh Foto Marker** untuk memperoleh foto objek sumber tanpa bingkai kartu. Cetak foto atau tampilkan di layar lain. Pada kartu cetak, arahkan kamera ke foto objek di tengah kartu. WebAR di HP memerlukan browser yang mendukung kamera dan WebGL serta alamat HTTPS. 

## Eksplorasi 3D

Pilih **Lihat 3D** dari panel pemindaian atau materi koleksi. Penampil memuat model GLB melalui model-viewer sehingga pengguna bisa memutar dan memperbesar objek tanpa mengarahkan kamera ke kartu. Penampil memerlukan koneksi internet untuk memuat pustaka. Musik beranda mencoba diputar saat halaman terbuka dan dimulai pada interaksi pertama bila browser memblokir autoplay.

## Sudut pandang saat pemindaian

Model berdiri tegak terhadap bidang gambar marker. Pada HP, letakkan kartu di meja dan arahkan kamera secara miring ke kartu. Pada webcam laptop, miringkan kartu dengan seluruh foto marker tetap terlihat. Gunakan Lihat 3D untuk memilih sudut pandang dengan mouse atau sentuhan.
