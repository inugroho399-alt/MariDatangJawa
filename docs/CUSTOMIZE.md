# 🎨 Panduan Kustomisasi

Panduan lengkap untuk mengubah undangan sesuai kebutuhan Anda.

---

## 📝 Informasi Dasar

### 1. Nama Mempelai

**File**: `index.html`

Cari dan ganti:

```html
<!-- Cover -->
<h1 class="cover__names">Zahra &amp; Andi</h1>

<!-- Couple Section -->
<h3 class="couple-card__name">Zahra</h3>
<p class="couple-card__full">Zahra Amelia Putri, S.Kom</p>

<h3 class="couple-card__name">Andi</h3>
<p class="couple-card__full">Andi Pratama Putra, S.T</p>
```

### 2. Nama Orang Tua

**File**: `index.html`

```html
<p class="couple-card__parents">
  Putri pertama dari<br>
  Bapak H. Ahmad Fauzi<br>&amp; Ibu Hj. Siti Nurhaliza
</p>
```

### 3. Instagram Handle

**File**: `index.html`

```html
<a href="https://instagram.com/zahraamelia" class="couple-card__ig" target="_blank">
  <i class="fa-brands fa-instagram"></i>
  @zahraamelia
</a>
```

### 4. Tanggal & Waktu Acara

**File**: `index.html`

```html
<!-- Akad -->
<p class="event-card__detail">
  <i class="fa-solid fa-calendar-day"></i>
  Minggu, 14 Juni 2026
</p>
<p class="event-card__detail">
  <i class="fa-solid fa-clock"></i>
  08:00 — 10:00 WIB
</p>
```

**File**: `script.js` (untuk countdown)

```javascript
const wedding = new Date("2026-06-14T08:00:00+07:00").getTime();
```

**File**: `script.js` (untuk Google Calendar)

```javascript
start = "20260614T010000Z";  // Format: YYYYMMDDTHHMMSSZ
end = "20260614T030000Z";
```

### 5. Lokasi Acara

**File**: `index.html`

```html
<p class="event-card__detail">
  <i class="fa-solid fa-location-dot"></i>
  Masjid Agung Al-Bantani, Serang
</p>

<!-- Link Google Maps -->
<a href="https://maps.google.com/?q=Masjid+Agung+Al-Bantani+Serang">
```

---

## 🖼️ Gambar & Media

### 1. Foto Mempelai

**Lokasi**: `img/`

Upload foto dengan nama:
- `Zahrasendiri.png` - Foto mempelai wanita
- `Andisendiri.png` - Foto mempelai pria

**Rekomendasi**:
- Ukuran: 800x800px (1:1 ratio)
- Format: PNG atau JPG
- Ukuran file: < 500KB
- Background: Polos atau blur

### 2. Foto Pre-wedding

**Lokasi**: `img/`

Upload 4 foto dengan nama:
- `gambar1.png` - Foto cover & closing
- `gambar2.png` - Gallery foto 2
- `gambar3.png` - Gallery foto 3
- `gambar 4.png` - Gallery foto 4

