Siap ✅
Berikut adalah **README.md** yang rapi untuk folder **backend** project kamu.
Kamu bisa langsung menyimpannya di: `backend/README.md`

---

````md
# 🥋 Taekwondo API

Backend untuk aplikasi manajemen peserta dan bagan kejuaraan Taekwondo.  
Dibangun dengan **Node.js**, **Express**, dan **Supabase**.

---

## 🚀 Teknologi yang Digunakan
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Supabase](https://supabase.com/) (Database & Auth)
- [JSON Web Token (JWT)](https://jwt.io/) — untuk otentikasi
- [QR Code Generator](https://www.npmjs.com/package/qrcode)

---

## 📦 Instalasi & Menjalankan Proyek

1. **Clone repository**
   ```bash
   git clone https://github.com/<username>/taekwondo-app.git
   cd taekwondo-app/backend
````

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Buat file `.env`**

   ```ini
   PORT=5000
   SUPABASE_URL=https://<project>.supabase.co
   SUPABASE_KEY=your_supabase_key
   JWT_SECRET=your_jwt_secret
   ```

4. **Jalankan server (mode development)**

   ```bash
   npm run dev
   ```

   atau (mode production):

   ```bash
   npm start
   ```

Server akan berjalan di `http://localhost:5000`.

> ⚠️ Pada deployment di Vercel, environment variables diatur melalui **Project → Settings → Environment Variables**.

---

## 🛣️ Endpoint API

### 🔐 Auth

| Method | Endpoint          | Deskripsi                           |
| ------ | ----------------- | ----------------------------------- |
| `POST` | `/api/auth/login` | Login admin, menghasilkan token JWT |

**Request Body**

```json
{
  "username": "admin",
  "password": "rahasia"
}
```

**Response**

```json
{
  "message": "Login sukses",
  "token": "<jwt-token>"
}
```

---

### 👥 Peserta

| Method   | Endpoint             | Deskripsi                      |
| -------- | -------------------- | ------------------------------ |
| `GET`    | `/api/peserta`       | Ambil semua peserta            |
| `GET`    | `/api/peserta/:uuid` | Ambil peserta berdasarkan UUID |
| `POST`   | `/api/peserta`       | Tambah peserta baru            |
| `PUT`    | `/api/peserta/:uuid` | Update data peserta            |
| `DELETE` | `/api/peserta/:uuid` | Hapus peserta                  |
| `POST`   | `/api/peserta/scan`  | Scan QR & update status        |

**Contoh: Tambah Peserta**

```json
{
  "nama": "Budi",
  "klub": "Taekwondo Garuda",
  "jenis_kelamin": "L",
  "kategori_id": 1,
  "kelas_id": 2,
  "berat_badan": 50,
  "tinggi_badan": 160,
  "umur": 15,
  "no_partai": 12
}
```

---

### 📊 Bracket

| Method | Endpoint               | Deskripsi                              |
| ------ | ---------------------- | -------------------------------------- |
| `GET`  | `/api/peserta/bracket` | Ambil peserta untuk bagan pertandingan |

**Query Parameters**

| Nama          | Tipe   | Deskripsi                   |
| ------------- | ------ | --------------------------- |
| `kelas_id`    | string | Filter berdasarkan kelas    |
| `kategori_id` | string | Filter berdasarkan kategori |

Contoh:

```
GET /api/peserta/bracket?kategori_id=1&kelas_id=2
```

---

## 📂 Struktur Proyek

```
backend/
├─ src/
│  ├─ controllers/
│  │   ├─ authController.js
│  │   ├─ pesertaController.js
│  │   └─ pesertaBracketController.js
│  ├─ routes/
│  ├─ services/
│  └─ config/
├─ uploads/           # File QR code peserta
├─ app.js
├─ server.js
├─ package.json
└─ README.md
```

---

## 🔑 Catatan Penting

* Pastikan `.env` **tidak** di-commit ke GitHub.
* Folder `uploads/` dapat di-ignore jika hanya untuk file QR code sementara.
* Endpoint API memerlukan **token JWT** (untuk route yang butuh login).
* Saat deploy di Vercel:

  * Jangan gunakan HTTPS manual (`https.createServer`).
  * Cukup `app.listen()` saja.

---

## 📜 Lisensi

Proyek ini dibuat untuk kebutuhan internal kejuaraan Taekwondo.
Gunakan dan modifikasi sesuai kebutuhan.

```

---

Dengan README ini:
- Orang lain yang ingin menjalankan API kamu akan langsung mengerti langkahnya.
- Kamu punya dokumentasi endpoint yang jelas.

Apakah kamu juga ingin saya buatkan contoh **README untuk frontend** supaya jelas cara menjalankan login.html / index.html?
```
