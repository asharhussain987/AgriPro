import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UploadCloud } from "lucide-react";

export default function CropDiseasePage() {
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
            <div className="space-y-2">
                <Label htmlFor="crop-image" className="sr-only">Crop Image</Label>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="crop-image" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                            <p className="text-xs text-muted-foreground">PNG, JPG or WEBP (MAX. 5MB)</p>
                        </div>
                        <Input id="crop-image" type="file" className="hidden" />
                    </label>
                </div> 
            </div>
            <Button className="w-full">Analyze Crop Image</Button>
        </CardContent>
      </Card>
    </div>
  );
}
