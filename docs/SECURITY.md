# 🔐 Security Guide - MariDatang

## 📋 Overview

Panduan keamanan untuk setup dan deployment undangan pernikahan.

---

## 🔑 Supabase Credentials

### Anon Key vs Service Key

**Anon Key (Public):**
- ✅ **AMAN** untuk di-expose di frontend
- ✅ Dirancang untuk akses public
- ✅ Dilindungi oleh Row Level Security (RLS)
- ✅ Semua website Supabase expose anon key

**Service Key (Secret):**
- ❌ **JANGAN PERNAH** expose di frontend
- ❌ Jangan commit ke Git
- ❌ Hanya untuk backend/server-side

### Setup Credentials

Ada 2 cara setup credentials:

#### **Cara 1: Config File (Development Lokal)**

1. Copy file example:
```bash
cp assets/config.example.js assets/config.js
```

2. Edit `assets/config.js`:
```javascript
const SUPABASE_CONFIG = {
  url: "https://your-project.supabase.co",
  anonKey: "your-anon-key-here"
};
```

3. File `config.js` sudah ada di `.gitignore` - **TIDAK akan di-commit**

#### **Cara 2: Fallback Default (Production)**

Jika `config.js` tidak ada, akan pakai default yang ada di code:
```javascript
const SUPABASE_URL = window.SUPABASE_CONFIG?.url || "default-url";
const SUPABASE_ANON_KEY = window.SUPABASE_CONFIG?.anonKey || "default-key";
```

---

## 🚀 Deployment ke Vercel

### Setup Environment Variables (Opsional)

Meskipun anon key aman di-expose, Anda bisa setup env vars di Vercel:

1. **Buka Vercel Dashboard** → Project Settings → Environment Variables

2. **Tambahkan variables:**
```
SUPABASE_URL = https://your-project.supabase.co
SUPABASE_ANON_KEY = your-anon-key-here
```

3. **Buat file `vercel.json`** (sudah ada):
```json
{
  "buildCommand": "echo 'No build needed'",
  "outputDirectory": ".",
  "framework": null
}
```

**Note:** Untuk static site seperti ini, env vars tidak otomatis inject ke frontend. Jadi cara terbaik adalah:
- Development: Pakai `config.js` (tidak di-commit)
- Production: Pakai default fallback di code

---

## 🔒 Admin Password

### Default Password
```
admin123
```

### ⚠️ WAJIB GANTI SEBELUM DEPLOY!

Edit `admin/admin.js`:
```javascript
const ADMIN_PASSWORD = "your-secure-password-here";
```

### Tips Password Aman:
- ✅ Minimal 12 karakter
- ✅ Kombinasi huruf besar, kecil, angka, simbol
- ✅ Jangan pakai kata umum
- ✅ Jangan pakai tanggal lahir
- ✅ Gunakan password manager

**Contoh password kuat:**
```
W3dd!ng2026@ZA
M@r1D4t4ng#2026
```

---

## 🛡️ Row Level Security (RLS)

### Apa itu RLS?

RLS adalah fitur Supabase yang melindungi data di level database. Meskipun anon key public, data tetap aman karena RLS.

### Setup RLS

File `docs/supabase-setup.sql` sudah include RLS policies:

```sql
-- Enable RLS
ALTER TABLE wedding_rsvp ENABLE ROW LEVEL SECURITY;

-- Policy: Semua orang bisa read
CREATE POLICY "Enable read access for all users"
ON wedding_rsvp FOR SELECT
USING (true);

-- Policy: Semua orang bisa insert
CREATE POLICY "Enable insert access for all users"
ON wedding_rsvp FOR INSERT
WITH CHECK (true);

-- Policy: Hanya authenticated users bisa update/delete
CREATE POLICY "Enable update for authenticated users only"
ON wedding_rsvp FOR UPDATE
USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users only"
ON wedding_rsvp FOR DELETE
USING (auth.role() = 'authenticated');
```

### Verifikasi RLS

1. Buka Supabase Dashboard
2. Table Editor → `wedding_rsvp`
3. Klik "RLS" tab
4. Pastikan RLS **ENABLED**
5. Check policies sudah ada

---

## 🚫 Apa yang TIDAK Boleh di-Commit

