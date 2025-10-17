'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { UploadCloud, Loader2, Leaf, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function CropDiseasePage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          variant: 'destructive',
          title: 'File too large',
          description: 'Please upload an image smaller than 5MB.',
        });
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setAnalysisResult(null);
      setError(null);
    }
  };

  const handleAnalyzeClick = async () => {
    if (!imageFile) {
      toast({
        variant: 'destructive',
        title: 'No image selected',
        description: 'Please upload an image to analyze.',
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);
    setError(null);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Placeholder result
    setAnalysisResult({
        identification: {
            isPlant: true,
            commonName: "Tomato",
            latinName: "Solanum lycopersicum"
        },
        diagnosis: {
            isHealthy: false,
            diagnosis: "Early blight detected. Caused by the fungus Alternaria solani. Characterized by small, brown lesions on lower leaves."
        }
    });

    setIsLoading(false);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageFile(null);
    setAnalysisResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };


  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">Crop Disease Detection</h1>
        <p className="text-muted-foreground">Upload an image of your crop to identify potential diseases.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Image</CardTitle>
          <CardDescription>Select a clear photo of the affected crop leaf or plant.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!imagePreview ? (
            <div className="flex items-center justify-center w-full">
              <label htmlFor="crop-image" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG or WEBP (MAX. 5MB)</p>
                </div>
                <Input id="crop-image" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} ref={fileInputRef} />
              </label>
            </div>
          ) : (
            <div className="relative w-full aspect-video rounded-md overflow-hidden border">
              <Image src={imagePreview} alt="Crop preview" fill className="object-contain" />
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
            {imagePreview && <Button variant="outline" onClick={handleRemoveImage}>Remove Image</Button>}
            <Button onClick={handleAnalyzeClick} disabled={!imagePreview || isLoading}>
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Leaf className="mr-2 h-4 w-4" />
                )}
                Analyze Crop Image
            </Button>
        </CardFooter>
      </Card>

      {error && (
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {analysisResult && (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Analysis Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold">Identification</h3>
                    <p className="text-sm text-muted-foreground">
                        {analysisResult.identification.isPlant 
                            ? `${analysisResult.identification.commonName} (${analysisResult.identification.latinName})`
                            : "Not identified as a plant."}
                    </p>
                </div>
                 <div>
                    <h3 className="font-semibold">Diagnosis</h3>
                    <p className={`text-sm ${analysisResult.diagnosis.isHealthy ? 'text-green-600' : 'text-destructive'}`}>
                        {analysisResult.diagnosis.isHealthy ? 'Plant appears healthy.' : 'Disease detected.'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                        {analysisResult.diagnosis.diagnosis}
                    </p>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
