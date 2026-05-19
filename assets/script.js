// ============================================
// WEDDING INVITATION - ZAHRA & ANDI
// MariDatang v2.0
// ============================================

"use strict";

// ---------- SUPABASE CONFIGURATION ----------
// Config akan diload dari config.js (local) atau environment variables (Vercel)
const SUPABASE_URL = window.SUPABASE_CONFIG?.url || "https://nvepxmtqmrvlgvtcyzaf.supabase.co";
const SUPABASE_ANON_KEY = window.SUPABASE_CONFIG?.anonKey || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52ZXB4bXRxbXJ2bGd2dGN5emFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3NDc0MDUsImV4cCI6MjA5NDMyMzQwNX0.PQSxMBOBs6LT2--SIe4OD3OuX28f9dh60eKYLeaBhS0";

// Initialize Supabase client
let supabaseClient;
try {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log("✅ Supabase connected successfully");
} catch (error) {
    console.error("❌ Supabase connection error:", error);
}
// ---------- GUEST NAME FROM URL ----------
const getGuestName = () => {
    const params = new URLSearchParams(window.location.search);
    const guestName = params.get("to") || params.get("u") || params.get("p");
    return guestName ? decodeURIComponent(guestName.replace(/\+/g, " ")) : null;
};
(() => {
    const name = getGuestName();
    if (name) {
        const greetingEl = document.getElementById("guestGreeting");
        if (greetingEl) {
            greetingEl.innerHTML = `Selamat Datang,<br><strong>${name}</strong>`;
        }
        const rsvpNameInput = document.getElementById("rsvpName");
        if (rsvpNameInput) {
            rsvpNameInput.value = name;
        }
        document.title = `Undangan Spesial untuk ${name} - Zahra & Andi`;
    }
})();
// ---------- UI ELEMENTS ----------
const cover = document.getElementById("cover");
const openBtn = document.getElementById("openBtn");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const navDots = document.getElementById("navDots");
const experienceLoader = document.getElementById("experienceLoader");
let musicPlaying = false;

