import { Card, CardContent } from "@/components/ui/card";
import { healthGuides } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";

export default function HealthGuidesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Health & Safety Guides</h1>
        <p className="text-muted-foreground">Essential guides for a safe farming environment.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {healthGuides.map((guide) => (
          <Link href="#" key={guide.id}>
            <Card className="overflow-hidden group h-full flex flex-col">
              <div className="relative aspect-[4/3]">
                <Image
                  src={guide.image.imageUrl}
                  alt={guide.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  data-ai-hint={guide.image.imageHint}
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold font-headline">{guide.title}</h3>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
