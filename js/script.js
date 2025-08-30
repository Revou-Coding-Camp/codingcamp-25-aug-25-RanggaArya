document.addEventListener('DOMContentLoaded', () => {
    // Fungsi untuk mendapatkan nama pengguna dan menyimpannya di localStorage
    function getAndSetUserName() {
        const userName = localStorage.getItem('userName');
        const welcomeMessageElement = document.getElementById('welcomeMessage');

        if (userName) {
            updateWelcomeMessage(userName);
        } else {
            // Minta nama setelah halaman selesai dimuat untuk pengalaman yang lebih baik
            setTimeout(() => {
                let newUserName = prompt("Halo! Siapa nama Anda?");
                if (newUserName && newUserName.trim() !== "") {
                    localStorage.setItem('userName', newUserName.trim());
                    updateWelcomeMessage(newUserName.trim());
                } else {
                    updateWelcomeMessage("Sobat"); // Nama default
                }
            }, 1000); // Tunda sebentar
        }
    }

    // Fungsi untuk memperbarui pesan selamat datang
    function updateWelcomeMessage(name) {
        const welcomeMessageElement = document.getElementById('welcomeMessage');
        if (welcomeMessageElement) {
            welcomeMessageElement.innerHTML = `Hai <span class="highlight-name">${name}</span>, Selamat Datang di Website!`;
        }
    }

    // Panggil fungsi saat halaman dimuat
    getAndSetUserName();

    // Validasi Formulir Message Us
    const contactForm = document.getElementById('contactForm');
    const outputNama = document.getElementById('outputNama');
    const outputTanggalLahir = document.getElementById('outputTanggalLahir');
    const outputJenisKelamin = document.getElementById('outputJenisKelamin');
    const outputPesan = document.getElementById('outputPesan');
    const currentTimeOutput = document.getElementById('currentTimeOutput');

    const namaError = document.getElementById('namaError');
    const tanggalLahirError = document.getElementById('tanggalLahirError');
    const jenisKelaminError = document.getElementById('jenisKelaminError');
    const pesanError = document.getElementById('pesanError');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Mencegah form reload halaman

            let isValid = true;

            // Reset error messages
            namaError.textContent = '';
            tanggalLahirError.textContent = '';
            jenisKelaminError.textContent = '';
            pesanError.textContent = '';

            const nama = document.getElementById('nama').value.trim();
            const tanggalLahir = document.getElementById('tanggalLahir').value;
            const jenisKelamin = document.querySelector('input[name="jenisKelamin"]:checked');
            const pesan = document.getElementById('pesan').value.trim();

            if (nama === "") {
                namaError.textContent = 'Nama tidak boleh kosong.';
                isValid = false;
            }

            if (tanggalLahir === "") {
                tanggalLahirError.textContent = 'Tanggal Lahir tidak boleh kosong.';
                isValid = false;
            }

            if (!jenisKelamin) {
                jenisKelaminError.textContent = 'Pilih jenis kelamin Anda.';
                isValid = false;
            }

            if (pesan === "") {
                pesanError.textContent = 'Pesan tidak boleh kosong.';
                isValid = false;
            }

            if (isValid) {
                // Tampilkan data di samping formulir
                outputNama.textContent = nama;
                outputTanggalLahir.textContent = tanggalLahir;
                outputJenisKelamin.textContent = jenisKelamin.value;
                outputPesan.textContent = pesan;
                
                // Tampilkan waktu saat ini
                const now = new Date();
                const options = {
                    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
                    hour: '2-digit', minute: '2-digit', second: '2-digit',
                    timeZoneName: 'short'
                };
                currentTimeOutput.textContent = now.toLocaleDateString('id-ID', options);

                // Opsional: Bersihkan formulir setelah pengiriman
                contactForm.reset();
                alert("Pesan Anda berhasil dikirim!");
            }
        });
    }

    // Efek modern pada navbar saat scrolling
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Responsive Navbar Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });

        // Tutup menu saat link diklik (untuk navigasi halaman tunggal)
        document.querySelectorAll('.main-nav a').forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                }
            });
        });
    }
});