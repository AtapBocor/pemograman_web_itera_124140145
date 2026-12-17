# M.Hanif_12414014_pertemuan7 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Buat backend REST API Pyramid dengan CRUD Category dan Product yang berelasi, validasi Marshmallow, service layer, migrasi Alembic, tes pytest, dan README.

**Architecture:** Pyramid URL dispatch memetakan endpoint ke views; Marshmallow memvalidasi/mengubah JSON; CategoryService dan ProductService mengelola operasi SQLAlchemy. Alembic membuat skema relasional, sedangkan tes endpoint memakai SQLite sementara.

**Tech Stack:** Python, Pyramid, SQLAlchemy, Alembic, Marshmallow 3, pytest, PostgreSQL untuk development.

**Spec:** `DESIGN.md` (folder induk `tugas-praktikum`).

## Global Constraints
- Folder keluaran bernama `M.Hanif_12414014_pertemuan7`.
- Dua model berelasi: Category satu-ke-banyak Product.
- Implementasi menyediakan Create, Read All, Read Detail, Update, Delete.
- Input/output divalidasi atau diserialisasi dengan Marshmallow.
- Logika bisnis berada pada service layer.
- Migrasi dikelola Alembic.
- Minimal dua endpoint diuji dengan pytest.
- `.gitignore` mencakup `venv/`, `.env`, `__pycache__/`, `node_modules/`.

## Review Focus
- Product merujuk kategori yang tidak ada: validasi harus mencegah relasi yatim.
- SKU produk duplikat: respons klien harus berupa kesalahan validasi/konflik yang terkendali.
- Input field hilang atau bertipe salah: Marshmallow menghasilkan HTTP 400, bukan 500.
- Penghapusan kategori yang memiliki produk: perilaku FK harus terkendali (RESTRICT/400 yang eksplisit).
- Tes tidak boleh memakai PostgreSQL development; fixture menggunakan SQLite sementara.

---

### Task 1: Scaffold Pyramid dan konfigurasi

**Files:**
- Create: `M.Hanif_12414014_pertemuan7/` scaffold proyek Pyramid SQLAlchemy
- Modify: `.gitignore`
- Create: `.env.example`, `README.md`

**Interfaces:**
- Menghasilkan konfigurasi Pyramid, SQLAlchemy, dan Alembic yang dipakai tugas berikutnya.

- [ ] Buat scaffold Pyramid SQLAlchemy bernama paket `praktikum_api`.
- [ ] Pasang proyek editable beserta dependensi testing, Marshmallow, python-dotenv, dan driver PostgreSQL.
- [ ] Atur `.gitignore` untuk berkas/dir yang dikecualikan.
- [ ] Tambahkan `.env.example` tanpa kredensial aktual dan kerangka README beridentitas.
- [ ] Verifikasi `python -m pytest` dapat menemukan test suite (awal boleh belum ada tes endpoint).

### Task 2: Model relasional dan skema

**Files:**
- Create: `praktikum_api/models/category.py`
- Create: `praktikum_api/models/product.py`
- Modify: `praktikum_api/models/__init__.py`
- Create: `praktikum_api/schemas/category.py`
- Create: `praktikum_api/schemas/product.py`

**Interfaces:**
- `Category.products` ↔ `Product.category`; `Product.category_id` foreign key.
- Schema menyediakan validasi field untuk input dan dump untuk output.

- [ ] Definisikan model Category dan Product, relasi satu-ke-banyak, constraint nama, dan SKU unik.
- [ ] Daftarkan kedua model ke metadata sebelum Alembic membaca `Base.metadata`.
- [ ] Tambahkan schema Category/Product beserta validasi field.
- [ ] Jalankan tes/import model dan schema.

### Task 3: Service layer dan REST endpoints

**Files:**
- Create: `praktikum_api/services/category.py`
- Create: `praktikum_api/services/product.py`
- Modify: `praktikum_api/routes.py`
- Create: `praktikum_api/views/category.py`
- Create: `praktikum_api/views/product.py`

**Interfaces:**
- Service methods menyediakan CRUD Category dan Product.
- Views memakai `request.dbsession`, schema Marshmallow, dan service; endpoint menggunakan JSON.

- [ ] Implementasikan service CRUD dan aturan relasi yang diperlukan.
- [ ] Tambahkan routes collection/detail Category dan Product.
- [ ] Implementasikan CRUD views dengan status HTTP 200/201/204/400/404 yang sesuai.
- [ ] Verifikasi impor aplikasi dan daftar routes.

### Task 4: Migrasi database

**Files:**
- Modify: `praktikum_api/alembic/env.py`
- Create: revisi di `praktikum_api/alembic/versions/`

- [ ] Konfigurasikan URL database dari environment untuk development.
- [ ] Generate revisi Alembic yang mencakup Category, Product, FK, dan constraint.
- [ ] Terapkan migrasi ke database development.
- [ ] Verifikasi tabel dan FK melalui inspeksi Alembic/SQLAlchemy.

### Task 5: Tes endpoint dan dokumentasi akhir

**Files:**
- Create: `tests/conftest.py`
- Create: `tests/test_categories.py`
- Create: `tests/test_products.py`
- Modify: `README.md`

- [ ] Tulis tes endpoint kategori untuk create/read.
- [ ] Tulis tes endpoint produk untuk create/read dan validasi relasi.
- [ ] Jalankan seluruh `pytest` dan pastikan berhasil.
- [ ] Lengkapi README dengan relasi model, setup env, migrasi, server, dan tes.
- [ ] Periksa `.gitignore` dan ringkasan file pengumpulan.
