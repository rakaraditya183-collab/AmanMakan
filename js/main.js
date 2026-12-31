// Script Navigasi Mobile, Kamus Populer & Riwayat (Anggota 4)

const HISTORY_KEY = 'amanmakan_history';

const ALLERGY_LABELS = {
  susu: 'Alergi Susu',
  kacang: 'Alergi Kacang/Kedelai',
  gluten: 'Alergi Gluten/Gandum',
  telur: 'Alergi Telur',
  seafood: 'Alergi Seafood / Ikan',
  wijen: 'Alergi Wijen',
  anak: 'Anak-Anak (Sensitif Pewarna)',
  gula: 'Diet Rendah Gula',
  mustard: 'Alergi Mustard',
  seledri: 'Alergi Seledri',
  jagung: 'Alergi Jagung'
};

const FALLBACK_ALLERGY_ICONS = {
  telur: 'M12 3c4 0 6.5 5 6.5 9.5a6.5 6.5 0 1 1-13 0C5.5 8 8 3 12 3z',
  seafood: 'M3 12s3.5-5 9.5-5c4 0 7 3 8.5 5-1.5 2-4.5 5-8.5 5-6 0-9.5-5-9.5-5zm13.5-.5h.01M3 8l2.5 4L3 16',
  wijen: 'M12 3c2.5 2.5 3.5 5.5 3.5 8.5S14.2 19 12 21c-2.2-2-3.5-6.5-3.5-9.5S9.5 5.5 12 3zm-4.5 9c1.5 1.5 2 3.5 1.5 5.5M16.5 12c-1.5 1.5-2 3.5-1.5 5.5'
};

const SAMPLE_LABELS = {
  snack: 'Snack Keju',
  minuman: 'Minuman Jeruk',
  biskuit: 'Biskuit Cokelat/Wijen',
  mie: 'Mi Instan',
  sosis: 'Sosis Daging',
  esKrim: 'Es Krim',
  saus: 'Saus Tomat',
  permen: 'Permen Stroberi',
  minumanEnergi: 'Minuman Energi',
  rotiKacang: 'Roti Kacang',
  sereal: 'Sereal Sarapan',
  kopiKemasan: 'Kopi Kemasan',
  nugget: 'Nugget Ayam',
  cokelat: 'Cokelat Kacang',
  produkDiet: 'Minuman Diet',
  keripik: 'Keripik Keju',
  yogurtMinum: 'Yogurt Minum',
  snackAnakBiasa: 'Snack Anak Biasa',
  snackAnakSehat: 'Snack Anak Sehat',
  minumanManis: 'Minuman Manis',
  minumanSehat: 'Minuman Sehat'
};

