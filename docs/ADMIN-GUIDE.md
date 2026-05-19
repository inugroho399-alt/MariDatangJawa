# 🔐 Admin Dashboard Guide

Panduan lengkap menggunakan Admin Dashboard untuk mengelola undangan pernikahan.

---

## 🚀 Akses Admin Dashboard

### URL
```
https://your-domain.vercel.app/admin.html
```

### Login
- **Default Password**: `admin123`
- **Ganti Password**: Edit di file `admin.js` baris 11

```javascript
const ADMIN_PASSWORD = "password-baru-anda";
```

---

## 📊 Fitur Admin Dashboard

### 1. **Overview / Dashboard**

Halaman utama yang menampilkan:

#### Statistik Cards
- **Total RSVP** - Jumlah total ucapan yang masuk
- **Akan Hadir** - Jumlah tamu yang konfirmasi hadir (+ total tamu)
- **Berhalangan** - Jumlah yang tidak bisa hadir
- **Masih Ragu** - Jumlah yang belum pasti

#### Chart Statistik
- Pie chart visual untuk melihat perbandingan kehadiran
- Warna:
  - 🟢 Hijau = Hadir
  - 🔴 Merah = Tidak
  - 🟡 Kuning = Ragu

#### Ucapan Terbaru
- Menampilkan 5 ucapan terbaru
- Quick preview tanpa perlu ke halaman Ucapan

---

### 2. **Ucapan & RSVP**

Halaman untuk mengelola semua ucapan dan konfirmasi.

#### Fitur:
- **Search** - Cari berdasarkan nama atau isi ucapan
- **Filter** - Filter by status (Hadir/Tidak/Ragu)
- **Table View** - Lihat semua data dalam tabel

#### Kolom Table:
- Nama tamu
- Status kehadiran (badge berwarna)
- Jumlah tamu
- Ucapan (preview singkat)
- Waktu (relative time)
- Aksi (Edit/Delete)

#### Actions:

**✏️ Edit Ucapan**
1. Klik icon pensil (biru)
2. Modal akan muncul dengan form
3. Edit data yang diperlukan:
   - Nama
   - Status kehadiran
   - Jumlah tamu
   - Ucapan
4. Klik "Simpan"

**🗑️ Delete Ucapan**
1. Klik icon trash (merah)
2. Konfirmasi delete
3. Data akan terhapus permanent

**Use Cases:**
- Hapus ucapan spam
- Hapus ucapan tidak pantas
- Edit typo di nama
- Moderasi konten

---

### 3. **Daftar Tamu**

Halaman khusus untuk melihat tamu yang **konfirmasi hadir**.

#### Informasi:
- Total RSVP yang hadir
- Total jumlah tamu (termasuk +1, +2, dll)
- Daftar nama lengkap
- Waktu konfirmasi

#### Kegunaan:
- Print list untuk check-in di acara
- Estimasi jumlah kursi/makanan
- Koordinasi dengan vendor

---

### 4. **Export Data**

Download semua data RSVP dalam format CSV.

#### Format CSV:
```
No, Nama, Status, Jumlah Tamu, Ucapan, Waktu
1, Budi Santoso, Hadir, 2, "Selamat...", 14/05/2026 18:30
2, Siti Nurhaliza, Tidak, 1, "Maaf...", 14/05/2026 19:15
```

#### Kegunaan:
- Backup data
- Analisis di Excel/Google Sheets
- Share dengan tim wedding organizer
- Arsip untuk kenang-kenangan

#### Cara Export:
1. Klik "Export to CSV"
2. File akan otomatis download
3. Nama file: `rsvp-zahra-andi-YYYY-MM-DD.csv`

---

## 🔒 Keamanan

### Password Protection
- Dashboard dilindungi password
- Session disimpan di localStorage
- Logout akan clear session

### Ganti Password

**File**: `admin.js`

```javascript
// Baris 11
const ADMIN_PASSWORD = "password-baru-anda";
```

**Tips Password Kuat:**
- Minimal 12 karakter
- Kombinasi huruf besar, kecil, angka, simbol
- Jangan gunakan info personal
- Contoh: `Z@hr@&And1#2026!`

