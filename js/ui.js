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