const DICT_GROUPS = [
  {
    id: 'susu',
    label: 'Susu',
    tone: '#2D7FB8',
    tint: '#E6F3FB',
    icon: 'M9 3h6M9 3v4l-2 3v11h10V10l-2-3V3M7 13h10',
    match: /susu/i
  },
  {
    id: 'kacang',
    label: 'Kacang & Kedelai',
    tone: '#A8652A',
    tint: '#FBEFE3',
    icon: 'M12 3c4 0 5 4 3 7 3 3 3 11-3 11s-6-8-3-11c-2-3-1-7 3-7z',
    match: /kacang|kedelai|lupin/i
  },
  {
    id: 'gluten',
    label: 'Gluten',
    tone: '#9A7A0A',
    tint: '#FBF4D9',
    icon: 'M12 22V8M12 8c-3-1-3-4 0-6 3 2 3 5 0 6M12 14c-4 0-6-2-6-5 4 0 6 2 6 5zm0 0c4 0 6-2 6-5-4 0-6 2-6 5z',
    match: /gluten/i
  },
  {
    id: 'telur-seafood',
    label: 'Telur & Seafood',
    tone: '#0E7490',
    tint: '#E0F2FE',
    icon: 'M12 3c4.2 0 7 4.8 7 9.5A7 7 0 0 1 5 12.5C5 7.8 7.8 3 12 3z',
    match: /telur|seafood|ikan/i
  },
  {
    id: 'alergen-lain',
    label: 'Alergen Lain',
    tone: '#B45309',
    tint: '#FEF3C7',
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    match: /alergen (wijen|mustard|seledri|jagung)/i
  },
  {
    id: 'gula-pemanis',
    label: 'Gula & Pemanis',
    tone: '#BE185D',
    tint: '#FCE7F3',
    icon: 'M12 2l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6z',
    match: /gula|pemanis/i
  },
  {
    id: 'pewarna',
    label: 'Pewarna',
    tone: '#7C3AED',
    tint: '#EDE9FE',
    icon: 'M12 3a9 9 0 0 0 0 18c1.5 0 2.5-1 2.5-2.3 0-.6-.2-1.1-.6-1.5-.4-.4-.6-.9-.6-1.5 0-1.1.9-2 2-2H17a4 4 0 0 0 4-4c0-3.9-4-6.7-9-6.7z',
    match: /pewarna/i
  },
  {
    id: 'pengawet',
    label: 'Pengawet',
    tone: '#C2410C',
    tint: '#FFEDD5',
    icon: 'M12 9v4m0 4h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
    match: /pengawet/i
  },
  {
    id: 'penyedap-lemak',
    label: 'Penyedap, Perisa & Lemak',
    tone: '#047857',
    tint: '#D1FAE5',
    icon: 'M4 12h16M7 7h10M9 17h6',
    match: /penyedap|penguat rasa|perisa|garam|lemak/i
  },
  {
    id: 'stimulan-khusus',
    label: 'Stimulan & Khusus',
    tone: '#B91C1C',
    tint: '#FEE2E2',
    icon: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
    match: /stimulan|hewani|alkohol/i
  },
  {
    id: 'bahan-alami',
    label: 'Bahan & Bumbu Alami',
    tone: '#15803D',
    tint: '#DCFCE7',
    icon: 'M12 21V9m0 0C12 5 8 3 4 4c0 4 2 7 8 5zm0 0c0-4 4-6 8-5 0 4-2 7-8 5z',
    match: /bahan alami|bahan nabati|bumbu alami/i
  },
  {
    id: 'aditif-nutrisi',
    label: 'Aditif & Nutrisi',
    tone: '#1F7A4D',
    tint: '#E6F4EC',
    icon: 'M12 5v14M5 12h14',
    match: /./
  }
];

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getLevelMeta(level) {
  if (level === 'bahaya') {
    return {
      label: '🔴 Perlu Dihindari',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200'
    };
  }
  if (level === 'waspada') {
    return {
      label: '🟡 Waspada / Batasi',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200'
    };
  }
  return {
    label: '🟢 Relatif Aman',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  };
}

function getDictGroup(category) {
  const text = String(category || '');
  return DICT_GROUPS.find((group) => group.match.test(text)) || DICT_GROUPS[DICT_GROUPS.length - 1];
}

function extractUniqueKeywords(keywords) {
  if (!Array.isArray(keywords)) return [];
  const cleaned = [];
  const seen = new Set();

  keywords.forEach((kw) => {
    const clean = String(kw).replace(/[.,)]+$/g, '').trim();
    const key = clean.toLowerCase();
    if (clean && !seen.has(key)) {
      seen.add(key);
      cleaned.push(clean);
    }
  });

  return cleaned;
}

function formatAllergies(allergies) {
  if (!Array.isArray(allergies) || allergies.length === 0) return '';
  return allergies.map((tag) => ALLERGY_LABELS[tag] || tag).join(', ');
}

function navigateToChecker(rawText, allergies) {
  const input = document.getElementById('ingredients-input');
  if (input && typeof rawText === 'string') {
    input.value = rawText;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  if (Array.isArray(allergies)) {
    document.querySelectorAll('.allergy-checkbox').forEach((checkbox) => {
      checkbox.checked = allergies.includes(checkbox.value);
    });
  }

  window.location.hash = '#cek';
  requestAnimationFrame(() => {
    setTimeout(() => input?.focus(), 30);
  });
}

function formatSampleName(key) {
  if (SAMPLE_LABELS[key]) return SAMPLE_LABELS[key];
  return String(key)
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (ch) => ch.toUpperCase())
    .trim();
}

