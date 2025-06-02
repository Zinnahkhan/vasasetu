import type { Category } from '@/types';

export const CATEGORIES_DATA: Category[] = [
  {
    id: 'fruit',
    name: 'ফল (Fruit)',
    iconName: 'Apple',
    words: [
      { bengali: 'আম', malay: 'Mangga', pronunciation: 'মাংগা' },
      { bengali: 'কলা', malay: 'Pisang', pronunciation: 'পিসাং' },
      { bengali: 'পেঁপে', malay: 'Betik', pronunciation: 'বেতিক' },
      { bengali: 'আনারস', malay: 'Nanas', pronunciation: 'নানাস' },
      { bengali: 'তরমুজ', malay: 'Tembikai', pronunciation: 'তেম্বিকাই' },
    ],
  },
  {
    id: 'flower',
    name: 'ফুল (Flower)',
    iconName: 'Flower2',
    words: [
      { bengali: 'গোলাপ', malay: 'Mawar', pronunciation: 'মাওয়ার' },
      { bengali: 'জবা', malay: 'Bunga Raya', pronunciation: 'বুঙ্গা রায়া' },
      { bengali: 'শাপলা', malay: 'Teratai', pronunciation: 'তেরাটাই' },
      { bengali: 'সূর্যমুখী', malay: 'Bunga Matahari', pronunciation: 'বুঙ্গা মাতাহারি' },
    ],
  },
  {
    id: 'tree',
    name: 'গাছ (Tree)',
    iconName: 'TreePine',
    words: [
      { bengali: 'আম গাছ', malay: 'Pokok Mangga', pronunciation: 'পোকোক মাংগা' },
      { bengali: 'নারকেল গাছ', malay: 'Pokok Kelapa', pronunciation: 'পোকোক কেলাপা' },
      { bengali: 'বট গাছ', malay: 'Pokok Ara', pronunciation: 'পোকোক আরা' },
    ],
  },
  {
    id: 'animal',
    name: 'পশু (Animal)',
    iconName: 'Dog',
    words: [
      { bengali: 'বাঘ', malay: 'Harimau', pronunciation: 'হারিমাউ' },
      { bengali: 'সিংহ', malay: 'Singa', pronunciation: 'সিঙ্গা' },
      { bengali: 'হাতি', malay: 'Gajah', pronunciation: 'গাজাহ' },
      { bengali: 'বিড়াল', malay: 'Kucing', pronunciation: 'কুচিং' },
    ],
  },
  {
    id: 'bird',
    name: 'পাখি (Bird)',
    iconName: 'Bird',
    words: [
      { bengali: 'দোয়েল', malay: 'Murai Kampung', pronunciation: 'মুরাই কাম্পুং' },
      { bengali: ' কাক', malay: 'Gagak', pronunciation: 'গাগাক' },
      { bengali: 'ময়ূর', malay: 'Merak', pronunciation: 'মেরাক' },
    ],
  },
  {
    id: 'fish',
    name: 'মাছ (Fish)',
    iconName: 'Fish',
    words: [
      { bengali: 'ইলিশ', malay: 'Ikan Terubuk', pronunciation: 'ইকান তেরুবুক' },
      { bengali: 'রুই', malay: 'Ikan Rohu', pronunciation: 'ইকান রোহু' },
      { bengali: 'কাতলা', malay: 'Ikan Tongsan', pronunciation: 'ইকান তোংসান' },
    ],
  },
  {
    id: 'food',
    name: 'খাবার (Food)',
    iconName: 'Utensils',
    words: [
      { bengali: 'ভাত', malay: 'Nasi', pronunciation: 'নাসি' },
      { bengali: 'রুটি', malay: 'Roti', pronunciation: 'রোতি' },
      { bengali: 'মাংস', malay: 'Daging', pronunciation: 'ডাগিং' },
      { bengali: 'ডিম', malay: 'Telur', pronunciation: 'তেলুর' },
    ],
  },
  {
    id: 'drink',
    name: 'পানীয় (Drink)',
    iconName: 'GlassWater',
    words: [
      { bengali: 'পানি', malay: 'Air', pronunciation: 'আইর' },
      { bengali: 'চা', malay: 'Teh', pronunciation: 'তেহ' },
      { bengali: 'কফি', malay: 'Kopi', pronunciation: 'কোপি' },
      { bengali: 'দুধ', malay: 'Susu', pronunciation: 'সুসু' },
    ],
  },
  {
    id: 'furniture',
    name: 'আসবাবপত্র (Furniture)',
    iconName: 'Sofa',
    words: [
      { bengali: 'টেবিল', malay: 'Meja', pronunciation: 'মেজা' },
      { bengali: 'চেয়ার', malay: 'Kerusi', pronunciation: 'কেরুসি' },
      { bengali: 'খাট', malay: 'Katil', pronunciation: 'কাটিল' },
      { bengali: 'আলমারি', malay: 'Almari', pronunciation: 'আলমারি' },
    ],
  },
  {
    id: 'electronics',
    name: 'বৈদ্যুতিক সামগ্রী (Electronics)',
    iconName: 'MonitorSmartphone',
    words: [
      { bengali: 'টিভি', malay: 'Televisyen', pronunciation: 'তেলেভিসিয়েন' },
      { bengali: 'ফ্যান', malay: 'Kipas', pronunciation: 'কিপাস' },
      { bengali: 'বাতি', malay: 'Lampu', pronunciation: 'লাম্পু' },
      { bengali: 'মোবাইল', malay: 'Telefon Bimbit', pronunciation: 'তেলেফোন বিম্বিত' },
    ],
  },
  {
    id: 'vehicle',
    name: 'যানবাহন (Vehicle)',
    iconName: 'Car',
    words: [
      { bengali: 'গাড়ি', malay: 'Kereta', pronunciation: 'কেরেতা' },
      { bengali: 'বাস', malay: 'Bas', pronunciation: 'বাস' },
      { bengali: 'সাইকেল', malay: 'Basikal', pronunciation: 'বাসিকাল' },
      { bengali: 'বিমান', malay: 'Kapal Terbang', pronunciation: 'কাপাল তেরবাং' },
    ],
  },
  {
    id: 'body_parts',
    name: 'দেহের অঙ্গ (Body Parts)',
    iconName: 'Hand',
    words: [
      { bengali: 'মাথা', malay: 'Kepala', pronunciation: 'কেপালা' },
      { bengali: 'হাত', malay: 'Tangan', pronunciation: 'তাঙ্গান' },
      { bengali: 'পা', malay: 'Kaki', pronunciation: 'কাকি' },
      { bengali: 'চোখ', malay: 'Mata', pronunciation: 'মাতা' },
    ],
  },
  {
    id: 'clothing',
    name: 'বস্ত্র / পোশাক (Clothing)',
    iconName: 'Shirt',
    words: [
      { bengali: 'শার্ট', malay: 'Baju', pronunciation: 'বাজু' },
      { bengali: 'প্যান্ট', malay: 'Seluar', pronunciation: 'সেলুয়ার' },
      { bengali: 'শাড়ি', malay: 'Sari', pronunciation: 'সারি' },
      { bengali: 'জুতা', malay: 'Kasut', pronunciation: 'কাসুত' },
    ],
  },
  {
    id: 'household_items',
    name: 'গৃহস্থালি সামগ্রী (Household Items)',
    iconName: 'Home',
    words: [
      { bengali: 'থালা', malay: 'Pinggan', pronunciation: 'পিংগান' },
      { bengali: 'গ্লাস', malay: 'Gelas', pronunciation: 'গেলাস' },
      { bengali: 'চামচ', malay: 'Sudu', pronunciation: 'সুডু' },
      { bengali: ' ছুরি', malay: 'Pisau', pronunciation: 'পিসাউ' },
    ],
  },
  {
    id: 'color',
    name: 'রঙ (Color)',
    iconName: 'Palette',
    words: [
      { bengali: 'লাল', malay: 'Merah', pronunciation: 'মেরাহ' },
      { bengali: 'নীল', malay: 'Biru', pronunciation: 'বিরু' },
      { bengali: 'সবুজ', malay: 'Hijau', pronunciation: 'হিজাউ' },
      { bengali: 'সাদা', malay: 'Putih', pronunciation: 'পুতিহ' },
    ],
  },
  {
    id: 'number',
    name: 'সংখ্যা (Number)',
    iconName: 'Hash',
    words: [
      { bengali: 'এক', malay: 'Satu', pronunciation: 'সাতু' },
      { bengali: 'দুই', malay: 'Dua', pronunciation: 'ডুয়া' },
      { bengali: 'তিন', malay: 'Tiga', pronunciation: 'তিগা' },
      { bengali: 'চার', malay: 'Empat', pronunciation: 'এম্পাত' },
    ],
  },
  {
    id: 'relationship_terms',
    name: 'সম্পর্কবাচক শব্দ (Relationship Terms)',
    iconName: 'Users',
    words: [
      { bengali: 'বাবা', malay: 'Bapa / Ayah', pronunciation: 'বাপা / আয়া' },
      { bengali: 'মা', malay: 'Ibu / Emak', pronunciation: 'ইবু / এমাঃ' },
      { bengali: 'ভাই', malay: 'Abang / Adik Lelaki', pronunciation: 'আবাং / আদিক লেলাকি' },
      { bengali: 'বোন', malay: 'Kakak / Adik Perempuan', pronunciation: 'কাকাঃ / আদিক পেরেম্পুয়ান' },
    ],
  },
  {
    id: 'feelings',
    name: 'অনুভূতি (Feelings)',
    iconName: 'Smile',
    words: [
      { bengali: 'সুখী', malay: 'Gembira', pronunciation: 'গেম্বিরা' },
      { bengali: 'দুঃখী', malay: 'Sedih', pronunciation: 'সেডিহ' },
      { bengali: 'রাগান্বিত', malay: 'Marah', pronunciation: 'মারাহ' },
      { bengali: 'ভীত', malay: 'Takut', pronunciation: 'তাকুত' },
    ],
  },
  {
    id: 'places',
    name: 'স্থান / জায়গা (Places)',
    iconName: 'MapPin',
    words: [
      { bengali: 'বাড়ি', malay: 'Rumah', pronunciation: 'রুমাহ' },
      { bengali: 'বিদ্যালয়', malay: 'Sekolah', pronunciation: 'সেকোলাহ' },
      { bengali: 'বাজার', malay: 'Pasar', pronunciation: 'পাসার' },
      { bengali: 'হাসপাতাল', malay: 'Hospital', pronunciation: 'হোস্পিতাল' },
    ],
  },
  {
    id: 'occupation',
    name: 'কাজ / পেশা (Occupation)',
    iconName: 'Briefcase',
    words: [
      { bengali: 'ডাক্তার', malay: 'Doktor', pronunciation: 'ডোকটোর' },
      { bengali: 'শিক্ষক', malay: 'Guru', pronunciation: 'গুরু' },
      { bengali: 'প্রকৌশলী', malay: 'Jurutera', pronunciation: 'জুরুতেরা' },
      { bengali: 'পুলিশ', malay: 'Polis', pronunciation: 'পোলিস' },
    ],
  },
  {
    id: 'sports',
    name: 'ক্রীড়া ও খেলাধুলা (Sports)',
    iconName: 'Dumbbell',
    words: [
      { bengali: 'ক্রিকেট', malay: 'Kriket', pronunciation: 'ক্রিকেট' },
      { bengali: 'ফুটবল', malay: 'Bola Sepak', pronunciation: 'বোলা সেপাক' },
      { bengali: 'সাঁতার', malay: 'Berenang', pronunciation: 'বেরেনাং' },
    ],
  },
  {
    id: 'educational_tools',
    name: 'শিক্ষার উপকরণ (Educational Tools)',
    iconName: 'BookOpen',
    words: [
      { bengali: 'বই', malay: 'Buku', pronunciation: 'বুকু' },
      { bengali: 'কলম', malay: 'Pen', pronunciation: 'পেন' },
      { bengali: 'খাতা', malay: 'Buku Nota', pronunciation: 'বুকু নোতা' },
    ],
  },
  {
    id: 'nature_elements',
    name: 'প্রকৃতির উপাদান (Nature Elements)',
    iconName: 'CloudSun',
    words: [
      { bengali: 'সূর্য', malay: 'Matahari', pronunciation: 'মাতাহারি' },
      { bengali: 'চাঁদ', malay: 'Bulan', pronunciation: 'বুলান' },
      { bengali: 'নদী', malay: 'Sungai', pronunciation: 'সুঙ্গাই' },
      { bengali: 'পাহাড়', malay: 'Bukit / Gunung', pronunciation: 'বুকিত / গুনুং' },
    ],
  },
  {
    id: 'religious_terms',
    name: 'ধর্মীয় শব্দ (Religious Terms)',
    iconName: 'BookHeart', // Using BookHeart as a more generic religious symbol
    words: [
      { bengali: 'আল্লাহ', malay: 'Allah', pronunciation: 'আল্লাহ' },
      { bengali: 'মসজিদ', malay: 'Masjid', pronunciation: 'মসজিদ' },
      { bengali: 'নামাজ', malay: 'Solat', pronunciation: 'সোলাত' },
    ],
  },
  {
    id: 'time_calendar',
    name: 'সময় / ক্যালেন্ডার (Time/Calendar)',
    iconName: 'CalendarDays',
    words: [
      { bengali: 'দিন', malay: 'Hari', pronunciation: 'হারি' },
      { bengali: 'সপ্তাহ', malay: 'Minggu', pronunciation: 'মিংগু' },
      { bengali: 'মাস', malay: 'Bulan', pronunciation: 'বুলান' },
      { bengali: 'বছর', malay: 'Tahun', pronunciation: 'তাহুন' },
    ],
  },
  {
    id: 'physiological_processes',
    name: 'শরীরবৃত্তীয় প্রক্রিয়া (Physiological Processes)',
    iconName: 'HeartPulse',
    words: [
      { bengali: 'শ্বাস', malay: 'Nafas', pronunciation: 'নাফাস' },
      { bengali: 'ঘুম', malay: 'Tidur', pronunciation: 'তিডুর' },
      { bengali: 'হাঁটা', malay: 'Berjalan', pronunciation: 'বেরজালান' },
    ],
  },
  {
    id: 'social_terms',
    name: 'সামাজিক শব্দ (Social Terms)',
    iconName: 'Users2',
    words: [
      { bengali: 'বন্ধু', malay: 'Kawan', pronunciation: 'কাওয়ান' },
      { bengali: 'পরিবার', malay: 'Keluarga', pronunciation: 'কেলুয়ারগা' },
      { bengali: 'সমাজ', malay: 'Masyarakat', pronunciation: 'মাশিয়ারাকাত' },
    ],
  },
  {
    id: 'shapes',
    name: 'গঠন বা আকৃতি (Shapes)',
    iconName: 'Shapes',
    words: [
      { bengali: 'বৃত্ত', malay: 'Bulatan', pronunciation: 'বুলাতান' },
      { bengali: 'বর্গক্ষেত্র', malay: 'Segi Empat Sama', pronunciation: 'সেগি এম্পাত সামা' },
      { bengali: 'ত্রিভুজ', malay: 'Segi Tiga', pronunciation: 'সেগি তিগা' },
    ],
  },
  {
    id: 'grammar_linguistics',
    name: 'বাংলা ব্যাকরণ / ভাষাগত শব্দ (Grammar/Linguistics)',
    iconName: 'SpellCheck2',
    words: [
      { bengali: 'শব্দ', malay: 'Perkataan', pronunciation: 'পেরকাতান' },
      { bengali: 'বাক্য', malay: 'Ayat', pronunciation: 'আয়াত' },
      { bengali: 'ভাষা', malay: 'Bahasa', pronunciation: 'বাহাসা' },
    ],
  },
  {
    id: 'professional_tools',
    name: 'পেশাগত যন্ত্রপাতি ও সরঞ্জাম (Professional Tools)',
    iconName: 'Wrench',
    words: [
      { bengali: 'হাতুড়ি', malay: 'Tukul', pronunciation: 'তুকুল' },
      { bengali: 'স্ক্রু ড্রাইভার', malay: 'Pemutar Skru', pronunciation: 'পেমুতার স্ক্রু' },
      { bengali: 'করাত', malay: 'Gergaji', pronunciation: 'গেরগাজি' },
    ],
  },
  {
    id: 'human_body_organs',
    name: 'মানব দেহ , অঙ্গ-প্রত্যঙ্গ (Human Body, Organs)',
    iconName: 'Anatomy',
    words: [
      { bengali: 'হৃদয়', malay: 'Jantung', pronunciation: 'জান্তুং' },
      { bengali: 'ফুসফুস', malay: 'Paru-paru', pronunciation: 'পারু-পারু' },
      { bengali: 'মস্তিষ্ক', malay: 'Otak', pronunciation: 'ওতাক' },
    ],
  },
];