**Rekomendasi**:
- Ukuran: 1200x900px (4:3 ratio)
- Format: JPG (untuk ukuran lebih kecil)
- Ukuran file: < 300KB per foto
- Compress dengan [TinyPNG](https://tinypng.com)

### 3. QR Code untuk Kado

**Lokasi**: `img/qris.png`

Generate QR code dari:
- Aplikasi bank (BCA, Mandiri, dll)
- Atau gunakan [QR Code Generator](https://www.qr-code-generator.com/)

### 4. Background Music

**Lokasi**: `audio/backsound.mp3`

**Rekomendasi lagu**:
- Akad - Payung Teduh
- Marry Your Daughter - Brian McKnight
- A Thousand Years - Christina Perri
- Perfect - Ed Sheeran

**Format**:
- Format: MP3
- Bitrate: 128kbps (balance antara kualitas & ukuran)
- Durasi: 3-5 menit (loop otomatis)
- Ukuran: < 5MB

**Cara convert**:
```bash
# Menggunakan ffmpeg
ffmpeg -i input.mp3 -b:a 128k -ar 44100 backsound.mp3
```

---

## 🎨 Warna & Theme

### 1. Ganti Warna Utama

**File**: `style.css`

Cari bagian `:root` di awal file:

```css
:root {
  /* Warna Hijau Sage */
  --sage: #5D6D4E;
  --sage-light: #849674;
  --sage-dark: #3F4A35;
  
  /* Warna Gold */
  --gold: #B59449;
  --gold-light: #D4C18D;
  --gold-dark: #8C7339;
  
  /* Warna Dusty Rose */
  --dusty-rose: #A68481;
  --dusty-rose-light: #D9C5C3;
  
  /* Background */
  --ivory: #FDFBF7;
  --ivory-dark: #F5F0E6;
  
  /* Text */
  --dark: #2D2A26;
  --text: #3D3935;
  --text-light: #7D7872;
}
```

### 2. Theme Preset

#### Theme 1: Elegant Purple

```css
:root {
  --sage: #6B5B95;        /* Purple */
  --sage-light: #9B8FC4;
  --sage-dark: #4A3F6B;
  
  --gold: #C9A961;        /* Champagne Gold */
  --gold-light: #E5D4A6;
  --gold-dark: #A68A4D;
}
```

#### Theme 2: Romantic Pink

```css
:root {
  --sage: #C48B9F;        /* Dusty Pink */
  --sage-light: #E5B8C8;
  --sage-dark: #A06B7F;
  
  --gold: #D4AF37;        /* Classic Gold */
  --gold-light: #F0D98C;
  --gold-dark: #B8942E;
}
```

#### Theme 3: Modern Navy

```css
:root {
  --sage: #2C3E50;        /* Navy Blue */
  --sage-light: #5D7A8F;
  --sage-dark: #1A252F;
  
  --gold: #E8B86D;        /* Warm Gold */
  --gold-light: #F5D9A1;
  --gold-dark: #C99A4E;
}
```

### 3. Ganti Font

**File**: `style.css`

Cari bagian `@import` di awal file:

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lora:wght@400;500;600&family=Great+Vibes&display=swap');
```

**Font Alternatif**:

```css
/* Elegant Classic */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Crimson+Text:wght@400;600&family=Allura&display=swap');

/* Modern Minimalist */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Open+Sans:wght@400;600&family=Dancing+Script&display=swap');

/* Traditional Formal */
@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Merriweather:wght@400;700&family=Parisienne&display=swap');
```

Lalu update di CSS:

```css
body {
  font-family: 'Lora', serif; /* Ganti dengan font pilihan */
}

.cover__names {
  font-family: 'Great Vibes', cursive; /* Font script untuk nama */
}

h1, h2, h3 {
  font-family: 'Playfair Display', serif; /* Font heading */
}
```

---

## 💳 Informasi Kado Digital

### 1. Nomor Rekening

**File**: `index.html`

```html
<!-- BCA -->
<h3 class="gift-card__title">Bank BCA</h3>
<p class="gift-card__name">a/n Zahra Amelia Putri</p>
<div class="gift-card__number">1234567890</div>

<!-- Update juga di script onclick -->
<button class="btn-copy" onclick="copyText('1234567890', this)">
```

### 2. Alamat Pengiriman Kado

**File**: `index.html`

```html
<p class="gift-card__addr">
  Jl. Raya Serang No. 123, RT 01/RW 02,<br>
  Kel. Cipocok Jaya, Kec. Serang,<br>
  Kota Serang, Banten 42121<br>
  (a/n Zahra Amelia)
</p>
```

---

## 📖 Love Story Timeline

**File**: `index.html`

Cari section `story-section`:

```html
<div class="timeline__item reveal">
  <div class="timeline__year">2020</div>
  <div class="timeline__title">Pertama Bertemu <i class="fa-solid fa-star"></i></div>
  <p class="timeline__desc">
    Takdir mempertemukan kami di sebuah acara kampus...
  </p>
</div>
```

**Icon Options**:
- `fa-star` - Bintang
- `fa-heart` - Hati
- `fa-ring` - Cincin
- `fa-dove` - Burung merpati
- `fa-spa` - Daun
- `fa-coffee` - Kopi
- `fa-book` - Buku
- `fa-music` - Musik

Lihat semua icon di [Font Awesome](https://fontawesome.com/icons)

---

## 🎵 Kontrol Musik

### 1. Autoplay Setting

**File**: `script.js`

```javascript
// Musik otomatis play saat buka undangan
bgMusic.play().then(() => {
  musicPlaying = true;
  // ...
}).catch(() => {
  // Jika browser block autoplay
  musicPlaying = false;
});
```

### 2. Volume Control

**File**: `script.js`

Tambahkan setelah `const bgMusic = ...`:

```javascript
bgMusic.volume = 0.5; // 0.0 - 1.0 (50% volume)
```

### 3. Disable Musik

Jika tidak mau pakai musik, hapus atau comment:

**File**: `index.html`

```html
<!-- Comment atau hapus bagian ini -->
<!--
<audio id="bgMusic" loop preload="auto">
  <source src="audio/backsound.mp3" type="audio/mpeg">
</audio>
-->
```

---

## 🌸 Animasi & Efek

### 1. Disable Floating Petals

**File**: `script.js`

Comment fungsi `startPetals()`:

```javascript
openBtn.addEventListener("click", () => {
  // ...
  // startPetals(); // Comment ini
  // ...
});
```

### 2. Ubah Jenis Petal

**File**: `script.js`

```javascript
const petalTypes = ['🌸', '🌺', '🍃', '✿', '❀'];

// Ganti dengan emoji lain:
const petalTypes = ['❤️', '💕', '💖', '💗', '💝']; // Hearts
const petalTypes = ['⭐', '✨', '💫', '🌟']; // Stars
const petalTypes = ['🦋', '🌼', '🌻', '🌷']; // Flowers & Butterfly
```

### 3. Kecepatan Animasi

**File**: `style.css`

```css
.reveal {
  transition: all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
  /* Ubah 1.2s ke nilai lain:
     0.8s = lebih cepat
     1.5s = lebih lambat
  */
}
```

---

## 📱 Responsiveness

### 1. Breakpoint Mobile

**File**: `style.css`

```css
@media (max-width: 768px) {
  /* Styling untuk tablet & mobile */
}

@media (max-width: 480px) {
  /* Styling khusus mobile kecil */
}
```

### 2. Font Size Mobile

```css
@media (max-width: 768px) {
  .cover__names {
    font-size: 2.5rem; /* Lebih kecil di mobile */
  }
  
  .section-title h2 {
    font-size: 1.8rem;
  }
}
```

---

## 🔧 Advanced Customization

### 1. Tambah Section Baru

Copy struktur section yang ada:

```html
<section class="new-section" id="newsection">
  <div class="section-title reveal">
    <span>Subtitle</span>
    <h2>Section Title</h2>
  </div>
  <span class="ornament reveal"><i class="fa-solid fa-heart"></i></span>
  
  <div class="container reveal">
    <!-- Content here -->
  </div>
</section>
```

Tambahkan CSS:

```css
.new-section {
  background: var(--ivory);
  padding: 5rem 1.5rem;
}
```

### 2. Ubah Urutan Section

Di `index.html`, pindahkan `<section>` sesuai urutan yang diinginkan.

Jangan lupa update array di `script.js`:

```javascript
const sections = ['quote','couple','event','newsection','gallery','story','rsvp','gift','closing'];
```

### 3. Hapus Section

1. Hapus `<section>` di `index.html`
2. Hapus dari array `sections` di `script.js`
3. Hapus CSS terkait di `style.css` (opsional)

---

## 💡 Tips & Tricks

### 1. Optimize Loading Speed

- Compress semua gambar dengan [TinyPNG](https://tinypng.com)
- Gunakan format WebP untuk gambar (lebih kecil)
- Lazy load images (sudah ada di gallery)

### 2. Test di Berbagai Device

- Chrome DevTools (F12) → Device Toolbar
- [BrowserStack](https://www.browserstack.com) untuk test real device
- Minta teman test di HP mereka

### 3. Backup Sebelum Edit

```bash
# Buat branch baru sebelum edit besar
git checkout -b custom-theme
git add .
git commit -m "Backup before customization"
```

### 4. Preview Changes

Gunakan Live Server di VS Code untuk preview real-time saat edit.

---

## 📚 Resources

- **Icons**: [Font Awesome](https://fontawesome.com/icons)
- **Fonts**: [Google Fonts](https://fonts.google.com)
- **Colors**: [Coolors](https://coolors.co)
- **Images**: [Unsplash](https://unsplash.com)
- **Compress**: [TinyPNG](https://tinypng.com)

---

**Butuh bantuan?** Baca `README.md` atau `DEPLOY.md` untuk panduan lengkap!
