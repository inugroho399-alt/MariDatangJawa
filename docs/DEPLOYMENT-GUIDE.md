# 🚀 Deployment Guide - MariDatang

## 📋 Persiapan Sebelum Deploy

### 1. Setup Supabase

✅ **Sudah selesai** - Database sudah di-setup

### 2. Ganti Admin Password

Edit `admin/admin.js`:
```javascript
const ADMIN_PASSWORD = "your-secure-password-here"; // GANTI INI!
```

### 3. Setup Config File (Development)

```bash
# Copy example
cp assets/config.example.js assets/config.js

# Edit dengan credentials Anda
# File ini TIDAK akan di-commit (sudah di .gitignore)
```

---

## 📤 Push ke GitHub

### 1. Check Status

```bash
cd "C:\Users\LENOVO\Desktop\Projek Github gw\MariDatang"
git status
```

**Pastikan `assets/config.js` TIDAK muncul di list!**

### 2. Add & Commit

```bash
git add .
git commit -m "feat: reorganize project structure & improve security"
```

### 3. Push ke GitHub

```bash
git push origin main
```

Atau jika branch master:
```bash
git push origin master
```

---

## 🌐 Deploy ke Vercel

### Cara 1: Via Vercel Dashboard (Recommended)

1. **Login ke Vercel**
   - Buka [vercel.com](https://vercel.com)
   - Login dengan GitHub

2. **Import Project**
   - Click "Add New" → "Project"
   - Select repository: `RoyhanAB/MariDatang`
   - Click "Import"

3. **Configure Project**
   - **Framework Preset**: Other
   - **Root Directory**: `./`
   - **Build Command**: (kosongkan)
   - **Output Directory**: `./`
   - **Install Command**: (kosongkan)

4. **Deploy**
   - Click "Deploy"
   - Tunggu proses selesai (~1-2 menit)
   - Dapatkan URL: `https://mari-datang-xxx.vercel.app`

### Cara 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

---

## 🔗 URL Akses Setelah Deploy

Setelah deploy berhasil, Anda akan dapat URL seperti:
```
https://mari-datang-xxx.vercel.app
```

### Halaman yang Bisa Diakses:

#### 🏠 **Undangan Utama**
```
https://mari-datang-xxx.vercel.app/
https://mari-datang-xxx.vercel.app/?to=NamaTamu
```
- Halaman undangan untuk tamu
- Bisa dibagikan ke semua orang

#### 🎛️ **Admin Dashboard**
```
https://mari-datang-xxx.vercel.app/admin/admin.html
```
- Dashboard untuk manage RSVP & ucapan
- **Password**: Yang Anda set di `admin/admin.js`
- **JANGAN bagikan URL ini ke public!**

#### 🔗 **URL Generator**
```
https://mari-datang-xxx.vercel.app/tools-web/url-generator.html
```
- Generate link personal untuk setiap tamu
- Auto-generate template WhatsApp
- **JANGAN bagikan URL ini ke public!**

#### 🧪 **Test Supabase**
```
https://mari-datang-xxx.vercel.app/tools-web/test-supabase.html
```
- Test koneksi database
- Debug issues

---

## 🎯 Custom Domain (Opsional)

### Setup Custom Domain di Vercel

1. **Beli Domain** (contoh: `zahra-andi.com`)

2. **Add Domain di Vercel**
   - Project Settings → Domains
   - Add domain: `zahra-andi.com`
   - Add domain: `www.zahra-andi.com`

3. **Update DNS**
   - Ikuti instruksi dari Vercel
   - Tambahkan A record atau CNAME
   - Tunggu propagasi (~24 jam)

4. **URL Baru:**
```
https://zahra-andi.com/
https://zahra-andi.com/admin/admin.html
https://zahra-andi.com/tools-web/url-generator.html
```

---

## 📱 Cara Pakai Setelah Deploy

### 1. Generate Link untuk Tamu

1. Buka: `https://your-domain.vercel.app/tools-web/url-generator.html`
2. Input nama tamu: "Budi Santoso"
3. Click "Generate Link"
4. Dapatkan:
   - Link personal: `https://your-domain.vercel.app/?to=Budi%20Santoso`
   - QR Code
   - Template WhatsApp

### 2. Kirim Undangan via WhatsApp

**Cara Manual:**
1. Copy template WhatsApp dari URL generator
2. Buka WhatsApp
3. Paste ke chat tamu
4. Kirim

**Contoh Template:**
```
Assalamualaikum Warahmatullahi Wabarakatuh

Kepada Yth.
Bapak/Ibu/Saudara/i *Budi Santoso*

Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami:

👰🤵 *Zahra & Andi*
📅 Minggu, 14 Juni 2026
⏰ Pukul 08.00 WIB s/d selesai
📍 The Garden Venue, Serang

Untuk informasi lengkap, silakan buka undangan digital kami:
🔗 https://your-domain.vercel.app/?to=Budi%20Santoso

Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.

Atas perhatian dan doa restunya, kami ucapkan terima kasih.

Wassalamualaikum Warahmatullahi Wabarakatuh

_Zahra & Andi_
```

### 3. Monitor RSVP di Admin

1. Buka: `https://your-domain.vercel.app/admin/admin.html`
2. Login dengan password
3. Lihat:
   - Total RSVP
   - Jumlah yang hadir/tidak/ragu
   - Daftar ucapan
   - Export data

---

## 🔄 Update Setelah Deploy

### Jika Ada Perubahan Code:

```bash
# Edit files
# ...

# Commit & push
git add .
git commit -m "update: description"
git push origin main

# Vercel akan auto-deploy!
```

Vercel otomatis deploy setiap kali ada push ke GitHub.

### Jika Ganti Admin Password:

1. Edit `admin/admin.js`
2. Commit & push
3. Tunggu auto-deploy
4. Password baru aktif

---

## 🐛 Troubleshooting

### Deploy Failed

**Cek:**
- Vercel logs di dashboard
- File structure benar
- `vercel.json` ada
- No syntax errors

**Fix:**
```bash
# Re-deploy
vercel --prod --force
```

### Admin Tidak Bisa Login

**Cek:**
- Password di `admin/admin.js` benar
- Clear browser cache
- Try incognito mode

### RSVP Tidak Tersimpan

**Cek:**
- Supabase connection
- RLS policies enabled
- Browser console errors
- Network tab di DevTools

### URL Generator Tidak Muncul Template WA

**Cek:**
- Browser console errors
- File `tools-web/url-generator.html` ada
- JavaScript tidak error

---

## 📊 Monitoring

### Vercel Dashboard

Monitor di:
- **Deployments**: Status deploy
- **Analytics**: Traffic & visitors
- **Logs**: Runtime errors
- **Domains**: Domain status

### Supabase Dashboard

Monitor di:
- **Table Editor**: View data
- **Logs**: Database queries
- **API**: Request stats

---

## 🔐 Security Checklist

Sebelum share ke public:

- [ ] Admin password sudah diganti
- [ ] `config.js` tidak di-commit
- [ ] RLS enabled di Supabase
- [ ] Test semua fitur
- [ ] Admin URL tidak dibagikan public
- [ ] URL generator tidak dibagikan public

---

## 📞 Support

Jika ada masalah:

1. Check [SECURITY.md](SECURITY.md)
2. Check [SETUP.md](SETUP.md)
3. Check Vercel logs
4. Check Supabase logs
5. Open issue di GitHub

---

## ✅ Deployment Checklist

### Pre-Deploy:
- [ ] Supabase setup selesai
- [ ] Admin password diganti
- [ ] Test di local
- [ ] `config.js` di .gitignore
- [ ] Commit & push ke GitHub

### Deploy:
- [ ] Import project ke Vercel
- [ ] Configure settings
- [ ] Deploy
- [ ] Dapatkan URL

### Post-Deploy:
- [ ] Test undangan utama
- [ ] Test admin login
- [ ] Test URL generator
- [ ] Test RSVP form
- [ ] Test database connection
- [ ] Generate link untuk tamu
- [ ] Kirim test undangan

### Production:
- [ ] Setup custom domain (opsional)
- [ ] Share link ke tamu
- [ ] Monitor RSVP
- [ ] Export data periodic

---

**Happy deploying! 🚀**
