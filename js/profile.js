// Profil alergi tersimpan + kartu Beranda. Muat setelah ui.js.
(() => {
  const KEY = 'amanmakan_profil';
  const boxes = [...document.querySelectorAll('.allergy-checkbox')];
  const hero = document.getElementById('hero');
  const list = document.getElementById('history-list');
  if (!boxes.length || !hero || !list) return;

  const load = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch { return []; }
  };
  let saved = load();
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  const card = make('section', 'home-card');
  const chips = make('div', 'home-chips');
  const note = make('small', '', 'Disimpan di browser ini, dan dikirim ke layanan AI saat kamu menganalisis.');
  note.setAttribute('aria-live', 'polite');
  const photoBtn = make('button', 'home-photo', 'Foto label');
  photoBtn.type = 'button';
  const recent = make('div', 'home-recent');
  card.append(make('h2', '', 'Profil alergi kamu'), chips, note, photoBtn, recent);
  hero.firstElementChild.after(card);

  const chipFor = boxes.map(box => {
    const name = box.parentElement.querySelector('span:not(.pill-icon)').textContent.trim();
    const chip = make('button', '', name);
    chip.type = 'button';
    chip.addEventListener('click', () => {
      box.checked = !box.checked;
      box.dispatchEvent(new Event('change', { bubbles: true }));
    });
    chips.append(chip);
    box.checked = saved.includes(box.value);
    return [box, chip];
  });
  const sync = () => chipFor.forEach(([box, chip]) => chip.setAttribute('aria-pressed', box.checked));

  boxes.forEach(box => box.addEventListener('change', () => {
    saved = saved.filter(v => v !== box.value);
    if (box.checked) saved.push(box.value);
    try { localStorage.setItem(KEY, JSON.stringify(saved)); }
    catch { note.textContent = 'Browser menolak penyimpanan, profil hanya berlaku sampai halaman ditutup.'; }
    sync();
  }));
  sync();

  // "Cek Ulang" tidak boleh menghapus centang alergi yang tersimpan
  const go = window.navigateToChecker;
  if (go) window.navigateToChecker = (text, allergies) => {
    go(text, Array.isArray(allergies) ? [...new Set([...allergies, ...saved])] : allergies);
    sync();
  };

  photoBtn.addEventListener('click', () => {
    location.hash = '#cek';
    document.getElementById('tab-manual')?.click();
    document.getElementById('photo-input')?.click();
  });

  const renderRecent = () => {
    const items = getHistory().slice(0, 3);
    recent.replaceChildren();
    if (!items.length) return;
    recent.append(make('h3', '', 'Terakhir dicek'));
    items.forEach(h => {
      const s = h.status || '';
      const tone = /bahaya|alergi|hindari|tidak aman|tidak disarankan|tidak dapat/i.test(s) ? 'bad'
        : /batasi|waspada/i.test(s) ? 'warn'
        : /relatif aman/i.test(s) ? 'ok' : 'unknown';
      const row = make('button', 'tone-' + tone);
      row.type = 'button';
      row.append(make('b', '', s), make('span', '', h.rawInput || h.items));
      row.addEventListener('click', () => window.navigateToChecker(h.rawInput || '', h.allergies));
      recent.append(row);
    });
  };
  new MutationObserver(renderRecent).observe(list, { childList: true });
  addEventListener('load', renderRecent);
  renderRecent();
  addEventListener('hashchange', sync);

  // Pengguna lama: hero diringkas (ditentukan saat halaman dibuka)
  if (saved.length || getHistory().length) document.body.classList.add('returning');
})();
