// Logika Kalkulator Jejak Karbon (Anggota 1: Lead Front-End & Kalkulator)

const carbonForm = document.getElementById('carbon-form');
const calcResult = document.getElementById('calc-result');
const resultTotal = document.getElementById('result-total');
const resultCategory = document.getElementById('result-category');
const heroEmission = document.getElementById('hero-emission');

carbonForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const transportFactor = parseFloat(document.getElementById('transport-mode').value);
  const distanceKm = parseFloat(document.getElementById('distance-km').value) || 0;
  const electricityHours = parseFloat(document.getElementById('electricity-hours').value) || 0;
  const plasticCount = parseFloat(document.getElementById('plastic-count').value) || 0;

  // Estimasi sederhana emisi (kg CO2/hari)
  const transportEmission = transportFactor * distanceKm;
  const electricityEmission = electricityHours * 0.15;
  const plasticEmission = plasticCount * 0.08;

  const total = +(transportEmission + electricityEmission + plasticEmission).toFixed(2);

  // Tampilkan hasil
  resultTotal.textContent = total;
  heroEmission.textContent = `${total} kg`;
  calcResult.classList.remove('hidden');

  if (total < 2) {
    resultCategory.textContent = 'Kategori: Rendah 🌿 (Pertahankan gaya hidup hijaumu!)';
  } else if (total < 5) {
    resultCategory.textContent = 'Kategori: Sedang 🌤️ (Masih bisa dikurangi lewat misi harian.)';
  } else {
    resultCategory.textContent = 'Kategori: Tinggi 🔥 (Yuk mulai kurangi dari transportasi & plastik!)';
  }

  // Simpan data terbaru & update grafik di dashboard.js
  const breakdown = {
    transport: +transportEmission.toFixed(2),
    electricity: +electricityEmission.toFixed(2),
    plastic: +plasticEmission.toFixed(2),
    total
  };
  localStorage.setItem('jejakhijau_last_emission', JSON.stringify(breakdown));

  if (typeof window.updateEmissionChart === 'function') {
    window.updateEmissionChart(breakdown);
  }
});
