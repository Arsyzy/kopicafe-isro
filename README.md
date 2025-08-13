# Kopi Café – Full‑Stack (Express + SQLite + Vanilla JS)

Aplikasi pemesanan kopi & makanan kecil untuk kafe. Backend Express + SQLite, frontend HTML + Tailwind (tanpa build tooling).

## Fitur
- Katalog menu (Coffee, Non‑Coffee, Snack) + pencarian.
- Keranjang belanja di sisi klien.
- Checkout membuat order di backend.
- Daftar & detail order (endpoint API), update status order.
- Tanpa autentikasi (sederhana untuk demo).

## Cara Menjalankan (Lokal)
1. Pastikan Node.js v18+ terpasang.
2. Buka terminal lalu masuk ke folder `backend`:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Buka browser: http://localhost:3000

> Database `data/cafe.db` akan otomatis dibuat & di-seed saat server pertama kali berjalan.

## Endpoint API
- `GET /api/products?category=Coffee&q=es` – daftar produk (filter opsional).
- `POST /api/orders` – buat order baru.
  ```json
  {
    "customerName": "Budi",
    "tableNumber": "A5",
    "items": [{"productId": 1, "qty": 2}, {"productId": 6, "qty": 1}]
  }
  ```
- `GET /api/orders` – list 50 order terbaru (beserta item).
- `GET /api/orders/:id` – detail order tertentu.
- `PATCH /api/orders/:id` body: `{ "status": "IN_PROGRESS" | "READY" | "COMPLETED" | "CANCELED" }`

## Struktur Folder
```
kopi-cafe-fullstack/
├─ backend/
│  ├─ package.json
│  ├─ server.js
│  └─ ../data/cafe.db (otomatis dibuat)
└─ frontend/
   ├─ index.html
   └─ img/ (placeholder gambar)
```

## Catatan
- Harga disimpan dalam integer Rupiah (tanpa desimal).
- Gambar menu berupa placeholder kosong—silakan ganti dengan foto produk Anda.
- Untuk panel kasir/admin sederhana, Anda bisa gunakan endpoint `GET /api/orders` lalu buat halaman khusus untuk mengubah status dengan `PATCH`.