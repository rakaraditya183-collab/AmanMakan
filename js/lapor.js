// Logika Form Pengaduan & Generate Kode Tiket (Anggota 1: Form & Logika Tiket)

const reportForm = document.getElementById('report-form');
const ticketAlert = document.getElementById('ticket-alert');
const newTicketCode = document.getElementById('new-ticket-code');

if (reportForm) {
  reportForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('reporter-name').value.trim();
    const category = document.getElementById('report-category').value;
    const location = document.getElementById('report-location').value.trim();
    const desc = document.getElementById('report-desc').value.trim();

    // Generate kode tiket unik, misal: LW-482
    const ticketId = 'LW-' + Math.floor(100 + Math.random() * 900);

    const newReport = {
      id: ticketId,
      name,
      category,
      location,
      desc,
      status: 'Menunggu',
      date: new Date().toLocaleDateString('id-ID')
    };

    const existing = JSON.parse(localStorage.getItem('laporwarga_reports')) || [];
    existing.unshift(newReport);
    localStorage.setItem('laporwarga_reports', JSON.stringify(existing));

    newTicketCode.textContent = ticketId;
    ticketAlert.classList.remove('hidden');
    reportForm.reset();

    if (typeof window.renderReports === 'function') {
      window.renderReports();
    }
  });
}
