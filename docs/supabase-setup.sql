-- ============================================
-- SUPABASE DATABASE SETUP
-- Undangan Pernikahan Digital - MariDatang
-- ============================================

-- 1. Buat tabel untuk menyimpan RSVP & Ucapan
CREATE TABLE IF NOT EXISTS rsvps (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  attend TEXT NOT NULL CHECK (attend IN ('hadir', 'tidak', 'ragu')),
  guests INTEGER DEFAULT 1 CHECK (guests > 0 AND guests <= 10),
  msg TEXT NOT NULL,
  time TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Buat tabel untuk tracking pembukaan undangan (opsional)
CREATE TABLE IF NOT EXISTS guest_tracking (
  id BIGSERIAL PRIMARY KEY,
  guest_name TEXT NOT NULL,
  opened_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address TEXT,
  user_agent TEXT,
  UNIQUE(guest_name)
);

-- 3. Enable Row Level Security untuk keamanan
ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE guest_tracking ENABLE ROW LEVEL SECURITY;

-- 4. Policy untuk tabel rsvps
-- Semua orang bisa membaca ucapan
CREATE POLICY "Enable read access for all users" ON rsvps
  FOR SELECT USING (true);

-- Semua orang bisa mengirim ucapan
CREATE POLICY "Enable insert access for all users" ON rsvps
  FOR INSERT WITH CHECK (true);

-- 5. Policy untuk tabel guest_tracking
-- Semua orang bisa insert tracking
CREATE POLICY "Enable insert tracking for all users" ON guest_tracking
  FOR INSERT WITH CHECK (true);

-- Admin bisa baca semua tracking
CREATE POLICY "Enable read tracking for authenticated users" ON guest_tracking
  FOR SELECT USING (auth.role() = 'authenticated');

-- 6. Buat index untuk performa query
CREATE INDEX IF NOT EXISTS idx_rsvps_time ON rsvps(time DESC);
CREATE INDEX IF NOT EXISTS idx_rsvps_attend ON rsvps(attend);
CREATE INDEX IF NOT EXISTS idx_guest_tracking_name ON guest_tracking(guest_name);

-- 7. Buat view untuk statistik (opsional)
CREATE OR REPLACE VIEW rsvp_stats AS
SELECT 
  COUNT(*) as total_rsvp,
  COUNT(*) FILTER (WHERE attend = 'hadir') as total_hadir,
  COUNT(*) FILTER (WHERE attend = 'tidak') as total_tidak,
  COUNT(*) FILTER (WHERE attend = 'ragu') as total_ragu,
  SUM(guests) FILTER (WHERE attend = 'hadir') as total_tamu_hadir
FROM rsvps;

-- 8. Grant akses ke view
GRANT SELECT ON rsvp_stats TO anon, authenticated;

-- ============================================
-- QUERY BERGUNA
-- ============================================

-- Lihat semua ucapan terbaru
-- SELECT * FROM rsvps ORDER BY time DESC LIMIT 20;

-- Lihat statistik RSVP
-- SELECT * FROM rsvp_stats;

-- Lihat siapa saja yang sudah buka undangan
-- SELECT * FROM guest_tracking ORDER BY opened_at DESC;

-- Hapus semua data (untuk testing)
-- TRUNCATE rsvps, guest_tracking RESTART IDENTITY;

-- ============================================
-- SELESAI!
-- ============================================
-- Setelah menjalankan script ini:
-- 1. Copy SUPABASE_URL dari Settings > API
-- 2. Copy SUPABASE_ANON_KEY dari Settings > API
-- 3. Update di script.js
