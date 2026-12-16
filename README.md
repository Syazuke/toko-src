# Sistem Daftar Harga Toko SRC Riska

Aplikasi web responsif untuk menampilkan daftar harga produk Toko SRC Riska (Cikunir, Singaparna, Kabupaten Tasikmalaya) kepada pembeli, sekaligus memudahkan Karyawan dan Pemilik Toko memperbarui harga dari ponsel.

Proyek Akhir mata kuliah Rekayasa Perangkat Lunak (Kelas CD), Program Studi Informatika, Fakultas Teknik, Universitas Siliwangi, 2026.

## Anggota kelompok

| No  | Nama                                | NPM          |
| --- | ----------------------------------- | ------------ |
| 1   | Hilmi Juliansyah                    | 257006111080 |
| 2   | Reza Dzulhilmi Yasri                | 257006111098 |
| 3   | Rhayzan Noufal Askarirulloh Achwani | 257006111104 |
| 4   | Fariz Alwasi                        | 257006111117 |
| 5   | Acep Haikal Fauzy                   | 257006111120 |

Dosen pengampu: Ir. Rianto, S.T., M.T. dan Adi Setyo Nugroho, M.Kom.

## Fitur

**Pembeli (tanpa login)**

- Melihat daftar produk aktif beserta gambar, kategori, satuan, dan harga terbaru.
- Mencari produk berdasarkan nama.
- Memfilter berdasarkan kategori dan rentang harga, serta mengurutkan daftar (urutan tambah, nama A-Z/Z-A, harga terendah/tertinggi).

**Karyawan**

- Login dengan username dan password.
- Memperbarui harga produk.

**Pemilik Toko** (semua hak Karyawan, ditambah)

- Dashboard ringkasan jumlah produk (total, aktif, nonaktif) dan sebaran per kategori.
- Menambah produk (nama, kategori, satuan, harga, gambar opsional), mengubah data produk, serta menonaktifkan dan mengaktifkan kembali produk.
- Menambah, mengubah, dan menghapus kategori. Kategori yang masih dipakai produk tidak dapat dihapus.
- Membuat akun karyawan (email, username, password), menonaktifkan, dan mengaktifkan kembali akun.

Produk dan akun yang dinonaktifkan tidak dihapus dari basis data. Produk nonaktif tidak tampil pada daftar harga pembeli, dan akun nonaktif tidak dapat login.

## Teknologi

| Komponen         | Teknologi                                                                          |
| ---------------- | ---------------------------------------------------------------------------------- |
| Framework        | Next.js (App Router) dan React                                                     |
| Basis data       | MySQL, diakses dengan Drizzle ORM dan mysql2                                       |
| Styling          | Tailwind CSS                                                                       |
| Keamanan         | bcryptjs (hash password) dan token sesi bertanda tangan HMAC-SHA256, berlaku 8 jam |
| Ikon dan animasi | lucide-react, motion                                                               |

## Prasyarat

- Node.js 20 atau lebih baru
- MySQL 8 atau MariaDB yang sedang berjalan

## Cara menjalankan

1. **Pasang paket**

   ```bash
   npm install
   ```

2. **Buat file `.env`** dari contoh, lalu isi nilainya.

   ```bash
   cp .env.example .env
   ```

   | Variabel       | Keterangan                                                    |
   | -------------- | ------------------------------------------------------------- |
   | `SQL_HOST`     | Alamat server MySQL (bawaan `127.0.0.1`)                      |
   | `SQL_PORT`     | Port MySQL (bawaan `3306`)                                    |
   | `SQL_USER`     | Pengguna MySQL (bawaan `root`)                                |
   | `SQL_PASSWORD` | Password MySQL                                                |
   | `SQL_DB_NAME`  | Nama basis data, misalnya `db_src_riska`                      |
   | `AUTH_SECRET`  | Teks acak minimal 32 karakter untuk menandatangani sesi login |

   Membuat `AUTH_SECRET`:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

   Aplikasi akan berhenti dengan pesan galat bila `AUTH_SECRET` kosong atau kurang dari 32 karakter. Jangan pernah mengunggah file `.env` ke repositori atau drive.

