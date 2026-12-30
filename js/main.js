// Script Navigasi Mobile, Kamus Populer & Riwayat (Anggota 4)

const HISTORY_KEY = 'amanmakan_history';
const MAX_HISTORY = 5;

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

const ALLERGY_LABELS = {
  susu: 'Alergi Susu',
  kacang: 'Alergi Kacang/Kedelai',
  gluten: 'Alergi Gluten/Gandum',
  anak: 'Anak-Anak (Sensitif Pewarna)'
};

function formatAllergies(allergies) {
  if (!Array.isArray(allergies) || allergies.length === 0) return '';
  return allergies.map((tag) => ALLERGY_LABELS[tag] || tag).join(', ');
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
    const allKeywords = extractUniqueKeywords(item.keywords);
    const visibleKeywords = allKeywords.slice(0, 5);
    const hiddenKeywords = allKeywords.slice(5);

    const card = document.createElement('div');
    card.className = 'bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2.5 flex flex-col';
    // Elemen pertama wajib badge kategori agar terbaca oleh filter & ikon pada ui.js
    card.innerHTML = `
      <span class="inline-block self-start text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">${escapeHtml(item.category)}</span>
      <h3 class="font-bold text-slate-900">${escapeHtml(item.name)}</h3>
      <p class="text-sm text-slate-600 flex-1">${escapeHtml(item.desc)}</p>
      <div class="pt-2.5 mt-auto border-t border-slate-100 flex flex-col gap-1.5 text-xs">
        <span class="inline-flex self-start items-center px-2 py-0.5 rounded-md border font-semibold ${levelMeta.badgeClass}">${levelMeta.label}</span>
        ${
          visibleKeywords.length > 0
            ? `<span class="text-slate-500">Sering tertulis: <strong class="font-medium text-slate-700">${escapeHtml(visibleKeywords.join(', '))}</strong>${
                hiddenKeywords.length > 0
                  ? ` <span class="text-slate-400">(+${hiddenKeywords.length} istilah lain)</span><span class="sr-only">, ${escapeHtml(hiddenKeywords.join(', '))}</span>`
                  : ''
              }</span>`
            : ''
        }
      </div>
    `;
    dictList.appendChild(card);
  });

  if (dictCount) {
    dictCount.textContent = `Tersedia ${ingredientsDB.length} istilah bahan, alergen, & zat tambahan dalam kamus.`;
  }
}

function setupDictionaryLiveCount() {
  const kamusSection = document.getElementById('kamus');
  const dictList = document.getElementById('dictionary-list');
  const dictCount = document.getElementById('dictionary-count');
  if (!kamusSection || !dictList || !dictCount || typeof ingredientsDB === 'undefined') return;

  const updateCount = () => {
    const cards = Array.from(dictList.children);
    if (cards.length === 0) return;
    const visible = cards.filter((card) => card.style.display !== 'none').length;
    if (visible === cards.length) {
      dictCount.textContent = `Tersedia ${cards.length} istilah bahan, alergen, & zat tambahan dalam kamus.`;
    } else {
      dictCount.textContent = `Menampilkan ${visible} dari ${cards.length} istilah bahan, alergen, & zat tambahan.`;
    }
  };

  kamusSection.addEventListener('input', (event) => {
    if (event.target.matches('.dict-tools input')) {
      requestAnimationFrame(updateCount);
    }
  });

  kamusSection.addEventListener('click', (event) => {
    if (event.target.closest('.dict-tools button')) {
      requestAnimationFrame(updateCount);
    }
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
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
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
  const emptyFallback = /belum|nilai gizi/i.test(status || '')
    ? 'Tidak ada bahan yang cocok di database'
    : 'Tidak ada bahan berisiko';

  history.unshift({
    id: Date.now(),
    date: new Date().toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }),
    status: status || 'Hasil Pengecekan',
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
    historyCount.textContent = history.length > 0 ? `(${history.length}/${MAX_HISTORY} tersimpan)` : '';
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
      const input = document.getElementById('ingredients-input');
      if (input) {
        input.value = entry.rawInput;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }

      if (Array.isArray(entry.allergies)) {
        document.querySelectorAll('.allergy-checkbox').forEach((checkbox) => {
          checkbox.checked = entry.allergies.includes(checkbox.value);
        });
      }

      window.location.hash = '#cek';
      requestAnimationFrame(() => {
        setTimeout(() => input?.focus(), 30);
      });
    }
  });

  clearBtn?.addEventListener('click', () => {
    if (getHistory().length === 0) return;
    if (!window.confirm('Hapus semua riwayat pengecekan terakhir?')) return;
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // Abaikan jika localStorage dibatasi
    }
    renderHistory();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenu();
  renderDictionary();
  setupDictionaryLiveCount();
  renderHistory();
  setupHistoryActions();
});
