/* ==============================================
   NAVBAR INTERAKTIF
   ============================================== */
// Navbar Sticky saat Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-sticky');
    } else {
        navbar.classList.remove('navbar-sticky');
    }
});

// Toggle Menu Mobile
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    
    // Ganti ikon menu ↔ close
    menuToggle.innerHTML = navLinks.classList.contains('nav-active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

/* ==============================================
   SCROLL HALUS & NAVIGASI
   ============================================== */
// Scroll Halus untuk Semua Link Navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Ambil target elemen
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        // Scroll dengan animasi
        window.scrollTo({
            top: targetElement.offsetTop - 80, // Jarak dari atas agar tidak tertutup navbar
            behavior: 'smooth'
        });

        // Tutup menu mobile jika aktif
        if (navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});

/* ==============================================
   VALIDASI FORM PENDAFTARAN
   ============================================== 
const daftarForm = document.getElementById('daftar-form');

if (daftarForm) {
    daftarForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Ambil nilai input
        const nama = document.getElementById('nama').value.trim();
        const kampus = document.getElementById('kampus').value.trim();
        const tipe = document.getElementById('tipe').value;
        const hp = document.getElementById('hp').value.trim();
        
        // Validasi Input Wajib
        if (!nama) {
            alert('Mohon isi kolom Nama Lengkap!');
            document.getElementById('nama').focus();
            return;
        }

        if (!kampus) {
            alert('Mohon isi kolom Kampus/Instansi!');
            document.getElementById('kampus').focus();
            return;
        }

        if (!tipe) {
            alert('Mohon pilih Tipe Unit yang diinginkan!');
            document.getElementById('tipe').focus();
            return;
        }

        if (!hp) {
            alert('Mohon isi kolom Nomor HP/WA!');
            document.getElementById('hp').focus();
            return;
        }

        // Validasi Format Nomor HP
        const hpPattern = /^[0-9+]{8,15}$/;
        if (!hpPattern.test(hp)) {
            alert('Nomor HP tidak valid! Gunakan format angka saja (contoh: 08xxx) atau tambahkan kode negara (+628xxxx).');
            document.getElementById('hp').focus();
            return;
        }

        // Simulasi Pengiriman Data Berhasil
        alert(✅ Pendaftaran Berhasil!\n\nNama: ${nama}\nKampus: ${kampus}\nTipe Unit: ${tipe.charAt(0).toUpperCase() + tipe.slice(1)} Room\nNomor HP: ${hp}\n\nTerima kasih! Kami akan menghubungi Anda dalam waktu 1x24 jam.);
        
        // Reset Form Setelah Kirim
        daftarForm.reset();
    });
}
*/
/* ==============================================
   FORM PENDAFTARAN KE WHATSAPP (LANGSUNG MASUK DATA)
   ============================================== */
const daftarForm = document.getElementById('daftar-form');

if (daftarForm) {
    daftarForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // 1. AMBIL DATA INPUT
        const nama = document.getElementById('nama').value.trim();
        const kampus = document.getElementById('kampus').value.trim();
        const tipeUnit = document.getElementById('tipe').options[document.getElementById('tipe').selectedIndex].text;
        const hpUser = document.getElementById('hp').value.trim();
        const pesan = document.getElementById('pesan').value.trim() || 'Tidak ada pesan tambahan';

        
        const nomorWA = '6285172240623'; 

        // 3. VALIDASI INPUT
        if (!nama) {
            alert('Nama Lengkap harus diisi!');
            document.getElementById('nama').focus();
            return;
        }
        if (!kampus) {
            alert('Kampus/Instansi harus diisi!');
            document.getElementById('kampus').focus();
            return;
        }
        if (tipeUnit === '-- Pilih Tipe Unit --') {
            alert('Silakan pilih Tipe Unit!');
            document.getElementById('tipe').focus();
            return;
        }
        if (!hpUser) {
            alert('Nomor HP/WA harus diisi!');
            document.getElementById('hp').focus();
            return;
        }

        // 4. FORMAT PESAN (ENKODE BENAR)
        const pesanFormat = `📋 PENDAFTARAN MAHAKARYA STUDENT HOUSE

👤 Nama Lengkap: ${nama}
🏫 Kampus/Instansi: ${kampus}
🏠 Tipe Unit: ${tipeUnit}
📱 Nomor HP: ${hpUser}
💬 Pesan: ${pesan}

---
Mohon segera hubungi saya ya! 🙏`;

        // 5. ENKODE PESAN UNTUK LINK WA
        const pesanEnkode = encodeURIComponent(pesanFormat);

        // 6. BUAT LINK WA YANG BENAR
        const linkWA = wa.me/${6285172240623}?text=${pesanEnkode};

        // 7. BUKA WA SECARA LANGSUNG
        window.open(linkWA, '_blank').focus();

        // 8. RESET FORM
        this.reset();
    });
}
/* ==============================================
   EFEK ANIMASI SAAT SCROLL
   ============================================== */
// Konfigurasi Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

// Fungsi Observer untuk Efek Muncul
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target); // Hentikan observer setelah muncul
        }
    });
}, observerOptions);

// Berikan Efek ke Elemen Tertentu
const animatedElements = document.querySelectorAll(
    '.tentang-content, .unit-card, .lokasi-content, .harga-table, .kontak-content'
);

animatedElements.forEach(element => {
    element.classList.add('opacity-0');
    observer.observe(element);
});

/* ==============================================
   EFEK TAMBAHAN: HIDE LOADER (JIKA DIBUTUHKAN)
   ============================================== */
// Sembunyikan elemen loader jika ada (bisa ditambahkan di HTML jika diperlukan)
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) loader.style.display = 'none';
});