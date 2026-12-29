// Database Kamus Bahan Kimia, Alergen & Gula Tersembunyi (Anggota 1)

const ingredientsDB = [
  {
    keywords: ['kasein', 'casein', 'whey', 'laktosa', 'lactose', 'susu bubuk', 'milk powder', 'susu skim', 'skim milk'],
    name: 'Kasein / Whey / Laktosa',
    category: 'Alergen Susu',
    allergyTag: 'susu',
    level: 'waspada',
    desc: 'Protein atau gula yang berasal dari susu sapi. Berbahaya bagi penderita alergi susu sapi.'
  },
  {
    keywords: ['keju bubuk', 'cheese powder', 'krimer', 'creamer', 'mentega', 'butter', 'lemak susu', 'milk fat'],
    name: 'Keju / Krimer / Lemak Susu',
    category: 'Alergen Susu',
    allergyTag: 'susu',
    level: 'waspada',
    desc: 'Produk turunan susu sapi yang sering tersembunyi di snack gurih dan minuman instan.'
  },
  {
    keywords: ['lesitin kedelai', 'soy lecithin', 'kacang', 'peanut', 'almond', 'hazelnut', 'mete', 'cashew', 'walnut'],
    name: 'Lesitin Kedelai / Kacang',
    category: 'Alergen Kacang & Kedelai',
    allergyTag: 'kacang',
    level: 'waspada',
    desc: 'Ekstrak kedelai atau kacang-kacangan. Perlu dihindari oleh penderita alergi kacang/kedelai.'
  },
  {
    keywords: ['kedelai', 'soya', 'isolat protein kedelai', 'soy protein', 'edamame'],
    name: 'Protein / Ekstrak Kedelai',
    category: 'Alergen Kacang & Kedelai',
    allergyTag: 'kacang',
    level: 'waspada',
    desc: 'Bahan berbasis kedelai yang umum dipakai sebagai pengisi protein pada camilan dan daging olahan.'
  },
  {
    keywords: ['tepung terigu', 'gluten', 'gandum', 'wheat', 'barley', 'jelai', 'oat', 'rye', 'malt'],
    name: 'Tepung Terigu / Gluten',
    category: 'Alergen Gluten',
    allergyTag: 'gluten',
    level: 'aman',
    desc: 'Protein dari gandum dan serealia. Aman untuk umum, namun memicu reaksi pada penderita alergi gluten/celiac.'
  },
  {
    keywords: ['tartrazin', 'tartrazine', 'ci 19140', 'kuning fcf', 'sunset yellow', 'ponceau', 'merah allura', 'allura red'],
    name: 'Tartrazin / Pewarna Sintetis',
    category: 'Pewarna Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pewarna makanan buatan. Konsumsi berlebih dapat memicu hiperaktivitas atau alergi pada anak sensitif.'
  },
  {
    keywords: ['karmoisin', 'carmoisine', 'biru berlian', 'brilliant blue', 'eritrosin', 'erythrosine', 'ci 42090', 'ci 14720', 'ci 45430', 'pewarna sintetik'],
    name: 'Pewarna Sintetis (Karmoisin / Biru Berlian)',
    category: 'Pewarna Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pewarna buatan untuk warna cerah pada permen dan minuman. Sebaiknya dibatasi untuk anak-anak.'
  },
  {
    keywords: ['natrium benzoat', 'sodium benzoate', 'kalium sorbat', 'potassium sorbate', 'asam benzoat', 'asam sorbat'],
    name: 'Natrium Benzoat / Pengawet',
    category: 'Pengawet Makanan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pengawet untuk mencegah jamur/bakteri. Sebaiknya dibatasi konsumsinya untuk anak-anak.'
  },
  {
    keywords: ['natrium nitrit', 'sodium nitrite', 'natrium metabisulfit', 'sulfit', 'sulfite', 'tbhq', 'bha', 'bht'],
    name: 'Nitrit / Sulfit / Antioksidan Sintetis',
    category: 'Pengawet Makanan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pengawet pada daging olahan, makanan ringan, atau minyak goreng kemasan. Tidak disarankan dikonsumsi rutin.'
  },
  {
    keywords: ['aspartam', 'aspartame', 'sakarin', 'saccharin', 'sukralosa', 'sucralose', 'acesulfame', 'asesulfam'],
    name: 'Aspartam / Pemanis Buatan',
    category: 'Pemanis Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pemanis sintetis nol kalori. Tidak disarankan dikonsumsi rutin oleh anak-anak dan ibu hamil.'
  },
  {
    keywords: ['sirup jagung', 'hfcs', 'high fructose corn syrup', 'dekstrosa', 'dextrose', 'maltodekstrin', 'maltodextrin', 'sukrosa', 'fruktosa'],
    name: 'Gula Tersembunyi (HFCS/Dekstrosa)',
    category: 'Gula Tersembunyi',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Bentuk lain dari gula tambahan. Perhatikan total asupan harian agar terhindar dari risiko diabetes.'
  },
  {
    keywords: ['gula pasir', 'gula tebu', 'sirup glukosa', 'glucose syrup', 'gula invert', 'gula aren', 'gula merah'],
    name: 'Gula Tambahan / Sirup Glukosa',
    category: 'Gula Tersembunyi',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Sumber pemanis tinggi kalori. Batasi konsumsi harian terutama pada minuman manis dan camilan anak.'
  },
  {
    keywords: ['kafein', 'caffeine', 'ekstrak kopi', 'kopi bubuk', 'guarana'],
    name: 'Kafein / Ekstrak Kopi',
    category: 'Stimulan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Zat stimulan yang dapat mengganggu tidur dan detak jantung anak jika dikonsumsi berlebihan.'
  },
  {
    keywords: ['minyak terhidrogenasi', 'hydrogenated', 'lemak trans', 'shortening', 'margarin'],
    name: 'Lemak Terhidrogenasi / Margarin',
    category: 'Lemak Olahan',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Lemak olahan yang berpotensi mengandung lemak trans. Sebaiknya dibatasi untuk menjaga kesehatan jantung.'
  },
  {
    keywords: ['mononatrium glutamat', 'msg', 'vetsin', 'penguat rasa', 'dinatrium inosinat', 'dinatrium guanilat'],
    name: 'MSG / Penguat Rasa',
    category: 'Penyedap Rasa',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Penyedap rasa gurih. Aman dalam batas wajar, namun batasi untuk balita.'
  },
  {
    keywords: ['gom xanthan', 'xanthan gum', 'pektin', 'pectin', 'karagenan', 'carrageenan', 'guar gum', 'agar-agar'],
    name: 'Pengental & Penstabil Nabati',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Bahan pengental alami dari tumbuhan/rumput laut. Umumnya aman dikonsumsi.'
  },
  {
    keywords: ['vitamin c', 'asam askorbat', 'vitamin d', 'kalsium', 'zat besi', 'serat pangan', 'inulin'],
    name: 'Vitamin / Mineral / Serat Pangan',
    category: 'Nutrisi Tambahan',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Tambahan gizi untuk memperkaya nutrisi produk makanan atau minuman.'
  }
];

const sampleProducts = {
  snack: 'Tepung terigu, minyak nabati, kasein, keju bubuk, tartrazin CI 19140, mononatrium glutamat, maltodekstrin.',
  minuman: 'Air, gula, sirup jagung tinggi fruktosa, pengatur keasaman, natrium benzoat, aspartam, kuning FCF, tartrazin.',
  biskuit: 'Tepung terigu, gula pasir, margarin, susu bubuk, lesitin kedelai, sirup glukosa, kalsium, garam.',
  mie: 'Tepung terigu, minyak nabati, tbhq, garam, mononatrium glutamat, isolat protein kedelai, tartrazin.'
};