3. **Buat basis data kosong** di MySQL (nama sesuai `SQL_DB_NAME`).

   ```sql
   CREATE DATABASE db_src_riska CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

4. **Buat tabel** dari skema Drizzle (`src/db/schema.ts`).

   ```bash
   npx drizzle-kit push --config src/db/drizzle.config.ts
   ```

5. **Buat akun Pemilik Toko pertama.** Buat hash password terlebih dahulu.

   ```bash
   node -e "require('bcryptjs').hash('GantiPasswordIni', 10).then(console.log)"
   ```

   Lalu masukkan akunnya, dengan menempelkan hash tadi pada kolom `password`.

   ```sql
   INSERT INTO users (email, username, password, peran, status_aktif)
   VALUES ('pemilik@contoh.com', 'pemilik_src', '<HASH_BCRYPT>', 'pemilik', 1);
   ```

   Akun Karyawan selanjutnya dibuat oleh Pemilik Toko lewat menu Kelola Karyawan.

6. **Jalankan aplikasi**

   ```bash
   npm run dev
   ```

   Buka http://localhost:3000. Halaman pengelola ada di halaman login (`/login`).

Untuk produksi:

```bash
npm run build
npm start
```

`npm run build` membutuhkan file `.env` yang sudah terisi, karena `AUTH_SECRET` diperiksa saat aplikasi dimuat.

## Akun untuk demo

| Peran        | Cara masuk                            | Yang bisa dicoba                                                          |
| ------------ | ------------------------------------- | ------------------------------------------------------------------------- |
| Pembeli      | Tidak perlu login, buka halaman utama | Melihat daftar harga, mencari, memfilter, dan mengurutkan                 |
| Karyawan     | Username: kasir1, password: kasir123  | Mengubah harga produk                                                     |
| Pemilik Toko | Username: riska, password: riska123   | Semua fitur Karyawan, ditambah kelola produk, kategori, dan akun karyawan |

Akun di atas hanya untuk keperluan demo. Ganti password-nya bila aplikasi dipakai di toko sungguhan.

## Perintah npm

| Perintah        | Fungsi                                     |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Menjalankan mode pengembangan di port 3000 |
| `npm run build` | Membangun aplikasi untuk produksi          |
| `npm start`     | Menjalankan hasil build                    |
| `npm run lint`  | Memeriksa tipe dengan `tsc --noEmit`       |
| `npm run clean` | Menghapus folder `.next` dan `dist`        |

## Struktur proyek

Aplikasi menggunakan pola Boundary-Control-Entity sesuai laporan.

```
src/
  app/                  Halaman dan route handler API (Boundary)
    api/                Endpoint REST
    login/              Halaman login
    page.jsx            Halaman utama (daftar harga dan area pengelola)
  components/           Komponen antarmuka (Boundary)
  controllers/          Logika proses (Control)
    AuthController.js       Login dan validasi sesi
    ProdukController.js     Produk dan harga
    KategoriController.js   Kategori
    AkunController.js       Akun karyawan
  entities/             Akses data (Entity)
    PenggunaEntity.js
    ProdukEntity.js
    KategoriEntity.js
  db/                   Koneksi MySQL dan skema Drizzle
  services/api.js       Pemanggil API dari antarmuka
  utils/format.js       Pemformat angka dan tanggal
