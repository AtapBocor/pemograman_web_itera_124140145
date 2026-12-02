# Praktikum RESTful API dengan Pyramid Framework

## Identitas

- **Nama:** M. Hanif
- **NIM:** 124140145
- **Program Studi:** Teknik Informatika

## Deskripsi Praktikum

Pada praktikum ini, saya membuat RESTful API menggunakan Pyramid Framework dengan PostgreSQL sebagai database. API yang dibuat digunakan untuk mengelola data mahasiswa dan mata kuliah.

Sebelumnya, aplikasi sudah memiliki fitur untuk mengelola data mahasiswa. Pada pengembangan berikutnya, saya menambahkan fitur mata kuliah agar aplikasi dapat menyimpan dan mengelola data tersebut melalui endpoint API.

Proses pengerjaan dimulai dari membuat model, menghubungkannya dengan database, membuat tabel menggunakan Alembic, memasukkan data awal, kemudian membuat dan menguji setiap endpoint.

## Teknologi yang Digunakan

- Python
- Pyramid Framework
- SQLAlchemy
- PostgreSQL
- Alembic
- PowerShell
- Virtual Environment (venv)

## Persiapan dan Menjalankan Aplikasi

### 1. Mengaktifkan Virtual Environment

Virtual environment digunakan agar kebutuhan library proyek terpisah dari instalasi Python utama.

```powershell
.\venv\Scripts\Activate.ps1
```

### 2. Masuk ke Folder Proyek

```powershell
cd .\pyramid_mahasiswa
```

### 3. Memasang Dependency

```powershell
python -m pip install -e ".[testing]"
```

### 4. Menjalankan Database Migration

Setelah model dibuat, Alembic digunakan untuk membuat dan memperbarui struktur tabel pada database.

```powershell
alembic -c development.ini upgrade head
```

### 5. Memasukkan Data Awal

Data awal mahasiswa dan mata kuliah dimasukkan menggunakan script seeding.

```powershell
initialize_pyramid_mahasiswa_db development.ini
```

### 6. Menjalankan Aplikasi

```powershell
pserve development.ini --reload
```

Jika berhasil, server dapat diakses melalui:

`http://localhost:6543`

## Pembuatan Model Matakuliah

Saya menambahkan file `matakuliah.py` pada folder `models`. Model ini digunakan untuk menentukan struktur data mata kuliah yang disimpan di PostgreSQL.

Tabel `matakuliah` memiliki beberapa kolom:

| Kolom | Tipe Data | Keterangan |
|---|---|---|
| id | Integer | ID mata kuliah dan primary key |
| kode_mk | Text | Kode mata kuliah |
| nama_mk | Text | Nama mata kuliah |
| sks | Integer | Jumlah SKS |
| semester | Integer | Semester mata kuliah |

Kolom `kode_mk` dibuat unik dan tidak boleh kosong. Sementara itu, kolom `sks` dan `semester` harus memiliki nilai positif.

## Database Migration dan Seeding

Setelah model dibuat dan didaftarkan pada `models/__init__.py`, saya menjalankan Alembic untuk membuat tabel `matakuliah` pada database.

Selanjutnya, saya menambahkan tiga data awal mata kuliah melalui script `initialize_db.py`.

Data yang dimasukkan adalah:

| Kode MK | Nama Mata Kuliah | SKS | Semester |
|---|---|---:|---:|
| IF2110 | Pemrograman Web | 3 | 3 |
| IF3140 | Basis Data | 4 | 5 |
| IF2120 | Struktur Data | 3 | 3 |

Setelah proses seeding selesai, saya melakukan pengecekan melalui endpoint GET untuk memastikan ketiga data tersebut sudah tersimpan.

## Pembuatan Endpoint API

Setelah model dan database siap, saya membuat file `views/matakuliah.py` untuk menangani permintaan dari pengguna. Saya juga menambahkan route pada `routes.py` agar setiap endpoint dapat diakses sesuai HTTP method yang digunakan.

Endpoint yang dibuat adalah:

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/matakuliah` | Menampilkan semua mata kuliah |
| GET | `/api/matakuliah/{id}` | Menampilkan mata kuliah berdasarkan ID |
| POST | `/api/matakuliah` | Menambahkan mata kul