// Lengkapi ikon untuk profil alergi tambahan bila belum diisi oleh ui.js
function setupMissingAllergyIcons() {
  document.querySelectorAll('.allergy-checkbox').forEach((box) => {
    const label = box.parentElement;
    if (!label || label.querySelector('.pill-icon')) return;
    const path = FALLBACK_ALLERGY_ICONS[box.value];
    if (!path) return;

    const icon = document.createElement('span');
    icon.className = 'pill-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = `<svg viewBox="0 0 24 24"><path d="${path}"/></svg>`;
    box.after(icon);
  });
}

// Lengkapi pilihan dropdown agar seluruh contoh produk di database.js dapat diuji dari UI
function setupSampleSelector() {
  if (typeof sampleProducts === 'undefined' || !sampleProducts) return;
  const keys = Object.keys(sampleProducts);
  if (keys.length === 0) return;

  const firstSampleBtn = document.querySelector('#cek button[onclick^="loadSample"]');
  const btnGroup = firstSampleBtn ? firstSampleBtn.parentElement : null;
  if (!btnGroup || document.getElementById('sample-select')) return;

  const select = document.createElement('select');
  select.id = 'sample-select';
  select.setAttribute('aria-label', 'Pilih contoh produk dari database');
  select.className =
    'min-h-[44px] px-3 py-2 bg-white border border-emerald-200 rounded-[0.65rem] text-sm font-semibold text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 cursor-pointer';

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = `Pilih ${keys.length} Contoh Produk...`;
  select.append(placeholder);

  keys.forEach((key) => {
    const option = document.createElement('option');
    option.value = key;
    option.textContent = formatSampleName(key);
    select.append(option);
  });

  select.addEventListener('change', () => {
    const key = select.value;
    if (!key) return;
    if (typeof window.loadSample === 'function') {
      window.loadSample(key);
    } else {
      const input = document.getElementById('ingredients-input');
      if (input && sampleProducts[key]) {
        input.value = sampleProducts[key];
      }
    }
    const input = document.getElementById('ingredients-input');
    input?.dispatchEvent(new Event('input', { bubbles: true }));
  });

  btnGroup.addEventListener('click', (event) => {
    const btn = event.target.closest('button[onclick^="loadSample"]');
    if (!btn) return;
    const match = btn.getAttribute('onclick')?.match(/loadSample\(['"]([^'"]+)['"]\)/);
    if (match && keys.includes(match[1])) {
      select.value = match[1];
    }
  });

  btnGroup.append(select);
}

// 1. Navigasi Menu Mobile (Fallback & Aksesibilitas)
function setupMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!mobileMenuBtn || !mobileMenu) return;

  const setMenuOpen = (isOpen) => {
    mobileMenu.classList.toggle('hidden', !isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Tutup Menu' : 'Buka Menu');
  };

  mobileMenuBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    const isCurrentlyHidden = mobileMenu.classList.contains('hidden');
    setMenuOpen(isCurrentlyHidden);
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (event) => {
    if (
      !mobileMenu.classList.contains('hidden') &&
      !mobileMenu.contains(event.target) &&
      !mobileMenuBtn.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      setMenuOpen(false);
      mobileMenuBtn.focus();
    }
  });

  window.addEventListener('hashchange', () => {
    if (!mobileMenu.classList.contains('hidden')) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && !mobileMenu.classList.contains('hidden')) {
      setMenuOpen(false);
    }
  });
}

