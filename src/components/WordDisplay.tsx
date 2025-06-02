import type { Category, WordEntry } from '@/types';
import WordCard from './WordCard';
import { Skeleton } from "@/components/ui/skeleton";

interface WordDisplayProps {
  category: Category | null;
  words: WordEntry[];
  isLoading: boolean;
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
// Dummy Card and CardHeader/Content to satisfy Skeleton structure if needed
const Card = ({ className, children }: { className?: string, children: React.ReactNode }) => <div className={className}>{children}</div>;
const CardHeader = ({ className, children }: { className?: string, children: React.ReactNode }) => <div className={className}>{children}</div>;
const CardContent = ({ className, children }: { className?: string, children: React.ReactNode }) => <div className={className}>{children}</div>;


export default function WordDisplay({ category, words, isLoading }: WordDisplayProps) {
  if (isLoading) {
    return (
      <div>
        <Skeleton className="h-10 w-1/2 mb-6 md:mb-8" />
        <WordDisplaySkeleton />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-languages text-primary opacity-50 mb-4"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>
        <h2 className="text-2xl font-headline text-muted-foreground mb-2">একটি ক্যাটাগরি নির্বাচন করুন</h2>
        <p className="text-muted-foreground">শুরু করতে বাম পাশের তালিকা থেকে একটি বিষয় বেছে নিন।</p>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <h1 className="text-3xl md:text-4xl font-headline text-primary mb-6 md:mb-8 font-semibold">
        {category.name}
      </h1>
      {words.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {words.map((word, index) => (
            <WordCard key={`${category.id}-${index}`} word={word} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-search text-muted-foreground mx-auto mb-4"><path d="M11 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M22 22l-1.5-1.5"/></svg>
          <p className="text-muted-foreground text-lg">
            এই ক্যাটাগরিতে এখনও কোন শব্দ যোগ করা হয়নি। <br/>শীঘ্রই আরও শব্দ যোগ করা হবে!
          </p>
        </div>
      )}
    </div>
  );
}

// Add keyframes for fadeIn animation in globals.css or a style tag if not already present
// For example, in globals.css:
// @keyframes fadeIn {
//   from { opacity: 0; transform: translateY(10px); }
//   to { opacity: 1; transform: translateY(0); }
// }
// .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
// This should be in globals.css, tailwind config can also be used for animations.
// For now, let's assume tailwind.config.ts can handle this or it's in globals.css.