// ---------- OPEN INVITATION ----------
if (openBtn) {
    openBtn.addEventListener("click", () => {
        console.log("🎉 Opening invitation...");
        
        cover.classList.add("is-opening");
        startGoldSparks();

        setTimeout(() => {
            cover.classList.add("opened");
            document.documentElement.classList.add("opened");
            musicToggle.style.display = "flex";
            navDots.style.display = "flex";
            setTimeout(initReveal, 300);
        }, 850);
        
        // Try to play music
        bgMusic.play().then(() => {
            musicPlaying = true;
            musicToggle.classList.add("playing");
            const icon = document.getElementById("musicIcon");
            if (icon) icon.innerHTML = "<i class='fa-solid fa-music'></i>";
            console.log("🎵 Music playing");
        }).catch((error) => {
            musicPlaying = false;
            console.log("⚠️ Music autoplay blocked by browser:", error);
        });
        
    });
} else {
    console.error("❌ Button 'openBtn' not found!");
}
// ---------- MUSIC TOGGLE ----------
function toggleMusic() {
    if (musicPlaying) {
        bgMusic.pause();
        musicPlaying = false;
        musicToggle.classList.remove("playing");
        const icon = document.getElementById("musicIcon");
        if (icon)
            icon.innerHTML = "<i class='fa-solid fa-volume-xmark'></i>";
    }
    else {
        bgMusic.play().then(() => {
            musicPlaying = true;
            musicToggle.classList.add("playing");
            const icon = document.getElementById("musicIcon");
            if (icon)
                icon.innerHTML = "<i class='fa-solid fa-music'></i>";
        }).catch(() => { });
    }
}
// ---------- SCROLL PROGRESS ----------
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    const bar = document.getElementById("scrollProgress");
    if (bar)
        bar.style.width = `${progress}%`;
    updateNavDots();
    requestCinematicMotion();
});
// ---------- REVEAL ON SCROLL ----------
function initReveal() {
    const allReveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // If it's a list or has children to stagger
                const staggeredItems = entry.target.querySelectorAll('.stagger-item');
                if (staggeredItems.length > 0) {
                    staggeredItems.forEach((item, index) => {
                        setTimeout(() => item.classList.add('visible'), index * 150);
                    });
                }
                
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    allReveals.forEach(el => observer.observe(el));
    
    // Add mouse move parallax for ornaments
    document.addEventListener('mousemove', (e) => {
        const ornaments = document.querySelectorAll('.ornament');
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;

        ornaments.forEach(orn => {
            const speed = 2; 
            orn.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
        });
    });
}
// ---------- COUNTDOWN ----------
function updateCountdown() {
    const wedding = new Date("2026-06-14T08:00:00+07:00").getTime();
    const now = Date.now();
    const diff = wedding - now;
    if (diff <= 0) {
        ["cdDays", "cdHours", "cdMins", "cdSecs"].forEach(id => {
            const el = document.getElementById(id);
            if (el)
                el.textContent = "0";
        });
        return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    const set = (id, v) => {
        const el = document.getElementById(id);
        if (!el) return;
        const newVal = typeof v === 'number' && v < 10 ? `0${v}` : `${v}`;
        if (el.textContent !== newVal) {
            el.style.transform = 'translateY(-8px)';
            el.style.opacity = '0.3';
            setTimeout(() => {
                el.textContent = newVal;
                el.style.transform = 'translateY(0)';
                el.style.opacity = '1';
            }, 150);
        }
    };
    set("cdDays", d);
    set("cdHours", h);
    set("cdMins", m);
    set("cdSecs", s);
}
updateCountdown();
setInterval(updateCountdown, 1000);
// ---------- CALENDAR ----------
function addToCalendar(type) {
    let title, start, end, location;
    if (type === "akad") {
        title = "Akad Nikah Zahra & Andi";
        start = "20260614T010000Z";
        end = "20260614T030000Z";
        location = "Masjid Agung Al-Bantani, Serang";
    }
    else {
        title = "Resepsi Zahra & Andi";
        start = "20260614T040000Z";
        end = "20260614T070000Z";
        location = "The Garden Venue, Serang";
    }
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&location=${encodeURIComponent(location)}&details=${encodeURIComponent("Undangan Pernikahan Zahra & Andi")}`;
    window.open(url, "_blank");
}
// ---------- LIGHTBOX ----------
function openLightbox(el) {
    const img = el.querySelector("img");
    if (!img)
        return;
    const preview = document.getElementById("lightboxImg");
    if (preview)
        preview.src = img.src;
    const lightbox = document.getElementById("lightbox");
    if (lightbox)
        lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}
function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (lightbox)
        lightbox.classList.remove("active");
    document.body.style.overflow = "";
}
document.addEventListener("keydown", e => {
    if (e.key === "Escape")
        closeLightbox();
});
// ---------- RSVP ----------
async function submitRSVP(e) {
    e.preventDefault();
    console.log("📝 Submitting RSVP...");
    
    // Honeypot spam check
    const honeypot = document.getElementById('website');
    if (honeypot && honeypot.value) {
        console.warn("🚫 Spam detected via honeypot");
        showToast('Terima kasih atas ucapan Anda!', 'success'); // Fake success
        return;
    }
    
    const submitBtn = document.getElementById("submitBtn");
    const originalBtnHTML = submitBtn.innerHTML;
    
    // Disable button & show loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mengirim...';
    
    const nameInput = document.getElementById("rsvpName");
    const attendSelect = document.getElementById("rsvpAttend");
    const guestsSelect = document.getElementById("rsvpGuests");
    const msgInput = document.getElementById("rsvpMsg");
    
    const name = nameInput?.value.trim();
    const attend = attendSelect?.value;
    const guests = Number(guestsSelect?.value || 1);
    const msg = msgInput?.value.trim();
    
    if (!name || !attend || !msg) {
        showToast("Mohon isi semua bidang yang diperlukan.", 'error');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        return;
    }
    
    // Basic validation
    if (name.length < 3) {
        showToast("Nama terlalu pendek", 'error');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        return;
    }
    
    if (msg.length < 10) {
        showToast("Ucapan terlalu pendek (minimal 10 karakter)", 'error');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        return;
    }
    
    const rsvp = {
        name,
        attend,
        guests,
        msg,
        time: new Date().toISOString()
    };
    
    console.log("📤 Sending data:", rsvp);
    
    try {
        // Insert to Supabase
        const { data, error } = await supabaseClient
            .from("rsvps")
            .insert([rsvp])
            .select();
        
        if (error) {
            console.error("❌ Supabase error:", error);
            showToast(`Gagal mengirim: ${error.message}`, 'error');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
            return;
        }
        
        console.log("✅ RSVP submitted successfully:", data);
        
        // Reset form UI
        const form = document.getElementById("rsvpForm");
        form.reset();
        
        // Clear draft
        clearDraft();
        
        // Success animation
        submitBtn.innerHTML = '<i class="fa-solid fa-check-circle"></i> Terkirim!';
        submitBtn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
        
        showToast("Terima kasih atas ucapan & doanya! 💕", 'success');
        
        // Re-render wishes list from Supabase
        await renderWishes();
        
        // Scroll to wishes
        const wishesContainer = document.getElementById("wishesContainer");
        if (wishesContainer) {
            wishesContainer.scrollTop = 0; // Scroll to top to see new wish
        }
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalBtnHTML;
            submitBtn.style.background = '';
        }, 3000);
        
    } catch (error) {
        console.error("❌ Error submitting RSVP:", error);
        showToast(`Terjadi kesalahan: ${error.message}`, 'error');
    } finally {
        // Re-enable button
        submitBtn.disabled = false;
    }
}
// ---------- RENDER WISHES ----------
async function renderWishes() {
    try {
        console.log("📖 Loading wishes from Supabase...");
        
        const container = document.getElementById("wishesContainer");
        if (!container) {
            console.error("❌ wishesContainer element not found!");
            return;
        }
        
        // Show loading skeleton
        container.innerHTML = `
            <div class="wishes-loading">
                <div class="skeleton-card"></div>
                <div class="skeleton-card"></div>
                <div class="skeleton-card"></div>
            </div>
        `;
        
        const { data, error } = await supabaseClient
            .from("rsvps")
            .select("*")
            .order("time", { ascending: false });
        
        if (error) {
            console.error("❌ Error loading wishes:", error);
            // Show error message in container
            container.innerHTML = `
                <div style="text-align:center; padding: 2rem; color: var(--text-light);">
                    <i class="fa-solid fa-exclamation-circle" style="font-size: 2rem; color: var(--dusty-rose); margin-bottom: 1rem;"></i>
                    <p>Gagal memuat ucapan. Pastikan koneksi Supabase sudah benar.</p>
                    <p style="font-size: 0.85rem; margin-top: 0.5rem;">Error: ${error.message}</p>
                </div>
            `;
            return;
        }
        
        console.log(`✅ Loaded ${data?.length || 0} wishes`);
        
        if (!data || data.length === 0) {
            container.innerHTML = `
                <div style="text-align:center; padding: 3rem 2rem; color: var(--text-light); font-style: italic;">
                    <i class="fa-solid fa-envelope-open" style="font-size: 3rem; color: var(--gold-light); margin-bottom: 1rem; display: block;"></i>
                    <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">Belum ada ucapan</p>
                    <p style="font-size: 0.9rem;">Jadilah yang pertama memberikan doa restu! ✨</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = data.map((w, index) => {
            const initial = w.name.charAt(0).toUpperCase();
            const attendClass = w.attend === "hadir" ? "status-hadir" : w.attend === "tidak" ? "status-tidak" : "status-ragu";
            const attendLabel = w.attend === "hadir" ? "Akan Hadir" : w.attend === "tidak" ? "Berhalangan" : "Masih Ragu";
            
            return `
          <div class="wish-card reveal visible" style="animation-delay: ${index * 0.1}s">
            <div class="wish-card__header">
              <div class="wish-card__avatar">${initial}</div>
              <div class="wish-card__info">
                <span class="wish-card__name">${escapeHTML(w.name)}</span>
                <span class="wish-card__status ${attendClass}">${attendLabel}</span>
              </div>
              <span class="wish-card__time">${formatTime(w.time)}</span>
            </div>
            <p class="wish-card__msg">${escapeHTML(w.msg)}</p>
          </div>`;
        }).join('');
        
        console.log("✅ Wishes rendered successfully");
    } catch (error) {
        console.error("❌ Error in renderWishes:", error);
        const container = document.getElementById("wishesContainer");
        if (container) {
            container.innerHTML = `
                <div style="text-align:center; padding: 2rem; color: var(--text-light);">
                    <p>Terjadi kesalahan saat memuat ucapan.</p>
                    <p style="font-size: 0.85rem; margin-top: 0.5rem;">${error.message}</p>
                </div>
            `;
        }
    }
}
function formatTime(isoStr) {
    const date = new Date(isoStr);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diffInSeconds < 60)
        return 'Baru saja';
    if (diffInSeconds < 3600)
        return `${Math.floor(diffInSeconds / 60)} menit lalu`;
    if (diffInSeconds < 86400)
        return `${Math.floor(diffInSeconds / 3600)} jam lalu`;
    return date.toLocaleDateString("id-ID", { day: 'numeric', month: 'short' });
}
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
// ---------- INITIALIZE ON PAGE LOAD ----------
document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 Page loaded, initializing...");
    initLoader();
    initPointerMotion();
    
    // Setup form submit handler
    const form = document.getElementById('rsvpForm');
    if (form) {
        form.addEventListener('submit', submitRSVP);
        console.log("✅ Form submit handler attached");
    } else {
        console.error("❌ Form not found!");
    }
    
    // Load wishes from Supabase
    renderWishes();
    
    // Initialize lazy loading
    initLazyLoading();
    
    // Initialize auto-save draft
    initAutoSaveDraft();
    
    // Add smooth scroll animations
    initSmoothAnimations();
    initCinematicMotion();
    
    console.log("✅ Initialization complete");
});