```

## Endpoint API

| Metode dan alamat                             | Akses             | Fungsi                                                                       |
| --------------------------------------------- | ----------------- | ---------------------------------------------------------------------------- |
| `GET /api/products`                           | Publik            | Daftar produk aktif (parameter `q` dan `category`)                           |
| `GET /api/products/[id]`                      | Publik            | Detail satu produk                                                           |
| `GET /api/categories`                         | Publik            | Daftar kategori                                                              |
| `POST /api/auth/session`                      | Publik            | Login (isi `username` dan `password`) atau cek sesi (header `Authorization`) |
| `PATCH /api/products/[id]`                    | Pemilik           | Edit data produk, atau ubah status                                           |
| `GET /api/manage/products`                    | Karyawan, Pemilik | Daftar produk pengelolaan (Pemilik juga melihat produk nonaktif)             |
| `POST /api/manage/products`                   | Pemilik           | Tambah produk                                                                |
| `PATCH /api/manage/products/[id]/price`       | Karyawan, Pemilik | Ubah harga                                                                   |
| `PATCH /api/manage/products/[id]/deactivate`  | Pemilik           | Nonaktifkan produk                                                           |
| `PATCH /api/manage/products/[id]/activate`    | Pemilik           | Aktifkan kembali produk                                                      |
| `POST /api/manage/categories`                 | Pemilik           | Tambah kategori                                                              |
| `PUT /api/manage/categories/[id]`             | Pemilik           | Ubah nama kategori                                                           |
| `DELETE /api/manage/categories/[id]`          | Pemilik           | Hapus kategori                                                               |
| `GET /api/manage/employees`                   | Pemilik           | Daftar karyawan                                                              |
| `POST /api/manage/employees`                  | Pemilik           | Buat akun karyawan                                                           |
| `PATCH /api/manage/employees/[id]/deactivate` | Pemilik           | Nonaktifkan akun                                                             |
| `PATCH /api/manage/employees/[id]/activate`   | Pemilik           | Aktifkan kembali akun                                                        |

Endpoint yang tidak publik membutuhkan header `Authorization: Bearer <token>` dari hasil login.

## Keamanan

- Password disimpan sebagai hash bcrypt. Password polos ditolak saat login.
- Token sesi bertanda tangan HMAC-SHA256 dan kedaluwarsa dalam 8 jam.
- Setiap endpoint pengelolaan memeriksa token, status aktif akun (dibaca ulang dari basis data), dan peran (RBAC) di sisi server. Akun yang dinonaktifkan langsung kehilangan akses.
- Penghapusan produk permanen sengaja tidak disediakan. Produk yang tidak dijual lagi cukup dinonaktifkan.

## Skema basis data

| Tabel      | Kolom utama                                                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------- |
| `users`    | `id`, `email`, `username`, `password` (hash), `peran` (`pemilik` atau `karyawan`), `status_aktif`, `dibuat_oleh` |
| `kategori` | `id_kategori`, `nama_kategori`                                                                                   |
| `produk`   | `id_produk`, `id_kategori`, `nama_produk`, `harga`, `satuan`, `gambar`, `status_aktif`                           |

Setiap produk termasuk dalam tepat satu kategori. Integritas relasi dijaga oleh aplikasi, misalnya kategori yang masih dipakai produk ditolak saat dihapus.

## Pemecahan masalah

| Masalah                                                            | Penyebab dan solusi                                                                              |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Aplikasi langsung berhenti dengan pesan `AUTH_SECRET wajib diatur` | `.env` belum dibuat, atau `AUTH_SECRET` kurang dari 32 karakter.                                 |
| Login selalu gagal dengan pesan "Username atau password salah"     | Password di basis data masih berbentuk polos. Jalankan `node scripts/hash-passwords.mjs` sekali. |
| Galat koneksi basis data                                           | Periksa `SQL_*` pada `.env`, pastikan MySQL berjalan dan basis data sudah dibuat.                |
| Tabel tidak ditemukan                                              | Jalankan langkah 4 (`drizzle-kit push`).                                                         |
| Port 3000 sudah dipakai                                            | Ubah port pada skrip `dev` dan `start` di `package.json`.                                        |

## Dokumen terkait

Laporan Proyek Akhir (analisis, perancangan, dan pengujian white-box) disertakan terpisah dalam bentuk PDF.
#   t o k o - s r c  
 