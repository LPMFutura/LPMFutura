// Menunggu sampai seluruh elemen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", function() {
    
    // Memilih semua elemen yang memiliki class 'hidden'
    const hiddenElements = document.querySelectorAll('.hidden');

    // Membuat Intersection Observer (Mendeteksi jika elemen masuk ke dalam layar)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // Jika elemen terlihat di layar
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // Tambahkan class 'show' untuk memicu animasi CSS
            }
        });
    }, {
        threshold: 0.1 // Animasi mulai saat 10% elemen sudah terlihat di layar
    });

    // Menerapkan observer ke setiap elemen yang disembunyikan
    hiddenElements.forEach((el) => observer.observe(el));

    // Efek transparansi pada Navbar saat di-scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(2, 6, 23, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 240, 255, 0.2)';
        } else {
            navbar.style.background = 'rgba(2, 6, 23, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });
});