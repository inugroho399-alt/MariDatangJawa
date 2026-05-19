// ============================================
// ADMIN DASHBOARD - ZAHRA & ANDI
// ============================================

// Supabase Configuration
// Config akan diload dari config.js (local) atau environment variables (Vercel)
const SUPABASE_URL = window.SUPABASE_CONFIG?.url || "https://nvepxmtqmrvlgvtcyzaf.supabase.co";
const SUPABASE_ANON_KEY = window.SUPABASE_CONFIG?.anonKey || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52ZXB4bXRxbXJ2bGd2dGN5emFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3NDc0MDUsImV4cCI6MjA5NDMyMzQwNX0.PQSxMBOBs6LT2--SIe4OD3OuX28f9dh60eKYLeaBhS0";

// Admin Password (GANTI INI!)
const ADMIN_PASSWORD = "apacoba";

let supabaseClient;
let allWishes = [];
let chart = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Check if already logged in
  if (localStorage.getItem('adminLoggedIn') === 'true') {
    showDashboard();
  }
  
  // Login form
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  
  // Sidebar navigation
  document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.currentTarget.dataset.page;
      navigateTo(page);
    });
  });
  
  // Search & Filter
  document.getElementById('searchWish')?.addEventListener('input', filterWishes);
  document.getElementById('filterAttend')?.addEventListener('change', filterWishes);
});

// ============================================
// AUTHENTICATION
// ============================================

function handleLogin(e) {
  e.preventDefault();
  const password = document.getElementById('password').value;
  
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem('adminLoggedIn', 'true');
    showDashboard();
  } else {
    alert('❌ Password salah!');
  }
}

function logout() {
  if (confirm('Yakin ingin logout?')) {
    localStorage.removeItem('adminLoggedIn');
    location.reload();
  }
}

function showDashboard() {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('dashboard').classList.add('active');
  
  // Initialize Supabase
  supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  
  // Load data
  loadOverview();
}

// ============================================
// NAVIGATION
// ============================================

function navigateTo(page) {
  // Update active menu
  document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.classList.remove('active');
  });
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  
  // Show selected page
  const pageMap = {
    'overview': 'overviewPage',
    'wishes': 'wishesPage',
    'guests': 'guestsPage',
    'export': 'exportPage'
  };
  
  document.getElementById(pageMap[page]).style.display = 'block';
  
  // Load data for page
  switch(page) {
    case 'overview':
      loadOverview();
      break;
    case 'wishes':
      loadWishes();
      break;
    case 'guests':
      loadGuests();
      break;
  }
}

// ============================================
// OVERVIEW PAGE
// ============================================

async function loadOverview() {
  try {
    const { data, error } = await supabaseClient
      .from('rsvps')
      .select('*')
      .order('time', { ascending: false });
    
    if (error) throw error;
    
    allWishes = data;
    
    // Calculate stats
    const totalRsvp = data.length;
    const totalHadir = data.filter(w => w.attend === 'hadir').length;
    const totalTidak = data.filter(w => w.attend === 'tidak').length;
    const totalRagu = data.filter(w => w.attend === 'ragu').length;
    const totalGuests = data.filter(w => w.attend === 'hadir').reduce((sum, w) => sum + (w.guests || 1), 0);
    
    // Update stats
    document.getElementById('totalRsvp').textContent = totalRsvp;
    document.getElementById('totalHadir').textContent = `${totalHadir} (${totalGuests} tamu)`;
    document.getElementById('totalTidak').textContent = totalTidak;
    document.getElementById('totalRagu').textContent = totalRagu;
    
    // Update chart
    updateChart(totalHadir, totalTidak, totalRagu);
    
    // Show recent wishes
    showRecentWishes(data.slice(0, 5));
    
  } catch (error) {
    console.error('Error loading overview:', error);
    alert('Gagal memuat data: ' + error.message);
  }
}

