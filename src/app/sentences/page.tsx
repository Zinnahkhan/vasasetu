
'use client';

import { useState, useEffect } from 'react';
import AppHeader from '@/components/layout/AppHeader';
import AppSidebarContent from '@/components/layout/AppSidebarContent';
import WordDisplay from '@/components/WordDisplay'; // Reusing WordDisplay for sentences for now
import { SENTENCE_CATEGORIES_DATA } from '@/constants/sentenceCategories'; // New data source
import type { Category, WordEntry } from '@/types';
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import MobileDrawerContent from '@/components/MobileDrawerContent';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function SentencesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [sentencesForCategory, setSentencesForCategory] = useState<WordEntry[]>([]); // Using WordEntry for sentences
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [sidebarDefaultOpen, setSidebarDefaultOpen] = useState(false);

  useEffect(() => {
    setIsInitialLoading(true);
    setCategories(SENTENCE_CATEGORIES_DATA);
    setIsInitialLoading(false);

    const storedSidebarState = typeof window !== 'undefined' ? document.cookie.split('; ').find(row => row.startsWith('sidebar_state='))?.split('=')[1] : null;
    if (storedSidebarState) {
      setSidebarDefaultOpen(storedSidebarState === 'expanded');
    } else {
      setSidebarDefaultOpen(typeof window !== 'undefined' && window.innerWidth > 768);
    }
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      setIsLoading(true);
      const categoryData = SENTENCE_CATEGORIES_DATA.find(cat => cat.id === selectedCategory.id);
      // Since 'words' array is initially empty for sentences, this will set an empty array
      setSentencesForCategory(categoryData ? categoryData.words : []);
      
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 300);
      return () => clearTimeout(timer);

    } else {
      setSentencesForCategory([]);
      if (!isInitialLoading) setIsLoading(false);
    }
  }, [selectedCategory, isInitialLoading]);

  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
  };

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
            {/* Mobile drawer should list sentence categories */}
            <AppSidebarContent
                categories={categories} // Pass sentence categories
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
             />
        </Sidebar>

        <Sidebar 
            collapsible="icon" 
            variant="sidebar"
            className="hidden md:flex shadow-md border-r bg-sidebar text-sidebar-foreground"
            style={{ '--sidebar-width': '16rem' } as React.CSSProperties}
        >
          <AppSidebarContent
            categories={categories} // Pass sentence categories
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
            {/* Reusing WordDisplay; it will show "no words" message for now */}
            <WordDisplay
              category={selectedCategory}
              words={sentencesForCategory} 
              isLoading={isLoading || isInitialLoading}
              allCategories={categories} // Pass sentence categories for initial display
              onSelectCategory={handleSelectCategory}
            />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