function initLoader() {
    const hide = () => {
        if (experienceLoader) experienceLoader.classList.add('is-hidden');
    };
    window.addEventListener('load', () => setTimeout(hide, 450), { once: true });
    setTimeout(hide, 1800);
}

function initPointerMotion() {
    window.addEventListener('pointermove', (event) => {
        const mx = (event.clientX / window.innerWidth - 0.5).toFixed(4);
        const my = (event.clientY / window.innerHeight - 0.5).toFixed(4);
        document.documentElement.style.setProperty('--mx', mx);
        document.documentElement.style.setProperty('--my', my);
    }, { passive: true });
}

let motionTicking = false;
function requestCinematicMotion() {
    if (motionTicking) return;
    motionTicking = true;
    requestAnimationFrame(() => {
        updateCinematicMotion();
        motionTicking = false;
    });
}

function initCinematicMotion() {
    updateCinematicMotion();
    requestCinematicMotion();
}

function updateCinematicMotion() {
    const viewport = window.innerHeight || 1;
    const layers = [
        { selector: '.hero-media', scale: 1.04, range: 32 },
        { selector: '.hero-foreground', scale: 1.06, range: 44 },
        { selector: '.scene-back', scale: 1.06, range: 36 },
        { selector: '.detail-photo', scale: 1.04, range: 28 }
    ];

    layers.forEach(({ selector, scale, range }) => {
        document.querySelectorAll(selector).forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.bottom < -viewport * 0.25 || rect.top > viewport * 1.25) return;
            const progress = (rect.top - viewport / 2) / viewport;
            const y = Math.max(-range, Math.min(range, -progress * range));
            el.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
        });
    });
}

