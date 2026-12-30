// Database Kamus Bahan Kimia, Alergen & Gula Tersembunyi (Anggota 1)

const ingredientsDB = [
  {
    keywords: [
      'susu,',
      'susu.',
      'susu)',
      'kasein',
      'casein',
      'whey',
      'laktosa',
      'lactose',
      'susu sapi',
      'susu bubuk',
      'susu skim',
      'susu full cream',
      'susu kental manis',
      'padatan susu',
      'milk powder',
      'skim milk',
      'whole milk',
      'milk solids'
    ],
    name: 'Kasein / Whey / Susu Sapi',
    category: 'Alergen Susu',
    allergyTag: 'susu',
    level: 'waspada',
    desc: 'Protein atau gula yang berasal dari susu sapi. Perlu dihindari oleh penderita alergi susu sapi atau intoleransi laktosa.'
  },
  {
    keywords: [
      'mentega,',
      'mentega.',
      'mentega)',
      'keju bubuk',
      'cheese powder',
      'krimer',
      'creamer',
      'mentega susu',
      'mentega sapi',
      'lemak mentega',
      'butter oil',
      'salted butter',
      'unsalted butter',
      'lemak susu',
      'milk fat',
      'anhydrous milk fat',
      'buttermilk',
      'yogurt',
      'yoghurt'
    ],
    name: 'Keju / Krimer / Lemak Susu',
    category: 'Alergen Susu',
    allergyTag: 'susu',
    level: 'waspada',
    desc: 'Produk turunan susu sapi yang sering digunakan pada snack gurih, roti, dan minuman instan.'
  },
  {
    keywords: [
      'lesitin kedelai',
      'soy lecithin',
      'kacang tanah',
      'peanut',
      'almond',
      'hazelnut',
      'kacang mete',
      'cashew',
      'walnut',
      'pistachio',
      'pecan',
      'macadamia',
      'kacang kenari'
    ],
    name: 'Lesitin Kedelai / Kacang-Kacangan',
    category: 'Alergen Kacang & Kedelai',
    allergyTag: 'kacang',
    level: 'waspada',
    desc: 'Ekstrak kedelai atau kacang pohon/tanah. Perlu dihindari oleh penderita alergi kacang atau kedelai.'
  },
  {
    keywords: [
      'kedelai',
      'soya',
      'isolat protein kedelai',
      'soy protein',
      'tepung kedelai',
      'susu kedelai',
      'edamame',
      'kecap',
      'tahu',
      'tempe'
    ],
    name: 'Protein / Ekstrak Kedelai',
    category: 'Alergen Kacang & Kedelai',
    allergyTag: 'kacang',
    level: 'waspada',
    desc: 'Bahan berbasis kedelai yang umum dipakai sebagai sumber protein atau pengisi pada camilan dan makanan olahan.'
  },
  {
    keywords: [
      'tepung terigu',
      'gluten',
      'gandum',
      'wheat',
      'barley',
      'jelai',
      'oatmeal',
      'oats',
      'tepung oat',
      'rolled oat',
      'gandum oat',
      'tepung rye',
      'gandum hitam',
      'rye flour',
      'semolina',
      'spelt',
      'ekstrak malt',
      'malt extract',
      'barley malt',
      'sirup malt'
    ],
    name: 'Tepung Terigu / Gluten',
    category: 'Alergen Gluten',
    allergyTag: 'gluten',
    level: 'aman',
    desc: 'Protein alami dari gandum dan serealia sejenis. Aman bagi kebanyakan orang, namun memicu reaksi pada penderita alergi gluten atau celiac.'
  },
  {
    keywords: [
      'tartrazin',
      'tartrazine',
      'ci 19140',
      'e102',
      'kuning fcf',
      'sunset yellow',
      'ci 15985',
      'e110',
      'ponceau',
      'ci 16255',
      'e124',
      'merah allura',
      'allura red',
      'ci 16035',
      'e129'
    ],
    name: 'Tartrazin / Pewarna Sintetis',
    category: 'Pewarna Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pewarna makanan sintetis. Konsumsi berlebihan sebaiknya dibatasi, terutama untuk anak-anak yang sensitif.'
  },
  {
    keywords: [
      'karmoisin',
      'carmoisine',
      'ci 14720',
      'e122',
      'biru berlian',
      'brilliant blue',
      'ci 42090',
      'e133',
      'eritrosin',
      'erythrosine',
      'ci 45430',
      'e127',
      'hijau fcf',
      'fast green',
      'pewarna sintetik'
    ],
    name: 'Pewarna Sintetis Lainnya (Karmoisin / Biru Berlian)',
    category: 'Pewarna Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pewarna buatan untuk memberikan warna cerah pada permen, jeli, dan minuman. Sebaiknya dibatasi untuk anak-anak.'
  },
  {
    keywords: [
      'natrium benzoat',
      'sodium benzoate',
      'e211',
      'kalium sorbat',
      'potassium sorbate',
      'e202',
      'asam benzoat',
      'benzoic acid',
      'e210',
      'asam sorbat',
      'sorbic acid',
      'e200'
    ],
    name: 'Natrium Benzoat / Kalium Sorbat',
    category: 'Pengawet Makanan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pengawet untuk mencegah pertumbuhan jamur dan bakteri. Aman dalam batas izin edar, namun sebaiknya dibatasi untuk anak-anak.'
  },
  {
    keywords: [
      'natrium nitrit',
      'sodium nitrite',
      'e250',
      'natrium nitrat',
      'e251',
      'belerang dioksida',
      'sulfur dioxide',
      'e220',
      'natrium metabisulfit',
      'sodium metabisulfite',
      'e223',
      'sulfit',
      'sulfite',
      'tbhq',
      'e319',
      'butil hidroksianisol',
      'butylated hydroxyanisole',
      'e320',
      'butil hidroksitoluena',
      'butylated hydroxytoluene',
      'e321'
    ],
    name: 'Nitrit / Sulfit / Antioksidan Sintetis',
    category: 'Pengawet Makanan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pengawet pada daging olahan, makanan ringan, atau minyak goreng kemasan. Tidak disarankan dikonsumsi terlalu sering.'
  },
  {
    keywords: [
      'aspartam',
      'aspartame',
      'e951',
      'sakarin',
      'saccharin',
      'e954',
      'sukralosa',
      'sucralose',
      'e955',
      'asesulfam',
      'acesulfame',
      'e950',
      'siklamat',
      'cyclamate',
      'e952',
      'neotam',
      'e961'
    ],
    name: 'Aspartam / Pemanis Buatan',
    category: 'Pemanis Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pemanis sintetis rendah atau nol kalori. Tidak disarankan dikonsumsi rutin oleh anak-anak dan ibu hamil.'
  },
  {
    keywords: [
      'sirup jagung',
      'hfcs',
      'high fructose corn syrup',
      'dekstrosa',
      'dextrose',
      'maltodekstrin',
      'maltodextrin',
      'sukrosa',
      'sucrose',
      'fruktosa',
      'fructose',
      'maltose',
      'laktulosa'
    ],
    name: 'Gula Tersembunyi (HFCS / Dekstrosa / Maltodekstrin)',
    category: 'Gula Tersembunyi',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Bentuk lain dari gula tambahan pada label kemasan. Perhatikan total asupan gula harian.'
  },
  {
    keywords: [
      'gula,',
      'gula.',
      'gula)',
      'gula pasir',
      'gula tebu',
      'gula rafinasi',
      'gula invert',
      'gula aren',
      'gula merah',
      'gula jagung',
      'gula cair',
      'sirup glukosa',
      'glucose syrup',
      'cane sugar',
      'refined sugar',
      'brown sugar',
      'karamel'
    ],
    name: 'Gula Tambahan / Sirup Glukosa',
    category: 'Gula Tersembunyi',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Sumber pemanis berkalori tinggi. Batasi konsumsi harian terutama pada minuman manis dan camilan anak.'
  },
  {
    keywords: [
      'telur',
      'egg',
      'putih telur',
      'kuning telur',
      'egg white',
      'egg yolk',
      'albumin',
      'ovalbumin',
      'lisozim',
      'lysozyme',
      'e1105'
    ],
    name: 'Telur / Albumin',
    category: 'Alergen Telur',
    allergyTag: 'telur',
    level: 'waspada',
    desc: 'Bahan berasal dari telur unggas yang sering ada pada kue, roti, mayones, dan mi. Berisiko bagi penderita alergi telur.'
  },
  {
    keywords: [
      'ikan',
      'fish',
      'tuna',
      'salmon',
      'cod',
      'anchovy',
      'ikan teri',
      'minyak ikan',
      'fish oil',
      'kecap ikan',
      'fish sauce',
      'ekstrak ikan'
    ],
    name: 'Ikan / Ekstrak Ikan',
    category: 'Alergen Seafood & Ikan',
    allergyTag: 'seafood',
    level: 'waspada',
    desc: 'Bahan dari ikan laut atau tawar, termasuk minyak dan saus ikan. Perlu dihindari penderita alergi ikan/seafood.'
  },
  {
    keywords: [
      'udang',
      'shrimp',
      'prawn',
      'kepiting',
      'crab',
      'lobster',
      'kerang',
      'tiram',
      'oyster',
      'sotong',
      'shellfish',
      'cumi',
      'squid',
      'terasi',
      'petis',
      'ekstrak udang'
    ],
    name: 'Udang / Kerang / Makanan Laut',
    category: 'Alergen Seafood & Ikan',
    allergyTag: 'seafood',
    level: 'waspada',
    desc: 'Bahan makanan laut (krustasea/moluska) yang sering menjadi bumbu kerupuk atau mi. Pemicu umum alergi seafood.'
  },
  {
    keywords: [
      'wijen',
      'sesame',
      'minyak wijen',
      'sesame oil',
      'biji wijen',
      'tahini'
    ],
    name: 'Wijen / Minyak Wijen',
    category: 'Alergen Wijen',
    allergyTag: 'wijen',
    level: 'waspada',
    desc: 'Biji atau minyak wijen yang sering digunakan pada roti, biskuit, dan bumbu masakan. Perlu dihindari penderita alergi wijen.'
  },
  {
    keywords: [
      'garam',
      'natrium klorida',
      'sodium chloride'
    ],
    name: 'Garam / Natrium Klorida',
    category: 'Garam / Natrium',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Penambah rasa asin dan pengawet alami. Konsumsi natrium berlebih perlu dibatasi untuk menjaga tekanan darah.'
  },
  {
    keywords: [
      'kafein',
      'caffeine',
      'ekstrak kopi',
      'kopi bubuk',
      'guarana',
      'taurin',
      'taurine'
    ],
    name: 'Kafein / Ekstrak Kopi / Guarana',
    category: 'Stimulan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Zat stimulan yang dapat mengganggu tidur dan detak jantung anak jika dikonsumsi berlebihan.'
  },
  {
    keywords: [
      'minyak terhidrogenasi',
      'hydrogenated',
      'lemak trans',
      'trans fat',
      'shortening',
      'margarin'
    ],
    name: 'Lemak Terhidrogenasi / Margarin',
    category: 'Lemak Olahan',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Lemak olahan yang berpotensi mengandung lemak trans. Sebaiknya dibatasi untuk menjaga kesehatan jantung.'
  },
  {
    keywords: [
      'mononatrium glutamat',
      'monosodium glutamate',
      'msg',
      'vetsin',
      'e621',
      'penguat rasa',
      'dinatrium inosinat',
      'e631',
      'dinatrium guanilat',
      'e627'
    ],
    name: 'MSG / Penguat Rasa',
    category: 'Penyedap Rasa',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Penyedap rasa gurih. Aman dikonsumsi dalam batas wajar, namun sebaiknya dibatasi untuk balita.'
  },
  {
    keywords: [
      'gom xanthan',
      'xanthan gum',
      'e415',
      'pektin',
      'pectin',
      'e440',
      'karagenan',
      'carrageenan',
      'e407',
      'guar gum',
      'e412',
      'agar-agar'
    ],
    name: 'Pengental & Penstabil Nabati',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Bahan pengental alami dari tumbuhan atau rumput laut. Umumnya aman dikonsumsi.'
  },
  {
    keywords: [
      'vitamin c',
      'asam askorbat',
      'ascorbic acid',
      'e300',
      'vitamin d',
      'kalsium',
      'zat besi',
      'serat pangan',
      'inulin'
    ],
    name: 'Vitamin / Mineral / Serat Pangan',
    category: 'Nutrisi Tambahan',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Tambahan gizi untuk memperkaya nutrisi produk makanan atau minuman.'
  },
  {
    keywords: [
      'gelatin',
      'kolagen',
      'collagen',
      'karmin',
      'carmine',
      'cochineal',
      'e120',
      'lard',
      'lemak babi'
    ],
    name: 'Gelatin / Karmin / Lemak Hewani',
    category: 'Bahan Hewani',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Bahan turunan hewani atau serangga (karmin). Perlu diperhatikan bagi vegetarian atau yang menjaga kehalalan produk.'
  },
  {
    keywords: [
      'etanol',
      'ethanol',
      'alkohol',
      'alcohol',
      'mirin',
      'rum',
      'angciu'
    ],
    name: 'Etanol / Alkohol / Mirin',
    category: 'Alkohol',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Kandungan alkohol atau perisa beralkohol pada makanan/minuman. Tidak disarankan untuk anak-anak dan perlu diperhatikan kehalalannya.'
  },
  {
    keywords: [
      'stevia',
      'glikosida steviol',
      'e960',
      'sorbitol',
      'e420',
      'xilitol',
      'xylitol',
      'e967',
      'eritritol',
      'erythritol',
      'e968'
    ],
    name: 'Pemanis Alami & Poliol (Stevia / Sorbitol)',
    category: 'Pemanis Alternatif',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Pemanis rendah kalori. Umumnya aman, namun konsumsi poliol (sorbitol/xilitol) berlebih dapat memicu kembung.'
  },
  {
    keywords: [
      'asam sitrat',
      'citric acid',
      'e330',
      'natrium sitrat',
      'sodium citrate',
      'e331',
      'asam fosfat',
      'phosphoric acid',
      'e338'
    ],
    name: 'Pengatur Keasaman (Asam Sitrat / Fosfat)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Penjaga rasa segar dan keasaman produk. Aman dalam batas wajar, namun asam fosfat pada soda sebaiknya tidak dikonsumsi berlebihan.'
  },
  {
    keywords: [
      'natrium bikarbonat',
      'sodium bicarbonate',
      'soda kue',
      'e500',
      'monogliserida',
      'monoglycerides',
      'e471',
      'polisorbat',
      'polysorbate',
      'e433'
    ],
    name: 'Pengembang & Pengemulsi',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Membantu adonan mengembang dan mencampurkan bahan air-minyak agar tekstur produk tetap stabil.'
  },
  {
    keywords: [
      'kurkumin',
      'curcumin',
      'e100',
      'klorofil',
      'chlorophyll',
      'e140',
      'beta karoten',
      'beta-carotene',
      'e160a',
      'ekstrak bit',
      'beetroot red',
      'e162'
    ],
    name: 'Pewarna Alami (Kurkumin / Klorofil / Beta Karoten)',
    category: 'Pewarna Alami',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Pewarna yang diekstrak dari tumbuhan alami sehingga relatif aman untuk dikonsumsi.'
  },
  {
    keywords: [
      'telur',
      'putih telur',
      'kuning telur',
      'tepung telur',
      'albumin',
      'ovalbumin',
      'lisozim',
      'lysozyme',
      'egg',
      'egg white',
      'egg yolk',
      'egg powder'
    ],
    name: 'Telur & Turunannya (Albumin / Lisozim)',
    category: 'Alergen Telur',
    allergyTag: 'telur',
    level: 'waspada',
    desc: 'Sumber protein hewani yang sering memicu alergi, terutama pada anak-anak. Sering tersembunyi di balik nama albumin atau lisozim.'
  },
  {
    keywords: [
      'udang',
      'kepiting',
      'rajungan',
      'lobster',
      'kerang',
      'cumi',
      'ikan',
      'ekstrak ikan',
      'minyak ikan',
      'fish oil',
      'shrimp',
      'crab',
      'shellfish',
      'krustasea',
      'terasi',
      'petis'
    ],
    name: 'Makanan Laut (Ikan / Udang / Kerang)',
    category: 'Alergen Seafood',
    allergyTag: 'seafood',
    level: 'waspada',
    desc: 'Alergen kuat yang dapat memicu reaksi alergi serius (anafilaksis) pada penderita alergi makanan laut atau krustasea.'
  },
  {
    keywords: [
      'wijen',
      'biji wijen',
      'minyak wijen',
      'sesame',
      'sesame oil',
      'tahini'
    ],
    name: 'Biji Wijen & Minyak Wijen',
    category: 'Alergen Wijen',
    allergyTag: 'kacang',
    level: 'waspada',
    desc: 'Biji-bijian yang termasuk alergen utama. Umum digunakan pada roti burger, biskuit, dan masakan Asia.'
  },
  {
    keywords: [
      'kalium sorbat',
      'potassium sorbate',
      'e202',
      'asam sorbat',
      'sorbic acid',
      'e200',
      'kalsium propionat',
      'calcium propionate',
      'e282',
      'asam propionat',
      'propionic acid',
      'e280'
    ],
    name: 'Pengawet Sorbat & Propionat (E202 / E282)',
    category: 'Pengawet',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Pengawet anti-jamur yang umum digunakan pada roti, kue, keju, dan saus. Relatif aman dalam batas BPOM, namun konsumsi berlebihan perlu dihindari.'
  },
  {
    keywords: [
      'sulfit',
      'sulfite',
      'natrium metabisulfit',
      'sodium metabisulfite',
      'e223',
      'natrium sulfit',
      'sodium sulfite',
      'e221',
      'belerang dioksida',
      'sulfur dioxide',
      'e220',
      'kalium metabisulfit',
      'e224'
    ],
    name: 'Sulfit / Metabisulfit (E220 - E224)',
    category: 'Pengawet & Alergen',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pengawet yang sering ada pada buah kering, sirup, dan kerupuk. Dapat memicu sesak napas atau serangan asma pada penderita sensitif sulfit.'
  },
  {
    keywords: [
      'bha',
      'butylated hydroxyanisole',
      'e320',
      'bht',
      'butylated hydroxytoluene',
      'e321'
    ],
    name: 'Antioksidan Sintetis (BHA / BHT)',
    category: 'Pengawet & Antioksidan',
    allergyTag: 'anak',
    level: 'bahaya',
    desc: 'Antioksidan sintetis pencegah bau tengik pada minyak/lemak. Beberapa studi mengaitkannya dengan risiko gangguan hormon dan karsinogenik jika dikonsumsi jangka panjang.'
  },
  {
    keywords: [
      'sakarin',
      'saccharin',
      'natrium sakarin',
      'e954',
      'siklamat',
      'cyclamate',
      'natrium siklamat',
      'e952',
      'neotam',
      'neotame',
      'e961'
    ],
    name: 'Pemanis Buatan (Sakarin / Siklamat / Neotam)',
    category: 'Pemanis Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pemanis sintetis berintensitas tinggi tanpa kalori. Tidak disarankan untuk anak-anak dan ibu hamil jika dikonsumsi melebihi batas harian.'
  },
  {
    keywords: [
      'gom guar',
      'guar gum',
      'e412',
      'gom arab',
      'gum arabic',
      'e414',
      'pektin',
      'pectin',
      'e440',
      'agar',
      'agar-agar',
      'e406',
      'cmc',
      'karboksimetil selulosa',
      'carboxymethyl cellulose',
      'e466',
      'pati termodifikasi',
      'modified starch'
    ],
    name: 'Pengental & Penstabil (Pektin / Gom / CMC)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Bahan pengental dari serat tumbuhan atau pati untuk menjaga kekentalan dan tekstur makanan/minuman agar tidak terpisah.'
  },
  {
    keywords: [
      'asam askorbat',
      'ascorbic acid',
      'vitamin c',
      'e300',
      'tokoferol',
      'tocopherol',
      'vitamin e',
      'e306',
      'e307',
      'askorbil palmitat',
      'ascorbyl palmitate',
      'e304'
    ],
    name: 'Antioksidan Alami (Vitamin C / E)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Antioksidan alami yang berfungsi menjaga kesegaran produk dan mencegah oksidasi lemak.'
  },
  {
    keywords: [
      'dinatrium inosinat',
      'disodium inosinate',
      'e631',
      'dinatrium guanilat',
      'disodium guanylate',
      'e627',
      'ekstrak ragi',
      'yeast extract',
      'hvp',
      'protein nabati terhidrolisis',
      'hydrolyzed vegetable protein'
    ],
    name: 'Penguat Rasa (Inosinat / Guanilat / Ekstrak Ragi)',
    category: 'Penguat Rasa',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Penguat rasa gurih (umami) yang sering dipadukan bersama MSG pada makanan ringan, kaldu bubuk, dan mi instan.'
  },
  {
    keywords: [
      'silikon dioksida',
      'silicon dioxide',
      'e551',
      'trikalsium fosfat',
      'tricalcium phosphate',
      'e341',
      'kalsium silikat',
      'e552'
    ],
    name: 'Anti-Kempal (Silikon Dioksida / E551)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Zat anti-kempal (anticaking) untuk menjaga bumbu bubuk, garam, atau krimer tetap kering dan tidak menggumpal.'
  },
  {
    keywords: [
      'kafein',
      'caffeine',
      'taurin',
      'taurine',
      'ekstrak guarana',
      'guarana'
    ],
    name: 'Kafein / Taurin / Guarana',
    category: 'Stimulan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Zat stimulan yang meningkatkan kewaspadaan dan energi. Tidak disarankan untuk anak-anak, ibu hamil, serta penderita hipertensi atau gangguan jantung.'
  }
];

