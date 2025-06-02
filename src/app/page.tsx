
'use client';

import { useState, useEffect, type ReactNode } from 'react';
import AppHeader from '@/components/layout/AppHeader';
import { Button, type ButtonProps } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  BookText,
  MessageSquareText,
  MessageSquarePlus,
  ClipboardList,
  TrendingUp,
  Languages,
  ArrowRightLeft,
  Sparkles
} from 'lucide-react';
import { translateBengaliToMalay, type TranslateBengaliToMalayInput } from '@/ai/flows/translate-bengali-to-malay';
import Link from 'next/link';
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import MobileDrawerContent from '@/components/MobileDrawerContent';
import { useToast } from "@/hooks/use-toast";
import { CATEGORIES_DATA } from '@/constants/categories';
import type { WordEntry } from '@/types';
import { cn } from "@/lib/utils";
import * as React from "react";

// Helper components for buttons and info cards
interface FeatureButtonProps extends ButtonProps { // Extends ButtonProps
  title: string;
  description: string;
  icon: ReactNode;
  // href is implicitly handled by Link when asChild is used
}

const FeatureButton = React.forwardRef<HTMLButtonElement, FeatureButtonProps>(
  ({ title, description, icon, className, asChild, ...props }, ref) => {
    // 'asChild' is now correctly destructured and passed to the ShadCN Button.
    // 'props' will contain other button props like onClick, or href if Link is the parent.
    return (
      <Button
        ref={ref}
        variant="outline"
        className={cn(
          "h-auto p-6 flex flex-col items-start text-left shadow-md hover:shadow-lg transition-shadow rounded-lg border-border bg-card w-full",
          className
        )}
        asChild={asChild} // Pass the asChild prop to the ShadCN Button
        {...props}        // Pass the rest of the props (like href from Link)
      >
        {/* Wrap children in a Fragment when asChild is true,
            otherwise, Button itself handles its children.
            ShadCN Button with asChild={true} expects a single child to clone props onto.
            If Link is the parent with asChild, Link provides the <a> tag.
        */}
        <>
          <div className="flex items-center gap-3 mb-2">
            {icon}
            <h3 className="text-xl font-semibold text-primary">{title}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </>
      </Button>
    );
  }
);
FeatureButton.displayName = 'FeatureButton';


interface InfoCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

function InfoCard({ title, icon, children }: InfoCardProps) {
  return (
    <Card className="shadow-lg rounded-lg border-border bg-card overflow-hidden h-full flex flex-col">
      <CardHeader className="flex flex-row items-center gap-3 pb-3 pt-5 px-5">
        {icon}
        <CardTitle className="text-2xl font-semibold text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-5 flex-grow">
        {children}
      </CardContent>
    </Card>
  );
}