File yang ada di `.gitignore`:

```gitignore
# Credentials
assets/config.js
admin/config.js

# Environment
.env
.env.local
.env.production

# Dependencies
node_modules/

# IDE
.vscode/
.idea/
```

### Cek Sebelum Commit:

```bash
# Cek file yang akan di-commit
git status

# Pastikan config.js TIDAK ada di list
# Jika ada, tambahkan ke .gitignore
```

---

## 🔍 Audit Checklist

Sebelum deploy, pastikan:

- [ ] Admin password sudah diganti dari default
- [ ] File `config.js` ada di `.gitignore`
- [ ] RLS enabled di Supabase
- [ ] Policies sudah di-setup
- [ ] Test CRUD operations
- [ ] Test admin login
- [ ] Test RSVP form
- [ ] Check browser console untuk errors

---

## 🌐 URL Access Control

### Public URLs (Boleh dibagikan):
```
https://your-domain.vercel.app/
https://your-domain.vercel.app/?to=NamaTamu
```

### Admin URLs (Jangan dibagikan public):
```
https://your-domain.vercel.app/admin/admin.html
https://your-domain.vercel.app/tools/url-generator.html
```

### Tips:
- ✅ Simpan admin URL di password manager
- ✅ Jangan share di social media
- ✅ Hanya bagikan ke tim yang perlu akses
- ✅ Gunakan password yang kuat

---

## 🚨 Jika Credentials Ter-expose

### Jika Anon Key Ter-commit:
**Tidak masalah!** Anon key memang dirancang untuk public. Yang penting RLS sudah di-setup.

### Jika Service Key Ter-commit:
1. **Segera rotate key** di Supabase Dashboard
2. Settings → API → Service Key → Regenerate
3. Update di semua tempat yang pakai
4. Remove dari Git history:
```bash
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch path/to/file" \
  --prune-empty --tag-name-filter cat -- --all
```

### Jika Admin Password Ter-commit:
1. Ganti password di `admin/admin.js`
2. Deploy ulang
3. Inform tim untuk pakai password baru

---

## 📊 Monitoring

### Supabase Dashboard

Monitor aktivitas di:
- **Database** → Table Editor → View data
- **Authentication** → Users (jika pakai auth)
- **Logs** → Check errors
- **API** → Monitor requests

### Vercel Analytics

- **Deployments** → Check deploy status
- **Analytics** → Monitor traffic
- **Logs** → Check runtime errors

---

## 🔐 Best Practices

### Development:
1. ✅ Pakai `config.js` untuk credentials
2. ✅ Jangan commit `config.js`
3. ✅ Test di local dulu sebelum deploy
4. ✅ Check console untuk errors

### Production:
1. ✅ Ganti admin password
2. ✅ Enable RLS di Supabase
3. ✅ Test semua fitur setelah deploy
4. ✅ Monitor logs regularly
5. ✅ Backup database periodic

### Git:
1. ✅ Review files sebelum commit
2. ✅ Jangan commit credentials
3. ✅ Use meaningful commit messages
4. ✅ Create branches untuk features baru

---

## 📞 Troubleshooting

### "Supabase connection error"
- Check URL dan anon key benar
- Check RLS policies
- Check browser console
- Test di `tools/test-supabase.html`

### "Admin login failed"
- Check password di `admin/admin.js`
- Clear browser cache
- Check browser console

### "RSVP not saving"
- Check Supabase connection
- Check RLS policies
- Check browser console
- Check network tab

---

## 📚 Resources

- [Supabase RLS Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Git Security Best Practices](https://docs.github.com/en/code-security)

---

## ✅ Summary

**Yang AMAN di-expose:**
- ✅ Supabase Anon Key
- ✅ Supabase URL
- ✅ Frontend code

**Yang HARUS DIRAHASIAKAN:**
- ❌ Supabase Service Key
- ❌ Admin password (ganti dari default!)
- ❌ Private credentials

**Yang HARUS DILAKUKAN:**
- ✅ Enable RLS di Supabase
- ✅ Ganti admin password
- ✅ Jangan commit `config.js`
- ✅ Test sebelum deploy
- ✅ Monitor logs

---

**Stay secure! 🔒**
