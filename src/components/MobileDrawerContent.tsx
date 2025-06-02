
'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';
import {
  BookText,
  PlusCircle,
  MessageSquareText,
  MessageSquarePlus,
  ClipboardList,
  TrendingUp,
  Languages,
  Home
} from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const menuItems = [
  { title: 'হোম', icon: Home, target: '/' },
  { title: 'শব্দ', icon: BookText, target: '#words' }, // Assuming these might be sections on the page or future pages
  { title: 'নতুন শব্দ', icon: PlusCircle, target: '#new-word' },
  { title: 'বাক্য', icon: MessageSquareText, target: '#sentences' },
  { title: 'নতুন বাক্য', icon: MessageSquarePlus, target: '#new-sentence' },
  { title: 'বাক্য তৈরির নিয়ম', icon: ClipboardList, target: '#sentence-rules' },
  { title: 'বেশি ব্যবহৃত', icon: TrendingUp, target: '#most-used' },
  { title: 'অনুবাদ', icon: Languages, target: '#translate' },
];

export default function MobileDrawerContent() {
  const { setOpenMobile } = useSidebar();
  const { toast } = useToast();

  const handleNavigation = (target: string, title: string) => {
    if (setOpenMobile) {
      setOpenMobile(false);
    }
    // For now, these are placeholders. In a real app, you might use Next.js Router for page navigation
    // or scroll to sections if they are on the same page.
    console.log(`Navigating to ${target}`);
    if (target.startsWith('#')) {
        const element = document.getElementById(target.substring(1));
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        } else {
             toast({
                title: "কার্যকারিতা আসছে!",
                description: `"${title}" এর বিষয়বস্তু শীঘ্রই যুক্ত করা হবে।`,
            });
        }
    } else if (target === '/') {
        // Could be window.location.href = target for full page reload if not using Next Router here
         toast({
            title: "হোম",
            description: "আপনি ইতিমধ্যে হোম পেজে আছেন।",
        });
    } else {
        toast({
            title: "কার্যকারিতা আসছে!",
            description: `"${title}" বৈশিষ্ট্যটি শীঘ্রই যুক্ত করা হবে।`,
        });
    }
  };

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="p-4 border-b border-sidebar-border">
        <h2 className="text-xl font-semibold tracking-tight font-headline">
          মেনু
        </h2>
      </div>
      <ScrollArea className="flex-1 px-2 py-2">
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <Button
              key={item.title}
              variant="ghost"
              className="w-full justify-start h-10 text-sm font-medium rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              onClick={() => handleNavigation(item.target, item.title)}
            >
              <item.icon className="mr-3 h-5 w-5" />
              <span>{item.title}</span>
            </Button>
          ))}
        </nav>
      </ScrollArea>
       <div className="p-4 mt-auto border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/70 text-center">ভাষা সেতু অ্যাপ</p>
      </div>
    </div>
  );
}
