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
    resultCards.innerHTML = '';

    if (isEstimate) {
      const warnBanner = document.createElement('div');
      warnBanner.className =
        'col-span-full p-4 rounded-2xl border-2 border-amber-400 bg-amber-50 text-amber-950 space-y-1';
      warnBanner.innerHTML = `
        <div class="font-bold text-sm">⚠️ Perkiraan dari Data — Belum Terverifikasi Label Kemasan</div>
        <p class="text-xs text-amber-900">Komposisi resmi tidak tersedia di Open Food Facts. Pengguna <strong>wajib mengecek fisik kemasan</strong> sebelum dikonsumsi (terutama jika memiliki alergi).</p>
      `;
      resultCards.appendChild(warnBanner);
    }

    if (aiData.ringkasan_temuan || aiData.catatan) {
      const aiSummaryCard = document.createElement('div');
      aiSummaryCard.className =
        'col-span-full p-5 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-2';
      aiSummaryCard.innerHTML = `
        <div class="text-xs font-bold uppercase text-emerald-700">Analisis AI AmanMakan</div>
        ${aiData.ringkasan_temuan ? `<p class="text-sm text-slate-800">${escapeHtml(aiData.ringkasan_temuan)}</p>` : ''}
        ${aiData.catatan ? `<p class="text-xs text-slate-600 border-t border-slate-100 pt-2"><strong>Catatan:</strong> ${escapeHtml(aiData.catatan)}</p>` : ''}
      `;
      resultCards.appendChild(aiSummaryCard);
    }

    bahanList.forEach((b) => {
      const status = String(b.status || 'aman').toLowerCase();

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
    } else {
      summaryBanner.className =
        'p-5 rounded-2xl border bg-emerald-50 border-emerald-300 text-emerald-900 flex flex-col md:flex-row md:items-center justify-between gap-4';
      summaryTitle.textContent = 'Relatif Aman Dikonsumsi';
      summaryDesc.textContent = 'Tidak ditemukan bahan pemicu alergi atau bahan berisiko tinggi.';
    }

    resultSection.classList.remove('hidden');
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  window.analyzeWithAI = async function (payload) {
    const bodyPayload =
      payload && typeof payload === 'object' ? { ...payload } : { komposisi: String(payload || '') };

    const res = await fetch(AI_WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyPayload)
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
    renderAIResult(data);
    return data;
  };
})();