// ---------- LAZY LOADING IMAGES ----------
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('.lazy-image');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute('data-src');
                
                if (src) {
                    img.src = src;
                    img.onload = () => {
                        img.classList.add('loaded');
                        console.log(`✅ Image loaded: ${src}`);
                    };
                    img.onerror = () => {
                        console.error(`❌ Failed to load image: ${src}`);
                        img.classList.add('loaded'); // Hide loader even on error
                    };
                }
                
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px' // Start loading 50px before image enters viewport
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    console.log(`🖼️ Lazy loading initialized for ${lazyImages.length} images`);
}

// ---------- AUTO-SAVE DRAFT ----------
let draftSaveTimeout;
const DRAFT_KEY = 'rsvp_draft';

function initAutoSaveDraft() {
    const nameInput = document.getElementById('rsvpName');
    const attendSelect = document.getElementById('rsvpAttend');
    const guestsSelect = document.getElementById('rsvpGuests');
    const msgInput = document.getElementById('rsvpMsg');
    const draftInfo = document.getElementById('draftInfo');
    
    if (!nameInput || !msgInput) return;
    
    // Load saved draft
    loadDraft();
    
    // Auto-save on input
    const inputs = [nameInput, attendSelect, guestsSelect, msgInput];
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            clearTimeout(draftSaveTimeout);
            draftSaveTimeout = setTimeout(() => {
                saveDraft();
                if (draftInfo) {
                    draftInfo.innerHTML = '<i class="fa-solid fa-check"></i> Draft tersimpan otomatis';
                    draftInfo.classList.add('saved');
                    setTimeout(() => {
                        draftInfo.innerHTML = '';
                        draftInfo.classList.remove('saved');
                    }, 2000);
                }
            }, 1000); // Save after 1 second of no typing
        });
    });
    
    console.log("💾 Auto-save draft initialized");
}

function saveDraft() {
    const draft = {
        name: document.getElementById('rsvpName')?.value || '',
        attend: document.getElementById('rsvpAttend')?.value || '',
        guests: document.getElementById('rsvpGuests')?.value || '1',
        msg: document.getElementById('rsvpMsg')?.value || '',
        timestamp: Date.now()
    };
    
    // Only save if there's actual content
    if (draft.name || draft.msg) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
        console.log("💾 Draft saved");
    }
}

