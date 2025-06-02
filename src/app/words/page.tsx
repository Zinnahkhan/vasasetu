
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
import { ArrowLeft, Home } from 'lucide-react';
import { useRouter } from 'next/navigation'; // Ensure this is from next/navigation

export default function WordsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [wordsForCategory, setWordsForCategory] = useState<WordEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [sidebarDefaultOpen, setSidebarDefaultOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsInitialLoading(true);
    setCategories(CATEGORIES_DATA);
    setIsInitialLoading(false);

    const storedSidebarState = typeof window !== 'undefined' ? document.cookie.split('; ').find(row => row.startsWith('sidebar_state='))?.split('=')[1] : null;
    if (storedSidebarState) {
      setSidebarDefaultOpen(storedSidebarState === 'expanded');
    } else {
      if (typeof window !== 'undefined') {
        setSidebarDefaultOpen(window.innerWidth > 768);
      } else {
        setSidebarDefaultOpen(true); // Default for SSR or when window is not immediately available
      }
    }
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      setIsLoading(true);
      const categoryData = CATEGORIES_DATA.find(cat => cat.id === selectedCategory.id);
      setWordsForCategory(categoryData ? categoryData.words : []);

      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 300);
      return () => clearTimeout(timer);

    } else {
      setWordsForCategory([]);
      if (!isInitialLoading) setIsLoading(false);
    }
  }, [selectedCategory, isInitialLoading]);

  const handleSelectCategory = (category: Category) => {
    if (selectedCategory?.id === category.id) {
      // If the same category is clicked, do nothing or toggle off (optional)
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
            className="shadow-md border-r bg-sidebar text-sidebar-foreground md:hidden"
            style={{ '--sidebar-width': '16rem' } as React.CSSProperties}
        >
            <AppSidebarContent
                categories={categories}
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
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />
        </Sidebar>

        <SidebarInset>
          <main className="flex-1 p-4 md:p-6 lg:p-8 pt-20 md:pt-24">
            <div className="flex justify-between items-center w-full mb-6">
              <Button
                variant="outline"
                className="flex items-center gap-2 text-primary border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-primary rounded-md px-3 py-2 text-sm transition-all duration-300 ease-in-out transform hover:scale-105"
                onClick={() => router.back()}
              >
                <ArrowLeft className="h-4 w-4" />
                পিছনে যান
              </Button>
              <Button
                asChild
                variant="outline"
                size="icon"
                className="text-primary border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-primary rounded-full p-2 transition-all duration-300 ease-in-out transform hover:scale-105"
                aria-label="হোমে ফিরে যান"
              >
                <Link href="/">
                  <Home className="h-5 w-5" />
                </Link>
              </Button>
            </div>
            <WordDisplay
              category={selectedCategory}
              words={wordsForCategory}
              isLoading={isLoading || isInitialLoading}
              allCategories={categories}
              onSelectCategory={handleSelectCategory}
            />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