// 2. Render Kamus Bahan Populer dari js/database.js
function renderDictionary() {
  const dictList = document.getElementById('dictionary-list');
  const dictCount = document.getElementById('dictionary-count');
  if (!dictList) return;

  if (typeof ingredientsDB === 'undefined' || !Array.isArray(ingredientsDB) || ingredientsDB.length === 0) {
    dictList.innerHTML =
      '<p class="text-slate-500 col-span-full text-center py-6">Data kamus bahan belum tersedia.</p>';
    if (dictCount) dictCount.textContent = '';
    return;
  }

  dictList.innerHTML = '';

  ingredientsDB.forEach((item) => {
    const levelMeta = getLevelMeta(item.level);
    const group = getDictGroup(item.category);
    const allKeywords = extractUniqueKeywords(item.keywords);
    const visibleKeywords = allKeywords.slice(0, 5);
    const hiddenKeywords = allKeywords.slice(5);
    const sampleToTest = allKeywords[0] || item.name;

    const card = document.createElement('div');
    card.className = 'bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2.5 flex flex-col';
    card.dataset.group = group.id;
    card.dataset.searchText = [
      item.category,
      item.name,
      item.desc,
      levelMeta.label,
      allKeywords.join(' ')
    ]
      .join(' ')
      .toLowerCase();
    card.style.setProperty('--tone', group.tone);
    card.style.setProperty('--tint', group.tint);

    // Elemen pertama wajib badge kategori agar terbaca oleh ui.js sebelum diperbarui
    card.innerHTML = `
      <span class="inline-block self-start text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">${escapeHtml(item.category)}</span>
      <h3 class="font-bold text-slate-900">${escapeHtml(item.name)}</h3>
      <p class="text-sm text-slate-600 flex-1">${escapeHtml(item.desc)}</p>
      <div class="pt-2.5 mt-auto border-t border-slate-100 flex flex-col gap-2 text-xs">
        <span class="inline-flex self-start items-center px-2 py-0.5 rounded-md border font-semibold ${levelMeta.badgeClass}">${levelMeta.label}</span>
        ${
          visibleKeywords.length > 0
            ? `<span class="text-slate-500">Sering tertulis: <strong class="font-medium text-slate-700">${escapeHtml(visibleKeywords.join(', '))}</strong>${
                hiddenKeywords.length > 0
                  ? ` <span class="text-slate-400">(+${hiddenKeywords.length} istilah lain)</span>`
                  : ''
              }</span>`
            : ''
        }
        <button type="button" data-dict-test="${escapeHtml(sampleToTest)}" class="self-start mt-1 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-lg transition">
          Uji di Cek Komposisi
        </button>
      </div>
    `;
    dictList.appendChild(card);
  });

  if (dictCount) {
    dictCount.textContent = `Tersedia ${ingredientsDB.length} istilah bahan, alergen, & zat tambahan dalam kamus.`;
  }
}

