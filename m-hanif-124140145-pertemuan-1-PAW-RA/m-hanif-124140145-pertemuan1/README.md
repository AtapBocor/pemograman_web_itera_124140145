# Mini POS - Aplikasi Kasir dan Keranjang Belanja

## Identitas
- Nama: M. Hanif
- NIM: 124140145
- Program Studi: Teknik Informatika
- Kelas Praktikum: [Isi kelas praktikum]

## Deskripsi Aplikasi

Mini POS merupakan aplikasi kasir sederhana yang dibuat untuk membantu proses pencatatan belanja. Melalui aplikasi ini, pengguna dapat memasukkan barang ke keranjang, menghitung total belanja, mendapatkan diskon secara otomatis, serta menghitung pembayaran dan uang kembalian.

Aplikasi ini juga menggunakan `localStorage` agar data keranjang tetap tersimpan meskipun halaman browser dimuat ulang.

## Struktur Folder

```text
m-hanif-124140145-pertemuan-1-PAW/
└── m-hanif-124140145_pertemuan1/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── README.md
    └── latihan-modul-1/
        ├── index.html
        └── script.js
```

## Cara Menjalankan Aplikasi

1. Buka folder `m-hanif-124140145_pertemuan1` menggunakan Visual Studio Code.
2. Pastikan file `index.html`, `style.css`, dan `script.js` berada dalam satu folder.
3. Pastikan ekstensi Live Server sudah terpasang.
4. Klik kanan pada file `index.html`, lalu pilih **Open with Live Server**.
5. Aplikasi akan terbuka di browser dan bisa langsung digunakan.

## Fitur Aplikasi

- [x] Menambahkan barang ke dalam keranjang.
- [x] Validasi nama barang minimal 3 karakter.
- [x] Validasi harga barang minimal Rp500.
- [x] Validasi jumlah barang berupa bilangan bulat minimal 1.
- [x] Menampilkan pesan kesalahan jika input tidak sesuai.
- [x] Menghitung subtotal setiap barang.
- [x] Menghitung total seluruh belanjaan.
- [x] Memberikan diskon 10% jika total belanja minimal Rp50.000.
- [x] Menghitung uang pembayaran dan kembalian.
- [x] Menampilkan pemberitahuan jika uang pembayaran kurang.
- [x] Menghapus barang dari keranjang.
- [x] Menyimpan data keranjang menggunakan `localStorage`.
- [x] Mengosongkan keranjang melalui tombol transaksi baru.

## Penjelasan Program

Dalam pembuatan aplikasi ini, saya menggunakan HTML untuk membuat struktur halaman, CSS untuk mengatur tampilan, dan JavaScript untuk menjalankan fungsi aplikasi.

Pada bagian input barang, JavaScript digunakan untuk memeriksa nama barang, harga, dan jumlah yang dimasukkan. Jika data belum sesuai dengan ketentuan, aplikasi akan menampilkan pesan kesalahan dan barang tidak akan ditambahkan ke keranjang.

Barang yang berhasil ditambahkan disimpan dalam bentuk objek yang berisi nama, harga, dan jumlah. Selanjutnya, aplikasi menghitung subtotal dari harga dikalikan jumlah barang. Semua subtotal kemudian dijumlahkan untuk mendapatkan total belanja.

Jika total belanja mencapai Rp50.000, aplikasi akan memberikan diskon sebesar 10%. Setelah itu, pengguna dapat memasukkan jumlah uang pembayaran. Apabila uang yang dibayarkan mencukupi, aplikasi akan menampilkan uang kembalian. Jika belum mencukupi, aplikasi akan memberikan pemberitahuan.

Saya juga menggunakan `localStorage` supaya data keranjang tidak hilang ketika halaman dimuat ulang. Data disimpan menggunakan `JSON.stringify()` dan dibaca kembali menggunakan `JSON.parse()`.