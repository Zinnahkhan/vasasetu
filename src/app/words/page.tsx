
'use client';

import { useState, useEffect } from 'react';
import AppHeader from '@/components/layout/AppHeader';
import AppSidebarContent from '@/components/layout/AppSidebarContent';
import WordDisplay from '@/components/WordDisplay';
import { CATEGORIES_DATA } from '@/constants/categories';
import type { Category, WordEntry } from '@/types';
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import MobileDrawerContent from '@/components/MobileDrawerContent';

export default function WordsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [wordsForCategory, setWordsForCategory] = useState<WordEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarDefaultOpen, setSidebarDefaultOpen] = useState(false);

  useEffect(() => {
    setCategories(CATEGORIES_DATA);
    // Set a default category if desired, e.g., the first one
    if (CATEGORIES_DATA.length > 0) {
    //   setSelectedCategory(CATEGORIES_DATA[0]); // Optionally select the first category by default
    }
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      setIsLoading(true);
      const categoryData = CATEGORIES_DATA.find(cat => cat.id === selectedCategory.id);
      setWordsForCategory(categoryData ? categoryData.words : []);
      setIsLoading(false);
    } else {
      setWordsForCategory([]);
    }
  }, [selectedCategory]);

  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
  };

  useEffect(() => {
    const storedSidebarState = typeof window !== 'undefined' ? document.cookie.split('; ').find(row => row.startsWith('sidebar_state='))?.split('=')[1] : null;
    if (storedSidebarState) {
      setSidebarDefaultOpen(storedSidebarState === 'expanded');
    } else {
      setSidebarDefaultOpen(typeof window !== 'undefined' && window.innerWidth > 768);
    }
  }, []);


  return (
    <SidebarProvider defaultOpen={sidebarDefaultOpen}>
      <div className="flex flex-col min-h-screen bg-background">
        <AppHeader />
        
        <Sidebar 
            collapsible="icon" 
            variant="sidebar"
            className="shadow-md border-r bg-sidebar text-sidebar-foreground md:hidden"
            style={{ '--sidebar-width': '16rem' } as React.CSSProperties}
        >
            <MobileDrawerContent />
        </Sidebar>

        <Sidebar 
            collapsible="icon" 
            variant="sidebar"
            className="hidden md:flex shadow-md border-r bg-sidebar text-sidebar-foreground"
            style={{ '--sidebar-width': '16rem' } as React.CSSProperties}
        >
          <AppSidebarContent
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />
        </Sidebar>

        <SidebarInset>
          <main className="flex-1 p-4 md:p-6 lg:p-8 pt-20 md:pt-24">
            <WordDisplay
              category={selectedCategory}
              words={wordsForCategory}
              isLoading={isLoading}
            />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
