import { MenuItem, QuizQuestion } from './types';

export const initialMenus: MenuItem[] = [
  {
    id: 'menu_golden_asam',
    name: 'Golden Asam',
    category: 'Segar',
    description: 'Kombinasi kunyit segar dengan asam jawa pilihan dan madu murni. Rasa asam segar yang menyegarkan dengan sentuhan manis alami.',
    ingredients: ['Kunyit', 'Asam Jawa', 'Madu', 'Lemon'],
    tasteProfile: { bitterness: 'low', sourness: 'high', sweetness: 'medium' },
    temperatureOptions: ['cold', 'bottle'],
    priceCup: 12000,
    priceBottle: 22000,
    isAvailable: true,
    tags: ['segar', 'tradisional-modern', 'baru-coba'],
    avoidIf: ['sensitif-asam'],
    customOptions: ['less-sugar', 'no-lemon'],
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80',
    color: '#f39c12'
  },
  {
    id: 'menu_jahe_madu',
    name: 'Jahe Madu',
    category: 'Hangat',
    description: 'Jahe segar, serai, dan madu murni. Rasa hangat, wangi, dan familiar. Sempurna dinikmati sore atau malam hari.',
    ingredients: ['Jahe', 'Serai', 'Madu', 'Kayu Manis'],
    tasteProfile: { bitterness: 'low', sourness: 'low', sweetness: 'medium' },
    temperatureOptions: ['warm'],
    priceCup: 10000,
    priceBottle: 18000,
    isAvailable: true,
    tags: ['hangat', 'best-seller', 'pekerja'],
    avoidIf: ['tidak-suka-pedas'],
    customOptions: ['less-sugar', 'extra-ginger'],
    image: 'https://images.unsplash.com/photo-1594911774802-8822a707cff3?w=600&q=80',
    color: '#e67e22'
  },
  {
    id: 'menu_rosella_seger',
    name: 'Rosella Seger',
    category: 'Segar',
    description: 'Bunga rosella, madu, dan lemon. Rasa asam segar sangat ringan dengan visual warna merah menarik. Favorit Gen Z.',
    ingredients: ['Bunga Rosella', 'Madu', 'Lemon'],
    tasteProfile: { bitterness: 'low', sourness: 'medium', sweetness: 'medium' },
    temperatureOptions: ['cold'],
    priceCup: 13000,
    priceBottle: 24000,
    isAvailable: true,
    tags: ['segar', 'gen-z', 'visual-menarik'],
    avoidIf: [],
    customOptions: ['less-sugar', 'no-lemon'],
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80',
    color: '#c0392b'
  },
  {
    id: 'menu_beras_kencur',
    name: 'Beras Kencur Chill',
    category: 'Tradisional',
    description: 'Beras, kencur, dan gula aren. Karakteristik tradisional dengan tekstur lembut. Cocok untuk segmen keluarga.',
    ingredients: ['Beras', 'Kencur', 'Gula Aren'],
    tasteProfile: { bitterness: 'low', sourness: 'low', sweetness: 'medium' },
    temperatureOptions: ['cold', 'bottle'],
    priceCup: 11000,
    priceBottle: 20000,
    isAvailable: true,
    tags: ['tradisional', 'keluarga', 'pemulihan'],
    avoidIf: [],
    customOptions: ['less-sugar'],
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&q=80',
    color: '#d4a373'
  },
  {
    id: 'menu_sinom_fresh',
    name: 'Sinom Fresh',
    category: 'Segar',
    description: 'Daun sinom, kunyit ringan, dan gula aren. Rasa segar dengan dominasi asam-manis tipis. Minuman harian pekerja.',
    ingredients: ['Daun Sinom', 'Kunyit', 'Gula Aren'],
    tasteProfile: { bitterness: 'low', sourness: 'medium', sweetness: 'medium' },
    temperatureOptions: ['cold', 'bottle'],
    priceCup: 10000,
    priceBottle: 18000,
    isAvailable: true,
    tags: ['segar', 'harian', 'pelajar'],
    avoidIf: [],
    customOptions: ['less-sugar'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80',
    color: '#27ae60'
  },
  {
    id: 'menu_suku_rempah',
    name: 'Suku Rempah Gula Aren',
    category: 'Creamy',
    description: 'Susu murni, jahe ringan, kayu manis, dan gula aren. Rasa sangat creamy, manis, dan hangat. Alternatif kopi susu.',
    ingredients: ['Susu Murni', 'Jahe', 'Kayu Manis', 'Gula Aren'],
    tasteProfile: { bitterness: 'low', sourness: 'low', sweetness: 'high' },
    temperatureOptions: ['warm', 'cold'],
    priceCup: 15000,
    priceBottle: 26000,
    isAvailable: true,
    tags: ['creamy', 'gen-z', 'kopi-alternatif'],
    avoidIf: ['alergi-susu'],
    customOptions: ['less-sugar', 'extra-ginger'],
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80',
    color: '#8d6e63'
  }
];

export const questions: QuizQuestion[] = [
  {
    id: 1,
    title: 'Bagaimana suasana hati Anda hari ini?',
    desc: 'Pilih yang paling menggambarkan perasaan Anda saat ini',
    options: [
      { value: 'segar', title: 'Butuh yang Segar', desc: 'Mood butuh semangat, ingin rasa menyegarkan', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=200&q=80' },
      { value: 'hangat', title: 'Butuh yang Hangat', desc: 'Lelah, ingin minuman yang menenangkan', img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&q=80' },
      { value: 'tradisional', title: 'Kangen Tradisional', desc: 'Ingin rasa jamu klasik yang familiar', img: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=200&q=80' },
      { value: 'creamy', title: 'Pengen yang Creamy', desc: 'Ingin minuman creamy tapi tetap herbal', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&q=80' }
    ]
  },
  {
    id: 2,
    title: 'Seberapa familiar Anda dengan jamu?',
    desc: 'Ini membantu kami menyarankan tingkat rasa yang tepat (kepahitan/kekuatan)',
    options: [
      { value: 'baru', title: 'Baru Pertama Kali', desc: 'Takut pahit, butuh yang manis dan mild', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200&q=80' },
      { value: 'pernah', title: 'Pernah Coba', desc: 'Sudah pernah minum, bisa terima rasa sedang', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&q=80' },
      { value: 'sering', title: 'Sering Minum', desc: 'Sudah biasa, bisa terima rasa herbal yang kuat', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=200&q=80' }
    ]
  },
  {
    id: 3,
    title: 'Format saji yang Anda inginkan?',
    desc: 'Pilih cara penyajian yang paling nyaman',
    options: [
      { value: 'cup', title: 'Gelas (Cup)', desc: 'Minum langsung di tempat, segar & nikmat', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=200&q=80' },
      { value: 'bottle', title: 'Botol Portabel', desc: 'Praktis dibawa pulang, bisa didinginkan lagi', img: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=200&q=80' },
      { value: 'warm', title: 'Seduhan Hangat', desc: 'Dihidangkan hangat dalam cangkir tradisional', img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&q=80' }
    ]
  },
  {
    id: 4,
    title: 'Ada bahan yang ingin dihindari?',
    desc: 'Pilih pantangan agar racikan kami aman untuk Anda',
    options: [
      { value: 'none', title: 'Tidak Ada', desc: 'Saya oke dengan semua bahan herbal alami', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200&q=80' },
      { value: 'sensitif-asam', title: 'Sensitif Rasa Asam', desc: 'Hindari lemon atau asam jawa yang kuat', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&q=80' },
      { value: 'tidak-suka-pedas', title: 'Kekuatan Pedas Rempah', desc: 'Hindari jahe berlebih yang terlalu membakar', img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&q=80' },
      { value: 'alergi-susu', title: 'Alergi Susu (Lactose)', desc: 'Hindari menu dengan campuran susu', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&q=80' }
    ]
  },
  {
    id: 5,
    title: 'Tingkat kemanisan yang diinginkan?',
    desc: 'Seberapa kuat rasa manis alami madu atau gula aren pilihan Anda?',
    options: [
      { value: 'less-sugar', title: 'Less Sugar', desc: 'Sedikit manis, rasa herbal asli lebih dominan', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=200&q=80' },
      { value: 'normal', title: 'Manis Normal', desc: 'Rasio seimbang pas, manis alami jamu gedeg', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200&q=80' },
      { value: 'extra-sweet', title: 'Extra Manis', desc: 'Lebih manis madu, sangat cocok untuk pemula', img: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=200&q=80' }
    ]
  }
];
