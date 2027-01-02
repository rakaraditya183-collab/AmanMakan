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
  render();
  addEventListener('load', render);
  // Contoh produk dan OCR mengisi teks lewat kode, jadi cek berkala
  let last = input.value;
  setInterval(() => {
    if (input.value !== last) { last = input.value; render(); }
  }, 300);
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
        [
          { opacity: 0, transform: 'translateY(30px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        {
          duration: 450,
          delay: i * 90,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'backwards'
        }
      );
      seen.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('#dictionary-list > div, .guide').forEach(el => seen.observe(el));
});

// Mode dashboard: menu samping/bawah, satu tampilan per menu, ringkasan riwayat
(() => {
  const views = [['hero', 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', 'Beranda'], ['cek', 'M11 4a7 7 0 100 14 7 7 0 000-14zm5 12l5 5', 'Cek'], ['kamus', 'M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zm16 0h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z', 'Kamus'], ['riwayat', 'M12 3a9 9 0 100 18 9 9 0 000-18zm0 4v5l4 2', 'Riwayat']];
  if (!views.every(([id]) => document.getElementById(id))) return;
  document.body.classList.add('dash');

  const nav = document.createElement('nav');
  nav.className = 'dash-nav';
  nav.setAttribute('aria-label', 'Menu dashboard');
  views.forEach(([id, icon, label]) => {
    const a = document.createElement('a');
    a.href = '#' + id;
    const i = document.createElement('span');
    i.innerHTML = `<svg viewBox="0 0 24 24"><path d="${icon}"/></svg>`; // ikon tetap dari daftar di atas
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
  const cards = [['total', 'Pengecekan tersimpan'], ['ok', 'Relatif aman'], ['warn', 'Perlu dibatasi'], ['bad', 'Bahaya alergi'], ['unknown', 'Belum pasti']].map(([key, label]) => {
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
  const hero = document.getElementById('hero');
  const legend = hero.querySelector('.guide').parentElement;
  legend.classList.add('legend');
  hero.append(legend, stats);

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
    n.unknown = n.total - n.ok - n.warn - n.bad;
    stats.hidden = n.total === 0;
    cards.forEach(([key, num]) => {
      num.textContent = n[key];
      num.parentElement.hidden = n[key] === 0;
    });
  };
  new MutationObserver(count).observe(history, { childList: true, subtree: true });
  addEventListener('load', count);
  count();
})();

// Halaman Cek: langkah, ikon profil, area pindai, label komposisi
(() => {
  const cek = document.getElementById('cek');
  const input = document.getElementById('ingredients-input');
  const photo = document.getElementById('photo-input');
  const result = document.getElementById('analysis-result');
  if (!cek || !input || !photo || !result) return;

  const steps = document.createElement('ol');
  steps.className = 'steps';
  const items = ['Profil Alergi', 'Masukkan Produk', 'Hasil'].map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    steps.append(li);
    return li;
  });
  cek.querySelector('h2').parentElement.append(steps);

  const icons = {
    susu: 'M9 3h6M9 3v4l-2 3v11h10V10l-2-3V3M7 13h10',
    kacang: 'M12 3c4 0 5 4 3 7 3 3 3 11-3 11s-6-8-3-11c-2-3-1-7 3-7z',
    gluten: 'M12 22V8M12 8c-3-1-3-4 0-6 3 2 3 5 0 6M12 14c-4 0-6-2-6-5 4 0 6 2 6 5zm0 0c4 0 6-2 6-5-4 0-6 2-6 5z',
    telur: 'M12 3c-3.8 0-7 6-7 10.5A7 7 0 0 0 12 21a7 7 0 0 0 7-7.5C19 9 15.8 3 12 3z',
    seafood: 'M3 12s4-6 10-6c4 0 7 3 8 6-1 3-4 6-8 6-6 0-10-6-10-6zm13-1h.01M3 12l-1.5-3M3 12l-1.5 3',
    wijen: 'M12 3c3 3 5 6.5 5 10a5 5 0 0 1-10 0c0-3.5 2-7 5-10zm0 5v8',
    anak: 'M12 3a9 9 0 100 18 9 9 0 000-18zM9 10h.01M15 10h.01M8 14q4 4 8 0'
  };
  document.querySelectorAll('.allergy-checkbox').forEach(box => {
    if (!icons[box.value]) return;
    const icon = document.createElement('span');
    icon.className = 'pill-icon';
    icon.innerHTML = `<svg viewBox="0 0 24 24"><path d="${icons[box.value]}"/></svg>`;
    box.after(icon);
  });

  // Tab switcher antara Foto/Ketik Label dan Scan Barcode
  const tabs = [...cek.querySelectorAll('[data-input-tab]')];
  const panelManual = document.getElementById('panel-manual');
  const panelBarcode = document.getElementById('panel-barcode');
  const setTab = (mode) => {
    if (!panelManual || !panelBarcode) return;
    const isBarcode = mode === 'barcode';
    panelManual.classList.toggle('hidden', isBarcode);
    panelBarcode.classList.toggle('hidden', !isBarcode);
    tabs.forEach(btn => {
      btn.setAttribute('aria-selected', btn.dataset.inputTab === mode ? 'true' : 'false');
    });
  };
  tabs.forEach(btn => {
    btn.addEventListener('click', () => setTab(btn.dataset.inputTab));
  });
  // Jika fitur lain (misal Kamus "Uji di Cek Komposisi") memfokuskan textarea, pastikan tab manual terbuka
  input.addEventListener('focus', () => setTab('manual'));

  photo.closest('label').parentElement.classList.add('scan-zone');

  const caption = document.createElement('p');
  caption.className = 'label-head';
  caption.textContent = 'KOMPOSISI';
  input.before(caption);

  const update = () => {
    const done = [
      !!document.querySelector('.allergy-checkbox:checked'),
      input.value.trim() !== '',
      !result.classList.contains('hidden')
    ];
    items.forEach((li, i) => li.classList.toggle('done', done[i]));
  };
  setInterval(update, 300);
  update();
})();

// Halaman Kamus: warna & ikon per jenis, pencarian, filter
addEventListener('load', () => {
  const list = document.getElementById('dictionary-list');
  if (!list || !list.children.length) return;

  const types = [
    ['susu', /susu/i, 'Susu', 'M9 3h6M9 3v4l-2 3v11h10V10l-2-3V3M7 13h10'],
    ['kacang', /kacang|kedelai/i, 'Kacang & Kedelai', 'M12 3c4 0 5 4 3 7 3 3 3 11-3 11s-6-8-3-11c-2-3-1-7 3-7z'],
    ['gluten', /gluten/i, 'Gluten', 'M12 22V8M12 8c-3-1-3-4 0-6 3 2 3 5 0 6M12 14c-4 0-6-2-6-5 4 0 6 2 6 5zm0 0c4 0 6-2 6-5-4 0-6 2-6 5z'],
    ['lain', /./, 'Tambahan', 'M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z']
  ];
  const cards = [...list.children];
  cards.forEach(card => {
    const badge = card.firstElementChild ? card.firstElementChild.textContent : card.textContent;
    const type = types.find(t => t[1].test(badge));
    card.dataset.type = type[0];
    const icon = document.createElement('span');
    icon.className = 'dict-icon';
    icon.innerHTML = `<svg viewBox="0 0 24 24"><path d="${type[3]}"/></svg>`;
    card.prepend(icon);
  });

  const tools = document.createElement('div');
  tools.className = 'dict-tools';
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Cari istilah, misalnya whey';
  search.setAttribute('aria-label', 'Cari istilah');
  const empty = document.createElement('p');
  empty.className = 'dict-empty';
  empty.textContent = 'Istilah belum ada di kamus.';
  empty.hidden = true;

  let active = 'semua';
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const ok = (active === 'semua' || card.dataset.type === active) && card.textContent.toLowerCase().includes(q);
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    empty.hidden = shown > 0;
  };

  tools.append(search);
  [['semua', null, 'Semua'], ...types].filter(t => t[0] === 'semua' || cards.some(c => c.dataset.type === t[0])).forEach(([id, , label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.setAttribute('aria-pressed', id === active);
    b.addEventListener('click', () => {
      active = id;
      tools.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      apply();
    });
    tools.append(b);
  });
  search.addEventListener('input', apply);
  list.before(tools);
  list.after(empty);
});

// Status di riwayat dan hiasan sidebar
(() => {
  const list = document.getElementById('history-list');
  if (list) {
    const mark = () => [...list.children].forEach(item => {
      if (!/Bahan:/i.test(item.textContent)) return;
      const t = item.textContent.split(/Bahan:/i)[0];
      item.dataset.status =
        /bahaya|alergi|hindari|tidak aman|tidak disarankan/i.test(t) ? 'bad' :
        /batasi|waspada/i.test(t) ? 'warn' :
        /belum/i.test(t) ? 'unknown' :
        /aman/i.test(t) ? 'ok' : 'unknown';
    });
    new MutationObserver(mark).observe(list, { childList: true, subtree: true });
    addEventListener('load', mark);
    mark();
  }

  const nav = document.querySelector('.dash-nav');
  if (!nav) return;
  const tips = [
    'Bahan ditulis urut dari yang jumlahnya paling banyak.',
    'Kasein dan whey berasal dari susu.',
    'Foto label di tempat terang agar mudah terbaca.',
    'Selalu periksa lagi label asli pada kemasan.'
  ];
  const tip = document.createElement('button');
  tip.type = 'button';
  tip.className = 'nav-tip';
  const head = document.createElement('b');
  head.textContent = 'Tahukah kamu?';
  const body = document.createElement('span');
  const more = document.createElement('small');
  more.textContent = 'Ketuk untuk tips lain';
  let i = 0;
  body.textContent = tips[0];
  tip.addEventListener('click', () => { body.textContent = tips[++i % tips.length]; });
  tip.append(head, body, more);
  nav.append(tip);
})();

// Panduan 3 langkah di Beranda dan tombol ajakan saat Riwayat kosong
(() => {
  const hero = document.getElementById('hero');
  const list = document.getElementById('history-list');
  if (!hero || !list) return;

  const how = document.createElement('ol');
  how.className = 'how';
  how.setAttribute('aria-label', 'Cara pakai');
  ['Tandai alergi (boleh dilewati)', 'Foto atau ketik komposisi', 'Tekan Analisis'].forEach(text => {
    const li = document.createElement('li');
    li.textContent = text;
    how.append(li);
  });
  hero.append(how);

  const cta = document.createElement('a');
  cta.href = '#cek';
  cta.className = 'history-cta';
  cta.textContent = 'Cek sekarang';
  list.after(cta);
  const toggle = () => { cta.hidden = /Bahan:/i.test(list.textContent); };
  new MutationObserver(toggle).observe(list, { childList: true, subtree: true });
  addEventListener('load', toggle);
  toggle();
})();

// Hasil analisis ringkas: satu baris per bahan, detail dibuka saat diklik (tampilan saja)
(() => {
  const list = document.getElementById('result-cards');
  const desc = document.getElementById('summary-desc');
  if (!list || !desc) return;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const info = make('div', 'sum-info');
  desc.after(info);

  const build = () => {
    info.replaceChildren();
    const cards = [...list.querySelectorAll(':scope > .result-card')].filter(c => !c.classList.contains('col-span-full'));
    list.classList.toggle('compact', cards.length > 0);
    if (!cards.length) return;

    const allergens = new Set();
    const safe = [];
    const attention = [];
    const notes = new Map();
    cards.forEach(card => {
      const [head, name, ...rest] = card.children;
      const category = head.firstElementChild.textContent;
      if (/^alergen/i.test(category)) allergens.add(category.replace(/^alergen\s*/i, ''));
      card.querySelectorAll('.result-note').forEach(p => {
        notes.set(p.textContent, [...(notes.get(p.textContent) || []), p]);
      });
      const badge = head.lastElementChild;
      (badge.textContent.includes('Aman') ? safe : attention).push(card);

      const details = make('details', 'row');
      const summary = make('summary');
      const title = make('span', 'row-title');
      title.append(name, make('small', '', category));
      summary.append(title, badge);
      details.append(summary, ...rest);
      // bahan pemicu alergi langsung terbuka
      details.open = card.classList.contains('bg-rose-50');
      card.replaceChildren(details);
    });

    // catatan yang sama di banyak kartu cukup ditampilkan sekali
    const shared = [...notes.values()].filter(ps => ps.length > 1).map(ps => {
      const first = ps[0].cloneNode(true);
      ps.forEach(p => p.remove());
      return first;
    });

    if (attention.length) list.prepend(make('h4', 'group-title', 'Perlu diperhatikan'));
    if (safe.length) {
      const group = make('details', 'safe-group');
      group.append(make('summary', '', `${safe.length} bahan berstatus aman`), ...safe);
      list.append(group);
    }
    if (shared.length) {
      const box = make('div', 'shared-notes');
      box.append(make('b', '', 'Catatan umum'), ...shared);
      list.append(box);
    }

    if (allergens.size) {
      const line = make('p', 'allergens', 'Mengandung alergen:');
      allergens.forEach(a => line.append(make('span', '', a)));
      info.append(line);
    }
    info.append(make('p', '', `${attention.length} perlu diperhatikan · ${safe.length} aman`));
  };

  const watcher = new MutationObserver(() => {
    watcher.disconnect();
    build();
    watcher.observe(list, { childList: true });
  });
  watcher.observe(list, { childList: true });
})();

// Urutan Beranda: hero, 3 langkah, keterangan warna, ringkasan riwayat
(() => {
  const hero = document.getElementById('hero');
  if (!hero) return;
  ['.how', '.legend', '.stats'].forEach(sel => {
    const el = hero.querySelector(sel);
    if (el) hero.append(el);
  });
})();

// Riwayat: warna status dan filter
(() => {
  const list = document.getElementById('history-list');
  if (!list) return;
  const bar = document.createElement('div');
  bar.className = 'hist-filter';
  list.before(bar);
  const empty = document.createElement('p');
  empty.className = 'hist-none';
  empty.textContent = 'Tidak ada riwayat dengan status ini.';
  list.after(empty);
  let active = 'semua';
  const chips = [['semua', 'Semua'], ['ok', 'Aman'], ['warn', 'Batasi'], ['bad', 'Alergi'], ['unknown', 'Belum pasti']].map(([tone, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.tone = tone;
    b.addEventListener('click', () => { active = tone; apply(); });
    bar.append(b);
    return [tone, label, b];
  });
  const apply = () => {
    const items = [...list.querySelectorAll(':scope > div')];
    items.forEach(item => {
      const s = item.querySelector('p')?.textContent || '';
      item.dataset.tone = /bahaya|alergi|hindari|tidak aman|tidak disarankan|tidak dapat/i.test(s) ? 'bad'
        : /batasi|waspada/i.test(s) ? 'warn'
        : /relatif aman/i.test(s) ? 'ok' : 'unknown';
    });
    chips.forEach(([tone, label, b]) => {
      const n = tone === 'semua' ? items.length : items.filter(i => i.dataset.tone === tone).length;
      b.textContent = `${label} ${n}`;
      b.setAttribute('aria-pressed', tone === active);
    });
    items.forEach(i => { i.hidden = active !== 'semua' && i.dataset.tone !== active; });
    bar.hidden = !items.length;
    empty.hidden = !items.length || items.some(i => !i.hidden);
  };
  new MutationObserver(apply).observe(list, { childList: true });
  addEventListener('load', apply);
  apply();
})();
