# 📱 Panduan URL Generator dengan Template WhatsApp

## ✨ Fitur Lengkap

### 1. **Generate Link Personal**
- Input nama tamu
- Auto-generate link dengan parameter `?to=NamaTamu`
- Link tersimpan otomatis di localStorage

### 2. **QR Code**
- QR Code otomatis dibuat untuk setiap link
- Bisa di-scan langsung dengan smartphone
- Resolusi tinggi untuk print

### 3. **Template WhatsApp** ⭐ BARU!
- **Auto-generate** template pesan WhatsApp lengkap
- Template sudah include:
  - Salam pembuka (Assalamualaikum)
  - Nama tamu personal
  - Detail acara (tanggal, waktu, lokasi)
  - Link undangan personal
  - Penutup formal
- **2 Tombol Aksi:**
  - 🔗 **Salin Pesan**: Copy template ke clipboard untuk dikirim manual
  - 📱 **Kirim via WhatsApp**: Langsung buka WhatsApp dengan pesan terisi

### 4. **Daftar Tamu**
- Semua tamu yang sudah di-generate tersimpan
- Status "✓ Terkirim" untuk tamu yang sudah dikirim via WA
- Aksi cepat per tamu:
  - Kirim via WhatsApp
  - Copy link
  - Hapus dari daftar

## 🎯 Cara Penggunaan

### Generate Link Baru:
1. Masukkan nama tamu (contoh: "Budi Santoso")
2. Klik **Generate Link**
3. Hasil muncul dengan:
   - Link undangan personal
   - QR Code
   - **Template WhatsApp siap kirim**

### Kirim Undangan via WhatsApp:
**Opsi 1: Kirim Langsung**
1. Setelah generate link, scroll ke bagian "Template Pesan WhatsApp"
2. Klik tombol **"Kirim via WhatsApp"**
3. WhatsApp akan terbuka dengan pesan sudah terisi
4. Pilih kontak tujuan dan kirim

**Opsi 2: Salin Manual**
1. Klik tombol **"Salin Pesan"**
2. Buka WhatsApp manual
3. Paste pesan ke chat tujuan
4. Kirim

### Kirim dari Daftar Tamu:
- Scroll ke bagian "Daftar Tamu"
- Klik icon WhatsApp (hijau) pada tamu yang ingin dikirim
- WhatsApp terbuka dengan template terisi

## 📝 Template Pesan

Template yang di-generate:

```
Assalamualaikum Warahmatullahi Wabarakatuh

Kepada Yth.
Bapak/Ibu/Saudara/i *[NAMA TAMU]*

Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami:

👰🤵 *Zahra & Andi*
📅 Minggu, 14 Juni 2026
⏰ Pukul 08.00 WIB s/d selesai
📍 The Garden Venue, Serang

Untuk informasi lengkap, silakan buka undangan digital kami:
🔗 [LINK PERSONAL]

Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.

Atas perhatian dan doa restunya, kami ucapkan terima kasih.

Wassalamualaikum Warahmatullahi Wabarakatuh

_Zahra & Andi_
```

## 🎨 Fitur UI/UX

- ✅ Responsive design (mobile & desktop)
- ✅ Animasi smooth saat generate
- ✅ Feedback visual (tombol berubah saat copy)
- ✅ Auto-detect mobile/desktop untuk WhatsApp link
- ✅ Textarea readonly untuk template (tidak bisa diedit)
- ✅ Status "Terkirim" otomatis tersimpan
- ✅ Enter key support untuk generate

## 🔧 Teknologi

- **QR Code**: qrcodejs library
- **Storage**: localStorage untuk simpan daftar tamu
- **WhatsApp API**: 
  - Mobile: `wa.me/?text=...`
  - Desktop: `web.whatsapp.com/send?text=...`
- **Font Awesome**: Icons untuk UI

## 💡 Tips

1. **Kirim Massal**: Generate semua link dulu, lalu kirim satu per satu dari daftar tamu
2. **Tracking**: Cek status "✓ Terkirim" untuk tahu siapa yang sudah dikirim
3. **Edit Template**: Jika ingin ubah template, edit konstanta `WA_TEMPLATE` di script
4. **Backup**: Export daftar tamu dari localStorage jika perlu

## 🚀 Update Terbaru

**v2.0 - WhatsApp Integration**
- ✅ Auto-generate template WhatsApp
- ✅ Tombol salin & kirim langsung
- ✅ Template formal & lengkap
- ✅ Tracking status terkirim
- ✅ Support mobile & desktop WhatsApp

---

**File**: `url-generator.html`  
**Akses**: Buka dari link "Generator Link" di footer undangan utama
