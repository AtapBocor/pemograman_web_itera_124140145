# Desain Tugas Praktikum Pertemuan 7

## Tujuan
Membangun backend REST API Pyramid untuk kategori dan produk, dengan relasi Category satu-ke-banyak Product, sebagai tugas terpisah dari folder latihan.

## Pendekatan
- Pyramid + SQLAlchemy mengikuti teknologi latihan; alternatif FastAPI ditolak agar tetap konsisten dengan materi.
- Nama folder: `M.Hanif_12414014_pertemuan7`.
- CRUD tersedia untuk Category dan Product; Product terhubung melalui foreign key dan relationship SQLAlchemy.
- Marshmallow menangani validasi input dan serialisasi output; ProductService memisahkan operasi data dari views.
- Alembic mengelola migrasi; pytest menguji minimal dua endpoint dengan database SQLite terisolasi.

## Batasan
- README memuat identitas, hubungan model, instalasi, `.env`, migrasi, server, dan tes.
- `.env`, `venv/`, `__pycache__/`, dan `node_modules/` tidak disertakan; `.gitignore` mengecualikan semuanya.
- Tidak membangun frontend kecuali diminta kemudian.

## Verifikasi
- Tes endpoint kategori dan produk lulus.
- Migrasi dapat menghasilkan dan menerapkan tabel berelasi.
- Dokumen README memiliki semua instruksi yang diminta dalam rubrik.
