
        document.addEventListener('DOMContentLoaded', () => {
            const menuButton = document.getElementById('menu-button');
            const mobileMenu = document.getElementById('mobile-menu');

            // Fungsi untuk mengaktifkan/menonaktifkan menu mobile
            menuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });

            // Menyembunyikan menu setelah mengklik link (untuk navigasi yang lancar)
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', function() {
                    mobileMenu.classList.add('hidden');
                    // Tambahkan penundaan singkat untuk memastikan menu tertutup sebelum scroll
                    setTimeout(() => {
                        document.querySelector(this.getAttribute('href')).scrollIntoView({
                            behavior: 'smooth'
                        });
                    }, 100);
                });
            });

            // Implementasi scroll halus (smooth scroll) untuk navigasi desktop
            document.querySelectorAll('nav.hidden a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    document.querySelector(this.getAttribute('href')).scrollIntoView({
                        behavior: 'smooth'
                    });
                });
            });
        });