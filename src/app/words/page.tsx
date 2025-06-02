
'use client';

import { useState, useEffect } from 'react';
import AppHeader from '@/components/layout/AppHeader';
import AppSidebarContent from '@/components/layout/AppSidebarContent';
import WordDisplay from '@/components/WordDisplay';
import { CATEGORIES_DATA } from '@/constants/categories';
import type { Category, WordEntry } from '@/types';
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import MobileDrawerContent from '@/components/MobileDrawerContent';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function WordsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [wordsForCategory, setWordsForCategory] = useState<WordEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false); // Manages loading state for words
  const [isInitialLoading, setIsInitialLoading] = useState(true); // Manages initial loading of categories for display
  const [sidebarDefaultOpen, setSidebarDefaultOpen] = useState(false);

  useEffect(() => {
    // Simulate loading categories for the main display area
    setIsInitialLoading(true);
    setCategories(CATEGORIES_DATA);
    setIsInitialLoading(false); // Categories loaded

    // Sidebar state persistence
    const storedSidebarState = typeof window !== 'undefined' ? document.cookie.split('; ').find(row => row.startsWith('sidebar_state='))?.split('=')[1] : null;
    if (storedSidebarState) {
      setSidebarDefaultOpen(storedSidebarState === 'expanded');
    } else {
      // Default to open on larger screens, closed on smaller
      setSidebarDefaultOpen(typeof window !== 'undefined' && window.innerWidth > 768);
    }
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      setIsLoading(true); // Start loading words for the selected category
      // Simulate fetching words for the selected category
      // In a real app, this might be an API call
      const categoryData = CATEGORIES_DATA.find(cat => cat.id === selectedCategory.id);
      setWordsForCategory(categoryData ? categoryData.words : []);
      
      // Simulate delay for loading words
      const timer = setTimeout(() => {
        setIsLoading(false); // Finish loading words
      }, 300); // Adjust delay as needed
      return () => clearTimeout(timer);

    } else {
      setWordsForCategory([]);
      if (!isInitialLoading) setIsLoading(false); // Ensure loading is false if no category and not initial load
    }
  }, [selectedCategory, isInitialLoading]);

  const handleSelectCategory = (category: Category) => {
    if (selectedCategory?.id === category.id) {
      // Optionally deselect if the same category is clicked again
      // setSelectedCategory(null); 
    } else {
      setSelectedCategory(category);
    }
  };

  return (
    <SidebarProvider defaultOpen={sidebarDefaultOpen}>
      <div className="flex flex-col min-h-screen bg-background">
        <AppHeader />
        
        <Sidebar 
            collapsible="icon" 
            variant="sidebar"
            className="shadow-md border-r bg-sidebar text-sidebar-foreground md:hidden" // Mobile sidebar (drawer)
            style={{ '--sidebar-width': '16rem' } as React.CSSProperties}
        >
            {/* For mobile, drawer content should list categories too */}
            <AppSidebarContent
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
             />
        </Sidebar>

        <Sidebar 
            collapsible="icon" 
            variant="sidebar" // Can be "sidebar", "floating", "inset"
            className="hidden md:flex shadow-md border-r bg-sidebar text-sidebar-foreground" // Desktop sidebar
            style={{ '--sidebar-width': '16rem' } as React.CSSProperties} // Sidebar width
        >
          <AppSidebarContent
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />
        </Sidebar>

        <SidebarInset>
          <main className="flex-1 p-4 md:p-6 lg:p-8 pt-20 md:pt-24">
            <div className="w-full flex justify-center">
              <Link href="/" passHref legacyBehavior>
                <Button 
                  variant="outline" 
                  className="mb-6 text-sm border-primary text-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-primary"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  হোমে ফিরে যান
                </Button>
              </Link>
            </div>
            <WordDisplay
              category={selectedCategory}
              words={wordsForCategory}
              isLoading={isLoading || isInitialLoading} //isLoading word list or isInitialLoading categories list
              allCategories={categories}
              onSelectCategory={handleSelectCategory}
            />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
