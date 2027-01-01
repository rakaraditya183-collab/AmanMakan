(() => {
  // Ganti URL ini dengan URL Cloudflare Worker Anda setelah deploy
  const AI_WORKER_URL = 'https://amanmakan.rakaraditya183.workers.dev';
  const AI_TIMEOUT_MS = 20000;

  const aiBtn = document.getElementById('ai-explain-btn');
  const aiStatus = document.getElementById('ai-status');
  const aiSection = document.getElementById('ai-result-section');
  const aiAlertBox = document.getElementById('ai-allergy-alert');
  const aiList = document.getElementById('ai-result-list');
  const aiNote = document.getElementById('ai-result-note');
  const ingredientsInput = document.getElementById('ingredients-input');
  const productNameInput = document.getElementById('product-name');
  const analyzeBtn = document.getElementById('analyze-btn');

  if (!aiBtn || !aiSection || !aiList) return;

  let isRequesting = false;
  let lastIngredients = ingredientsInput ? ingredientsInput.value : '';
  let lastProduct = productNameInput ? productNameInput.value : '';

  const CATEGORY_LABELS = {
    umum: 'Bahan Umum',
    gula: 'Gula / Pemanis',
    pengawet: 'Pengawet',
    pewarna: 'Pewarna',
    penguat_rasa: 'Penguat Rasa',
    lainnya: 'Lainnya',
    tidak_diketahui: 'Tidak Diketahui'
  };

  function setAiStatus(message, type) {
    if (!aiStatus) return;
    aiStatus.textContent = message || '';
    aiStatus.className = 'text-xs mt-2';
    if (type === 'error') {
      aiStatus.classList.add('text-rose-600', 'font-medium');
    } else if (type === 'loading') {
      aiStatus.classList.add('text-emerald-700', 'font-medium');
    } else {
      aiStatus.classList.add('text-slate-500');
    }
  }

  function clearAiResult() {
    aiSection.classList.add('hidden');
    const existingSummary = document.getElementById('ai-summary-card');
    if (existingSummary) existingSummary.remove();
    aiList.replaceChildren();
    if (aiNote) aiNote.textContent = '';
    if (aiAlertBox) {
      aiAlertBox.classList.add('hidden');
      aiAlertBox.textContent = '';
    }
    setAiStatus('', 'idle');
  }

  function getSelectedAllergies() {
    return Array.from(document.querySelectorAll('.allergy-checkbox:checked')).map((el) =>
      String(el.value || '').toLowerCase()
    );
  }

  function matchesUserAllergy(alergen, selectedAllergies) {
    if (!alergen) return false;
    const normalized = String(alergen).toLowerCase();
    if (selectedAllergies.includes(normalized)) return true;
    if (normalized === 'kedelai' && selectedAllergies.includes('kacang')) return true;
    return false;
  }

  function isHiddenSugar(nama, sinyalGulaList) {
    if (!nama || !Array.isArray(sinyalGulaList) || sinyalGulaList.length === 0) return false;
    const lowerNama = String(nama).toLowerCase();
    return sinyalGulaList.some((s) => {
      const lowerS = String(s).toLowerCase();
      return lowerNama.includes(lowerS) || lowerS.includes(lowerNama);
    });
  }

  function renderAiResult(data) {
    const bahanList = Array.isArray(data?.bahan) ? data.bahan : [];
    const sinyalGulaList = Array.isArray(data?.sinyal_gula_tersembunyi)
      ? data.sinyal_gula_tersembunyi
      : [];
    const selectedAllergies = getSelectedAllergies();
    const matchedAllergens = [];

    const existingSummary = document.getElementById('ai-summary-card');
    if (existingSummary) existingSummary.remove();

    const allergenCount = bahanList.filter((b) => Boolean(b.alergen)).length;
    const pengawetCount = bahanList.filter((b) => b.kategori === 'pengawet').length;
    const pewarnaCount = bahanList.filter((b) => b.kategori === 'pewarna').length;
    const gulaTersembunyiCount = sinyalGulaList.length;

    const summaryCard = document.createElement('div');
    summaryCard.id = 'ai-summary-card';
    summaryCard.className = 'p-4 rounded-xl border border-emerald-200 bg-white space-y-2';

    const summaryTitle = document.createElement('p');
    summaryTitle.className = 'text-xs font-bold uppercase tracking-wide text-emerald-800';
    summaryTitle.textContent = 'Ringkasan Temuan AI';

    const summaryText = document.createElement('p');
    summaryText.className = 'text-sm text-slate-700 leading-relaxed';
    summaryText.textContent =
      data?.ringkasan_temuan || 'Ringkasan temuan belum tersedia.';

    const summaryStats = document.createElement('p');
    summaryStats.className = 'text-xs font-medium text-slate-600';
    summaryStats.textContent =
      `Alergen: ${allergenCount} • Gula tersembunyi: ${gulaTersembunyiCount} • Pengawet: ${pengawetCount} • Pewarna: ${pewarnaCount}`;

    summaryCard.appendChild(summaryTitle);
    summaryCard.appendChild(summaryText);
    summaryCard.appendChild(summaryStats);

    if (sinyalGulaList.length > 0) {
      const sugarListText = document.createElement('p');
      sugarListText.className = 'text-xs text-amber-800 font-medium';
      sugarListText.textContent = `Sinyal gula tersembunyi: ${sinyalGulaList.join(', ')}`;
      summaryCard.appendChild(sugarListText);
    }

    aiSection.insertBefore(summaryCard, aiList);

    aiList.replaceChildren();

    if (bahanList.length === 0) {
      const emptyItem = document.createElement('p');
      emptyItem.className = 'text-sm text-slate-600';
      emptyItem.textContent = 'Tidak ada rincian bahan yang dapat ditampilkan oleh AI.';
      aiList.appendChild(emptyItem);
    } else {
      bahanList.forEach((item) => {
        const card = document.createElement('div');
        const isMatch = matchesUserAllergy(item.alergen, selectedAllergies);
        const hiddenSugar = isHiddenSugar(item.nama, sinyalGulaList);
        if (isMatch && item.alergen && !matchedAllergens.includes(item.alergen)) {
          matchedAllergens.push(item.alergen);
        }

        card.className = isMatch
          ? 'p-4 rounded-xl border border-rose-300 bg-rose-50/70 space-y-1.5'
          : 'p-4 rounded-xl border border-slate-200 bg-white space-y-1.5';

        const header = document.createElement('div');
        header.className = 'flex flex-wrap items-center justify-between gap-2';

        const title = document.createElement('h4');
        title.className = 'text-sm font-bold text-slate-900';
        title.textContent = item.nama || 'Bahan tidak diketahui';

        const badges = document.createElement('div');
        badges.className = 'flex flex-wrap gap-1.5';

        const catBadge = document.createElement('span');
        catBadge.className =
          'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700';
        catBadge.textContent = CATEGORY_LABELS[item.kategori] || 'Tidak Diketahui';
        badges.appendChild(catBadge);

        if (hiddenSugar) {
          const sugarBadge = document.createElement('span');
          sugarBadge.className =
            'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-pink-100 text-pink-800';
          sugarBadge.textContent = 'Gula Tersembunyi';
          badges.appendChild(sugarBadge);
        }

        if (item.alergen) {
          const allergenBadge = document.createElement('span');
          allergenBadge.className = isMatch
            ? 'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-600 text-white'
            : 'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800';
          allergenBadge.textContent = `Alergen: ${item.alergen}`;
          badges.appendChild(allergenBadge);
        }

        header.appendChild(title);
        header.appendChild(badges);

        const desc = document.createElement('p');
        desc.className = 'text-xs text-slate-600 leading-relaxed';
        desc.textContent = item.penjelasan || '';

        card.appendChild(header);
        card.appendChild(desc);
        aiList.appendChild(card);
      });
    }

    if (aiAlertBox) {
      if (matchedAllergens.length > 0) {
        aiAlertBox.textContent = `Peringatan AI: Terdeteksi potensi alergen yang sesuai dengan profil Anda (${matchedAllergens.join(', ')}).`;
        aiAlertBox.classList.remove('hidden');
      } else {
        aiAlertBox.classList.add('hidden');
        aiAlertBox.textContent = '';
      }
    }

    if (aiNote) {
      aiNote.textContent =
        data?.catatan ||
        'Penjelasan ini bersifat edukasi awal dan bukan pengganti label asli kemasan atau saran medis.';
    }

    aiSection.classList.remove('hidden');
  }

  async function handleAiExplain() {
    if (isRequesting) return;

    const komposisi = ingredientsInput ? ingredientsInput.value.trim() : '';
    if (!komposisi) {
      setAiStatus('Masukkan komposisi bahan terlebih dahulu.', 'error');
      return;
    }

    if (komposisi.length > 3000) {
      setAiStatus('Komposisi terlalu panjang (maksimal 3000 karakter untuk AI).', 'error');
      return;
    }

    isRequesting = true;
    aiBtn.disabled = true;
    aiBtn.classList.add('opacity-60', 'cursor-not-allowed');
    setAiStatus('Memuat penjelasan AI... (maksimal 20 detik)', 'loading');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);

    try {
      const response = await fetch(AI_WORKER_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ komposisi }),
        signal: controller.signal
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result || !Array.isArray(result.bahan)) {
        const errMsg = result?.error || 'Penjelasan AI tidak tersedia saat ini.';
        throw new Error(errMsg);
      }

      renderAiResult(result);
      setAiStatus('Penjelasan AI berhasil dimuat.', 'idle');
    } catch (err) {
      if (err?.name === 'AbortError') {
        setAiStatus('Permintaan AI melebihi batas waktu 20 detik. Analisis biasa tetap berlaku.', 'error');
      } else {
        setAiStatus(
          `${err?.message || 'Gagal memuat penjelasan AI.'} Analisis biasa tetap berlaku.`,
          'error'
        );
      }
    } finally {
      clearTimeout(timeoutId);
      isRequesting = false;
      aiBtn.disabled = false;
      aiBtn.classList.remove('opacity-60', 'cursor-not-allowed');
    }
  }

  aiBtn.addEventListener('click', handleAiExplain);

  if (ingredientsInput) {
    ingredientsInput.addEventListener('input', () => {
      lastIngredients = ingredientsInput.value;
      clearAiResult();
    });
  }

  if (productNameInput) {
    productNameInput.addEventListener('input', () => {
      lastProduct = productNameInput.value;
      clearAiResult();
    });
  }

  if (analyzeBtn) {
    analyzeBtn.addEventListener('click', () => {
      clearAiResult();
    });
  }

  // Deteksi perubahan teks komposisi/produk dari kode lain (misal contoh atau barcode)
  setInterval(() => {
    const currentIngredients = ingredientsInput ? ingredientsInput.value : '';
    const currentProduct = productNameInput ? productNameInput.value : '';
    if (currentIngredients !== lastIngredients || currentProduct !== lastProduct) {
      lastIngredients = currentIngredients;
      lastProduct = currentProduct;
      clearAiResult();
    }
  }, 400);
})();
