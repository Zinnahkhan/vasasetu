
import type { Category } from '@/types';
import type { LucideIcon } from 'lucide-react';

export const SENTENCE_CATEGORIES_DATA: Category[] = [
  {
    id: 'self_introduction',
    name: 'পরিচয় / আত্মপরিচয় (Self Introduction)',
    iconName: 'UserCircle', // Or 'SmilePlus'
    words: [],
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
