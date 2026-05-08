# 🧊 Frozeria Stok — Frontend Vue 3

Frontend sistem stok opname toko frozen food "Frozeria".

## Stack
- **Vue 3** (Composition API + `<script setup>`)
- **Vue Router 4** — client-side routing
- **Pinia** — state management (siap dipakai)
- **Axios** — HTTP client

---

## Struktur Proyek

```
src/
├── api/
│   ├── client.js       ← Axios instance + interceptor
│   ├── barang.js       ← Semua endpoint /barang
│   ├── kategori.js     ← Semua endpoint /kategori
│   └── index.js        ← Barrel export
├── components/
│   └── ConfirmModal.vue
├── pages/
│   ├── DashboardPage.vue
│   ├── DetailBarangPage.vue
│   ├── FormBarangPage.vue    ← Tambah & Edit barang (1 komponen)
│   ├── KategoriPage.vue
│   ├── FormKategoriPage.vue  ← Tambah & Edit kategori
│   └── BantuanPage.vue
├── router/
│   └── index.js
├── main.js
└── style.css
```

---

## Setup & Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Salin & isi .env
cp .env.example .env
# Edit VITE_API_URL sesuai URL backend Laravel Anda

# 3. Jalankan dev server
npm run dev

# 4. Build production
npm run build
```

---

## Konfigurasi Backend

Pastikan backend Laravel sudah:
1. Menjalankan `php artisan serve` (default: `http://localhost:8000`)
2. Mengaktifkan CORS — install `fruitcake/laravel-cors` atau pakai built-in Laravel 9+:
   ```php
   // config/cors.php → 'allowed_origins' => ['http://localhost:5173']
   ```
3. Menjalankan `php artisan storage:link` agar foto barang bisa diakses

---

## Route Mapping

| Halaman | Route Vue | API Backend |
|---|---|---|
| Dashboard | `/` | `GET /api/barang`, `GET /api/barang/stats` |
| Detail Barang | `/barang/:id` | `GET /api/barang/{id}` |
| Tambah Barang | `/barang/tambah` | `POST /api/barang` |
| Edit Barang | `/barang/:id/edit` | `PUT /api/barang/{id}` |
| Kategori | `/kategori` | `GET /api/kategori` |
| Tambah Kategori | `/kategori/tambah` | `POST /api/kategori` |
| Edit Kategori | `/kategori/:id/edit` | `PUT /api/kategori/{id}` |
| Bantuan | `/bantuan` | — |

---

## Catatan Penting

- **Upload foto**: menggunakan `FormData` + `multipart/form-data`. 
  Untuk PUT (edit), backend Laravel tidak mendukung multipart PUT, 
  sehingga digunakan POST + `_method=PUT` (method spoofing).
- **Pagination**: mengikuti format paginate Laravel (`data`, `total`, `from`, `to`, `current_page`, `last_page`).
- **Stok Menipis**: jumlah_stok > 0 dan < 20 (sesuai backend).
