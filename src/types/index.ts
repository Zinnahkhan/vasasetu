import type { LucideIcon } from 'lucide-react';

export interface WordEntry {
  bengali: string;
  malay: string;
  pronunciation?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: keyof typeof import('lucide-react'); // Allows any Lucide icon name
  words: WordEntry[];
}