function TranslateSection() {
  const [bengaliText, setBengaliText] = useState('');
  const [malayText, setMalayText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleTranslate = async () => {
    if (!bengaliText.trim()) {
      toast({
        title: "খালি ইনপুট",
        description: "অনুগ্রহ করে অনুবাদ করার জন্য কিছু বাংলা টেক্সট লিখুন।",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setMalayText('');
    try {
      const result = await translateBengaliToMalay({ bengaliWord: bengaliText } as TranslateBengaliToMalayInput);
      setMalayText(result.malayTranslation);
    } catch (error) {
      console.error("Translation error:", error);
      setMalayText("অনুবাদে সমস্যা হয়েছে।");
      toast({
        title: "অনুবাদ ত্রুটি",
        description: "ভাষার মডেল থেকে উত্তর পেতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-xl rounded-lg border-border bg-card overflow-hidden" id="translate-section-scroll-target">
      <CardHeader className="pb-4 pt-6 px-6">
        <div className="flex items-center gap-3">
          <Languages className="w-8 h-8 text-primary" />
          <CardTitle className="text-2xl font-semibold text-foreground">অনুবাদ করুন</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch mb-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="bengali-input" className="font-medium text-foreground">বাংলা</label>
            <Textarea
              id="bengali-input"
              placeholder="বাংলায় লিখুন..."
              value={bengaliText}
              onChange={(e) => setBengaliText(e.target.value)}
              className="min-h-[120px] md:min-h-[150px] rounded-md border-input focus:ring-primary resize-none"
              rows={5}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="malay-output" className="font-medium text-foreground">মালয়</label>
            <Textarea
              id="malay-output"
              placeholder="মালয় অনুবাদ এখানে আসবে..."
              value={malayText}
              readOnly
              className="min-h-[120px] md:min-h-[150px] rounded-md border-input bg-muted/50 resize-none"
              rows={5}
            />
          </div>
        </div>
        <Button onClick={handleTranslate} disabled={isLoading || !bengaliText.trim()} className="w-full md:w-auto rounded-md bg-primary hover:bg-primary/90 text-primary-foreground">
          {isLoading ? (
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              অনুবাদ হচ্ছে...
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5" />
              অনুবাদ করুন (বাংলা to মালয়)
            </div>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}


export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [sidebarDefaultOpen, setSidebarDefaultOpen] = useState(false);
  const { toast } = useToast();
  const [randomWordEntry, setRandomWordEntry] = useState<WordEntry | null>(null);
  const [randomWordCategoryName, setRandomWordCategoryName] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);

    const allWordsWithCategory: Array<{ word: WordEntry; categoryName: string }> = [];
    CATEGORIES_DATA.forEach(category => {
      category.words.forEach(word => {
        allWordsWithCategory.push({ word, categoryName: category.name.replace(/\s*\(.*\)\s*/, '') });
      });
    });

    if (allWordsWithCategory.length > 0) {
      const randomIndex = Math.floor(Math.random() * allWordsWithCategory.length);
      setRandomWordEntry(allWordsWithCategory[randomIndex].word);
      setRandomWordCategoryName(allWordsWithCategory[randomIndex].categoryName);
    }
  }, []);

  if (!isMounted) {
    return null;
  }

  const handleFeatureButtonClick = (featureTitle: string) => {
    console.log(`${featureTitle} button clicked`);
    toast({
        title: "কার্যকারিতা আসছে!",
        description: `"${featureTitle}" বৈশিষ্ট্যটি শীঘ্রই যুক্ত করা হবে।`,
    });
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
            <MobileDrawerContent />
        </Sidebar>

        <SidebarInset>
          <main className="flex-1 p-4 md:p-6 lg:p-8 pt-20 md:pt-24">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                <Link href="/words" asChild>
                  <FeatureButton
                    title="শব্দ"
                    description="সংরক্ষিত শব্দভাণ্ডার অন্বেষণ করুন"
                    icon={<BookText className="w-7 h-7 text-accent" />}
                  />
                </Link>

                <InfoCard title="এলোমেলো শব্দ" icon={<Sparkles className="w-7 h-7 text-accent" />}>
                  {randomWordEntry && randomWordCategoryName ? (
                    <div className="flex flex-col justify-center h-full">
                      <h3 className="text-xl font-semibold text-primary">{randomWordEntry.bengali}</h3>
                      <p className="text-lg text-foreground mt-1">{randomWordEntry.malay}</p>
                      {randomWordEntry.pronunciation && (
                        <p className="text-sm text-muted-foreground">({randomWordEntry.pronunciation})</p>
                      )}
                      <p className="text-xs text-muted-foreground/80 mt-2">ক্যাটাগরি: {randomWordCategoryName}</p>
                    </div>
                  ) : (
                    <p className="text-muted-foreground">একটি শব্দ লোড হচ্ছে...</p>
                  )}
                </InfoCard>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                <Link href="/sentences" asChild>
                  <FeatureButton
                    title="বাক্য"
                    description="উদাহরণসহ বাক্য সংগ্রহ দেখুন"
                    icon={<MessageSquareText className="w-7 h-7 text-accent" />}
                  />
                </Link>
                <FeatureButton title="নতুন বাক্য" description="নতুন বাক্য যোগ ও অনুশীলন করুন" icon={<MessageSquarePlus className="w-6 h-6 text-accent" />} onClick={() => handleFeatureButtonClick("নতুন বাক্য")} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6 mb-6 md:mb-8">
                <InfoCard title="বাক্য তৈরির নিয়ম" icon={<ClipboardList className="w-8 h-8 text-primary" />}>
                  <p className="text-muted-foreground">বাংলা থেকে মালয় বাক্য গঠনের মূল নিয়মাবলী ও উদাহরণ এখানে পাবেন। ব্যাকরণ এবং শব্দক্রমের উপর বিশেষ নির্দেশিকা।</p>
                  <Button variant="link" className="p-0 h-auto mt-2 text-primary" onClick={() => handleFeatureButtonClick("বাক্য তৈরির নিয়ম বিস্তারিত")}>বিস্তারিত জানুন &rarr;</Button>
                </InfoCard>

                <InfoCard title="বেশি ব্যবহৃত শব্দ ও বাক্য" icon={<TrendingUp className="w-8 h-8 text-primary" />}>
                  <p className="text-muted-foreground">দৈনন্দিন জীবনে কথোপকথনের জন্য সর্বাধিক প্রচলিত ও গুরুত্বপূর্ণ বাংলা শব্দ এবং মালয় বাক্যসমূহ।</p>
                  <Button variant="link" className="p-0 h-auto mt-2 text-primary" onClick={() => handleFeatureButtonClick("বেশি ব্যবহৃত শব্দ ও বাক্য বিস্তারিত")}>তালিকা দেখুন &rarr;</Button>
                </InfoCard>
              </div>

              <TranslateSection />
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

