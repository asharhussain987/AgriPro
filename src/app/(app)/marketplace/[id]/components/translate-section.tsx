"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Languages, Loader2, AlertCircle } from 'lucide-react';
import { translateMarketplacePostings } from '@/ai/flows/translate-marketplace-postings';
import { Card } from '@/components/ui/card';

export function TranslateSection({ originalText }: { originalText: string }) {
  const [translatedText, setTranslatedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    setIsLoading(true);
    setError('');
    setTranslatedText('');
    try {
      const result = await translateMarketplacePostings({ text: originalText });
      if (result.translatedText) {
        setTranslatedText(result.translatedText);
      } else {
        setError('Translation failed. Please try again.');
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred during translation.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold font-headline">Description</h3>
        <p className="text-muted-foreground whitespace-pre-wrap">{originalText}</p>
      </div>

      <Button onClick={handleTranslate} disabled={isLoading} variant="secondary">
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Languages className="mr-2 h-4 w-4" />
        )}
        Translate to Urdu
      </Button>
      
      {error && (
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {translatedText && (
        <>
          <Separator />
          <Card className="bg-secondary p-4">
            <h3 className="font-semibold font-headline">ترجمہ (Urdu)</h3>
            <p className="whitespace-pre-wrap font-sans text-muted-foreground" style={{ direction: 'rtl', textAlign: 'right' }}>
              {translatedText}
            </p>
          </Card>
        </>
      )}
    </div>
  );
}