const sampleProducts = {
  snack: 'Tepung terigu, minyak nabati, kasein, keju bubuk, tartrazin CI 19140, mononatrium glutamat, maltodekstrin.',
  minuman: 'Air, gula, sirup jagung tinggi fruktosa, pengatur keasaman, natrium benzoat (E211), aspartam, kuning FCF, tartrazin.',
  biskuit: 'Tepung terigu, gula, margarin, susu, telur, lesitin kedelai, sirup glukosa, biji wijen, kalsium, garam.',
  mie: 'Tepung terigu, minyak nabati, TBHQ (E319), garam, mononatrium glutamat (E621), isolat protein kedelai, ekstrak udang, tartrazin.',
  sosis: 'Daging sapi, air, tepung tapioka, isolat protein kedelai, putih telur, susu skim, natrium nitrit (E250), natrium benzoat, penguat rasa.',
  esKrim: 'Air, gula tebu, susu full cream, whey, sirup glukosa, minyak nabati, karagenan (E407), pewarna karmoisin (CI 14720), biru berlian (CI 42090).',
  saus: 'Air, pasta tomat, gula pasir, garam, cuka, pati termodifikasi, gom xanthan (E415), natrium benzoat (E211), mononatrium glutamat.',
  permen: 'Gula, sirup glukosa, gelatin, asam sitrat (E330), perisa stroberi, pewarna merah allura (E129), karmin (E120), sukralosa (E955).',
  minumanEnergi: 'Air, sukrosa, dekstrosa, asam sitrat, taurin, kafein, ekstrak guarana, natrium benzoat, asesulfam (E950), tartrazin (E102).',
  rotiKacang: 'Tepung terigu, air, gula, kacang tanah, minyak nabati, ragi, garam, kalsium.'
};
