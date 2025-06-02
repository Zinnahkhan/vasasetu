
import { LanguageIcon } from '@/components/icons/LanguageIcon';
import Link from 'next/link';
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Menu } from 'lucide-react'; // Using Menu icon for clarity

export default function AppHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-16 px-4 md:px-6 bg-card border-b border-border shadow-md">
      <div className="flex items-center gap-3">
        {/* SidebarTrigger now uses Menu icon and is always visible for mobile context */}
        {/* It will trigger the Sidebar defined in page.tsx for mobile */}
        <SidebarTrigger className="text-primary hover:text-primary/80 p-2 rounded-md md:hidden">
           <Menu className="h-6 w-6" />
           <span className="sr-only">মেনু খুলুন</span>
        </SidebarTrigger>
        <Link href="/" className="flex items-center gap-2 group" aria-label="ভাষা সেতু হোমপেজ">
          <LanguageIcon className="h-8 w-8 text-primary group-hover:text-primary/80 transition-colors" />
          <h1 className="text-xl md:text-2xl font-bold font-headline text-foreground group-hover:text-primary/80 transition-colors">
            ভাষা সেতু
            <span className="text-xs md:text-sm text-muted-foreground font-normal ml-1 group-hover:text-primary/70 transition-colors">(Bhasha Setu)</span>
          </h1>
        </Link>
      </div>
      {/* Placeholder for future elements like settings or user profile */}
    </header>
  );
}
