# ⚡ Quick Setup Guide

Panduan cepat untuk setup undangan dalam 10 menit!

---

## 🎯 Langkah Cepat

### 1. Clone/Download Project ✅

```bash
git clone https://github.com/yourusername/wedding-invitation.git
cd wedding-invitation
```

### 2. Setup Supabase (5 menit)

1. **Buat account** di [supabase.com](https://supabase.com)
2. **New Project** → Tunggu 2 menit
3. **SQL Editor** → Copy paste isi `supabase-setup.sql` → Run
4. **Settings > API** → Copy URL & anon key
5. **Update** di `script.js`:

```javascript
const SUPABASE_URL = "paste-url-disini";
const SUPABASE_ANON_KEY = "paste-key-disini";
```

### 3. Kustomisasi (5 menit)

**File `index.html`** - Ganti:
- ✏️ Nama mempelai
- 📅 Tanggal & waktu
- 📍 Lokasi acara
- 👨‍👩‍👧 Nama orang tua
- 📸 Instagram handle
- 💳 Nomor rekening

**Folder `img/`** - Upload:
- `Zahrasendiri.png` - Foto mempelai wanita
- `Andisendiri.png` - Foto mempelai pria
- `gambar1.png` sampai `gambar 4.png` - Foto pre-wedding
- `qris.png` - QR code kado

**Folder `audio/`** - Upload:
- `backsound.mp3` - Lagu favorit (< 5MB)

### 4. Test Local

```bash
# Cara 1: VS Code Live Server
# Install extension "Live Server" → Klik kanan index.html → Open with Live Server

# Cara 2: Python
python -m http.server 8000

# Cara 3: Node.js
npx serve .
```

Buka: `http://localhost:8000`

### 5. Deploy ke Vercel (2 menit)

```bash
# Push ke GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Deploy
# 1. Login ke vercel.com dengan GitHub
# 2. Import repository
# 3. Deploy!
```

**DONE!** 🎉 Undangan online dalam 10 menit!

---

## 📝 Checklist

Sebelum deploy, pastikan:

- [ ] Supabase URL & key sudah diupdate
- [ ] Semua nama & tanggal sudah benar
- [ ] Foto sudah diupload (compress dulu!)
- [ ] Musik sudah diupload
- [ ] Test form RSVP berfungsi
- [ ] Test di mobile browser
- [ ] Generate beberapa link test

---

## 🔗 Generate Link Tamu

Setelah deploy:

1. Buka `https://your-domain.vercel.app/url-generator.html`
2. Masukkan nama tamu
3. Generate & copy link
4. Kirim via WhatsApp

Format link:
```
https://your-domain.vercel.app/?to=Nama+Tamu
```

---

## 📚 Dokumentasi Lengkap

- **README.md** - Overview & fitur
- **DEPLOY.md** - Panduan deploy detail
- **CUSTOMIZE.md** - Panduan kustomisasi lengkap
- **CHANGELOG.md** - History perubahan

---

## 🆘 Troubleshooting

### RSVP tidak tersimpan?
→ Cek Supabase credentials di `script.js`

### Gambar tidak muncul?
→ Cek nama file (case-sensitive!)

### Musik tidak play?
→ Browser block autoplay, user harus klik "Buka Undangan"

### Countdown salah?
→ Update tanggal di `script.js` line ~120

---

## 💡 Tips

1. **Compress gambar** dengan [TinyPNG](https://tinypng.com) sebelum upload
2. **Test di berbagai browser** (Chrome, Safari, Firefox)
3. **Kirim test link** ke 2-3 teman untuk feedback
4. **Backup project** sebelum edit besar

---

**Butuh bantuan?** Baca dokumentasi lengkap atau buka issue di GitHub!

**Selamat menikah! 💍**
