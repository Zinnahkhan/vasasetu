
import type { Category, WordEntry } from '@/types';
import WordCard from './WordCard';
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import * as LucideIcons from 'lucide-react'; // Import all Lucide icons

interface WordDisplayProps {
  category: Category | null;
  words: WordEntry[];
  isLoading: boolean;
  allCategories?: Category[]; // Optional: Full list of categories
  onSelectCategory?: (category: Category) => void; // Optional: Handler to select a category
}

function WordDisplaySkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <Card className="flex flex-col justify-between rounded-xl border-border shadow-lg bg-card overflow-hidden min-h-[160px]" key={index}>
          <CardHeader className="pb-2 pt-4 px-4">
            <Skeleton className="h-7 w-3/4 mb-1" />
          </CardHeader>
          <CardContent className="pt-0 pb-4 px-4">
            <Skeleton className="h-6 w-1/2 mb-1" />
            <Skeleton className="h-4 w-1/3" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function WordDisplay({ category, words, isLoading, allCategories, onSelectCategory: onSelectCategoryFromDisplay }: WordDisplayProps) {
  const DefaultIcon = LucideIcons['List'];

  if (isLoading) {
    return (
      <div>
        {/* Show skeleton for category title if a category is about to be loaded */}
        {category ? <Skeleton className="h-10 w-1/2 mb-6 md:mb-8" /> : 
                     <Skeleton className="h-10 w-1/3 mb-6 md:mb-8" /> } {/* Skeleton for "Select Category" title */}
        <WordDisplaySkeleton />
      </div>
    );
  }

  // If no category is selected, and allCategories and handler are provided, show category list
  if (!category && allCategories && onSelectCategoryFromDisplay) {
    return (
      <div className="animate-fadeIn">
        <h1 className="text-3xl md:text-4xl font-headline text-primary mb-6 md:mb-8 font-semibold">
          ক্যাটাগরি নির্বাচন করুন
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {allCategories.map((cat) => {
            const IconComponent = LucideIcons[cat.iconName as keyof typeof LucideIcons] || DefaultIcon;
            return (
              <Card
                key={cat.id}
                className="cursor-pointer hover:shadow-xl transition-all duration-300 ease-in-out bg-card rounded-xl border-border group transform hover:-translate-y-1"
                onClick={() => onSelectCategoryFromDisplay(cat)}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelectCategoryFromDisplay(cat); }}
                role="button"
                aria-label={`Select category ${cat.name.replace(/\s*\(.*\)\s*/, '')}`}
              >
                <CardHeader className="flex flex-col items-center justify-center text-center p-4 md:p-6 gap-3">
                  <IconComponent className="w-10 h-10 md:w-12 md:h-12 text-accent transition-transform group-hover:scale-110" />
                  <CardTitle className="text-lg md:text-xl font-semibold text-foreground mt-2">
                    {cat.name.replace(/\s*\(.*\)\s*/, '')} {/* Cleaned name */}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 text-center">
                  <p className="text-sm text-muted-foreground">{cat.words.length} টি শব্দ</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // Fallback if no category is selected and allCategories/handler are not provided
  if (!category) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-10">
        <LucideIcons.LayoutGrid className="w-16 h-16 text-primary opacity-50 mb-6" />
        <h2 className="text-2xl font-headline text-muted-foreground mb-3">অনুগ্রহ করে একটি ক্যাটাগরি নির্বাচন করুন</h2>
        <p className="text-muted-foreground max-w-md">
          শব্দভান্ডার অন্বেষণ করতে, বাম পাশের সাইডবার থেকে একটি বিষয় বেছে নিন অথবা উপরের তালিকা থেকে একটি বিভাগ নির্বাচন করুন।
        </p>
      </div>
    );
  }

  // If a category IS selected, display its words
  return (
    <div className="animate-fadeIn">
      <h1 className="text-3xl md:text-4xl font-headline text-primary mb-6 md:mb-8 font-semibold">
        {category.name}
      </h1>
      {words.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {words.map((word, index) => (
            <WordCard key={`${category.id}-${word.bengali}-${index}`} word={word} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-card rounded-xl shadow-md p-6">
          <LucideIcons.FolderSearch className="w-12 h-12 text-muted-foreground mx-auto mb-5" />
          <p className="text-lg text-muted-foreground mb-1">
            এই ক্যাটাগরিতে এখনও কোন শব্দ যোগ করা হয়নি।
          </p>
          <p className="text-sm text-muted-foreground/80">
            আমরা নিয়মিত নতুন শব্দ যোগ করছি, অনুগ্রহ করে পরে আবার দেখুন।
          </p>
        </div>
      )}
    </div>
  );
}

// Ensure keyframes for fadeIn animation are in globals.css or tailwind.config.js
// e.g., in tailwind.config.ts under keyframes:
// 'fade-in': {
//   '0%': { opacity: '0', transform: 'translateY(10px)' },
//   '100%': { opacity: '1', transform: 'translateY(0)' },
// },
// and in animation:
// 'fade-in': 'fadeIn 0.5s ease-out forwards',
// This is already present, so no changes needed there.
