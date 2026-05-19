# 💍 MariDatang - Undangan Pernikahan Digital

Undangan pernikahan digital modern dengan fitur personalisasi dan tracking tamu.

## ✨ Fitur

- 🎨 **Design Premium** - Layout modern dengan animasi smooth
- 👤 **Personalisasi Nama** - Setiap tamu mendapat link personal
- 💬 **RSVP & Ucapan** - Tamu bisa konfirmasi kehadiran dan kirim ucapan
- 📊 **Real-time Display** - Ucapan tampil langsung tanpa refresh
- 🔗 **URL Generator** - Tool untuk generate link undangan per tamu
- 📱 **Responsive** - Tampil sempurna di semua device
- 🎵 **Background Music** - Musik latar dengan kontrol play/pause
- 📸 **Gallery Lightbox** - Galeri foto dengan preview fullscreen
- ⏰ **Countdown Timer** - Hitung mundur ke hari pernikahan
- 📅 **Add to Calendar** - Simpan jadwal ke Google Calendar
- 🎁 **Digital Gift** - Info rekening & QRIS untuk kado digital

## 🚀 Cara Deploy

### 1. Setup Supabase

1. Buat project baru di [Supabase](https://supabase.com)
2. Buat tabel `rsvps` dengan struktur:

```sql
CREATE TABLE rsvps (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  attend TEXT NOT NULL,
  guests INTEGER DEFAULT 1,
  msg TEXT NOT NULL,
  time TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

-- Policy untuk read (semua orang bisa baca)
CREATE POLICY "Enable read access for all users" ON rsvps
  FOR SELECT USING (true);

-- Policy untuk insert (semua orang bisa insert)
CREATE POLICY "Enable insert access for all users" ON rsvps
  FOR INSERT WITH CHECK (true);
```

3. Copy **URL** dan **anon key** dari Settings > API
4. Update di `script.js`:

```javascript
const SUPABASE_URL = "your-project-url";
const SUPABASE_ANON_KEY = "your-anon-key";
```

### 2. Deploy ke Vercel

1. Push project ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Deploy!

Atau gunakan Vercel CLI:

```bash
npm install -g vercel
vercel
```

## 📝 Personalisasi

### Ganti Informasi Mempelai

Edit di `index.html`:
- Nama mempelai
- Foto mempelai (folder `img/`)
- Info orang tua
- Instagram handle
- Tanggal & lokasi acara
- Love story timeline
- Info rekening & alamat

### Ganti Warna Theme

Edit di `style.css` bagian `:root`:

```css
:root {
  --sage: #5D6D4E;        /* Warna hijau sage */
  --gold: #B59449;        /* Warna gold */
  --ivory: #FDFBF7;       /* Background */
  /* ... */
}
```

### Ganti Background Music

Ganti file `audio/backsound.mp3` dengan lagu pilihan Anda.

## 🔗 Generate Link Personal

1. Buka `url-generator.html`
2. Masukkan nama tamu
3. Klik "Generate Link"
4. Copy link atau scan QR code
5. Kirim ke tamu via WhatsApp/Email

Format link:
```
https://domain.com/?to=Nama+Tamu
```

## 📱 Contoh Penggunaan

### Kirim via WhatsApp

```
Assalamualaikum Bapak/Ibu [Nama],

Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu untuk hadir di acara pernikahan kami:

👰🤵 Zahra & Andi
📅 Minggu, 14 Juni 2026
📍 The Garden Venue, Serang

Buka undangan digital:
https://domain.com/?to=Nama+Tamu

Atas kehadiran dan doa restunya, kami ucapkan terima kasih.

Wassalamualaikum Wr. Wb.
```

## 🛠️ Teknologi

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Supabase (PostgreSQL)
- **Hosting**: Vercel
- **Libraries**:
  - Font Awesome (icons)
  - Google Fonts (typography)
  - QRCode.js (QR generator)

## 📂 Struktur File

```
MariDatang/
├── index.html              # Halaman utama undangan
├── url-generator.html      # Tool generator link
├── script.js              # JavaScript utama
├── style.css              # Styling
├── img/                   # Folder gambar
│   ├── gambar1.png
│   ├── gambar2.png
│   ├── Zahrasendiri.png
│   ├── Andisendiri.png
│   └── qris.png
├── audio/
│   └── backsound.mp3      # Background music
└── README.md
```

## 🎯 Fitur Mendatang

- [ ] Admin dashboard untuk lihat statistik RSVP
- [ ] Export data tamu ke Excel
- [ ] Kirim reminder otomatis via WhatsApp
- [ ] Multiple language support
- [ ] Dark mode

## 📄 License

MIT License - Bebas digunakan untuk keperluan personal maupun komersial.

## 💝 Credits

Dibuat dengan ❤️ oleh **MariDatang Team**

---

**Selamat Menikah! 🎉**
