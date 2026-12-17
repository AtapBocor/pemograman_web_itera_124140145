# Rencana Menyesuaikan Scaffold Pyramid dengan Modul

## Tujuan
Membuat scaffold Pyramid SQLAlchemy dengan struktur berkas seperti yang tercantum pada modul, lalu memasang dependensi yang diminta.

## Pendekatan
- **Disarankan/dipilih:** gunakan `pyramid-cookiecutter-starter` pada `1.10-branch`, versi lama yang menghasilkan `setup.py`, `pytest.ini`, dan `README.txt` seperti referensi.
- Mengganti nama berkas keluaran template terbaru secara manual berisiko merusak metadata paket dan konfigurasi; pendekatan ini dihindari.

## Cakupan
- Lokasi proyek: `D:\praktimu-7\latihan-modul\products-api\products_api`.
- Pilihan Cookiecutter: `ProductsAPI`, `products_api`, Jinja2, SQLAlchemy.
- Struktur relatif akar proyek mengikuti versi template `1.10-branch`; berkas README Alembic versi ini berada di `products_api/alembic/versions/README.txt`.
- Ganti seluruh isi direktori proyek hasil scaffold saat ini, termasuk `testing.sqlite`, cache, dan berkas keluaran tes; izin penghapusan sudah diberikan.
- Gunakan virtual environment yang sudah ada di `D:\praktimu-7\latihan-modul\products-api\venv`.
- Pasang `.[testing]`, `sqlalchemy>=2.0.31`, `psycopg2-binary>=2.9.10`, `python-dotenv`, dan `marshmallow>=3.19.0,<4.0.0`.

## Bukan Cakupan
- Tidak menambah fitur atau berkas di luar template dan daftar dependensi modul.
- Tidak mengubah kode aplikasi hasil template.

## Pemeriksaan
- Cocokkan berkas utama dan direktori paket dengan pohon pada modul; tandai perbedaan kecil keluaran template versi branch, tanpa membuat berkas aplikasi tambahan yang tidak disediakan template.
- Verifikasi dependensi dengan `pip show`.
- Jalankan tes bawaan; laporkan hasil apa adanya tanpa modifikasi untuk memperbaiki tes di luar instruksi.
