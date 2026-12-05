// =========================================
// SCRIPT.JS - JAVASCRIPT DASAR UNTUK PEMULA
// =========================================

// 1. Tombol menu navigasi untuk layar HP
const tombolMenu = document.getElementById('btnMobileMenu');
const menuNavigasi = document.getElementById('navMenu');

tombolMenu.addEventListener('click', function () {
  menuNavigasi.classList.toggle('open');
});

// 2. Fitur preview foto saat user memilih file gambar dari komputer/HP
const semuaInputFoto = document.querySelectorAll('.upload-input');

for (let i = 0; i < semuaInputFoto.length; i++) {
  semuaInputFoto[i].addEventListener('change', function (event) {
    const fileGambar = event.target.files[0];
    if (!fileGambar) return;

    const kotakFoto = event.target.closest('.foto-slot');
    const elemenImg = kotakFoto.querySelector('.foto-preview');

    // Menampilkan gambar yang dipilih user ke dalam tag <img>
    elemenImg.src = URL.createObjectURL(fileGambar);
    kotakFoto.classList.add('has-image');
  });
}

// 3. Membuat grafik sederhana menggunakan library Chart.js
const kanvasGrafik = document.getElementById('grafikRTH').getContext('2d');

new Chart(kanvasGrafik, {
  type: 'line',
  data: {
    labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
    datasets: [
      {
        label: 'Capaian RTH Salatiga (%)',
        data: [15.00, 16.31, 16.89, 17.01, 17.41, 17.00],
        borderColor: '#047857',
        backgroundColor: 'rgba(4, 120, 87, 0.15)',
        borderWidth: 3,
        fill: true
      },
      {
        label: 'Target Wajib UU 26/2007 (30%)',
        data: [30, 30, 30, 30, 30, 30],
        borderColor: '#e11d48',
        borderDash: [6, 6],
        borderWidth: 2
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        min: 10,
        max: 35
      }
    }
  }
});
