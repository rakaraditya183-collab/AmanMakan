// UI/UX (Anggota 2): interaksi tampilan saja, tidak mengubah logika analisis
(() => {
  const input = document.getElementById('ingredients-input');
  if (!input) return;

  // Pratinjau bahan sebagai label kecil
  const preview = document.createElement('div');
  preview.className = 'ing-preview';
  preview.setAttribute('aria-live', 'polite');
  input.after(preview);

  const render = () => {
    const items = input.value.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
    preview.replaceChildren(...items.map(text => {
      const chip = document.createElement('span');
      chip.textContent = text;
      return chip;
    }));
    document.getElementById('analyze-btn').classList.toggle('ready', items.length > 0);
  };
  input.addEventListener('input', render);
  // Contoh produk dan OCR mengisi teks lewat kode, jadi cek berkala
  let last = input.value;
  setInterval(() => {
    if (input.value !== last) { last = input.value; render(); }
  }, 300);

  // Maskot memberi tips saat diketuk
  const mascot = document.querySelector('.mascot');
  if (!mascot) return;
  const tips = [
    'Halo! Ketuk aku untuk tips.',
    'Bahan ditulis urut dari yang paling banyak.',
    'Kasein dan whey berasal dari susu.',
    'Foto label di tempat terang agar terbaca.',
    'Tetap baca label asli, ya!'
  ];
  const bubble = document.createElement('button');
  bubble.type = 'button';
  bubble.className = 'bubble';
  bubble.textContent = tips[0];
  mascot.parentElement.append(bubble);
  let i = 0;
  const next = () => { bubble.textContent = tips[++i % tips.length]; };
  bubble.addEventListener('click', next);
  mascot.addEventListener('click', next);
})();

// Reaksi hasil analisis dan kartu muncul saat di-scroll
window.addEventListener('load', () => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const title = document.getElementById('summary-title');
  const banner = document.getElementById('summary-banner');

  if (title && banner) {
    new MutationObserver(() => {
      const t = title.textContent;
      // Urutan penting: bahaya dicek lebih dulu agar tidak terbaca "aman"
      banner.dataset.mood =
        /bahaya|alergi|hindari|tidak aman/i.test(t) ? 'bad' :
        /batasi|waspada/i.test(t) ? 'warn' :
        /belum/i.test(t) ? 'unknown' :
        /aman/i.test(t) ? 'ok' : 'unknown';
      setTimeout(() => banner.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }), 100);
    }).observe(title, { childList: true });
  }

  if (calm || !('IntersectionObserver' in window)) return;
  const seen = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.animate(
        [{ opacity: 0, translate: '0 30px' }, { opacity: 1, translate: '0 0' }],
        { duration: 450, delay: i * 90, easing: 'ease-out', fill: 'backwards' }
      );
      seen.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('#dictionary-list > div, .guide').forEach(el => seen.observe(el));
});
