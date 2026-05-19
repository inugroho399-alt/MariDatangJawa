# 💍 MariDatang - Wedding Invitation Website

Undangan pernikahan digital untuk **Zahra & Andi** dengan fitur RSVP, ucapan, dan admin dashboard.

![Wedding Invitation](https://img.shields.io/badge/Wedding-Invitation-gold?style=for-the-badge)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge)

---

## 📁 Struktur Folder

```
MariDatang/
├── 📄 index.html              # Halaman undangan utama
├── 📄 vercel.json             # Konfigurasi Vercel
├── 📄 robots.txt              # SEO robots
├── 📄 package.json            # Dependencies
│
├── 📂 assets/                 # CSS & JavaScript
│   ├── style.css              # Styling undangan
│   └── script.js              # Logic undangan
│
├── 📂 img/                    # Gambar & foto
│   ├── gambar1.png            # Cover photo
│   ├── gambar2.png            # Gallery
│   ├── gambar3.png            # Gallery
│   ├── gambar 4.png           # Closing
│   ├── Zahrasendiri.png       # Bride photo
│   ├── Andisendiri.png        # Groom photo
│   └── qris.png               # QRIS payment
│
├── 📂 audio/                  # Background music
│   └── backsound.mp3          # Wedding music
│
├── 📂 admin/                  # Admin Dashboard
│   ├── admin.html             # Dashboard UI
│   └── admin.js               # Dashboard logic
│
├── 📂 tools-web/              # Utility tools
│   ├── url-generator.html     # Generate personal links
│   └── test-supabase.html     # Test Supabase connection
│
└── 📂 docs/                   # Documentation
    ├── README.md              # Main documentation
    ├── SETUP.md               # Setup guide
    ├── DEPLOY.md              # Deployment guide
    ├── FEATURES.md            # Features list
    ├── CUSTOMIZE.md           # Customization guide
    ├── ADMIN-GUIDE.md         # Admin guide
    ├── URL-GENERATOR-GUIDE.md # URL generator guide
    ├── DESIGN-UPDATE.md       # Design changelog
    ├── CHANGELOG.md           # Version history
    ├── PROJECT-SUMMARY.md     # Project summary
    └── supabase-setup.sql     # Database schema
```

---

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/RoyhanAB/MariDatang.git
cd MariDatang
```

### 2. Setup Supabase
1. Buat project di [Supabase](https://supabase.com)
2. Jalankan SQL di `docs/supabase-setup.sql`
3. Copy URL & Anon Key

### 3. Update Konfigurasi
Edit `assets/script.js` dan `admin/admin.js`:
```javascript
const SUPABASE_URL = 'your-supabase-url';
const SUPABASE_ANON_KEY = 'your-anon-key';
```

### 4. Deploy ke Vercel
```bash
vercel --prod
```

---

## 🌐 URL Akses Setelah Deploy

Setelah deploy ke Vercel, akses halaman dengan URL berikut:

### 🏠 **Undangan Utama**
```
https://your-domain.vercel.app/
https://your-domain.vercel.app/?to=NamaTamu
```

### 🎛️ **Admin Dashboard**
```
https://your-domain.vercel.app/admin/admin.html
```
- **Password default**: `admin123`
- Ubah password di `admin/admin.js` line 3

### 🔗 **URL Generator**
```
https://your-domain.vercel.app/tools-web/url-generator.html
```
- Generate link personal untuk setiap tamu
- Auto-generate template WhatsApp

### 🧪 **Test Supabase**
```
https://your-domain.vercel.app/tools-web/test-supabase.html
```
- Test koneksi database
- Debug issues

---

## ✨ Fitur Utama

### 📱 Undangan Digital
- ✅ Responsive design (mobile & desktop)
- ✅ Elegant animations & transitions
- ✅ Background music
- ✅ Countdown timer
- ✅ Photo gallery dengan lightbox
- ✅ Google Maps integration
- ✅ Add to Calendar
- ✅ Love story timeline

### 💌 RSVP & Ucapan
- ✅ Form konfirmasi kehadiran
- ✅ Jumlah tamu
- ✅ Ucapan & doa
- ✅ Real-time display
- ✅ Auto-save draft
- ✅ Spam protection
- ✅ Loading states

### 🎛️ Admin Dashboard
- ✅ Overview statistics
- ✅ Manage wishes (edit/delete)
- ✅ Guest list
- ✅ Export to CSV
- ✅ Charts & analytics
- ✅ Search & filter

### 🔗 URL Generator
- ✅ Generate personal links
- ✅ QR Code generation
- ✅ WhatsApp template
- ✅ Guest list management
- ✅ Copy to clipboard

---

## 🎨 Customization

### Ubah Data Mempelai
Edit `index.html`:
```html
<!-- Nama mempelai -->
<h2 class="couple-card__name">Zahra</h2>
<p class="couple-card__full">Zahra Aulia Rahman</p>

<!-- Tanggal pernikahan -->
const weddingDate = new Date('2026-06-14T08:00:00');
```

### Ubah Warna
Edit `assets/style.css`:
```css
:root {
  --sage: #5D6D4E;
  --gold: #B59449;
  --dusty-rose: #A68481;
  /* ... */
}
```

### Ubah Foto
Replace file di folder `img/`:
- `gambar1.png` - Cover
- `Zahrasendiri.png` - Foto bride
- `Andisendiri.png` - Foto groom
- `qris.png` - QRIS payment

Lihat [CUSTOMIZE.md](docs/CUSTOMIZE.md) untuk detail lengkap.

---

## 🔧 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Supabase (PostgreSQL)
- **Hosting**: Vercel
- **Libraries**:
  - Font Awesome (icons)
  - QRCode.js (QR generation)
  - Chart.js (admin charts)

---

## 📖 Documentation

- [📘 Setup Guide](docs/SETUP.md) - Panduan setup lengkap
- [🚀 Deploy Guide](docs/DEPLOY.md) - Cara deploy ke Vercel
- [✨ Features](docs/FEATURES.md) - Daftar fitur lengkap
- [🎨 Customize](docs/CUSTOMIZE.md) - Cara kustomisasi
- [🎛️ Admin Guide](docs/ADMIN-GUIDE.md) - Panduan admin dashboard
- [🔗 URL Generator](docs/URL-GENERATOR-GUIDE.md) - Panduan URL generator

---

## 🔐 Security

### Admin Password
Default password: `admin123`

**⚠️ PENTING**: Ubah password sebelum deploy!

Edit `admin/admin.js`:
```javascript
const ADMIN_PASSWORD = 'your-secure-password';
```

### Environment Variables
Jangan commit credentials ke Git!

File `.env.example` sudah disediakan sebagai template.

---

## 📱 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file

---

## 👨‍💻 Author

**Royhan AB**
- GitHub: [@RoyhanAB](https://github.com/RoyhanAB)
- Project: [MariDatang](https://github.com/RoyhanAB/MariDatang)

---

## 💝 Credits

- Design inspiration: Modern wedding invitations
- Fonts: Google Fonts (Playfair Display, Lora, Cormorant Garamond, Great Vibes)
- Icons: Font Awesome
- Backend: Supabase
- Hosting: Vercel

---

## 📞 Support

Jika ada pertanyaan atau issue:
1. Buka [Issues](https://github.com/RoyhanAB/MariDatang/issues)
2. Baca dokumentasi di folder `docs/`
3. Check FAQ di [SETUP.md](docs/SETUP.md)

---

## 🎉 Demo

**Live Demo**: [Coming Soon]

**Screenshots**:
- Cover page dengan animasi
- RSVP form & wishes display
- Admin dashboard
- URL generator

---

**Made with ❤️ for Zahra & Andi**

_Semoga pernikahan kalian diberkahi dan langgeng selamanya!_ 💍✨