function updateChart(hadir, tidak, ragu) {
  const ctx = document.getElementById('attendanceChart');
  
  if (chart) {
    chart.destroy();
  }
  
  chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Akan Hadir', 'Berhalangan', 'Masih Ragu'],
      datasets: [{
        data: [hadir, tidak, ragu],
        backgroundColor: [
          'rgba(40, 167, 69, 0.8)',
          'rgba(220, 53, 69, 0.8)',
          'rgba(255, 193, 7, 0.8)'
        ],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

function showRecentWishes(wishes) {
  const container = document.getElementById('recentWishes');
  
  if (wishes.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="fa-solid fa-inbox"></i><p>Belum ada ucapan</p></div>';
    return;
  }
  
  container.innerHTML = wishes.map(w => `
    <div style="padding: 1rem; border-bottom: 1px solid var(--border);">
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
        <strong>${escapeHTML(w.name)}</strong>
        <span class="badge badge-${w.attend === 'hadir' ? 'success' : w.attend === 'tidak' ? 'danger' : 'warning'}">
          ${w.attend === 'hadir' ? 'Hadir' : w.attend === 'tidak' ? 'Tidak' : 'Ragu'}
        </span>
      </div>
      <p style="color: var(--text-light); font-size: 0.875rem;">${escapeHTML(w.msg)}</p>
      <small style="color: var(--text-light);">${formatTime(w.time)}</small>
    </div>
  `).join('');
}

// ============================================
// WISHES PAGE
// ============================================

async function loadWishes() {
  try {
    const tbody = document.getElementById('wishesTableBody');
    tbody.innerHTML = '<tr><td colspan="6" class="loading"><i class="fa-solid fa-spinner fa-spin"></i><p>Loading...</p></td></tr>';
    
    const { data, error } = await supabaseClient
      .from('rsvps')
      .select('*')
      .order('time', { ascending: false });
    
    if (error) throw error;
    
    allWishes = data;
    renderWishesTable(data);
    
  } catch (error) {
    console.error('Error loading wishes:', error);
    alert('Gagal memuat data: ' + error.message);
  }
}

function renderWishesTable(wishes) {
  const tbody = document.getElementById('wishesTableBody');
  
  if (wishes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-state"><i class="fa-solid fa-inbox"></i><p>Tidak ada data</p></td></tr>';
    return;
  }
  
  tbody.innerHTML = wishes.map(w => `
    <tr>
      <td><strong>${escapeHTML(w.name)}</strong></td>
      <td>
        <span class="badge badge-${w.attend === 'hadir' ? 'success' : w.attend === 'tidak' ? 'danger' : 'warning'}">
          ${w.attend === 'hadir' ? 'Hadir' : w.attend === 'tidak' ? 'Tidak' : 'Ragu'}
        </span>
      </td>
      <td>${w.guests || 1} orang</td>
      <td style="max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
        ${escapeHTML(w.msg)}
      </td>
      <td style="white-space: nowrap;">${formatTime(w.time)}</td>
      <td>
        <div class="actions">
          <button class="btn-icon edit" onclick="editWish(${w.id})" title="Edit">
            <i class="fa-solid fa-edit"></i>
          </button>
          <button class="btn-icon delete" onclick="deleteWish(${w.id}, '${escapeHTML(w.name)}')" title="Hapus">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterWishes() {
  const search = document.getElementById('searchWish').value.toLowerCase();
  const filter = document.getElementById('filterAttend').value;
  
  let filtered = allWishes;
  
  // Filter by search
  if (search) {
    filtered = filtered.filter(w => 
      w.name.toLowerCase().includes(search) || 
      w.msg.toLowerCase().includes(search)
    );
  }
  
  // Filter by status
  if (filter) {
    filtered = filtered.filter(w => w.attend === filter);
  }
  
  renderWishesTable(filtered);
}

// ============================================
// EDIT WISH
// ============================================

function editWish(id) {
  const wish = allWishes.find(w => w.id === id);
  if (!wish) return;
  
  document.getElementById('editId').value = wish.id;
  document.getElementById('editName').value = wish.name;
  document.getElementById('editAttend').value = wish.attend;
  document.getElementById('editGuests').value = wish.guests || 1;
  document.getElementById('editMsg').value = wish.msg;
  
  document.getElementById('editModal').classList.add('active');
}

function closeEditModal() {
  document.getElementById('editModal').classList.remove('active');
}

async function saveEdit() {
  const id = document.getElementById('editId').value;
  const name = document.getElementById('editName').value;
  const attend = document.getElementById('editAttend').value;
  const guests = parseInt(document.getElementById('editGuests').value);
  const msg = document.getElementById('editMsg').value;
  
  try {
    const { error } = await supabaseClient
      .from('rsvps')
      .update({ name, attend, guests, msg })
      .eq('id', id);
    
    if (error) throw error;
    
    alert('✅ Ucapan berhasil diupdate!');
    closeEditModal();
    loadWishes();
    
  } catch (error) {
    console.error('Error updating wish:', error);
    alert('❌ Gagal update: ' + error.message);
  }
}

// ============================================
// DELETE WISH
// ============================================

async function deleteWish(id, name) {
  if (!confirm(`Yakin ingin menghapus ucapan dari "${name}"?`)) {
    return;
  }
  
  try {
    const { error } = await supabaseClient
      .from('rsvps')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    alert('✅ Ucapan berhasil dihapus!');
    loadWishes();
    
  } catch (error) {
    console.error('Error deleting wish:', error);
    alert('❌ Gagal hapus: ' + error.message);
  }
}

// ============================================
// GUESTS PAGE
// ============================================

async function loadGuests() {
  try {
    const { data, error } = await supabaseClient
      .from('rsvps')
      .select('*')
      .eq('attend', 'hadir')
      .order('name', { ascending: true });
    
    if (error) throw error;
    
    const container = document.getElementById('guestsList');
    
    if (data.length === 0) {
      container.innerHTML = '<div class="empty-state"><i class="fa-solid fa-users"></i><p>Belum ada tamu yang konfirmasi hadir</p></div>';
      return;
    }
    
    const totalGuests = data.reduce((sum, w) => sum + (w.guests || 1), 0);
    
    container.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <h3>Total: ${data.length} RSVP (${totalGuests} tamu)</h3>
      </div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Jumlah Tamu</th>
              <th>Waktu Konfirmasi</th>
            </tr>
          </thead>
          <tbody>
            ${data.map((w, i) => `
              <tr>
                <td>${i + 1}</td>
                <td><strong>${escapeHTML(w.name)}</strong></td>
                <td>${w.guests || 1} orang</td>
                <td>${formatTime(w.time)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    
  } catch (error) {
    console.error('Error loading guests:', error);
    alert('Gagal memuat data: ' + error.message);
  }
}

// ============================================
// EXPORT
// ============================================

async function exportToCSV() {
  try {
    const { data, error } = await supabaseClient
      .from('rsvps')
      .select('*')
      .order('time', { ascending: false });
    
    if (error) throw error;
    
    if (data.length === 0) {
      alert('Tidak ada data untuk di-export');
      return;
    }
    
    // Create CSV
    const headers = ['No', 'Nama', 'Status', 'Jumlah Tamu', 'Ucapan', 'Waktu'];
    const rows = data.map((w, i) => [
      i + 1,
      w.name,
      w.attend === 'hadir' ? 'Hadir' : w.attend === 'tidak' ? 'Tidak' : 'Ragu',
      w.guests || 1,
      w.msg.replace(/"/g, '""'), // Escape quotes
      new Date(w.time).toLocaleString('id-ID')
    ]);
    
    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });
    
    // Download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `rsvp-zahra-andi-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('✅ Data berhasil di-export!');
    
  } catch (error) {
    console.error('Error exporting:', error);
    alert('❌ Gagal export: ' + error.message);
  }
}

// ============================================
// UTILITIES
// ============================================

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function formatTime(isoStr) {
  const date = new Date(isoStr);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Baru saja';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} menit lalu`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam lalu`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} hari lalu`;
  
  return date.toLocaleDateString('id-ID', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