### Supabase Security

**Row Level Security (RLS)**

Untuk keamanan maksimal, tambahkan policy delete di Supabase:

```sql
-- Policy untuk delete (hanya dari admin dashboard)
CREATE POLICY "Enable delete for authenticated users" ON rsvps
  FOR DELETE USING (auth.role() = 'authenticated');
```

**Note**: Dengan anon key, semua orang bisa delete. Untuk production, gunakan service_role key di backend.

---

## 📱 Mobile Responsive

Dashboard responsive untuk semua device:
- Desktop (> 768px) - Sidebar + content
- Tablet (768px) - Sidebar collapsible
- Mobile (< 768px) - Full width, hamburger menu

---

## 🎨 Customization

### Ganti Warna Theme

**File**: `admin.html` (CSS section)

```css
:root {
  --primary: #5D6D4E;        /* Warna utama */
  --gold: #B59449;           /* Aksen gold */
  --danger: #dc3545;         /* Merah (delete) */
  --success: #28a745;        /* Hijau (hadir) */
  --warning: #ffc107;        /* Kuning (ragu) */
}
```

### Ganti Nama/Info

**File**: `admin.html`

```html
<!-- Sidebar Header -->
<div class="sidebar-header">
  <h2><i class="fa-solid fa-heart"></i> Wedding Admin</h2>
  <p>Zahra & Andi</p> <!-- Ganti nama disini -->
</div>
```

---

## 🐛 Troubleshooting

### Problem: Tidak bisa login

**Solusi:**
1. Cek password di `admin.js`
2. Clear localStorage: `localStorage.clear()`
3. Refresh browser (Ctrl + F5)

### Problem: Data tidak muncul

**Solusi:**
1. Cek Supabase URL & key di `admin.js`
2. Cek RLS policies di Supabase
3. Buka Console (F12) untuk lihat error

### Problem: Tidak bisa delete

**Solusi:**
1. Cek RLS policy di Supabase
2. Pastikan policy "Enable delete" sudah dibuat
3. Atau gunakan service_role key (backend only!)

### Problem: Export CSV error

**Solusi:**
1. Pastikan ada data di database
2. Cek browser console untuk error
3. Coba browser lain (Chrome recommended)

---

## 📊 Best Practices

### 1. **Regular Backup**
- Export CSV setiap minggu
- Simpan di Google Drive/Dropbox
- Backup sebelum delete data

### 2. **Moderasi Ucapan**
- Cek ucapan baru setiap hari
- Hapus spam/tidak pantas segera
- Edit typo untuk tampilan lebih baik

### 3. **Monitor Statistik**
- Pantau jumlah RSVP
- Follow up tamu yang belum konfirmasi
- Update vendor dengan jumlah tamu terbaru

### 4. **Security**
- Jangan share password
- Logout setelah selesai
- Ganti password secara berkala

---

## 🔮 Future Features (Coming Soon)

- [ ] Bulk delete
- [ ] Bulk edit
- [ ] Advanced filters (by date, by guests count)
- [ ] Email notification untuk ucapan baru
- [ ] WhatsApp integration
- [ ] Print-friendly guest list
- [ ] QR code check-in system
- [ ] Real-time updates (auto refresh)
- [ ] Multi-user admin (role-based)
- [ ] Activity logs

---

## 📞 Support

Jika ada masalah:
1. Cek dokumentasi ini
2. Cek console browser (F12)
3. Cek Supabase dashboard
4. Contact developer

---

## 🎉 Tips & Tricks

### Shortcut Keyboard
- `Ctrl + F` - Search di table
- `Esc` - Close modal
- `F5` - Refresh data

### Quick Actions
- Double click row untuk edit (coming soon)
- Shift + Click untuk multi-select (coming soon)

### Performance
- Dashboard load semua data sekaligus
- Untuk 1000+ RSVP, consider pagination
- Export CSV untuk analisis data besar

---

**Happy Managing! 🎊**

Semoga acara pernikahan Zahra & Andi lancar dan sukses! 💕
