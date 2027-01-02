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
    setStatus(`Mencari data produk ${barcode}...`, 'loading');
    if (offProductCard) offProductCard.classList.add('hidden');

    try {
      const response = await fetch(
        `${OFF_API_BASE}/${encodeURIComponent(barcode)}.json?fields=product_name,product_name_id,generic_name,brands,categories,quantity,ingredients_text,ingredients_text_id,ingredients_text_en,image_front_small_url,image_url,nutriscore_grade,nova_group,allergens,allergens_tags,additives_tags`,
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
        // Kondisi C: tidak ada data di Open Food Facts -> minta AI menganalisis nomor barcode (perkiraan_data)
        const manualName = productNameInput ? productNameInput.value.trim() : '';
        if (typeof window.analyzeWithAI === 'function') {
          setStatus(
            `Data barcode ${barcode} belum ada di katalog produk. Meminta AI menganalisis nomor barcode...`,
            'loading'
          );
          try {
            await window.analyzeWithAI({
              sumber_data: 'perkiraan_data',
              komposisi: manualName
                ? `Barcode: ${barcode} | Nama Produk: ${manualName}`
                : `Barcode: ${barcode}`,
              product_name: manualName || `Barcode ${barcode}`,
              metadata_off: { barcode }
            });
            setStatus(
              `Perkiraan AI untuk barcode ${barcode} selesai. Wajib cek fisik kemasan!`,
              'success'
            );
            return;
          } catch (aiErr) {
            setStatus(
              `Barcode ${barcode} tidak ditemukan dan analisis AI gagal (${aiErr.message}). Silakan foto kemasan (OCR) atau ketik manual.`,
              'error'
            );
            if (ingredientsInput) ingredientsInput.focus();
            return;
          }
        }

        setStatus(
          `Produk dengan barcode ${barcode} tidak ditemukan. Silakan foto kemasan (OCR) atau ketik komposisi manual.`,
          'error'
        );
        if (ingredientsInput) ingredientsInput.focus();
        return;
      }

      const product = data.product;
      const rawName =
        product.product_name_id ||
        product.product_name ||
        product.generic_name ||
        '';
      const brand = product.brands ? product.brands.split(',')[0].trim() : '';
      const fullProductName = rawName ? (brand ? `${rawName} - ${brand}` : rawName) : '';

      if (productNameInput && fullProductName) {
        productNameInput.value = fullProductName;
      }

      renderProductCard(product, barcode);

      const ingredients = (
        product.ingredients_text_id ||
        product.ingredients_text ||
        product.ingredients_text_en ||
        ''
      ).trim();

      if (ingredients) {
        // Kondisi A: ingredients_text ada -> sumber_data: 'label_resmi'
        if (ingredientsInput) {
          ingredientsInput.value = ingredients;
        }
        setStatus(
          `Berhasil memuat komposisi resmi "${fullProductName || barcode}".`,
          'success'
        );

        if (typeof window.analyzeWithAI === 'function') {
          try {
            await window.analyzeWithAI({
              sumber_data: 'label_resmi',
              komposisi: ingredients,
              product_name: rawName || fullProductName,
              brands: product.brands || ''
            });
            return;
          } catch (_) {
            // Fallback ke analisis lokal jika Worker AI gagal
          }
        }
        if (analyzeBtn) analyzeBtn.click();
        return;
      }

      if (barcode) {
        // Kondisi B: nama produk ketemu, tapi ingredients_text kosong -> sumber_data: 'perkiraan_data'
        const metadataOff = {
          barcode,
          categories: product.categories || '',
          allergens: product.allergens || '',
          allergens_tags: Array.isArray(product.allergens_tags) ? product.allergens_tags : [],
          additives_tags: Array.isArray(product.additives_tags) ? product.additives_tags : []
        };
        const kandidatLokal =
          typeof sampleProducts !== 'undefined'
            ? Object.entries(sampleProducts)
                .filter(([k]) => rawName.toLowerCase().includes(k.toLowerCase()))
                .map(([k, v]) => ({ produk: k, komposisi: v }))
            : [];

        const komposisiParts = [
          `Barcode: ${barcode}`,
          `Produk: ${rawName}`,
          product.brands ? `Merek: ${product.brands}` : '',
          metadataOff.categories ? `Kategori: ${metadataOff.categories}` : '',
          metadataOff.allergens ? `Alergen: ${metadataOff.allergens}` : '',
          metadataOff.allergens_tags.length ? `Tag Alergen: ${metadataOff.allergens_tags.join(', ')}` : '',
          metadataOff.additives_tags.length ? `Aditif: ${metadataOff.additives_tags.join(', ')}` : '',
          kandidatLokal.length
            ? `Kandidat Lokal: ${kandidatLokal.map((k) => `${k.produk} (${k.komposisi})`).join('; ')}`
            : ''
        ].filter(Boolean);
        const estimatedKomposisi = komposisiParts.join(' | ').slice(0, 3000);

        setStatus(
          `Produk "${fullProductName}" ditemukan tanpa komposisi resmi. Menyusun perkiraan berbasis data...`,
          'loading'
        );

        if (typeof window.analyzeWithAI === 'function') {
          try {
            await window.analyzeWithAI({
              sumber_data: 'perkiraan_data',
              komposisi: estimatedKomposisi,
              product_name: rawName || `Barcode ${barcode}`,
              brands: product.brands || '',
              metadata_off: metadataOff,
              kandidat_lokal: kandidatLokal
            });
            setStatus(
              `Perkiraan berbasis data untuk "${fullProductName}" selesai. Wajib cek fisik kemasan!`,
              'success'
            );
            return;
          } catch (aiErr) {
            setStatus(
              `Gagal menyusun perkiraan AI (${aiErr.message}). Silakan foto kemasan (OCR) atau ketik manual.`,
              'error'
            );
          }
        } else {
          setStatus(
            `Produk "${fullProductName}" ditemukan, tetapi komposisi kosong. Silakan foto kemasan (OCR) atau ketik manual.`,
            'error'
          );
        }
        if (ingredientsInput) ingredientsInput.focus();
        return;
      }

      // Kondisi C: tidak ada nama produk maupun komposisi
      setStatus(
        `Data produk & komposisi kosong (sumber_data: kosong). Silakan foto kemasan (OCR) atau ketik komposisi manual.`,
        'error'
      );
      if (ingredientsInput) ingredientsInput.focus();
    } catch (err) {
      setStatus(
        `Gagal menghubungi layanan data produk (${err.message}). Periksa koneksi internet Anda.`,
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
