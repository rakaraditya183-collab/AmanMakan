// Database Kamus Bahan Kimia, Alergen & Gula Tersembunyi (Anggota 1)

const ingredientsDB = [
  {
    keywords: [
      'susu',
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
    alt: 'Alternatif: pilih susu nabati seperti susu kedelai, susu almond, atau susu oat.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Protein atau gula yang berasal dari susu sapi. Perlu dihindari oleh penderita alergi susu sapi atau intoleransi laktosa.'
  },
  {
    keywords: [
      'mentega',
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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Produk turunan susu sapi yang sering digunakan pada snack gurih, roti, dan minuman instan.'
  },
  {
    keywords: [
      'lesitin kedelai',
      'soy lecithin',
      'kacang',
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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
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
    specialLabel: 'Batasi untuk Anak',

    badges: ['batasi_anak'],
    alt: 'Alternatif: pilih produk tanpa pewarna sintetis atau yang memakai pewarna alami (kurkumin, klorofil, ekstrak bit).',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    specialLabel: 'Batasi untuk Anak & Ibu Hamil',
    badges: ['batasi_anak', 'ibu_hamil'],
    alt: 'Alternatif: pilih produk dengan pemanis alami seperti stevia, madu, atau tanpa pemanis tambahan.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk berlabel tanpa gula tambahan (unsweetened) atau air mineral.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Bentuk lain dari gula tambahan pada label kemasan. Perhatikan total asupan gula harian.'
  },
  {
    keywords: [
      'gula',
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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    specialLabel: 'Tidak Ramah Anak & Ibu Hamil',
    badges: ['batasi_anak', 'ibu_hamil'],
    alt: 'Alternatif: pilih air putih, susu, atau teh herbal bebas kafein (terutama untuk anak).',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih makanan yang dipanggang/kukus atau menggunakan minyak zaitun/kelapa.',

    level: 'waspada',


    riskScore: 5,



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
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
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
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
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
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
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
    specialLabel: 'Perlu Cek Halal',

    badges: ['cek_halal'],
    alt: 'Alternatif: pilih produk dengan sertifikat halal resmi atau yang memakai pengental nabati (agar-agar, pektin).',

    level: 'waspada',


    riskScore: 5,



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
    specialLabel: 'Perlu Cek Halal & Tidak Ramah Anak',

    badges: ['cek_halal', 'batasi_anak'],
    alt: 'Alternatif: pilih produk bebas alkohol/mirin atau yang sudah bersertifikat halal.',

    level: 'waspada',


    riskScore: 5,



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
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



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
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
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
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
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
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Pewarna yang diekstrak dari tumbuhan alami sehingga relatif aman untuk dikonsumsi.'
  },
  {
    keywords: [
      'kalsium propionat',
      'calcium propionate',
      'e282',
      'asam propionat',
      'propionic acid',
      'e280'
    ],
    name: 'Pengawet Propionat (E280 / E282)',
    category: 'Pengawet',
    allergyTag: 'none',
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Pengawet agar roti, kue, atau saus tidak cepat berjamur. Aman secukupnya, tapi sebaiknya tidak dimakan terlalu sering.'
  },
  {
    keywords: [
      'natrium sulfit',
      'sodium sulfite',
      'e221',
      'kalium metabisulfit',
      'e224'
    ],
    name: 'Sulfit / Metabisulfit (E221 / E224)',
    category: 'Pengawet & Alergen',
    allergyTag: 'anak',
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Pengawet yang sering ada di buah kering, sirup, dan kerupuk. Bisa bikin sesak napas atau asma kambuh bagi yang sensitif.'
  },
  {
    keywords: [
      'bha',
      'bht'
    ],
    name: 'Antioksidan Sintetis (BHA / BHT)',
    category: 'Pengawet & Antioksidan',
    allergyTag: 'anak',
    specialLabel: 'Hindari untuk Anak & Ibu Hamil',
    badges: ['batasi_anak', 'ibu_hamil'],
    alt: 'Alternatif: pilih produk dengan antioksidan alami seperti Vitamin E (tokoferol) atau Vitamin C.',

    level: 'bahaya',


    riskScore: 8,



    desc: 'Pengawet minyak agar makanan tidak bau tengik. Sebaiknya dihindari jika dikonsumsi terus-menerus dalam jangka panjang.'
  },
  {
    keywords: [
      'gom guar',
      'gom arab',
      'gum arabic',
      'e414',
      'agar',
      'e406',
      'cmc',
      'karboksimetil selulosa',
      'carboxymethyl cellulose',
      'e466',
      'pati termodifikasi',
      'modified starch'
    ],
    name: 'Pengental & Penstabil (Gom / CMC / Pati)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Bahan pengental dari tumbuhan atau pati agar makanan/minuman tetap kental dan tidak terpisah. Aman dikonsumsi.'
  },
  {
    keywords: [
      'tokoferol',
      'tocopherol',
      'vitamin e',
      'e306',
      'e307',
      'askorbil palmitat',
      'ascorbyl palmitate',
      'e304'
    ],
    name: 'Antioksidan Alami (Vitamin E)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Vitamin C atau E alami yang dipakai untuk menjaga makanan tetap segar dan tidak cepat rusak. Aman dikonsumsi.'
  },
  {
    keywords: [
      'ekstrak ragi',
      'yeast extract',
      'hvp',
      'protein nabati terhidrolisis',
      'hydrolyzed vegetable protein'
    ],
    name: 'Penguat Rasa (Ekstrak Ragi / HVP)',
    category: 'Penguat Rasa',
    allergyTag: 'none',
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Penyedap rasa gurih (mirip MSG) yang sering dipakai di mi instan, camilan, dan kaldu bubuk.'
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
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Bahan agar bumbu bubuk, garam, atau krimer tetap kering dan tidak menggumpal. Aman dalam jumlah wajar.'
  },
  {
    keywords: [
      'e 122',
      'e 133',
      'e142',
      'e 142',
      'hijau s',
      'green s',
      'e150',
      'e 150',
      'e150a',
      'e150c',
      'e150d',
      'pewarna karamel',
      'caramel color'
    ],
    name: 'Pewarna Kode E (Hijau S E142 / Karamel E150)',
    category: 'Pewarna Buatan',
    allergyTag: 'anak',
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Pewarna pangan dengan kode E-number yang umum dipakai pada minuman berwarna, permen, es krim, dan kecap/soda (E150).'
  },
  {
    keywords: [
      'e450',
      'e 450',
      'e451',
      'e 451',
      'e452',
      'e 452',
      'polifosfat',
      'polyphosphate',
      'natrium tripolifosfat',
      'e635',
      'e 635',
      'ribonukleotida',
      'e322',
      'e 322'
    ],
    name: 'Aditif Kode E Umum (Polifosfat E450–E452 / E635 / Lesitin E322)',
    category: 'Bahan Tambahan Pangan',
    allergyTag: 'none',
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Variasi penulisan kode E-number (dengan atau tanpa spasi) untuk pengemulsi, penstabil fosfat (E450–E452), penguat rasa (E635), pengawet, dan pemanis.'
  },
  {
    keywords: [
      'mustard',
      'biji mustard',
      'sawi',
      'tepung mustard',
      'mustard seed'
    ],
    name: 'Mustard / Biji Sawi',
    category: 'Alergen Mustard',
    allergyTag: 'mustard',
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Rempah yang termasuk alergen utama di beberapa negara. Sering ditemukan pada saus salad, mayones, acar, dan bumbu daging olahan.'
  },
  {
    keywords: [
      'seledri',
      'celery',
      'garam seledri',
      'celery salt',
      'ekstrak seledri',
      'biji seledri'
    ],
    name: 'Seledri & Ekstrak Seledri',
    category: 'Alergen Seledri',
    allergyTag: 'seledri',
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Dapat memicu reaksi alergi pada individu sensitif. Sering digunakan sebagai penyedap alami pada sup instan, kaldu, dan saus.'
  },
  {
    keywords: [
      'lupin',
      'tepung lupin',
      'lupin flour',
      'lupine'
    ],
    name: 'Lupin / Tepung Lupin',
    category: 'Alergen Lupin',
    allergyTag: 'kacang',
    alt: 'Alternatif: pilih produk dengan bahan alami atau konsumsi dalam jumlah wajar.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Kacang-kacangan yang sering dipakai sebagai pengganti tepung terigu pada roti dan kue bebas gluten. Dapat memicu reaksi silang pada penderita alergi kacang tanah.'
  },
  {
    keywords: [
      'pati jagung',
      'maizena',
      'corn starch',
      'cornstarch',
      'tepung jagung',
      'protein jagung',
      'minyak jagung',
      'corn oil'
    ],
    name: 'Jagung & Pati Jagung (Maizena)',
    category: 'Alergen Jagung',
    allergyTag: 'jagung',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Umumnya aman bagi kebanyakan orang dan bebas gluten, namun perlu diperhatikan bagi individu yang memiliki alergi atau sensitivitas khusus terhadap jagung.'
  },
  {
    keywords: [
      'perisa sintetik',
      'perisa artifisial',
      'artificial flavor',
      'perisa identik alami',
      'vanilin',
      'vanillin',
      'etil vanilin'
    ],
    name: 'Perisa Buatan / Sintetik (Vanilin)',
    category: 'Perisa Buatan',
    allergyTag: 'none',
    alt: 'Alternatif: pilih produk yang menggunakan ekstrak buah, vanila, atau rempah asli.',

    level: 'waspada',


    riskScore: 5,



    desc: 'Pemberi aroma dan rasa buatan (seperti rasa stroberi, vanila, atau cokelat) agar makanan lebih wangi dan enak. Aman secukupnya, tapi bukan dari buah asli.'
  },
  {
    keywords: [
      'santan',
      'coconut milk',
      'krimer nabati',
      'non-dairy creamer',
      'susu almond',
      'almond milk',
      'susu oat',
      'oat milk'
    ],
    name: 'Santan & Krimer Nabati',
    category: 'Bahan Nabati',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Pengganti susu sapi yang berasal dari tumbuhan (kelapa, kelapa sawit, almond, atau oat). Aman untuk yang alergi susu sapi, tapi krimer nabati tetap tinggi lemak.'
  },
  {
    keywords: [
      'polidekstrosa',
      'polydextrose',
      'dietary fiber',
      'fruktooligosakarida',
      'fos'
    ],
    name: 'Serat Pangan & Prebiotik (Polidekstrosa / FOS)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Tambahan serat yang baik untuk membantu melancarkan pencernaan. Aman dikonsumsi, namun jika terlalu banyak bisa bikin perut agak kembung.'
  },
  {
    keywords: [
      'bubuk kakao',
      'cocoa powder',
      'pasta kakao',
      'lemak kakao',
      'cocoa butter',
      'kopi instan',
      'ekstrak teh',
      'matcha'
    ],
    name: 'Kakao / Kopi / Ekstrak Teh',
    category: 'Bahan Alami',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Bahan alami dari biji cokelat, kopi, atau daun teh. Umumnya aman, namun mengandung sedikit kafein alami.'
  },
  {
    keywords: [
      'bawang putih bubuk',
      'garlic powder',
      'bawang merah',
      'lada',
      'merica',
      'ketumbar',
      'kunyit',
      'jahe',
      'kayu manis'
    ],
    name: 'Rempah & Bumbu Alami',
    category: 'Bumbu Alami',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Bumbu dapur alami untuk menambah cita rasa masakan. Aman dikonsumsi sehari-hari.'
  },
  {
    keywords: [
      'humectant',
      'humektan',
      'gliserol',
      'glycerol',
      'gliserin',
      'glycerin',
      'e422',
      'propilen glikol',
      'propylene glycol',
      'e1520'
    ],
    name: 'Humectant / Glycerol (Penjaga Kelembapan)',
    category: 'Bahan Tambahan Pangan',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Bahan untuk menjaga roti, kue, atau permen kenyal tetap lembut dan tidak cepat kering. Aman dalam jumlah wajar.'
  },
  {
    keywords: [
      'raising agent',
      'leavening agent',
      'baking powder',
      'dinatrium difosfat',
      'disodium diphosphate',
      'amonium bikarbonat',
      'ammonium bicarbonate',
      'e503'
    ],
    name: 'Raising Agent / Baking Powder (Pengembang)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Bahan pengembang agar adonan biskuit, wafer, dan kue mengembang serta renyah. Aman dikonsumsi.'
  },
  {
    keywords: [
      'glazing agent',
      'beeswax',
      'lilin lebah',
      'e901',
      'carnauba wax',
      'e903',
      'shellac',
      'e904'
    ],
    name: 'Glazing Agent / Beeswax / Shellac (Pelapis Mengkilap)',
    category: 'Bahan Tambahan Pangan',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Lapisan tipis agar permen, cokelat butir, atau jelly tampak mengkilap dan tidak saling menempel. Aman dalam jumlah kecil.'
  },
  {
    keywords: [
      'acidity regulator',
      'asam malat',
      'malic acid',
      'e296',
      'asam fumarat',
      'fumaric acid',
      'e297',
      'asam tartarat',
      'tartaric acid',
      'e334'
    ],
    name: 'Acidity Regulator / Malic Acid (Pengatur Rasa Asam)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Pemberi rasa asam segar pada permen, jelly, dan minuman serbuk anak, sekaligus menjaga produk tetap awet.'
  },
  {
    keywords: [
      'emulsifier',
      'stabilizer',
      'pgpr',
      'poligliserol polirisinoleat',
      'e476',
      'sodium stearoyl lactylate',
      'e481'
    ],
    name: 'Emulsifier / Stabilizer / PGPR (Penyatuan Adonan)',
    category: 'Bahan Tambahan Aman',
    allergyTag: 'none',
    specialLabel: 'Ramah Anak',

    badges: ['ramah_anak'],

    level: 'aman',


    riskScore: 1,
    desc: 'Bahan untuk menyatukan air dan minyak/lemak agar cokelat, es krim, atau roti tetap lembut dan tidak terpisah.'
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
  rotiKacang: 'Tepung terigu, air, gula, kacang tanah, minyak nabati, ragi, garam, kalsium.',
  sereal: 'Tepung gandum utuh, jagung, gula, sirup glukosa, ekstrak malt (barley), garam, vitamin C (asam askorbat), zat besi, tokoferol (E306).',
  kopiKemasan: 'Air, gula, susu skim bubuk, krimer nabati, kopi instan, kafein, pengatur keasaman natrium bikarbonat (E500), pemanis sukralosa (E955), perisa sintetik.',
  nugget: 'Daging ayam, tepung terigu, air, isolat protein kedelai, tepung roti, bawang putih, garam, dinatrium inosinat (E631), natrium nitrit (E250), BHT (E321).',
  cokelat: 'Gula, lemak kakao, susu full cream bubuk, pasta kakao, lesitin kedelai, kacang hazelnut, vanilin, lemak mentega.',
  produkDiet: 'Air, polidekstrosa, pemanis sorbitol (E420), sukralosa (E955), asesulfam (E950), asam sitrat (E330), pewarna alami beta karoten (E160a), kalium sorbat (E202).',
  keripik: 'Kentang, minyak nabati, bumbu rasa keju (mengandung susu, keju bubuk, mononatrium glutamat E621, dinatrium guanilat E627), garam, silikon dioksida (E551), kuning FCF (E110).',
  yogurtMinum: 'Air, susu sapi segar, gula, susu skim bubuk, kultur bakteri asam laktat, pektin (E440), perisa stroberi, pewarna ekstrak bit (E162), kalium sorbat (E202).',
  snackAnakBiasa: 'Tepung terigu, minyak nabati, gula, sirup glukosa, keju bubuk, mononatrium glutamat (E621), tartrazin (E102), kuning FCF (E110), TBHQ (E319), perisa sintetik.',
  snackAnakSehat: 'Tepung gandum utuh, minyak kelapa, kurkumin (E100), ekstrak bit (E162), garam, bawang putih bubuk, vitamin E (tokoferol E306).',
  minumanManis: 'Air, gula, sirup jagung tinggi fruktosa (HFCS), asam sitrat (E330), natrium benzoat (E211), aspartam (E951), biru berlian (E133), perisa sintetik.',
  minumanSehat: 'Air, ekstrak teh hijau, madu, vitamin C (asam askorbat E300), pewarna alami klorofil (E140).'
};

const familyProfiles = [
  {
    id: 'anak_alergi_susu_kacang',
    name: 'Anak Alergi Susu & Kacang',
    desc: 'Otomatis mendeteksi susu sapi, keju, krimer, kacang tanah, kacang pohon, dan kedelai.',
    allergyTags: ['susu', 'kacang', 'anak']
  },
  {
    id: 'diet_rendah_gula',
    name: 'Diet Rendah Gula / Diabetes',
    desc: 'Fokus memantau gula tambahan, sirup glukosa, HFCS, dan pemanis buatan.',
    allergyTags: ['gula']
  },
  {
    id: 'anak_sensitif_aditif',
    name: 'Anak Sensitif Pewarna & Pengawet',
    desc: 'Memantau pewarna sintetis, pengawet, pemanis buatan, dan stimulan seperti kafein.',
    allergyTags: ['anak']
  },
  {
    id: 'bebas_gluten_telur',
    name: 'Bebas Gluten & Telur',
    desc: 'Cocok untuk penderita celiac atau alergi gandum dan telur.',
    allergyTags: ['gluten', 'telur']
  },
  {
    id: 'alergi_seafood_wijen',
    name: 'Alergi Seafood & Wijen',
    desc: 'Mendeteksi ikan, udang, kerang, terasi, serta biji dan minyak wijen.',
    allergyTags: ['seafood', 'wijen']
  }
];
