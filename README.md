<div align="center">
  <img src="img/logo.png" alt="Logo RentLens" width="120" />
  <h1>RentLens Camera Rental</h1>
  <p><strong>Aplikasi Web Manajemen Rental Kamera Menggunakan JavaScript Vanilla</strong></p>
</div>

<br/>

**RentLens** adalah aplikasi web *front-end* yang berfungsi penuh, dibangun secara eksplisit menggunakan HTML, CSS, dan JavaScript Vanilla. Awalnya dikembangkan untuk tugas mata kuliah, sistem ini memberikan pendekatan profesional, ringan, dan tanpa *database* (memanfaatkan `localStorage`) untuk mengelola daftar rental kamera dan melacak riwayat transaksi.

Aplikasi ini menampilkan antarmuka semantik *light-mode* yang indah, terinspirasi dari platform rental kamera premium seperti *Imajirent*.

## ✨ Fitur

- **Katalog Dinamis:** Jelajahi daftar lebih dari 16 pilihan kit kamera profesional, lensa, drone, dan aksesori yang telah dilengkapi harga dan disandingkan dengan gambar asli.
- **Keranjang & Transaksi Banyak Item:** Tambahkan beberapa item ke dalam keranjang rental. Atur durasi penyewaan untuk masing-masing item, atau sinkronkan secara global untuk seluruh item di keranjang. Subtotal dan total akhir dihitung secara dinamis berdasarkan data skema harga *native* JSON per-item.
- **Penyimpanan Persisten:** Semua riwayat transaksi disimpan secara elegan langsung di *browser* pengguna melalui fitur `localStorage` HTML5. Tidak perlu menyiapkan basis data (*database*)!
- **Pelacakan & Filter Riwayat:** Lihat kembali item yang pernah disewakan yang tersusun rapi untuk masing-masing penyewa. Memiliki fitur pengurutan data (*sorting*) yang lengkap (Berdasarkan Tanggal, Total Harga) serta kelengkapan filter Pencarian Berdasarkan Nama.
- **Mendukung CRUD:** Fungsionalitas *Create*, *Read*, *Update* (mengedit data di keranjang), dan *Delete* (lengkap dengan konfirmasi sebaris kustom) secara penuh tanpa perlu memicu *request* XHR (API) dan tanpa perlu me-*refresh* *browser*.
- **Desain Responsif:** Tampilan desktop yang dipoles sedemikian rupa sehingga tetap tampil optimal jika diakses lewat *smartphone*. Tersusun menggunakan *grid* dan *wrapper* keranjang yang bisa di-*scroll*.
- **Tipografi Dua Font:** Memadukan font Google `Outfit`, `Poppins`, `Playfair Display`, dan `Space Grotesk` untuk mencapai estetika visual yang elegan.

## 🛠 Teknologi

- **HTML5:** Menggunakan arsitektur semantik HTML.
- **CSS3:** Kelas utilitas kustom, penggunaan *CSS Variables*, serta layout dengan CSS Grid dan Flexbox. Tidak menggunakan Bootstrap atau *framework* CSS lainnya.
- **Vanilla JavaScript (ES6):** Menggunakan murni JS untuk keseluruhan logika aplikasi, manipulasi DOM, maupun penanganan penyimpanan *localStorage* yang seluruhnya bermuara pada satu berkas `script.js`.

## 🚀 Panduan Memulai

Karena RentLens adalah aplikasi murni *front-end*, proses instalasinya sangat mudah dan tidak memerlukan *package manager* atau web server lokal untuk menjalankannya.

1. **Kloning repositori**
   ```bash
   git clone https://github.com/username/rentlens.git
   ```

2. **Buka Proyek**
   Masuk ke dalam direktori aplikasi dan buka file `index.html` langsung dari *browser* favorit Anda:
   - Pada Windows: Klik ganda (*double-click*) `index.html`
   - Pada macOS/Linux: Ketik `open index.html` di terminal atau *drag-and-drop* file tersebut ke *browser*.

3. Selesai! Aplikasi sudah dapat digunakan dan akan secara otomatis membuat isolasi memori di *local storage* untuk menyimpan data percobaan rental-mu.

## 📸 Dokumentasi Tangkapan Layar

### Halaman Utama
![Halaman Utama](img/foto%20landing%20page.png)

### Keranjang & Form Penyewaan
![Formulir Rental](img/foto%20form.png)

### Daftar Riwayat Transaksi
![Riwayat Transaksi](img/foto%20riwayat.png)

## 🤝 Kontribusi

Proyek ini dibangun untuk mendemonstrasikan implementasi prinsip dasar dalam *Web Development* (*DOM Events*, *Forms*, *LocalStorage*, *Grid Layouts*). Semua *pull request*, *issue* maupun masukan pengembangan fitur akan sangat diapresiasi.

---
*Dikembangkan dengan penuh ketelitian pada nilai estetika antarmuka front-end dan dirancang tanpa kebergantungan terhadap framework pihak ketiga.*
