// Database Kamus Bahan Kimia, Alergen & Gula Tersembunyi (Anggota 1)

const ingredientsDB = [
  {
    keywords: ['kasein', 'casein', 'whey', 'laktosa', 'lactose', 'susu bubuk'],
    name: 'Kasein / Whey / Laktosa',
    category: 'Alergen Susu',
    allergyTag: 'susu',
    level: 'waspada',
    desc: 'Protein atau gula yang berasal dari susu sapi. Berbahaya bagi penderita alergi susu sapi.'
  },
  {
    keywords: ['lesitin kedelai', 'soy lecithin', 'kacang', 'peanut', 'almond'],
    name: 'Lesitin Kedelai / Kacang',
    category: 'Alergen Kacang & Kedelai',
    allergyTag: 'kacang',
    level: 'waspada',
    desc: 'Ekstrak kedelai atau kacang-kacangan. Perlu dihindari oleh penderita alergi kacang/kedelai.'
  },
  {
    keywords: ['tepung terigu', 'gluten', 'gandum', 'wheat'],
    name: 'Tepung Terigu / Gluten',
    category: 'Alergen Gluten',
    allergyTag: 'gluten',
    level: 'aman',
    desc: 'Protein dari gandum. Aman untuk umum, namun memicu reaksi pada penderita alergi gluten/celiac.'
  },
  {
    keywords: ['tartrazin', 'tartrazine', 'ci 19140', 'kuning fcf', 'ponceau', 'merah allura'],
    name: 'Tartrazin / Pewarna Sintetis',
    category: 'Pewarna Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pewarna makanan buatan. Konsumsi berlebih dapat memicu hiperaktivitas atau alergi pada anak sensitif.'
  },
  {
    keywords: ['natrium benzoat', 'sodium benzoate', 'kalium sorbat', 'asam benzoat'],
    name: 'Natrium Benzoat / Pengawet',
    category: 'Pengawet Makanan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pengawet untuk mencegah jamur/bakteri. Sebaiknya dibatasi konsumsinya untuk anak-anak.'
  },
  {
    keywords: ['aspartam', 'aspartame', 'sakarin', 'sukralosa', 'acesulfame'],
    name: 'Aspartam / Pemanis Buatan',
    category: 'Pemanis Buatan',
    allergyTag: 'anak',
    level: 'waspada',
    desc: 'Pemanis sintetis nol kalori. Tidak disarankan dikonsumsi rutin oleh anak-anak dan ibu hamil.'
  },
  {
    keywords: ['sirup jagung', 'hfcs', 'dekstrosa', 'maltodekstrin', 'sukrosa', 'fruktosa'],
    name: 'Gula Tersembunyi (HFCS/Dekstrosa)',
    category: 'Gula Tersembunyi',
    allergyTag: 'none',
    level: 'waspada',
    desc: 'Bentuk lain dari gula tambahan. Perhatikan total asupan harian agar terhindar dari risiko diabetes.'
  },
  {
    keywords: ['mononatrium glutamat', 'msg', 'vetsin', 'penguat rasa'],
    name: 'MSG / Penguat Rasa',
    category: 'Penyedap Rasa',
    allergyTag: 'none',
    level: 'aman',
    desc: 'Penyedap rasa gurih. Aman dalam batas wajar, namun batasi untuk balita.'
  }
];

const sampleProducts = {
  snack: 'Tepung terigu, minyak nabati, kasein, keju bubuk, tartrazin CI 19140, mononatrium glutamat, maltodekstrin.',
  minuman: 'Air, gula, sirup jagung tinggi fruktosa, pengatur keasaman, natrium benzoat, aspartam, kuning FCF, tartrazin.'
};
