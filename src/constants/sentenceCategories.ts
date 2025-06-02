
import type { Category } from '@/types';
import type { LucideIcon } from 'lucide-react';

export const SENTENCE_CATEGORIES_DATA: Category[] = [
  {
    id: 'self_introduction',
    name: 'পরিচয় / আত্মপরিচয় (Self Introduction)',
    iconName: 'UserCircle', // Or 'SmilePlus'
    words: [
      { bengali: 'আমার নাম [আপনার নাম]।', malay: 'Nama saya [Nama Anda].', pronunciation: 'নামা সায়া [নামা আন্দা].' },
      { bengali: 'আমি একজন ছাত্র।', malay: 'Saya seorang pelajar.', pronunciation: 'সায়া সেওরাং পেলাজার.' },
      { bengali: 'আমি একজন শিক্ষক।', malay: 'Saya seorang guru.', pronunciation: 'সায়া সেওরাং গুরু.' },
      { bengali: 'আমি ঢাকা থেকে এসেছি।', malay: 'Saya berasal dari Dhaka.', pronunciation: 'সায়া বেরাসাল ডারি ঢাকা.' },
      { bengali: 'আপনার সাথে দেখা হয়ে ভালো লাগলো।', malay: 'Selamat berkenalan dengan anda.', pronunciation: 'সেলামাত বেরকেনালান ডেংআন আন্দা.' },
      { bengali: 'আমি পঁচিশ বছর বয়সী।', malay: 'Umur saya dua puluh lima tahun.', pronunciation: 'উমুর সায়া ডুয়া পুলুহ লিমা তাহুন.' },
      { bengali: 'আমি এখানে বেড়াতে এসেছি।', malay: 'Saya datang ke sini untuk melancong.', pronunciation: 'সায়া ডাতাং কে সিনি উনতুক মেলানচং.' },
      { bengali: 'আমি বাংলা এবং ইংরেজি বলতে পারি।', malay: 'Saya boleh bertutur dalam Bahasa Bangla dan Bahasa Inggeris.', pronunciation: 'সায়া বোলেহ বেরটুটুর ডালাম বাহাসা বাংলা ড্যান বাহাসা ইংগেরিস.' },
      { bengali: 'আমার শখ বই পড়া।', malay: 'Hobi saya membaca buku.', pronunciation: 'হোবি সায়া মেমবাচা বুকু.' },
      { bengali: 'আমি ঢাকা বিশ্ববিদ্যালয়ে পড়ি।', malay: 'Saya belajar di Universiti Dhaka.', pronunciation: 'সায়া বেলাজার ডি উনিভার্সিটি ঢাকা.' },
      { bengali: 'আমার পরিবারে পাঁচজন সদস্য আছেন।', malay: 'Keluarga saya ada lima orang ahli.', pronunciation: 'কেলুয়ারগা সায়া আডা লিমা ওরাং আহলি.' },
      { bengali: 'আপনি কেমন আছেন?', malay: 'Apa khabar?', pronunciation: 'আপা খাবার?' },
      { bengali: 'আমি ভালো আছি, ধন্যবাদ।', malay: 'Saya khabar baik, terima kasih.', pronunciation: 'সায়া খাবার বাইক, তেরিমা কাসিহ.' },
      { bengali: 'আপনার নাম কি?', malay: 'Siapa nama anda?', pronunciation: 'সিয়াপা নামা আন্দা?' },
      { bengali: 'আপনি কোথা থেকে এসেছেন?', malay: 'Anda berasal dari mana?', pronunciation: 'আন্দা বেরাসাল ডারি মানা?' },
      { bengali: 'আপনি কি করেন?', malay: 'Apa pekerjaan anda?', pronunciation: 'আপা পেকেরজান আন্দা?' },
      { bengali: 'আপনার সাথে পরিচিত হয়ে আমি আনন্দিত।', malay: 'Saya gembira dapat berkenalan dengan anda.', pronunciation: 'সায়া গেম্বিরা ডাপাট বেরকেনালান ডেংআন আন্দা.' },
      { bengali: 'আমি এখানে নতুন।', malay: 'Saya baru di sini.', pronunciation: 'সায়া বারু ডি সিনি.' },
      { bengali: 'আমি কি আপনার সাহায্য করতে পারি?', malay: 'Bolehkah saya bantu anda?', pronunciation: 'বোলেহকাহ সায়া বান্তু আন্দা?' },
      { bengali: 'আমি একটি কোম্পানিতে কাজ করি।', malay: 'Saya bekerja di sebuah syarikat.', pronunciation: 'সায়া বকেরজা ডি সেবুয়াহ শিয়ারিকাত.' },
      { bengali: 'আমার একটি ভাই ও একটি বোন আছে।', malay: 'Saya ada seorang abang dan seorang kakak.', pronunciation: 'সায়া আডা সেওরাং আবাং ড্যান সেওরাং কাকা.' },
      { bengali: 'আমি ভ্রমণ করতে ভালোবাসি।', malay: 'Saya suka melancong.', pronunciation: 'সায়া সুকা মেলানচং.' },
      { bengali: 'আমার প্রিয় রঙ নীল।', malay: 'Warna kegemaran saya ialah biru.', pronunciation: 'ওয়ার্ণা কেগেমারান সায়া ইয়ালাহ বিরু.' },
      { bengali: 'আমি গান শুনতে পছন্দ করি।', malay: 'Saya suka mendengar muzik.', pronunciation: 'সায়া সুকা মেনডেংআর মুজিক.' },
      { bengali: 'আমি ভবিষ্যতে একজন ডাক্তার হতে চাই।', malay: 'Saya ingin menjadi seorang doktor pada masa hadapan.', pronunciation: 'সায়া ইংগিন মেনজাডি সেওরাং ডোকটর পাডা মাসা হাডাপান.' },
      { bengali: 'আপনার সাথে আবার দেখা হবে।', malay: 'Jumpa lagi.', pronunciation: 'জুম্পা লাগি.' },
      { bengali: 'শুভ সকাল।', malay: 'Selamat pagi.', pronunciation: 'সেলামাত পাগি.' },
      { bengali: 'শুভ অপরাহ্ন।', malay: 'Selamat tengah hari.', pronunciation: 'সেলামাত তেংআহ হারি.' },
      { bengali: 'শুভ সন্ধ্যা।', malay: 'Selamat petang.', pronunciation: 'সেলামাত পেতাং.' },
      { bengali: 'শুভ রাত্রি।', malay: 'Selamat malam.', pronunciation: 'সেলামাত মালাম.' },
      { bengali: 'আমি বাংলায় কথা বলতে স্বাচ্ছন্দ্যবোধ করি।', malay: 'Saya selesa bertutur dalam Bahasa Bangla.', pronunciation: 'সায়া সেলেসা বেরটুটুর ডালাম বাহাসা বাংলা.' },
      { bengali: 'আপনার দিনটি শুভ হোক।', malay: 'Semoga hari anda berjalan lancar.', pronunciation: 'সেমোগা হারি আন্দা বেরজালান লাঞ্চার.' },
      { bengali: 'আমি শিখতে আগ্রহী।', malay: 'Saya berminat untuk belajar.', pronunciation: 'সায়া বেরমিনাত উনতুক বেলাজার.' },
      { bengali: 'আমাকে এই সুযোগটি দেওয়ার জন্য ধন্যবাদ।', malay: 'Terima kasih kerana memberi saya peluang ini.', pronunciation: 'তেরিমা কাসিহ কেরানা মেমবেরি সায়া পেলুয়াং ইনি.' },
      { bengali: 'আমি বিবাহিত।', malay: 'Saya sudah berkahwin.', pronunciation: 'সায়া সুডাহ বেরকাউইন.' },
      { bengali: 'আমি অবিবাহিত।', malay: 'Saya masih bujang.', pronunciation: 'সায়া মাসিহ বুজাং.' },
      { bengali: 'আমার দুটি সন্তান আছে।', malay: 'Saya ada dua orang anak.', pronunciation: 'সায়া আডা ডুয়া ওরাং আনাক.' },
      { bengali: 'আমি বর্তমানে কুয়ালালামপুরে থাকি।', malay: 'Saya kini tinggal di Kuala Lumpur.', pronunciation: 'সায়া কিনি টিংগাল ডি কুয়ালালামপুর.' },
      { bengali: 'আমি একজন বন্ধুত্বপূর্ণ মানুষ।', malay: 'Saya seorang yang peramah.', pronunciation: 'সায়া সেওরাং ইয়াং পেরামাহ.' },
      { bengali: 'আমি কঠোর পরিশ্রমী।', malay: 'Saya seorang yang rajin bekerja.', pronunciation: 'সায়া সেওরাং ইয়াং রাজিন বকেরজা.' },
      { bengali: 'আমি দলের সাথে কাজ করতে পছন্দ করি।', malay: 'Saya suka bekerja dalam satu pasukan.', pronunciation: 'সায়া সুকা বকেরজা ডালাম সাতু পাসুকান.' },
      { bengali: 'আমার প্রধান শক্তি হলো ধৈর্য।', malay: 'Kekuatan utama saya ialah kesabaran.', pronunciation: 'কেকুয়াতান উতামা সায়া ইয়ালাহ কেসাবারান.' },
      { bengali: 'আমার দুর্বলতা হলো আমি একটু লাজুক।', malay: 'Kelemahan saya ialah saya sedikit pemalu.', pronunciation: 'কেলেমাহান সায়া ইয়ালাহ সায়া সেডিকিট পেমাালু.' },
      { bengali: 'আমি এই কাজটি করতে খুব আগ্রহী।', malay: 'Saya sangat berminat untuk melakukan kerja ini.', pronunciation: 'সায়া সাংআত বেরমিনাত উনতুক মেলাকুকান কেরজা ইনি.' },
      { bengali: 'আমি কি আপনার সাথে কিছুক্ষণ কথা বলতে পারি?', malay: 'Bolehkah saya bercakap dengan anda sekejap?', pronunciation: 'বোলেহকাহ সায়া বেরচাকাপ ডেংআন আন্দা সেকেজাপ?' },
      { bengali: 'আপনার মূল্যবান সময় দেওয়ার জন্য ধন্যবাদ।', malay: 'Terima kasih atas masa berharga anda.', pronunciation: 'তেরিমা কাসিহ আটাস মাসা বেরহারগা আন্দা.' },
      { bengali: 'আমি সবসময় নতুন কিছু শিখতে চেষ্টা করি।', malay: 'Saya sentiasa cuba belajar perkara baru.', pronunciation: 'সায়া সেন্তিয়াসা চুবা বেলাজার পেরকারা বারু.' },
      { bengali: 'আমার জন্ম ১৯৯০ সালে।', malay: 'Saya lahir pada tahun 1990.', pronunciation: 'সায়া লাহির পাডা তাহুন সেমবিলান বেলাস সেমবিলান পুলুহ.' },
      { bengali: 'আমি একজন আশাবাদী মানুষ।', malay: 'Saya seorang yang optimis.', pronunciation: 'সায়া সেওরাং ইয়াং অপটিমিস.' },
      { bengali: 'আমার লক্ষ্য হলো একজন সফল উদ্যোক্তা হওয়া।', malay: 'Matlamat saya adalah untuk menjadi seorang usahawan yang berjaya.', pronunciation: 'মাটলামাত সায়া আডালাহ উনতুক মেনজাডি সেওরাং উসাহাওয়ান ইয়াং বেরজায়া.' },
    ],
  },
  {
    id: 'greetings_wishes',
    name: 'অভিবাদন ও শুভেচ্ছা (Greetings & Wishes)',
    iconName: 'Handshake', // Or 'Sparkles'
    words: [],
  },
  {
    id: 'questions_answers',
    name: 'জিজ্ঞাসা ও উত্তর (Questions & Answers)',
    iconName: 'HelpCircle', // Or 'MessagesSquare'
    words: [],
  },
  {
    id: 'time_date',
    name: 'সময় ও তারিখ (Time & Date)',
    iconName: 'CalendarClock',
    words: [],
  },
  {
    id: 'places_directions',
    name: 'স্থান ও দিকনির্দেশনা (Places & Directions)',
    iconName: 'Map', // Or 'Navigation'
    words: [],
  },
  {
    id: 'family_relationships',
    name: 'পরিবার ও সম্পর্ক (Family & Relationships)',
    iconName: 'Users',
    words: [],
  },
  {
    id: 'food_drinks',
    name: 'খাদ্য ও পানীয় (Food & Drinks)',
    iconName: 'UtensilsCrossed',
    words: [],
  },
  {
    id: 'shopping',
    name: 'বাজার ও কেনাকাটা (Shopping)',
    iconName: 'ShoppingBag', // Or 'Store'
    words: [],
  },
  {
    id: 'transport_travel',
    name: 'পরিবহন ও যাত্রা (Transport & Travel)',
    iconName: 'Plane', // Or 'Car'
    words: [],
  },
  {
    id: 'hotel_accommodation',
    name: 'হোটেল ও আবাসন (Hotel & Accommodation)',
    iconName: 'Hotel', // Or 'BedDouble'
    words: [],
  },
  {
    id: 'health_medical',
    name: 'স্বাস্থ্য ও চিকিৎসা (Health & Medical)',
    iconName: 'HeartPulse', // Or 'Stethoscope'
    words: [],
  },
  {
    id: 'workplace_office',
    name: 'কর্মস্থল / অফিস (Workplace / Office)',
    iconName: 'Briefcase',
    words: [],
  },
  {
    id: 'school_education',
    name: 'স্কুল ও শিক্ষা (School & Education)',
    iconName: 'School', // Or 'BookOpen'
    words: [],
  },
  {
    id: 'weather_nature',
    name: 'আবহাওয়া ও প্রকৃতি (Weather & Nature)',
    iconName: 'CloudSun', // Or 'MountainSnow'
    words: [],
  },
  {
    id: 'daily_routine',
    name: 'দৈনন্দিন রুটিন (Daily Routine)',
    iconName: 'ClipboardList',
    words: [],
  },
  {
    id: 'permission_prohibition',
    name: 'অনুমতি ও নিষেধ (Permission & Prohibition)',
    iconName: 'CheckCircle2', // Or 'Ban'
    words: [],
  },
  {
    id: 'likes_dislikes_desires',
    name: 'ইচ্ছা, ভালোবাসা ও ঘৃণা (Likes, Dislikes, Desires)',
    iconName: 'ThumbsUp', // Or 'ThumbsDown', 'Heart'
    words: [],
  },
  {
    id: 'wishes_congratulations',
    name: 'শুভকামনা ও অভিনন্দন (Wishes & Congratulations)',
    iconName: 'Gift', // Or 'PartyPopper'
    words: [],
  },
  {
    id: 'problems_complaints',
    name: 'সমস্যা ও অভিযোগ (Problems & Complaints)',
    iconName: 'MessageCircleWarning', // Or 'Frown'
    words: [],
  },
  {
    id: 'friendship_social_talk',
    name: 'বন্ধুত্ব ও সামাজিকতা (Friendship & Social Talk)',
    iconName: 'Users2',
    words: [],
  },
  {
    id: 'phone_calls_messages',
    name: 'ফোন কল ও বার্তা (Phone Calls & Messages)',
    iconName: 'Phone', // Or 'Mail'
    words: [],
  },
  {
    id: 'bank_money',
    name: 'ব্যাংক ও টাকা-পয়সা (Bank & Money)',
    iconName: 'Landmark', // Or 'CreditCard'
    words: [],
  },
  {
    id: 'religious_expressions',
    name: 'ধর্মীয় বিষয় (Religious Expressions)',
    iconName: 'BookHeart', // Or 'Church' (though 'BookHeart' is more general)
    words: [],
  },
  {
    id: 'sports_entertainment',
    name: 'খেলা ও বিনোদন (Sports & Entertainment)',
    iconName: 'Gamepad2', // Or 'Film'
    words: [],
  },
  {
    id: 'orders_requests_advice',
    name: 'আদেশ, অনুরোধ ও পরামর্শ (Orders, Requests & Advice)',
    iconName: 'ClipboardEdit', // Or 'Lightbulb'
    words: [],
  },
  {
    id: 'future_plans',
    name: 'ভবিষ্যৎ পরিকল্পনা (Future Plans)',
    iconName: 'CalendarPlus',
    words: [],
  },
  {
    id: 'emergency_situations',
    name: 'জরুরি পরিস্থিতি (Emergency Situations)',
    iconName: 'TriangleAlert', // Or 'Siren'
    words: [],
  },
  {
    id: 'inside_outside_house',
    name: 'ভবনের ভিতরে ও বাইরে (Inside & Outside the House)',
    iconName: 'Home',
    words: [],
  },
  {
    id: 'job_application_interview',
    name: 'চাকরি আবেদন ও ইন্টারভিউ (Job Application & Interview)',
    iconName: 'FileText', // Or 'UserCheck'
    words: [],
  },
  {
    id: 'miscellaneous_common_phrases',
    name: 'অন্যান্য সাধারণ কথোপকথন (Miscellaneous Common Phrases)',
    iconName: 'MessageSquareMore', // Or 'ListChecks'
    words: [],
  },
];