// Perluas filter kamus agar seluruh kategori tersebar merata (tidak menumpuk di "Tambahan")
function setupDictionaryFiltersAndActions() {
  const kamusSection = document.getElementById('kamus');
  const dictList = document.getElementById('dictionary-list');
  const dictCount = document.getElementById('dictionary-count');
  if (!kamusSection || !dictList) return;

  dictList.addEventListener('click', (event) => {
    const testBtn = event.target.closest('button[data-dict-test]');
    if (!testBtn) return;
    navigateToChecker(testBtn.dataset.dictTest, null);
  });

  const enhanceDictionary = () => {
    const cards = Array.from(dictList.children).filter((el) => el.dataset.group);
    if (cards.length === 0) return;

    const existingTools = kamusSection.querySelector('.dict-tools');
    if (existingTools?.dataset.enhanced === 'true') return;

    // Sesuaikan ikon & warna tiap kartu sesuai kelompok kategori
    cards.forEach((card) => {
      const group = DICT_GROUPS.find((g) => g.id === card.dataset.group) || DICT_GROUPS[DICT_GROUPS.length - 1];
      card.style.setProperty('--tone', group.tone);
      card.style.setProperty('--tint', group.tint);
      const iconEl = card.querySelector('.dict-icon');
      if (iconEl) {
        iconEl.innerHTML = `<svg viewBox="0 0 24 24"><path d="${group.icon}"/></svg>`;
      }
    });

    let emptyEl = kamusSection.querySelector('.dict-empty');
    if (!emptyEl) {
      emptyEl = document.createElement('p');
      emptyEl.className = 'dict-empty';
      emptyEl.textContent = 'Istilah belum ada di kamus.';
      emptyEl.hidden = true;
      dictList.after(emptyEl);
    }

    const oldSearch = existingTools?.querySelector('input');
    const initialQuery = oldSearch ? oldSearch.value : '';

    const tools = document.createElement('div');
    tools.className = 'dict-tools';
    tools.dataset.enhanced = 'true';

    const search = document.createElement('input');
    search.type = 'search';
    search.value = initialQuery;
    search.placeholder = 'Cari istilah atau kode E, misalnya whey, E102, HFCS...';
    search.setAttribute('aria-label', 'Cari istilah kamus');
    tools.append(search);

    let activeGroup = 'semua';

    const applyFilter = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;

      cards.forEach((card) => {
        const matchesGroup = activeGroup === 'semua' || card.dataset.group === activeGroup;
        const searchable = card.dataset.searchText || card.textContent.toLowerCase();
        const matchesQuery = !q || searchable.includes(q);
        const visible = matchesGroup && matchesQuery;
        card.style.display = visible ? '' : 'none';
        if (visible) shown++;
      });

      emptyEl.hidden = shown > 0;
      if (dictCount) {
        dictCount.textContent =
          shown === cards.length
            ? `Tersedia ${cards.length} istilah bahan, alergen, & zat tambahan dalam kamus.`
            : `Menampilkan ${shown} dari ${cards.length} istilah bahan, alergen, & zat tambahan.`;
      }
    };

    const groupCounts = new Map();
    cards.forEach((card) => {
      const id = card.dataset.group || 'aditif-nutrisi';
      groupCounts.set(id, (groupCounts.get(id) || 0) + 1);
    });

    const filterOptions = [
      { id: 'semua', label: 'Semua', count: cards.length },
      ...DICT_GROUPS.filter((g) => (groupCounts.get(g.id) || 0) > 0).map((g) => ({
        id: g.id,
        label: g.label,
        count: groupCounts.get(g.id)
      }))
    ];

    filterOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = `${opt.label} (${opt.count})`;
      btn.setAttribute('aria-pressed', String(opt.id === activeGroup));
      btn.addEventListener('click', () => {
        activeGroup = opt.id;
        tools.querySelectorAll('button').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        applyFilter();
      });
      tools.append(btn);
    });

    search.addEventListener('input', applyFilter);

    if (existingTools) {
      existingTools.replaceWith(tools);
    } else {
      dictList.before(tools);
    }

    applyFilter();
  };

  // Tangkap langsung saat ui.js menyisipkan .dict-tools pada window.load agar tidak berkedip
  const observer = new MutationObserver(() => {
    const tools = kamusSection.querySelector('.dict-tools');
    if (tools && tools.dataset.enhanced !== 'true') {
      observer.disconnect();
      enhanceDictionary();
    }
  });
  observer.observe(kamusSection, { childList: true });

  window.addEventListener('load', () => {
    setTimeout(() => {
      observer.disconnect();
      enhanceDictionary();
    }, 0);
  });
}

// 3. Penyimpanan & Tampilan Riwayat Pengecekan (localStorage)
function getHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setHistory(history) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Abaikan jika penyimpanan browser penuh atau dibatasi
  }
}

