// Integrasi Open Food Facts API & Pemindai Barcode Kemasan

(function () {
  const OFF_API_BASE = 'https://world.openfoodfacts.org/api/v2/product';

  const barcodeInput = document.getElementById('barcode-input');
  const barcodeSearchBtn = document.getElementById('barcode-search-btn');
  const startScanBtn = document.getElementById('start-scan-btn');
  const stopScanBtn = document.getElementById('stop-scan-btn');
  const barcodeFileInput = document.getElementById('barcode-file-input');
  const scannerWrapper = document.getElementById('scanner-wrapper');
  const barcodeStatus = document.getElementById('barcode-status');
  const offProductCard = document.getElementById('off-product-card');
  const offProductImg = document.getElementById('off-product-img');
  const offProductTitle = document.getElementById('off-product-title');
  const offProductMeta = document.getElementById('off-product-meta');
  const offProductBadges = document.getElementById('off-product-badges');

  const productNameInput = document.getElementById('product-name');
  const ingredientsInput = document.getElementById('ingredients-input');
  const analyzeBtn = document.getElementById('analyze-btn');

  let html5QrCode = null;
  let isScanning = false;

  function setStatus(message, type) {
    if (!barcodeStatus) return;
    barcodeStatus.textContent = message;
    barcodeStatus.className = 'text-xs font-medium mt-2';
    if (type === 'loading') {
      barcodeStatus.classList.add('text-emerald-700');
    } else if (type === 'error') {
      barcodeStatus.classList.add('text-rose-600');
    } else if (type === 'success') {
      barcodeStatus.classList.add('text-emerald-700');
    } else {
      barcodeStatus.classList.add('text-slate-500');
    }
  }

  function renderProductCard(product, barcode) {
    if (!offProductCard) return;

    const name =
      product.product_name_id ||
      product.product_name ||
      product.generic_name ||
      'Produk Tanpa Nama';
    const brand = product.brands ? product.brands.split(',')[0].trim() : '';
    const quantity = product.quantity || '';
    const imgUrl = product.image_front_small_url || product.image_url || '';

    if (offProductImg) {
      if (imgUrl) {
        offProductImg.src = imgUrl;
        offProductImg.alt = name;
        offProductImg.classList.remove('hidden');
      } else {
        offProductImg.classList.add('hidden');
      }
    }

    if (offProductTitle) {
      offProductTitle.textContent = brand ? `${name} (${brand})` : name;
    }

    if (offProductMeta) {
      const parts = [`Barcode: ${barcode}`];
      if (quantity) parts.push(quantity);
      offProductMeta.textContent = parts.join(' • ');
    }

    if (offProductBadges) {
      const badges = [];
      if (product.nutriscore_grade) {
        const grade = String(product.nutriscore_grade).toUpperCase();
        badges.push(
          `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">Nutri-Score: ${grade}</span>`
        );
      }
      if (product.nova_group) {
        badges.push(
          `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">NOVA ${product.nova_group}</span>`
        );
      }
      if (Array.isArray(product.allergens_tags) && product.allergens_tags.length > 0) {
        const cleanAllergens = product.allergens_tags
          .map((tag) => tag.replace(/^[a-z]{2}:/, ''))
          .join(', ');
        badges.push(
          `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800">Alergen OFF: ${cleanAllergens}</span>`
        );
      }
      offProductBadges.innerHTML = badges.join('');
    }

    offProductCard.classList.remove('hidden');
  }

  async function fetchOpenFoodFacts(rawBarcode) {
    const barcode = String(rawBarcode || '').trim().replace(/\s+/g, '');
    if (!barcode) {
      setStatus('Masukkan nomor barcode terlebih dahulu.', 'error');
      return;
    }

    if (barcodeInput) barcodeInput.value = barcode;
    setStatus(`Mencari produk ${barcode} di Open Food Facts...`, 'loading');
    if (offProductCard) offProductCard.classList.add('hidden');

    try {
      const response = await fetch(
        `${OFF_API_BASE}/${encodeURIComponent(barcode)}.json?fields=product_name,product_name_id,generic_name,brands,quantity,ingredients_text,ingredients_text_id,ingredients_text_en,image_front_small_url,image_url,nutriscore_grade,nova_group,allergens_tags`,
        {
          headers: {
            Accept: 'application/json'
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      if (!data || data.status !== 1 || !data.product) {
        setStatus(
          `Produk dengan barcode ${barcode} tidak ditemukan di database Open Food Facts. Silakan ketik komposisi secara manual.`,
          'error'
        );
        return;
      }

      const product = data.product;
      const productName =
        product.product_name_id ||
        product.product_name ||
        product.generic_name ||
        `Produk ${barcode}`;
      const brand = product.brands ? product.brands.split(',')[0].trim() : '';
      const fullProductName = brand ? `${productName} - ${brand}` : productName;

      if (productNameInput) {
        productNameInput.value = fullProductName;
      }

      renderProductCard(product, barcode);

      const ingredients =
        product.ingredients_text_id ||
        product.ingredients_text ||
        product.ingredients_text_en ||
        '';

      if (!ingredients.trim()) {
        setStatus(
          `Produk "${fullProductName}" ditemukan, tetapi data komposisi belum tersedia di Open Food Facts. Silakan ketik komposisi secara manual.`,
          'error'
        );
        if (ingredientsInput) ingredientsInput.focus();
        return;
      }

      if (ingredientsInput) {
        ingredientsInput.value = ingredients.trim();
      }

      setStatus(
        `Berhasil memuat komposisi "${fullProductName}" dari Open Food Facts.`,
        'success'
      );

      if (analyzeBtn) {
        analyzeBtn.click();
      }
    } catch (err) {
      setStatus(
        `Gagal menghubungi Open Food Facts (${err.message}). Periksa koneksi internet Anda.`,
        'error'
      );
    }
  }

  async function stopCameraScanner() {
    if (html5QrCode && isScanning) {
      try {
        await html5QrCode.stop();
      } catch (_) {
        // Abaikan jika sudah berhenti
      }
    }
    isScanning = false;
    if (scannerWrapper) scannerWrapper.classList.add('hidden');
    if (startScanBtn) startScanBtn.classList.remove('hidden');
    if (stopScanBtn) stopScanBtn.classList.add('hidden');
  }

  async function startCameraScanner() {
    if (typeof Html5Qrcode === 'undefined') {
      setStatus(
        'Library pemindai barcode belum termuat. Periksa koneksi internet Anda.',
        'error'
      );
      return;
    }

    if (isScanning) return;

    try {
      if (!html5QrCode) {
        html5QrCode = new Html5Qrcode('barcode-reader');
      }

      if (scannerWrapper) scannerWrapper.classList.remove('hidden');
      if (startScanBtn) startScanBtn.classList.add('hidden');
      if (stopScanBtn) stopScanBtn.classList.remove('hidden');
      setStatus('Arahkan kamera ke barcode kemasan makanan...', 'loading');

      isScanning = true;
      await html5QrCode.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 260, height: 140 }
        },
        async (decodedText) => {
          await stopCameraScanner();
          fetchOpenFoodFacts(decodedText);
        },
        () => {
          // Abaikan error frame-by-frame saat mencari barcode
        }
      );
    } catch (err) {
      isScanning = false;
      if (scannerWrapper) scannerWrapper.classList.add('hidden');
      if (startScanBtn) startScanBtn.classList.remove('hidden');
      if (stopScanBtn) stopScanBtn.classList.add('hidden');
      setStatus(
        `Tidak dapat membuka kamera: ${err?.message || err}. Pastikan izin kamera diberikan.`,
        'error'
      );
    }
  }

  async function scanBarcodeFromFile(file) {
    if (!file) return;
    if (typeof Html5Qrcode === 'undefined') {
      setStatus(
        'Library pemindai barcode belum termuat. Periksa koneksi internet Anda.',
        'error'
      );
      return;
    }

    await stopCameraScanner();
    setStatus('Membaca barcode dari gambar...', 'loading');

    try {
      if (!html5QrCode) {
        html5QrCode = new Html5Qrcode('barcode-reader');
      }
      const decodedText = await html5QrCode.scanFile(file, true);
      fetchOpenFoodFacts(decodedText);
    } catch (_) {
      setStatus(
        'Barcode tidak terbaca pada gambar. Coba foto yang lebih jelas atau ketik nomor barcode secara manual.',
        'error'
      );
    }
  }

  if (barcodeSearchBtn) {
    barcodeSearchBtn.addEventListener('click', () => {
      fetchOpenFoodFacts(barcodeInput ? barcodeInput.value : '');
    });
  }

  if (barcodeInput) {
    barcodeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        fetchOpenFoodFacts(barcodeInput.value);
      }
    });
  }

  if (startScanBtn) {
    startScanBtn.addEventListener('click', startCameraScanner);
  }

  if (stopScanBtn) {
    stopScanBtn.addEventListener('click', stopCameraScanner);
  }

  if (barcodeFileInput) {
    barcodeFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        scanBarcodeFromFile(file);
      }
      e.target.value = '';
    });
  }

  // Expose helper global untuk tombol contoh barcode
  window.lookupBarcode = fetchOpenFoodFacts;
})();