function loadDraft() {
    const draftStr = localStorage.getItem(DRAFT_KEY);
    if (!draftStr) return;
    
    try {
        const draft = JSON.parse(draftStr);
        
        // Check if draft is not too old (24 hours)
        const age = Date.now() - draft.timestamp;
        if (age > 24 * 60 * 60 * 1000) {
            localStorage.removeItem(DRAFT_KEY);
            return;
        }
        
        // Restore draft
        const nameInput = document.getElementById('rsvpName');
        const attendSelect = document.getElementById('rsvpAttend');
        const guestsSelect = document.getElementById('rsvpGuests');
        const msgInput = document.getElementById('rsvpMsg');
        
        if (nameInput && draft.name) nameInput.value = draft.name;
        if (attendSelect && draft.attend) attendSelect.value = draft.attend;
        if (guestsSelect && draft.guests) guestsSelect.value = draft.guests;
        if (msgInput && draft.msg) msgInput.value = draft.msg;
        
        console.log("📝 Draft restored");
        showToast('Draft ucapan dipulihkan', 'info');
    } catch (error) {
        console.error("❌ Error loading draft:", error);
        localStorage.removeItem(DRAFT_KEY);
    }
}

function clearDraft() {
    localStorage.removeItem(DRAFT_KEY);
    console.log("🗑️ Draft cleared");
}

// ---------- SMOOTH ANIMATIONS ----------
function initSmoothAnimations() {
    // Add stagger animation to wish cards
    const wishCards = document.querySelectorAll('.wish-card');
    wishCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    console.log("✨ Smooth animations initialized");
}
// ---------- COPY TO CLIPBOARD ----------
function copyText(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        btn.classList.add('copied');
        const original = btn.innerHTML;
        btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Tersalin!`;
        showToast('Berhasil disalin! 📋');
        setTimeout(() => {
            btn.classList.remove('copied');
            btn.innerHTML = original;
        }, 2000);
    }).catch(() => {
        showToast('Gagal menyalin, coba manual');
    });
}
// ---------- TOAST ----------
function showToast(msg, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    // Set icon based on type
    const icons = {
        success: '<i class="fa-solid fa-check-circle"></i>',
        error: '<i class="fa-solid fa-exclamation-circle"></i>',
        info: '<i class="fa-solid fa-info-circle"></i>'
    };
    
    toast.innerHTML = `${icons[type] || icons.info} <span>${msg}</span>`;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => toast.classList.remove('show'), 3000);
}
// ---------- NAV DOTS ----------
const sections = ['quote', 'couple', 'event', 'gallery', 'story', 'rsvp', 'gift', 'closing'];
function updateNavDots() {
    const dots = document.querySelectorAll('.nav-item');
    let activeIdx = 0;
    sections.forEach((id, i) => {
        const el = document.getElementById(id);
        if (!el)
            return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2)
            activeIdx = i;
    });
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIdx));
}
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el)
        el.scrollIntoView({ behavior: 'smooth' });
}
// ---------- PARTICLES (JASMINE + BATIK MOTIFS) ----------
function startGoldSparks() {
    const container = document.getElementById('petalsContainer');
    if (!container) return;

    function createJasmine() {
        const flower = document.createElement('div');
        flower.className = 'jasmine-particle';

        const size = Math.random() * 9 + 9;
        flower.style.width = size + 'px';
        flower.style.height = size + 'px';
        flower.style.left = Math.random() * 100 + 'vw';
        flower.style.animationDuration = (9 + Math.random() * 9) + 's';
        flower.style.animationDelay = Math.random() * 3 + 's';
        flower.style.filter = 'blur(' + (Math.random() * 0.5) + 'px)';

        container.appendChild(flower);
        flower.addEventListener('animationend', () => flower.remove());
    }

    function createBatikParticle() {
        const p = document.createElement('div');
        p.className = 'batik-particle';

        const size = Math.random() * 10 + 7;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (11 + Math.random() * 12) + 's';
        p.style.animationDelay = Math.random() * 5 + 's';
        p.style.borderColor = Math.random() > 0.5
            ? 'rgba(198, 155, 60, 0.55)'
            : 'rgba(83, 100, 71, 0.38)';

        container.appendChild(p);
        p.addEventListener('animationend', () => p.remove());
    }

    for (let i = 0; i < 18; i++) {
        setTimeout(createJasmine, i * 260);
    }
    for (let i = 0; i < 10; i++) {
        setTimeout(createBatikParticle, i * 420 + 180);
    }

    setInterval(() => {
        if (document.querySelectorAll('.jasmine-particle').length < 26) {
            createJasmine();
        }
        if (document.querySelectorAll('.batik-particle').length < 14) {
            createBatikParticle();
        }
    }, 850);
}

