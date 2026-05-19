# 🚀 Panduan Deploy Lengkap

## 📋 Checklist Sebelum Deploy

- [ ] Ganti semua informasi mempelai di `index.html`
- [ ] Upload foto mempelai ke folder `img/`
- [ ] Ganti background music di `audio/backsound.mp3`
- [ ] Setup database Supabase
- [ ] Update Supabase credentials di `script.js`
- [ ] Test di local browser
- [ ] Push ke GitHub
- [ ] Deploy ke Vercel

---

## 1️⃣ Setup Supabase Database

### Step 1: Buat Project Baru

1. Buka [supabase.com](https://supabase.com)
2. Klik **"New Project"**
3. Isi:
   - **Name**: `wedding-invitation` (atau nama lain)
   - **Database Password**: Buat password kuat (simpan!)
   - **Region**: Pilih yang terdekat (Singapore/Jakarta)
4. Klik **"Create new project"**
5. Tunggu ~2 menit sampai project siap

### Step 2: Jalankan SQL Setup

1. Di dashboard Supabase, klik **"SQL Editor"** di sidebar
2. Klik **"New query"**
3. Copy semua isi file `supabase-setup.sql`
4. Paste ke SQL editor
5. Klik **"Run"** atau tekan `Ctrl + Enter`
6. Pastikan muncul pesan sukses

### Step 3: Copy API Credentials

1. Klik **"Settings"** di sidebar
2. Klik **"API"**
3. Copy 2 nilai ini:
   - **Project URL** (contoh: `https://xxxxx.supabase.co`)
   - **anon public** key (key yang panjang)

### Step 4: Update di Code

Buka file `script.js`, cari baris ini:

```javascript
const SUPABASE_URL = "https://nvepxmtqmrvlgvtcyzaf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";
```

Ganti dengan credentials Anda:

```javascript
const SUPABASE_URL = "https://your-project.supabase.co";
const SUPABASE_ANON_KEY = "your-anon-key-here";
```

**⚠️ PENTING**: Jangan share anon key di public! Tapi aman untuk production karena sudah ada Row Level Security.

---

## 2️⃣ Test di Local

### Cara 1: Menggunakan Live Server (Recommended)

1. Install extension **Live Server** di VS Code
2. Klik kanan `index.html`
3. Pilih **"Open with Live Server"**
4. Browser akan otomatis buka

### Cara 2: Menggunakan Python

```bash
# Python 3
python -m http.server 8000

# Buka browser: http://localhost:8000
```

### Cara 3: Menggunakan Node.js

```bash
npx serve .

# Atau install global
npm install -g serve
serve .
```

### Test Checklist

- [ ] Cover page muncul dengan benar
- [ ] Klik "Buka Undangan" → musik play & animasi smooth
- [ ] Scroll ke bawah → semua section muncul
- [ ] Countdown timer berjalan
- [ ] Form RSVP bisa diisi dan submit
- [ ] Ucapan muncul setelah submit
- [ ] Copy rekening berfungsi
- [ ] Gallery lightbox berfungsi
- [ ] Test dengan URL parameter: `?to=Nama%20Tamu`

---

## 3️⃣ Push ke GitHub

### Setup Git (jika belum)

```bash
git config --global user.name "Nama Anda"
git config --global user.email "email@example.com"
```

### Push Project

```bash
# Masuk ke folder project
cd "c:\Users\LENOVO\Desktop\Projek Github gw\MariDatang"

# Init git (jika belum)
git init

# Add semua file
git add .

# Commit
git commit -m "Initial commit: Wedding invitation website"

# Buat repo baru di GitHub, lalu:
git remote add origin https://github.com/username/wedding-invitation.git

# Push
git branch -M main
git push -u origin main
```

---

## 4️⃣ Deploy ke Vercel

### Cara 1: Via Website (Paling Mudah)

1. Buka [vercel.com](https://vercel.com)
2. Login dengan GitHub
3. Klik **"Add New..."** → **"Project"**
4. Import repository GitHub Anda
5. Klik **"Deploy"**
6. Tunggu ~1 menit
7. ✅ Done! Vercel akan kasih URL: `https://your-project.vercel.app`

### Cara 2: Via CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Ikuti instruksi di terminal
```

### Custom Domain (Opsional)

1. Di dashboard Vercel, pilih project Anda
2. Klik **"Settings"** → **"Domains"**
3. Tambahkan domain Anda (contoh: `zahra-andi.com`)
4. Update DNS di registrar domain:
   - Type: `CNAME`
   - Name: `@` atau `www`
   - Value: `cname.vercel-dns.com`
5. Tunggu propagasi DNS (~5-30 menit)

---

## 5️⃣ Generate Link untuk Tamu

### Cara 1: Menggunakan URL Generator

1. Buka `https://your-domain.vercel.app/url-generator.html`
2. Masukkan nama tamu
3. Klik "Generate Link"
4. Copy link atau scan QR code
5. Kirim via WhatsApp/Email

### Cara 2: Manual

Format URL:
```
https://your-domain.vercel.app/?to=Nama+Tamu
```

Contoh:
```
https://your-domain.vercel.app/?to=Budi+Santoso
https://your-domain.vercel.app/?to=Siti+Nurhaliza
```

### Template WhatsApp

```
Assalamualaikum Warahmatullahi Wabarakatuh

Kepada Yth.
Bapak/Ibu/Saudara/i *[NAMA]*

Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami:

👰🤵 *Zahra & Andi*
📅 Minggu, 14 Juni 2026
⏰ Pukul 08.00 WIB s/d selesai
📍 The Garden Venue, Serang

Untuk informasi lengkap, silakan buka undangan digital kami:
🔗 [LINK]

Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.

Atas perhatian dan doa restunya, kami ucapkan terima kasih.

Wassalamualaikum Warahmatullahi Wabarakatuh

Zahra & Andi
```

---

## 6️⃣ Monitoring & Analytics

### Lihat Statistik RSVP

1. Buka Supabase dashboard
2. Klik **"Table Editor"**
3. Pilih tabel `rsvps`
4. Lihat semua ucapan & konfirmasi

### Query Statistik

```sql
-- Total RSVP
SELECT * FROM rsvp_stats;

-- Ucapan terbaru
SELECT name, attend, msg, time 
FROM rsvps 
ORDER BY time DESC 
LIMIT 20;

-- Total tamu yang hadir
SELECT 
  COUNT(*) as jumlah_rsvp,
  SUM(guests) as total_tamu
FROM rsvps 
WHERE attend = 'hadir';
```

### Export Data ke Excel

1. Di Supabase Table Editor
2. Klik tabel `rsvps`
3. Klik icon **"..."** di kanan atas
4. Pilih **"Export as CSV"**
5. Buka di Excel/Google Sheets

---

## 🔧 Troubleshooting

### Problem: Musik tidak play otomatis

**Solusi**: Browser modern block autoplay. User harus klik "Buka Undangan" dulu.

### Problem: RSVP tidak tersimpan

**Solusi**:
1. Cek Supabase credentials di `script.js`
2. Cek console browser (F12) untuk error
3. Pastikan RLS policy sudah dijalankan

### Problem: Gambar tidak muncul

**Solusi**:
1. Pastikan file gambar ada di folder `img/`
2. Cek nama file (case-sensitive!)
3. Cek path di `index.html`

### Problem: Countdown salah

**Solusi**: Update tanggal di `script.js`:
```javascript
const wedding = new Date("2026-06-14T08:00:00+07:00").getTime();
```

### Problem: Deploy gagal di Vercel

**Solusi**:
1. Pastikan semua file sudah di-push ke GitHub
2. Cek file `vercel.json` ada
3. Cek build logs di Vercel dashboard

---

## 📞 Support

Jika ada masalah:
1. Cek dokumentasi di `README.md`
2. Cek console browser (F12) untuk error
3. Cek Supabase logs
4. Cek Vercel deployment logs

---

## ✅ Checklist Final

- [ ] Website bisa diakses di URL Vercel
- [ ] Semua informasi sudah benar
- [ ] RSVP berfungsi (test kirim ucapan)
- [ ] Ucapan muncul real-time
- [ ] URL generator berfungsi
- [ ] Test di mobile browser
- [ ] Test di berbagai browser (Chrome, Safari, Firefox)
- [ ] Kirim test link ke 2-3 orang untuk feedback

---

**🎉 Selamat! Undangan digital Anda sudah online!**

Sekarang tinggal kirim link ke semua tamu dan tunggu ucapan & doa mereka mengalir masuk! 💕
