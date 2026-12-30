// Logika OCR Foto & Analisis Komposisi (Anggota 3)

const photoInput = document.getElementById('photo-input');
const ocrStatus = document.getElementById('ocr-status');
const ingredientsInput = document.getElementById('ingredients-input');
const analyzeBtn = document.getElementById('analyze-btn');

let lastShareText = '';

// Kata kunci benda/bahan yang jelas tidak dapat dimakan
const nonEdibleKeywords = [
  'besi', 'baja', 'logam', 'metal', 'iron', 'steel', 'aluminium', 'tembaga', 'timah',
  'plastik', 'plastic', 'kaca', 'glass', 'kayu', 'wood', 'batu', 'stone', 'semen',
  'tanah', 'pasir', 'karet', 'rubber', 'kertas', 'paper', 'kain', 'paku', 'kawat',
  'sabun', 'soap', 'detergen', 'deterjen', 'detergent', 'pemutih', 'bleach',
  'racun', 'poison', 'toxic', 'baterai', 'battery', 'oli', 'bensin', 'cat', 'lem', 'inedible'
];

// Isi contoh produk 1-klik
window.loadSample = function (type) {
  if (typeof sampleProducts !== 'undefined' && sampleProducts[type] && ingredientsInput) {
    ingredientsInput.value = sampleProducts[type];
  }
};

// Kata kunci tabel informasi nilai gizi (ketika user memfoto tabel nutrisi, bukan daftar komposisi)
const nutritionTableKeywords = [
  'nilai gizi', 'nutrition facts', 'takaran saji', 'serving size', 'energi total',
  'lemak total', 'lemak jenuh', 'karbohidrat', 'natrium', 'sodium', 'kalori',
  'kkal', 'kcal', 'akg', 'serat pangan', 'kolesterol', 'protein'
];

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

      if (!cleanedText) {
        ocrStatus.textContent = '⚠️ Teks tidak terbaca dari foto. Silakan ketik komposisi atau nama makanan secara manual.';
      } else if (letterCount < 8 || confidence < 50) {
        ingredientsInput.value = cleanedText;
        ocrStatus.textContent = '⚠️ Teks kurang jelas (tanpa label lengkap), silakan periksa lalu klik Analisis Keamanan Bahan.';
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

    // Cek apakah input mengandung kata kunci benda/bahan yang tidak dapat dimakan
    const matchedNonEdible = nonEdibleKeywords.filter((kw) => matchKeyword(rawText, kw));
    if (matchedNonEdible.length > 0) {
      summaryBanner.className = 'p-5 rounded-2xl border bg-rose-100 border-rose-400 text-rose-950 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Tidak Dapat Dimakan (Bukan Makanan)';
      summaryDesc.textContent = `Terdeteksi unsur non-pangan (${matchedNonEdible.join(', ')}). Produk atau benda ini tidak aman untuk dikonsumsi.`;
      resultCards.innerHTML = `
        <div class="result-card p-5 rounded-2xl border bg-rose-50 border-rose-300 space-y-2 col-span-full">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold uppercase text-rose-600">Non-Pangan / Tidak Dapat Dimakan</span>
            <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-white shadow-sm shrink-0">⛔ Dilarang Konsumsi</span>
          </div>
          <h4 class="font-bold text-slate-900 text-lg">Bukan Bahan Makanan</h4>
          <p class="text-sm text-slate-700">Terdeteksi kata kunci non-pangan: <span class="font-semibold">${matchedNonEdible.join(', ')}</span>. Pastikan Anda memindai label komposisi makanan atau minuman.</p>
        </div>
      `;
      lastShareText = encodeURIComponent(
        `*Hasil Cek AmanMakan*\nStatus: ${summaryTitle.textContent}\n⛔ Terdeteksi unsur non-pangan: ${matchedNonEdible.join(', ')}`
      );
      resultSection.classList.remove('hidden');
      resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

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
<<<<<<< HEAD
      resultCards.innerHTML = '<p class="text-slate-600 col-span-full">Teks tidak dikenali sebagai daftar komposisi makanan. Pastikan foto atau teks yang dimasukkan adalah label komposisi makanan/minuman.</p>';
=======
      const matchedNutrition = nutritionTableKeywords.filter((kw) => matchKeyword(rawText, kw));
      if (matchedNutrition.length > 0) {
        resultCards.innerHTML = `
          <div class="result-card p-5 rounded-2xl border bg-amber-50 border-amber-200 space-y-2 col-span-full">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase text-amber-700">Informasi Nilai Gizi</span>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-white shadow-sm shrink-0">📊 Tabel Nutrisi</span>
            </div>
            <h4 class="font-bold text-slate-900 text-lg">Terdeteksi Tabel Nilai Gizi (Bukan Daftar Komposisi)</h4>
            <p class="text-sm text-slate-700">Sistem membaca istilah nutrisi (<span class="font-semibold">${matchedNutrition.join(', ')}</span>). Untuk mendeteksi alergen & bahan tambahan secara akurat, silakan foto bagian <strong>Komposisi / Ingredients</strong> pada kemasan.</p>
          </div>
        `;
      } else {
        resultCards.innerHTML = '<p class="text-slate-600 col-span-full">Teks tidak dikenali sebagai daftar komposisi makanan. Pastikan foto atau teks yang dimasukkan adalah label komposisi makanan/minuman.</p>';
      }
>>>>>>> 31da61ececf34704d0742fb8737fe3aa4260d61f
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
      const matchedNutrition = nutritionTableKeywords.filter((kw) => matchKeyword(rawText, kw));
      if (matchedNutrition.length > 0) {
        summaryBanner.className = 'p-5 rounded-2xl border bg-amber-50 border-amber-300 text-amber-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
        summaryTitle.textContent = 'Terdeteksi Tabel Nilai Gizi';
        summaryDesc.textContent = 'Untuk cek alergen, foto bagian Komposisi/Ingredients pada kemasan.';
      } else {
        summaryBanner.className = 'p-5 rounded-2xl border bg-slate-50 border-slate-300 text-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4';
        summaryTitle.textContent = 'Belum Dapat Dipastikan';
        summaryDesc.textContent = 'Tidak ada bahan yang cocok di database kami. Pastikan input berupa daftar komposisi makanan yang jelas.';
      }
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
      foundNames.length === 0
        ? 'ℹ️ Teks tidak dikenali sebagai komposisi makanan yang valid.'
        : (dangerNames.length === 0 && warnNames.length === 0 ? '🟢 Tidak ditemukan bahan berisiko tinggi.' : null)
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