window.saveHistory = function (status, items) {
  const history = getHistory();
  const itemText = Array.isArray(items)
    ? items.join(', ')
    : String(items || '');
  const rawInput = document.getElementById('ingredients-input')?.value?.trim() || '';
  const allergies = Array.from(document.querySelectorAll('.allergy-checkbox:checked'))
    .map((el) => el.value);
  const normalizedStatus = status || 'Hasil Pengecekan';
  const emptyFallback = /belum|nilai gizi/i.test(normalizedStatus)
    ? 'Tidak ada bahan yang cocok di database'
    : 'Tidak ada bahan berisiko';

  const currentAllergiesKey = [...allergies].sort().join(',');
  const duplicateIndex = history.findIndex((entry) => {
    const entryAllergiesKey = Array.isArray(entry.allergies)
      ? [...entry.allergies].sort().join(',')
      : '';
    return (
      (entry.rawInput || '') === rawInput &&
      (entry.status || '') === normalizedStatus &&
      entryAllergiesKey === currentAllergiesKey
    );
  });

  if (duplicateIndex !== -1) {
    history.splice(duplicateIndex, 1);
  }

  history.unshift({
    id: Date.now(),
    date: new Date().toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }),
    status: normalizedStatus,
    items: itemText || emptyFallback,
    rawInput,
    allergies
  });

  setHistory(history);
  renderHistory();
};

function renderHistory() {
  const historyList = document.getElementById('history-list');
  const historyCount = document.getElementById('history-count');
  const clearBtn = document.getElementById('clear-history-btn');
  if (!historyList) return;

  const history = getHistory();

  if (historyCount) {
    historyCount.textContent = history.length > 0 ? `(${history.length} tersimpan)` : '';
  }

  if (clearBtn) {
    clearBtn.disabled = history.length === 0;
  }

  if (history.length === 0) {
    historyList.innerHTML =
      '<p class="text-slate-500">Belum ada riwayat pengecekan. Silakan analisis komposisi makanan di menu Cek Komposisi.</p>';
    return;
  }

  historyList.innerHTML = history
    .map((h, index) => {
      const profileText = formatAllergies(h.allergies);
      // Urutan penting: judul status harus berada sebelum teks "Bahan:" agar ui.js membaca status secara akurat
      return `
    <div class="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="space-y-1">
        <p class="font-bold text-slate-800">${escapeHtml(h.status)}</p>
        <p class="text-xs text-slate-500">Bahan: ${escapeHtml(h.items)}</p>
        ${profileText ? `<p class="text-xs text-slate-500">Profil aktif: ${escapeHtml(profileText)}</p>` : ''}
      </div>
      <div class="flex flex-wrap items-center gap-2 sm:justify-end shrink-0">
        <span class="text-xs text-slate-400 mr-1">${escapeHtml(h.date)}</span>
        ${h.rawInput ? `<button type="button" data-action="reload" data-index="${index}" class="text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg transition">Cek Ulang</button>` : ''}
        <button type="button" data-action="delete" data-index="${index}" aria-label="Hapus riwayat ini" class="text-xs font-semibold text-slate-600 bg-slate-50 hover:bg-rose-50 hover:text-rose-600 border border-slate-200 hover:border-rose-200 px-2.5 py-1 rounded-lg transition">Hapus</button>
      </div>
    </div>`;
    })
    .join('');
}

function setupHistoryActions() {
  const historyList = document.getElementById('history-list');
  const clearBtn = document.getElementById('clear-history-btn');

  historyList?.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const index = Number(button.dataset.index);
    const history = getHistory();
    if (!Number.isInteger(index) || index < 0 || index >= history.length) return;

    if (button.dataset.action === 'delete') {
      history.splice(index, 1);
      setHistory(history);
      renderHistory();
      return;
    }

    if (button.dataset.action === 'reload' && history[index].rawInput) {
      const entry = history[index];
      navigateToChecker(
        entry.rawInput,
        Array.isArray(entry.allergies) ? entry.allergies : null
      );
    }
  });

  clearBtn?.addEventListener('click', () => {
    if (getHistory().length === 0) return;
    if (!window.confirm('Hapus semua riwayat pengecekan?')) return;
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // Abaikan jika localStorage dibatasi
    }
    renderHistory();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === HISTORY_KEY) {
      renderHistory();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenu();
  setupMissingAllergyIcons();
  setupSampleSelector();
  renderDictionary();
  setupDictionaryFiltersAndActions();
  renderHistory();
  setupHistoryActions();
});
