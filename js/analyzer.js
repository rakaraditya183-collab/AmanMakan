// Logika OCR Foto & Analisis Komposisi (Anggota 3)

const photoInput = document.getElementById('photo-input');
const ocrStatus = document.getElementById('ocr-status');
const ingredientsInput = document.getElementById('ingredients-input');
const analyzeBtn = document.getElementById('analyze-btn');

let lastShareText = '';

// Isi contoh produk 1-klik
window.loadSample = function (type) {
  if (sampleProducts[type]) {
    ingredientsInput.value = sampleProducts[type];
  }
};

// Fitur Scan Foto Komposisi menggunakan Tesseract.js
if (photoInput) {
  photoInput.addEventListener('change', async function (e) {
    const file = e.target.files[0];
    if (!file) return;

    ocrStatus.textContent = '⏳ Sedang membaca teks dari foto...';
    try {
      const result = await Tesseract.recognize(file, 'ind+eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            ocrStatus.textContent = `⏳ Membaca teks: ${Math.round(m.progress * 100)}%`;
          }
        }
      });
      ingredientsInput.value = result.data.text.replace(/\n/g, ' ').trim();
      ocrStatus.textContent = '✅ Teks berhasil dibaca! Silakan klik Analisis Keamanan Bahan.';
    } catch (err) {
      ocrStatus.textContent = '❌ Gagal membaca foto. Silakan ketik komposisi secara manual.';
    }
  });
}

// Analisis Komposisi
if (analyzeBtn) {
  analyzeBtn.addEventListener('click', () => {
    const rawText = ingredientsInput.value.trim().toLowerCase();
    if (!rawText) {
      alert('Masukkan atau foto komposisi makanan terlebih dahulu!');
      return;
    }

    const selectedAllergies = Array.from(document.querySelectorAll('.allergy-checkbox:checked')).map((el) => el.value);
    const resultSection = document.getElementById('analysis-result');
    const resultCards = document.getElementById('result-cards');
    const summaryBanner = document.getElementById('summary-banner');
    const summaryTitle = document.getElementById('summary-title');
    const summaryDesc = document.getElementById('summary-desc');

    resultCards.innerHTML = '';
    let dangerCount = 0;
    let warnCount = 0;
    const foundNames = [];

    ingredientsDB.forEach((item) => {
      const isMatch = item.keywords.some((kw) => rawText.includes(kw));
      if (!isMatch) return;

      foundNames.push(item.name);
      const isAllergyMatch = selectedAllergies.includes(item.allergyTag);

      let badge = '🟢 Aman';
      let cardStyle = 'bg-emerald-50 border-emerald-200';
      if (isAllergyMatch) {
        badge = '🔴 Peringatan Alergi';
        cardStyle = 'bg-rose-50 border-rose-300';
        dangerCount++;
      } else if (item.level === 'waspada') {
        badge = '🟡 Waspada / Batasi';
        cardStyle = 'bg-amber-50 border-amber-200';
        warnCount++;
      }

      const card = document.createElement('div');
      card.className = `result-card p-5 rounded-2xl border ${cardStyle} space-y-2`;
      card.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold uppercase text-slate-500">${item.category}</span>
          <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-white shadow-sm">${badge}</span>
        </div>
        <h4 class="font-bold text-slate-900 text-lg">${item.name}</h4>
        <p class="text-sm text-slate-700">${item.desc}</p>
      `;
      resultCards.appendChild(card);
    });

    if (foundNames.length === 0) {
      resultCards.innerHTML = '<p class="text-slate-500 col-span-full">Tidak ditemukan bahan kimia/alergen berisiko tinggi di database kami.</p>';
    }

    // Ringkasan Banner
    if (dangerCount > 0) {
      summaryBanner.className = 'p-5 rounded-2xl border bg-rose-50 border-rose-300 text-rose-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Tidak Disarankan (Terdeteksi Pemicu Alergi!)';
      summaryDesc.textContent = `Ditemukan ${dangerCount} bahan pemicu alergi sesuai profil Anda.`;
    } else if (warnCount > 0) {
      summaryBanner.className = 'p-5 rounded-2xl border bg-amber-50 border-amber-300 text-amber-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Perlu Dibatasi (Mengandung Bahan Tambahan)';
      summaryDesc.textContent = `Ditemukan ${warnCount} bahan yang sebaiknya dibatasi (pewarna/pengawet/gula tersembunyi).`;
    } else {
      summaryBanner.className = 'p-5 rounded-2xl border bg-emerald-50 border-emerald-300 text-emerald-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Relatif Aman Dikonsumsi';
      summaryDesc.textContent = 'Tidak ditemukan bahan pemicu alergi atau pengawet berisiko tinggi.';
    }

    lastShareText = `*Hasil Cek AmanMakan*%0AStatus: ${summaryTitle.textContent}%0ABahan terdeteksi: ${foundNames.join(', ') || 'Aman'}`;
    resultSection.classList.remove('hidden');

    if (typeof window.saveHistory === 'function') {
      window.saveHistory(summaryTitle.textContent, foundNames);
    }
  });
}

// Bagikan ke WhatsApp
document.getElementById('share-wa-btn')?.addEventListener('click', () => {
  window.open(`https://wa.me/?text=${lastShareText}`, '_blank');
});
