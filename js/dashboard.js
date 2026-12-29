// Logika Dashboard Grafik & Misi Hijau (Anggota 3: Dashboard & Gamifikasi)

const missions = [
  { id: 'm1', title: 'Bawa tumbler ke sekolah', points: 20 },
  { id: 'm2', title: 'Jalan kaki / bersepeda / naik angkutan umum', points: 30 },
  { id: 'm3', title: 'Matikan lampu & cabut charger sebelum pergi', points: 15 },
  { id: 'm4', title: 'Tidak menggunakan sedotan & kantong plastik', points: 25 }
];

let completedMissions = JSON.parse(localStorage.getItem('jejakhijau_missions')) || [];
let emissionChart = null;

function renderMissions() {
  const missionList = document.getElementById('mission-list');
  const totalPointsEl = document.getElementById('total-points');
  const heroPointsEl = document.getElementById('hero-points');

  missionList.innerHTML = '';
  let totalPoints = 0;

  missions.forEach((mission) => {
    const isDone = completedMissions.includes(mission.id);
    if (isDone) totalPoints += mission.points;

    const item = document.createElement('label');
    item.className = `mission-card flex items-center justify-between p-3.5 rounded-xl border cursor-pointer ${
      isDone ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'
    }`;

    item.innerHTML = `
      <div class="flex items-center gap-3">
        <input type="checkbox" ${isDone ? 'checked' : ''} class="w-4 h-4 accent-emerald-600" />
        <span class="text-sm font-medium ${isDone ? 'line-through text-slate-500' : 'text-slate-800'}">
          ${mission.title}
        </span>
      </div>
      <span class="text-xs font-bold text-emerald-700">+${mission.points} pts</span>
    `;

    item.querySelector('input').addEventListener('change', () => toggleMission(mission.id));
    missionList.appendChild(item);
  });

  totalPointsEl.textContent = totalPoints;
  heroPointsEl.textContent = totalPoints;
}

function toggleMission(id) {
  if (completedMissions.includes(id)) {
    completedMissions = completedMissions.filter((m) => m !== id);
  } else {
    completedMissions.push(id);
  }
  localStorage.setItem('jejakhijau_missions', JSON.stringify(completedMissions));
  renderMissions();
}

window.updateEmissionChart = function (data) {
  const ctx = document.getElementById('emission-chart').getContext('2d');
  const values = [data.transport, data.electricity, data.plastic];

  if (emissionChart) {
    emissionChart.data.datasets[0].data = values;
    emissionChart.update();
    return;
  }

  emissionChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Transportasi', 'Listrik & Gadget', 'Plastik'],
      datasets: [{
        label: 'Emisi (kg CO₂)',
        data: values,
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
};

// Inisialisasi saat halaman dibuka
document.addEventListener('DOMContentLoaded', () => {
  renderMissions();
  const saved = JSON.parse(localStorage.getItem('jejakhijau_last_emission')) || {
    transport: 0.55,
    electricity: 0.9,
    plastic: 0.16,
    total: 1.61
  };
  document.getElementById('hero-emission').textContent = `${saved.total} kg`;
  window.updateEmissionChart(saved);
});
