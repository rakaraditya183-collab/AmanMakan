// Script Navigasi Mobile, Kamus Populer & Riwayat (Anggota 4)

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Render Kamus Bahan Populer dari database.js
function renderDictionary() {
  const dictList = document.getElementById('dictionary-list');
  if (!dictList || typeof ingredientsDB === 'undefined') return;

  dictList.innerHTML = '';
  ingredientsDB.slice(0, 6).forEach((item) => {
    const card = document.createElement('div');
    card.className = 'bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2';
    card.innerHTML = `
      <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">${item.category}</span>
      <h3 class="font-bold text-slate-900">${item.name}</h3>
      <p class="text-sm text-slate-600">${item.desc}</p>
    `;
    dictList.appendChild(card);
  });
}

// Simpan & Tampilkan Riwayat Pengecekan
window.saveHistory = function (status, items) {
  const history = JSON.parse(localStorage.getItem('amanmakan_history')) || [];
  history.unshift({
    date: new Date().toLocaleString('id-ID'),
    status,
    items: items.join(', ') || 'Tidak ada bahan berisiko'
  });
  localStorage.setItem('amanmakan_history', JSON.stringify(history.slice(0, 5)));
  renderHistory();
};

function renderHistory() {
  const historyList = document.getElementById('history-list');
  if (!historyList) return;
  const history = JSON.parse(localStorage.getItem('amanmakan_history')) || [];

  if (history.length === 0) {
    historyList.innerHTML = '<p class="text-slate-500">Belum ada riwayat pengecekan.</p>';
    return;
  }

  historyList.innerHTML = history
    .map(
      (h) => `
    <div class="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div>
        <p class="font-bold text-slate-800">${h.status}</p>
        <p class="text-xs text-slate-500">Bahan: ${h.items}</p>
      </div>
      <span class="text-xs text-slate-400">${h.date}</span>
    </div>`
    )
    .join('');
}

document.getElementById('clear-history-btn')?.addEventListener('click', () => {
  localStorage.removeItem('amanmakan_history');
  renderHistory();
});

document.addEventListener('DOMContentLoaded', () => {
  renderDictionary();
  renderHistory();
});
