'use client';

import { useState, useEffect } from 'react';
import AppHeader from '@/components/layout/AppHeader';
import AppSidebarContent from '@/components/layout/AppSidebarContent';
import WordDisplay from '@/components/WordDisplay';
import { CATEGORIES_DATA } from '@/constants/categories';
import type { Category as CategoryType, WordEntry } from '@/types';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Simulate initial data loading and set first category
    // In a real app, this might be an API call
    setTimeout(() => {
      if (CATEGORIES_DATA.length > 0) {
        setSelectedCategory(CATEGORIES_DATA[0]);
      }
      setIsLoading(false);
    }, 500); // Short delay to show loading state
  }, []);

  const wordsToShow: WordEntry[] = selectedCategory ? selectedCategory.words : [];

  // Determine defaultOpen for SidebarProvider based on screen size for better UX
  // This state ensures it's only set on the client after mount
  const [sidebarDefaultOpen, setSidebarDefaultOpen] = useState(true);
   useEffect(() => {
    if (typeof window !== 'undefined') {
      setSidebarDefaultOpen(window.innerWidth >= 768);
    }
  }, [isMounted]);


  if (!isMounted) {
    // Render nothing or a very basic skeleton on the server/first client render to avoid hydration issues
    return null; 
  }

  return (
    <SidebarProvider defaultOpen={sidebarDefaultOpen}>
      <div className="flex flex-col min-h-screen bg-background">
        <AppHeader />
        <div className="flex flex-1 pt-16"> {/* pt-16 for fixed header */}
          <Sidebar 
            collapsible="icon" 
            variant="sidebar" 
            className="shadow-md border-r bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out"
            // Ensure sidebar width is consistent with variables
            style={{ '--sidebar-width': '16rem', '--sidebar-width-icon': '3.5rem' } as React.CSSProperties}
          >
            <AppSidebarContent
              categories={CATEGORIES_DATA}
              selectedCategory={selectedCategory}
              onSelectCategory={(category) => {
                setIsLoading(true);
                setSelectedCategory(category);
                // Simulate loading new category data
                setTimeout(() => setIsLoading(false), 300);
              }}
            />
          </Sidebar>
          <SidebarInset>
            <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
              <WordDisplay category={selectedCategory} words={wordsToShow} isLoading={isLoading} />
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
