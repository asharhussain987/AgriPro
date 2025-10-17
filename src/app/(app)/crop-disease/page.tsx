import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cropDiseases } from "@/lib/data";

export default function CropDiseasePage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline">Common Crop Diseases</h1>
        <p className="text-muted-foreground">A guide to identifying and treating common crop diseases.</p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {cropDiseases.map((disease) => (
            <AccordionItem value={disease.id} key={disease.id}>
                <AccordionTrigger className="font-headline text-lg">{disease.name}</AccordionTrigger>
                <AccordionContent className="space-y-4">
                    <div>
                        <h4 className="font-semibold">Description</h4>
                        <p className="text-muted-foreground">{disease.description}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold">Solution</h4>
                        <p className="text-muted-foreground">{disease.solution}</p>
                    </div>
                </AccordionContent>
            </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
