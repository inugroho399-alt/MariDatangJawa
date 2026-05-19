# 🚀 Quick Start - MariDatang

## ✅ Yang Sudah Selesai

1. ✅ Project sudah direorganisasi ke folder yang rapi
2. ✅ Security sudah di-improve (config.js tidak di-commit)
3. ✅ Desain URL Generator & Admin sudah dipercantik
4. ✅ Dokumentasi lengkap sudah dibuat

---

## 📁 Struktur Folder Baru

```
MariDatang/
├── index.html              # Undangan utama
├── assets/                 # CSS & JS
│   ├── style.css
│   ├── script.js
│   ├── config.js           # ⚠️ TIDAK di-commit (credentials)
│   └── config.example.js   # Template
├── admin/                  # Admin dashboard
│   ├── admin.html
│   └── admin.js
├── tools-web/                  # Utilities
│   ├── url-generator.html
│   └── test-supabase.html
├── docs/                   # Dokumentasi
│   ├── SECURITY.md         # ⭐ BACA INI!
│   ├── DEPLOYMENT-GUIDE.md # ⭐ BACA INI!
│   └── ...
├── img/                    # Gambar
└── audio/                  # Music
```

---

## 🔐 PENTING: Security

### ⚠️ Sebelum Push ke GitHub:

File `assets/config.js` **SUDAH** ada di `.gitignore` - tidak akan di-commit.

### ✅ Yang Aman di GitHub:
- Supabase Anon Key (memang dirancang untuk public)
- Supabase URL
- Semua code frontend

### ❌ Yang HARUS Dirahasiakan:
- Admin password (ganti dari default!)
- Supabase Service Key (tidak dipakai di project ini)

**Baca lengkap:** `docs/SECURITY.md`

---

## 🚀 Langkah Selanjutnya

### 1. Ganti Admin Password

Edit `admin/admin.js` line 10:
```javascript
const ADMIN_PASSWORD = "your-secure-password-here"; // GANTI INI!
```

### 2. Push ke GitHub

```bash
cd "C:\Users\LENOVO\Desktop\Projek Github gw\MariDatang"

# Check status (pastikan config.js TIDAK ada)
git status

# Add all files
git add .

# Commit
git commit -m "feat: reorganize structure, improve security & design"

# Push
git push origin main
```

### 3. Deploy ke Vercel

**Via Dashboard:**
1. Login ke [vercel.com](https://vercel.com)
2. Import project: `RoyhanAB/MariDatang`
3. Deploy
4. Dapatkan URL

**Baca lengkap:** `docs/DEPLOYMENT-GUIDE.md`

---

## 🌐 URL Akses Setelah Deploy

Setelah deploy, Anda akan dapat URL seperti:
```
https://mari-datang-xxx.vercel.app
```

### Akses Halaman:

#### 🏠 Undangan (Public)
```
https://your-domain.vercel.app/
https://your-domain.vercel.app/?to=NamaTamu
```

#### 🎛️ Admin Dashboard (Private)
```
https://your-domain.vercel.app/admin/admin.html
```
- Password: Yang Anda set di `admin/admin.js`
- **JANGAN share URL ini ke public!**

#### 🔗 URL Generator (Private)
```
https://your-domain.vercel.app/tools-web/url-generator.html
```
- Generate link personal untuk tamu
- Auto-generate template WhatsApp
- **JANGAN share URL ini ke public!**

---

## 📱 Workflow Kirim Undangan

1. **Generate Link**
   - Buka: `https://your-domain.vercel.app/tools-web/url-generator.html`
   - Input nama tamu
   - Dapatkan link + template WA

2. **Kirim via WhatsApp**
   - Copy template yang sudah di-generate
   - Paste ke WhatsApp
   - Kirim ke tamu

3. **Monitor RSVP**
   - Buka: `https://your-domain.vercel.app/admin/admin.html`
   - Login
   - Lihat statistik & ucapan

---

## 📚 Dokumentasi Lengkap

- **[SECURITY.md](docs/SECURITY.md)** - Panduan keamanan ⭐
- **[DEPLOYMENT-GUIDE.md](docs/DEPLOYMENT-GUIDE.md)** - Cara deploy ⭐
- **[SETUP.md](docs/SETUP.md)** - Setup lengkap
- **[FEATURES.md](docs/FEATURES.md)** - Daftar fitur
- **[CUSTOMIZE.md](docs/CUSTOMIZE.md)** - Cara kustomisasi
- **[ADMIN-GUIDE.md](docs/ADMIN-GUIDE.md)** - Panduan admin
- **[URL-GENERATOR-GUIDE.md](docs/URL-GENERATOR-GUIDE.md)** - Panduan URL generator

---

## ❓ FAQ

### Q: Aman tidak Supabase key di code?
**A:** Aman! Anon key memang dirancang untuk public. Yang melindungi adalah Row Level Security (RLS) di Supabase.

### Q: Bagaimana cara ganti password admin?
**A:** Edit `admin/admin.js` line 10, commit, push. Vercel auto-deploy.

### Q: Bagaimana cara custom domain?
**A:** Beli domain, add di Vercel dashboard, update DNS. Lihat `docs/DEPLOYMENT-GUIDE.md`

### Q: Bagaimana cara update setelah deploy?
**A:** Edit code → commit → push. Vercel auto-deploy setiap push.

### Q: Bagaimana cara backup data?
**A:** Export CSV dari admin dashboard, atau export dari Supabase dashboard.

---

## 🆘 Troubleshooting

### Deploy Failed
- Check Vercel logs
- Check file structure
- Re-deploy: `vercel --prod --force`

### Admin Tidak Bisa Login
- Check password di `admin/admin.js`
- Clear browser cache
- Try incognito mode

### RSVP Tidak Tersimpan
- Check Supabase connection
- Check RLS policies
- Check browser console

**Lihat lengkap:** `docs/DEPLOYMENT-GUIDE.md`

---

## ✅ Checklist

### Sebelum Push:
- [ ] Admin password sudah diganti
- [ ] Test di local
- [ ] `git status` - pastikan `config.js` tidak ada

### Sebelum Deploy:
- [ ] Push ke GitHub berhasil
- [ ] Supabase RLS enabled
- [ ] Test semua fitur

### Setelah Deploy:
- [ ] Test undangan
- [ ] Test admin login
- [ ] Test URL generator
- [ ] Generate link test
- [ ] Kirim undangan test

---

## 🎉 Siap Deploy!

Semua sudah siap! Tinggal:
1. Ganti admin password
2. Push ke GitHub
3. Deploy ke Vercel
4. Share ke tamu

**Good luck! 💍✨**
