'use client';

import type { Category } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import * as LucideIcons from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';

interface AppSidebarContentProps {
  categories: Category[];
  selectedCategory: Category | null;
  onSelectCategory: (category: Category) => void;
}

export default function AppSidebarContent({ categories, selectedCategory, onSelectCategory }: AppSidebarContentProps) {
  const { isMobile, setOpenMobile, open: sidebarOpen } = useSidebar();

  const handleCategoryClick = (category: Category) => {
    onSelectCategory(category);
    if (isMobile && setOpenMobile) {
      setOpenMobile(false); 
    }
  };
  
  const DefaultIcon = LucideIcons['List'];

  return (
    <div className="flex flex-col h-full">
      <div className={cn(
          "p-4 transition-opacity duration-300",
          !sidebarOpen && isMobile ? "opacity-0" : "opacity-100", // Handle visibility for mobile drawer transition
          sidebarOpen && !isMobile && "group-data-[collapsible=icon]:hidden" // Hide on desktop icon mode when expanded
        )}>
        <h2 className="mb-2 text-lg font-semibold tracking-tight font-headline text-sidebar-foreground">
          ক্যাটাগরি
        </h2>
      </div>
      <ScrollArea className="flex-1 px-2">
        <div className="space-y-1 py-2">
          {categories.map((category) => {
            const IconComponent = LucideIcons[category.iconName as keyof typeof LucideIcons] || DefaultIcon;
            const isActive = selectedCategory?.id === category.id;
            return (
              <Button
                key={category.id}
                variant={isActive ? 'secondary' : 'ghost'}
                className={cn(
                  "w-full justify-start h-10 text-sm font-medium rounded-md transition-all duration-200 ease-in-out transform hover:scale-[1.02]",
                  "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:rounded-full",
                  isActive 
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm hover:bg-sidebar-accent/90' 
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/20 hover:text-sidebar-accent-foreground'
                )}
                onClick={() => handleCategoryClick(category)}
                title={category.name}
                aria-current={isActive ? "page" : undefined}
              >
                <IconComponent className={cn(
                  "mr-3 h-5 w-5",
                  "group-data-[collapsible=icon]:mr-0 group-data-[collapsible=icon]:h-5 group-data-[collapsible=icon]:w-5"
                  )} />
                <span className="group-data-[collapsible=icon]:hidden truncate">{category.name}</span>
              </Button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
