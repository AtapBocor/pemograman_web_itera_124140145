# Praktikum API — Pertemuan 7

**Nama:** M. Hanif  
**NIM:** 12414014

REST API backend berbasis Pyramid untuk mengelola kategori dan produk.
Database development menggunakan PostgreSQL. File `.env` dibuat di folder
`praktikum_api/`, sejajar dengan `development.ini`, berdasarkan `.env.example`.

## Relasi Model

Satu `Category` dapat memiliki banyak `Product` (one-to-many). Setiap produk menyimpan `category_id` sebagai foreign key dan memiliki relasi SQLAlchemy ke kategorinya. Produk tidak dapat dibuat tanpa kategori yang valid.

## Persiapan dan Instalasi

Dari folder `M.Hanif_12414014_pertemuan7`:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
cd .\praktikum_api
pip install -e ".[testing]"
```

Salin `.env.example` dari folder tugas sebagai `.env` di folder `praktikum_api`
dan sesuaikan kredensial PostgreSQL:

```env
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=praktikum_api_db
```

Buat database `praktikum_api_db` di PostgreSQL sebelum menjalankan migrasi.

## Migrasi Database

Dari folder `praktikum_api`:

```powershell
alembic -c development.ini revision --autogenerate -m "Create category and product tables"
alembic -c development.ini upgrade head
```

## Menjalankan Server

```powershell
pserve development.ini
```

## Endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/v1/categories` | Daftar kategori |
| POST | `/api/v1/categories` | Membuat kategori |
| GET | `/api/v1/categories/{id}` | Detail kategori |
| PUT | `/api/v1/categories/{id}` | Memperbarui kategori |
| DELETE | `/api/v1/categories/{id}` | Menghapus kategori |
| GET | `/api/v1/products` | Daftar produk |
| POST | `/api/v1/products` | Membuat produk |
| GET | `/api/v1/products/{id}` | Detail produk |
| PUT | `/api/v1/products/{id}` | Memperbarui produk |
| DELETE | `/api/v1/products/{id}` | Menghapus produk |

Data request divalidasi menggunakan Marshmallow; operasi database berada di service layer.

## Menjalankan Pengujian

Dari folder proyek:

```powershell
pytest
```
