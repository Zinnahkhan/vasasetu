'use client';

import type { WordEntry } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Volume2Icon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface WordCardProps {
  word: WordEntry;
}

export default function WordCard({ word }: WordCardProps) {
  const { toast } = useToast();

  const handlePronunciation = (text: string, lang: 'bn-BD' | 'ms-MY') => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      
      // Attempt to find a voice for the specified language
      const voices = window.speechSynthesis.getVoices();
      const voiceForLang = voices.find(voice => voice.lang === lang);
      if (voiceForLang) {
        utterance.voice = voiceForLang;
      } else if (voices.length > 0 && lang === 'bn-BD' && !voices.find(v => v.lang.startsWith('bn'))) {
         // Fallback for Bengali if no specific voice
         console.warn(`No specific Bengali (bn-BD) voice found. Using default or first available.`);
      } else if (voices.length > 0 && lang === 'ms-MY' && !voices.find(v => v.lang.startsWith('ms'))) {
        console.warn(`No specific Malay (ms-MY) voice found. Using default or first available.`);
      }

      window.speechSynthesis.speak(utterance);
    } else {
      toast({
        title: "উচ্চারণ বৈশিষ্ট্য উপলব্ধ নেই",
        description: "দুঃখিত, আপনার ব্রাউজার টেক্সট-টু-স্পীচ সমর্থন করে না।",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="flex flex-col justify-between rounded-xl border-border shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out bg-card overflow-hidden group min-h-[160px]">
      <CardHeader className="pb-2 pt-4 px-4">
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline text-xl md:text-2xl text-primary flex-grow truncate" title={word.bengali}>
            {word.bengali}
          </CardTitle>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-accent hover:text-accent/80 rounded-full transition-transform group-hover:scale-110" 
            onClick={() => handlePronunciation(word.bengali, 'bn-BD')}
            aria-label={`Listen to ${word.bengali}`}
          >
            <Volume2Icon className="h-5 w-5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0 pb-4 px-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-body text-lg text-foreground truncate" title={word.malay}>{word.malay}</p>
            {word.pronunciation && (
              <p className="font-body text-xs text-muted-foreground mt-1">({word.pronunciation})</p>
            )}
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-accent hover:text-accent/80 rounded-full transition-transform group-hover:scale-110" 
            onClick={() => handlePronunciation(word.malay, 'ms-MY')}
            aria-label={`Listen to ${word.malay} (Malay)`}
          >
            <Volume2Icon className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
