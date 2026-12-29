// Logika OCR Foto & Analisis Komposisi (Anggota 3)

const photoInput = document.getElementById('photo-input');
const ocrStatus = document.getElementById('ocr-status');
const ingredientsInput = document.getElementById('ingredients-input');
const analyzeBtn = document.getElementById('analyze-btn');

let lastShareText = '';

// Isi contoh produk 1-klik
window.loadSample = function (type) {
  if (typeof sampleProducts !== 'undefined' && sampleProducts[type] && ingredientsInput) {
    ingredientsInput.value = sampleProducts[type];
  }
};

// Escape karakter khusus untuk RegExp
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Pencocokan kata kunci yang lebih akurat (hindari salah deteksi di tengah kata, mis. "oat" di "benzoat")
function matchKeyword(text, keyword) {
  const escaped = escapeRegExp(keyword.toLowerCase());
  const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
  return regex.test(text);
}

// Fitur Scan Foto Komposisi menggunakan Tesseract.js
if (photoInput) {
  photoInput.addEventListener('change', async function (e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      ocrStatus.textContent = '❌ File harus berupa gambar (JPG/PNG/WebP).';
      photoInput.value = '';
      return;
    }

    if (typeof Tesseract === 'undefined') {
      ocrStatus.textContent = '❌ Pustaka OCR belum siap. Silakan ketik komposisi secara manual.';
      photoInput.value = '';
      return;
    }

    ocrStatus.textContent = '⏳ Sedang membaca teks dari foto...';
    try {
      const result = await Tesseract.recognize(file, 'ind+eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            ocrStatus.textContent = `⏳ Membaca teks: ${Math.round(m.progress * 100)}%`;
          }
        }
      });

      const cleanedText = result.data.text
        .replace(/[\r\n]+/g, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim();

      const letterCount = (cleanedText.match(/[a-zA-Z]/g) || []).length;
      const confidence = typeof result.data.confidence === 'number' ? result.data.confidence : 100;

      if (!cleanedText || letterCount < 5 || confidence < 35) {
        ingredientsInput.value = '';
        ocrStatus.textContent = '⚠️ Foto tidak terbaca sebagai label komposisi makanan. Pastikan foto jelas dan berisi teks komposisi.';
      } else {
        ingredientsInput.value = cleanedText;
        ocrStatus.textContent = '✅ Teks berhasil dibaca! Silakan klik Analisis Keamanan Bahan.';
      }
    } catch (err) {
      ocrStatus.textContent = '❌ Gagal membaca foto. Silakan ketik komposisi secara manual.';
    } finally {
      photoInput.value = '';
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
    const foundItems = [];
    const dangerNames = [];
    const warnNames = [];

    ingredientsDB.forEach((item) => {
      const matchedKeywords = item.keywords.filter((kw) => matchKeyword(rawText, kw));
      if (matchedKeywords.length === 0) return;

      const isAllergyMatch = selectedAllergies.includes(item.allergyTag);

      let priority = 3;
      let badge = '🟢 Aman';
      let cardStyle = 'bg-emerald-50 border-emerald-200';

      if (isAllergyMatch) {
        priority = 1;
        badge = '🔴 Peringatan Alergi';
        cardStyle = 'bg-rose-50 border-rose-300';
        dangerCount++;
        dangerNames.push(item.name);
      } else if (item.level === 'waspada') {
        priority = 2;
        badge = '🟡 Waspada / Batasi';
        cardStyle = 'bg-amber-50 border-amber-200';
        warnCount++;
        warnNames.push(item.name);
      }

      foundItems.push({ item, matchedKeywords, badge, cardStyle, priority });
    });

    // Urutkan agar Peringatan Alergi tampil paling atas
    foundItems.sort((a, b) => a.priority - b.priority);

    foundItems.forEach(({ item, matchedKeywords, badge, cardStyle }) => {
      const card = document.createElement('div');
      card.className = `result-card p-5 rounded-2xl border ${cardStyle} space-y-2`;
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold uppercase text-slate-500">${item.category}</span>
          <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-white shadow-sm shrink-0">${badge}</span>
        </div>
        <h4 class="font-bold text-slate-900 text-lg">${item.name}</h4>
        <p class="text-sm text-slate-700">${item.desc}</p>
        <p class="text-xs text-slate-500 pt-1">Terdeteksi pada label: <span class="font-semibold text-slate-700">${matchedKeywords.join(', ')}</span></p>
      `;
      resultCards.appendChild(card);
    });

    if (foundItems.length === 0) {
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
    } else if (foundItems.length === 0) {
      summaryBanner.className = 'p-5 rounded-2xl border bg-slate-50 border-slate-300 text-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Belum Dapat Dipastikan';
      summaryDesc.textContent = 'Tidak ada bahan yang cocok di database kami. Pastikan input berupa daftar komposisi makanan yang jelas.';
    } else {
      summaryBanner.className = 'p-5 rounded-2xl border bg-emerald-50 border-emerald-300 text-emerald-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Relatif Aman Dikonsumsi';
      summaryDesc.textContent = 'Tidak ditemukan bahan pemicu alergi atau pengawet berisiko tinggi.';
    }

    const foundNames = foundItems.map((entry) => entry.item.name);
    const shareLines = [
      '*Hasil Cek AmanMakan*',
      `Status: ${summaryTitle.textContent}`,
      dangerNames.length ? `🔴 Pemicu Alergi: ${dangerNames.join(', ')}` : null,
      warnNames.length ? `🟡 Perlu Dibatasi: ${warnNames.join(', ')}` : null,
      foundNames.length === 0 ? '🟢 Tidak ditemukan bahan berisiko tinggi.' : null
    ].filter(Boolean);

    lastShareText = encodeURIComponent(shareLines.join('\n'));
    resultSection.classList.remove('hidden');
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (typeof window.saveHistory === 'function') {
      window.saveHistory(summaryTitle.textContent, foundNames);
    }
  });
}

// Bagikan ke WhatsApp
document.getElementById('share-wa-btn')?.addEventListener('click', () => {
  if (!lastShareText) {
    alert('Silakan lakukan analisis komposisi terlebih dahulu sebelum membagikan.');
    return;
  }
  window.open(`https://wa.me/?text=${lastShareText}`, '_blank');
});
