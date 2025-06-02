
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
import Link from 'next/link'; 
import { useRouter } from 'next/navigation';


const menuItems = [
  { title: 'হোম', icon: Home, target: '/' },
  { title: 'শব্দ', icon: BookText, target: '/words' }, 
  { title: 'বাক্য', icon: MessageSquareText, target: '/sentences' }, // Updated target
  { title: 'নতুন শব্দ', icon: PlusCircle, target: '#new-word' }, // Placeholder for now
  { title: 'নতুন বাক্য', icon: MessageSquarePlus, target: '#new-sentence' }, // Placeholder for now
  { title: 'বাক্য তৈরির নিয়ম', icon: ClipboardList, target: '#sentence-rules' },
  { title: 'বেশি ব্যবহৃত', icon: TrendingUp, target: '#most-used' },
  { title: 'অনুবাদ', icon: Languages, target: '#translate' }, 
];

export default function MobileDrawerContent() {
  const { setOpenMobile } = useSidebar();
  const { toast } = useToast();
  const router = useRouter();

  const handleNavigation = (target: string, title: string) => {
    if (setOpenMobile) {
      setOpenMobile(false);
    }
    
    if (target.startsWith('/') && (target === '/words' || target === '/sentences')) {
      router.push(target); 
    } else if (target.startsWith('#') && target !== '#translate') { 
        const elementId = target.substring(1);
        if (window.location.pathname === '/') {
            const element = document.getElementById(elementId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            } else {
                 toast({
                    title: "কার্যকারিতা আসছে!",
                    description: `"${title}" এর বিষয়বস্তু শীঘ্রই যুক্ত করা হবে।`,
                });
            }
        } else {
            router.push('/' + target);
        }
    } else if (target === '#translate') { 
        if (window.location.pathname === '/') {
            const translateSection = document.getElementById('translate-section-scroll-target'); 
            if (translateSection) {
                translateSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                 const translateCard = document.querySelector('div.max-w-5xl > div.grid ~ div.shadow-xl');
                 if (translateCard) {
                    translateCard.scrollIntoView({behavior: 'smooth'});
                 } else {
                    toast({ title: "অনুবাদ বিভাগ", description: "হোমপেজে অনুবাদ বিভাগে স্ক্রোল করা হচ্ছে।" });
                 }
            }
        } else {
            router.push('/#translate-section-scroll-target'); 
        }
    } else if (target === '/') {
        if (window.location.pathname !== '/') router.push('/');
        else if (setOpenMobile) setOpenMobile(false); // Just close if already on home
    } else {
        // For placeholder hash links like #new-word, #new-sentence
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
            (item.target === '/words' || item.target === '/sentences') ? (
              <Link href={item.target} key={item.title} passHref legacyBehavior>
                <Button
                  as="a" 
                  variant="ghost"
                  className="w-full justify-start h-10 text-sm font-medium rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  onClick={() => setOpenMobile && setOpenMobile(false)} 
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  <span>{item.title}</span>
                </Button>
              </Link>
            ) : (
              <Button 
                key={item.title}
                variant="ghost"
                className="w-full justify-start h-10 text-sm font-medium rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                onClick={() => handleNavigation(item.target, item.title)}
              >
                <item.icon className="mr-3 h-5 w-5" />
                <span>{item.title}</span>
              </Button>
            )
          ))}
        </nav>
      </ScrollArea>
       <div className="p-4 mt-auto border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/70 text-center">ভাষা সেতু অ্যাপ</p>
      </div>
    </div>
  );
}
