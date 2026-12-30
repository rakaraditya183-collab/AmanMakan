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

// Pemilih tema dan teks besar, pilihan disimpan di browser
(() => {
  const root = document.documentElement;
  const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  const bar = document.createElement('div');
  bar.className = 'theme-bar';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Pengaturan tampilan');

  const themes = [['ceria', '🌞 Ceria'], ['kebun', '🌿 Kebun'], ['senja', '🌸 Senja']];
  const buttons = themes.map(([id, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', () => setTheme(id));
    bar.append(b);
    return [id, b];
  });
  function setTheme(id) {
    root.dataset.theme = id;
    save('am-theme', id);
    buttons.forEach(([k, b]) => b.setAttribute('aria-pressed', k === id));
  }

  const big = document.createElement('button');
  big.type = 'button';
  big.textContent = '🔠 Teks Besar';
  const setBig = on => {
    root.classList.toggle('big-text', on);
    big.setAttribute('aria-pressed', on);
    save('am-big', on ? '1' : '0');
  };
  big.addEventListener('click', () => setBig(!root.classList.contains('big-text')));
  bar.append(big);

  document.querySelector('header').after(bar);
  const stored = load('am-theme');
  setTheme(themes.some(t => t[0] === stored) ? stored : 'ceria');
  setBig(load('am-big') === '1');
})();

// Mode dashboard: menu samping/bawah, satu tampilan per menu, ringkasan riwayat
(() => {
  const views = [['hero', '🏠', 'Dashboard'], ['cek', '🔍', 'Cek'], ['kamus', '📖', 'Kamus'], ['riwayat', '🕘', 'Riwayat']];
  if (!views.every(([id]) => document.getElementById(id))) return;
  document.body.classList.add('dash');

  const nav = document.createElement('nav');
  nav.className = 'dash-nav';
  nav.setAttribute('aria-label', 'Menu dashboard');
  views.forEach(([id, icon, label]) => {
    const a = document.createElement('a');
    a.href = '#' + id;
    const i = document.createElement('span');
    i.textContent = icon;
    a.append(i, label);
    nav.append(a);
  });
  document.body.append(nav);

  const show = () => {
    const hash = location.hash.slice(1);
    const current = views.some(v => v[0] === hash) ? hash : 'hero';
    views.forEach(([id]) => document.getElementById(id).classList.toggle('view-active', id === current));
    nav.querySelectorAll('a').forEach(a => {
      if (a.hash === '#' + current) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    requestAnimationFrame(() => window.scrollTo(0, 0));
  };
  addEventListener('hashchange', show);
  show();

  // Kartu ringkasan, dihitung dari daftar riwayat yang tampil
  const history = document.getElementById('history-list');
  const stats = document.createElement('div');
  stats.className = 'stats';
  const cards = [['total', 'Pengecekan tersimpan'], ['ok', 'Relatif aman'], ['warn', 'Perlu dibatasi'], ['bad', 'Bahaya alergi']].map(([key, label]) => {
    const card = document.createElement('a');
    card.href = '#riwayat';
    card.className = 'stat stat-' + key;
    const num = document.createElement('b');
    const text = document.createElement('span');
    text.textContent = label;
    card.append(num, text);
    stats.append(card);
    return [key, num];
  });
  document.getElementById('hero').prepend(stats);

  const count = () => {
    const n = { total: 0, ok: 0, warn: 0, bad: 0 };
    [...history.children].forEach(item => {
      const t = item.textContent;
      if (!/Bahan:/i.test(t)) return;
      const title = t.split(/Bahan:/i)[0];
      n.total++;
      if (/bahaya|alergi|hindari|tidak aman/i.test(title)) n.bad++;
      else if (/batasi|waspada/i.test(title)) n.warn++;
      else if (/aman/i.test(title) && !/belum/i.test(title)) n.ok++;
    });
    cards.forEach(([key, num]) => { num.textContent = n[key]; });
  };
  new MutationObserver(count).observe(history, { childList: true, subtree: true });
  addEventListener('load', count);
  count();
})();
