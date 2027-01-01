// Integrasi Worker AI & Tampilan Hasil Utama (AmanMakan)
(function () {
  const AI_WORKER_URL = 'https://amanmakan.rakaraditya183.workers.dev';

  function escapeHtml(unsafe) {
    if (typeof unsafe !== 'string') return String(unsafe ?? '');
    return unsafe
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function matchLocalIngredient(name) {
    if (typeof ingredientsDB === 'undefined' || !Array.isArray(ingredientsDB)) return null;
    const lower = String(name || '').toLowerCase();
    return (
      ingredientsDB.find((item) =>
        item.keywords.some((kw) => lower.includes(kw.toLowerCase()))
      ) || null
    );
  }

  function renderAIResult(aiData) {
    const resultSection = document.getElementById('analysis-result');
    const resultCards = document.getElementById('result-cards');
    const summaryBanner = document.getElementById('summary-banner');
    const summaryTitle = document.getElementById('summary-title');
    const summaryDesc = document.getElementById('summary-desc');
    if (!resultSection || !resultCards || !summaryBanner || !summaryTitle || !summaryDesc) return;

    const selectedAllergies = Array.from(document.querySelectorAll('.allergy-checkbox:checked')).map(
      (el) => el.value
    );
    const isEstimate = aiData.sumber_data === 'perkiraan_data';
    const bahanList = Array.isArray(aiData.bahan) ? aiData.bahan : [];
    const summaryRaw = String(aiData.ringkasan_temuan || '');
    const isNonEdible =
      aiData.bukan_makanan === true ||
      bahanList.some((b) => String(b.status || '').toLowerCase() === 'bukan_makanan') ||
      /bukan\s+(bahan\s+)?(pangan|makanan)|tidak\s+dapat\s+dimakan|alat\s+masak/i.test(summaryRaw);

    let dangerCount = 0;
    let warnCount = 0;
    let nonEdibleCount = 0;
    let unknownCount = 0;
    resultCards.innerHTML = '';

    if (isEstimate) {
      const warnBanner = document.createElement('div');
      warnBanner.className =
        'col-span-full p-4 rounded-2xl border-2 border-amber-400 bg-amber-50 text-amber-950 space-y-1';
      warnBanner.innerHTML = `
        <div class="font-bold text-sm">⚠️ Perkiraan dari Data — Belum Terverifikasi Label Kemasan</div>
        <p class="text-xs text-amber-900">Komposisi resmi belum tersedia. Pengguna <strong>wajib mengecek fisik kemasan</strong> sebelum dikonsumsi, terutama jika memiliki alergi.</p>
      `;
      resultCards.appendChild(warnBanner);
    }

    if (aiData.ringkasan_temuan || aiData.catatan) {
      const noteCard = document.createElement('div');
      noteCard.className =
        'col-span-full p-4 rounded-2xl border border-slate-200 bg-white text-sm text-slate-700 space-y-1.5';
      noteCard.innerHTML = `
        ${aiData.ringkasan_temuan ? `<p>${escapeHtml(aiData.ringkasan_temuan)}</p>` : ''}
        ${aiData.catatan ? `<p class="text-xs text-slate-500"><strong>Catatan:</strong> ${escapeHtml(aiData.catatan)}</p>` : ''}
      `;
      resultCards.appendChild(noteCard);
    }

    bahanList.forEach((b) => {
      let status = String(b.status || '').toLowerCase();
      if (status === 'alergi' && selectedAllergies.length === 0) {
        status = 'waspada';
      }

      let badge = '🟢 Aman';
      let cardStyle = 'bg-emerald-50 border-emerald-200';
      if (status === 'bukan_makanan' || (isNonEdible && status === 'waspada')) {
        badge = '⛔ Bukan Makanan';
        cardStyle = 'bg-rose-50 border-rose-300';
        nonEdibleCount++;
      } else if (status === 'alergi') {
        badge = '🔴 Peringatan Alergi';
        cardStyle = 'bg-rose-50 border-rose-300';
        dangerCount++;
      } else if (status === 'waspada' || status === 'bahaya') {
        badge = '🟡 Bahaya / Perlu Diwaspadai';
        cardStyle = 'bg-amber-50 border-amber-200';
        warnCount++;
      } else if (status !== 'aman') {
        badge = '⚪ Belum Pasti';
        cardStyle = 'bg-slate-50 border-slate-300';
        unknownCount++;
      }

      const card = document.createElement('div');
      card.className = `result-card p-5 rounded-2xl border ${cardStyle} space-y-2`;
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold uppercase text-slate-500">${escapeHtml(b.fungsi || 'Bahan')}</span>
          <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-white shadow-sm shrink-0">${badge}</span>
        </div>
        <h4 class="font-bold text-slate-900 text-lg">${escapeHtml(b.nama)}</h4>
        <p class="text-sm text-slate-700">${escapeHtml(b.penjelasan || '')}</p>
      `;
      resultCards.appendChild(card);
    });

    if (isNonEdible || nonEdibleCount > 0) {
      summaryBanner.className =
        'p-5 rounded-2xl border bg-rose-100 border-rose-400 text-rose-950 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Tidak Dapat Dimakan (Bukan Makanan)';
      summaryDesc.textContent = 'Input terdeteksi bukan bahan makanan/minuman yang layak dikonsumsi.';
    } else if (dangerCount > 0) {
      summaryBanner.className =
        'p-5 rounded-2xl border bg-rose-50 border-rose-300 text-rose-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Tidak Disarankan (Terdeteksi Pemicu Alergi!)';
      summaryDesc.textContent = `Ditemukan ${dangerCount} bahan pemicu alergi sesuai profil Anda.`;
    } else if (warnCount > 0 || isEstimate) {
      summaryBanner.className =
        'p-5 rounded-2xl border bg-amber-50 border-amber-300 text-amber-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = isEstimate
        ? 'Perkiraan dari Data — Belum Terverifikasi Label Kemasan'
        : 'Perlu Diwaspadai (Mengandung Bahan Tambahan)';
      summaryDesc.textContent = isEstimate
        ? 'Wajib cek fisik kemasan sebelum dikonsumsi, terutama bagi pemilik alergi.'
        : `Ditemukan ${warnCount} bahan yang perlu diwaspadai.`;
    } else if (unknownCount > 0) {
      summaryBanner.className =
        'p-5 rounded-2xl border bg-slate-50 border-slate-300 text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Belum Bisa Dipastikan';
      summaryDesc.textContent = 'Ada bahan yang belum bisa dinilai. Cek label kemasan.';
    } else {
      summaryBanner.className =
        'p-5 rounded-2xl border bg-emerald-50 border-emerald-300 text-emerald-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Relatif Aman Dikonsumsi';
      summaryDesc.textContent = 'Tidak ditemukan bahan pemicu alergi atau bahan berisiko tinggi.';
    }

    resultSection.classList.remove('hidden');
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (typeof window.saveHistory === 'function') {
      const itemNames = bahanList.map((b) => b.nama).filter(Boolean);
      window.saveHistory(summaryTitle.textContent, itemNames);
    }
  }

  let isAiBusy = false;

  function setAiLoading(loading) {
    const analyzeBtn = document.getElementById('analyze-btn');
    const barcodeSearchBtn = document.getElementById('barcode-search-btn');
    const startScanBtn = document.getElementById('start-scan-btn');
    const resultSection = document.getElementById('analysis-result');
    const resultCards = document.getElementById('result-cards');
    const summaryBanner = document.getElementById('summary-banner');
    const summaryTitle = document.getElementById('summary-title');
    const summaryDesc = document.getElementById('summary-desc');

    [analyzeBtn, barcodeSearchBtn, startScanBtn].forEach((btn) => {
      if (!btn) return;
      btn.disabled = loading;
      btn.classList.toggle('opacity-60', loading);
      btn.classList.toggle('cursor-not-allowed', loading);
    });

    if (analyzeBtn) {
      if (loading) {
        if (!analyzeBtn.dataset.defaultLabel) {
          analyzeBtn.dataset.defaultLabel = analyzeBtn.textContent.trim() || 'Analisis Keamanan Bahan';
        }
        analyzeBtn.innerHTML = `
          <svg class="animate-spin h-5 w-5 inline mr-2" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
          </svg>
          Menganalisis dengan AI...
        `;
      } else {
        analyzeBtn.textContent = analyzeBtn.dataset.defaultLabel || 'Analisis Keamanan Bahan';
      }
    }

    if (loading && resultSection && summaryBanner && summaryTitle && summaryDesc && resultCards) {
      summaryBanner.className =
        'p-5 rounded-2xl border bg-emerald-50 border-emerald-200 text-emerald-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Sedang Menganalisis dengan AI...';
      summaryDesc.textContent = 'Mohon tunggu sebentar hingga hasil analisis selesai.';
      resultCards.innerHTML = `
        <div class="col-span-full p-6 rounded-2xl border border-emerald-100 bg-white flex items-center justify-center gap-3 text-emerald-800 text-sm font-semibold">
          <svg class="animate-spin h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
          </svg>
          <span>Memproses komposisi dan profil alergi...</span>
        </div>
      `;
      resultSection.classList.remove('hidden');
      resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  window.analyzeWithAI = async function (payload) {
    if (isAiBusy) {
      throw new Error('Analisis AI masih berlangsung, mohon tunggu sebentar.');
    }
    isAiBusy = true;
    setAiLoading(true);

    try {
      const bodyPayload =
        payload && typeof payload === 'object' ? { ...payload } : { komposisi: String(payload || '') };
      if (!Array.isArray(bodyPayload.profil_alergi)) {
        bodyPayload.profil_alergi = Array.from(document.querySelectorAll('.allergy-checkbox:checked')).map(
          (el) => el.value
        );
      }

      const res = await fetch(AI_WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload),
        signal: AbortSignal.timeout(20000)
      });
      if (!res.ok) {
        let errDetail = `Worker AI error (${res.status})`;
        try {
          const errJson = await res.json();
          if (errJson?.error) errDetail = `${errDetail}: ${errJson.error}`;
        } catch (_) {}
        throw new Error(errDetail);
      }
      const data = await res.json();
      if (!data.bukan_makanan && !data.bahan?.length) {
        throw new Error('Bahan tidak terbaca. Cek label kemasan.');
      }
      renderAIResult(data);
      return data;
    } catch (err) {
      document.getElementById('summary-title').textContent = 'Belum Bisa Dipastikan';
      document.getElementById('summary-desc').textContent = 'Analisis gagal. Jangan anggap aman.';
      document.getElementById('result-cards').innerHTML = '';
      throw err;
    } finally {
      isAiBusy = false;
      setAiLoading(false);
    }
  };
})();
