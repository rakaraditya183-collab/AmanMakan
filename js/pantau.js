// Logika Daftar, Filter & Simulasi Status Laporan (Anggota 3: Pantau Status)

const defaultReports = [
  {
    id: 'LW-101',
    name: 'Andi Pratama',
    category: 'Lampu Jalan Mati',
    location: 'Jl. Imam Bonjol, dekat Simpang Lima',
    desc: 'Lampu penerangan jalan mati total sejak 3 hari lalu.',
    status: 'Diproses',
    date: '28/12/2026'
  },
  {
    id: 'LW-102',
    name: 'Siti Rahma',
    category: 'Jalan Rusak',
    location: 'Jl. Nakula I, depan Gerbang Kampus',
    desc: 'Lubang cukup dalam di tengah jalan, membahayakan pengendara motor.',
    status: 'Menunggu',
    date: '29/12/2026'
  },
  {
    id: 'LW-103',
    name: 'Rizky Akbar',
    category: 'Sampah Menumpuk',
    location: 'Pasar Bulu, sisi timur',
    desc: 'Tumpukan sampah belum diangkut dan menimbulkan bau tidak sedap.',
    status: 'Selesai',
    date: '27/12/2026'
  }
];

function getReports() {
  const saved = localStorage.getItem('laporwarga_reports');
  if (!saved) {
    localStorage.setItem('laporwarga_reports', JSON.stringify(defaultReports));
    return defaultReports;
  }
  return JSON.parse(saved);
}

function getStatusBadge(status) {
  if (status === 'Selesai') return 'bg-emerald-100 text-emerald-800';
  if (status === 'Diproses') return 'bg-amber-100 text-amber-800';
  return 'bg-slate-200 text-slate-700';
}

window.renderReports = function () {
  const listEl = document.getElementById('report-list');
  const searchVal = (document.getElementById('search-input')?.value || '').toLowerCase();
  const filterVal = document.getElementById('filter-status')?.value || 'Semua';

  const reports = getReports();

  // Update statistik di Hero
  document.getElementById('stat-total').textContent = reports.length;
  document.getElementById('stat-process').textContent = reports.filter((r) => r.status === 'Diproses').length;
  document.getElementById('stat-done').textContent = reports.filter((r) => r.status === 'Selesai').length;

  const filtered = reports.filter((r) => {
    const matchStatus = filterVal === 'Semua' || r.status === filterVal;
    const matchSearch =
      r.id.toLowerCase().includes(searchVal) ||
      r.location.toLowerCase().includes(searchVal) ||
      r.category.toLowerCase().includes(searchVal);
    return matchStatus && matchSearch;
  });

  listEl.innerHTML = '';
  if (filtered.length === 0) {
    listEl.innerHTML = '<p class="text-slate-500 col-span-full text-center py-8">Tidak ada laporan yang cocok.</p>';
    return;
  }

  filtered.forEach((report) => {
    const card = document.createElement('div');
    card.className = 'report-card bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4';
    card.innerHTML = `
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">${report.id}</span>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full ${getStatusBadge(report.status)}">${report.status}</span>
        </div>
        <h3 class="font-bold text-slate-900">${report.category}</h3>
        <p class="text-xs text-slate-500">📍 ${report.location}</p>
        <p class="text-sm text-slate-600">${report.desc}</p>
      </div>
      <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
        <span>Oleh: ${report.name}</span>
        <span>${report.date}</span>
      </div>
    `;
    listEl.appendChild(card);
  });
};

document.addEventListener('DOMContentLoaded', () => {
  window.renderReports();
  document.getElementById('search-input')?.addEventListener('input', window.renderReports);
  document.getElementById('filter-status')?.addEventListener('change', window.renderReports);
});
