import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { marketplaceListings } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function MarketplacePage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline">Marketplace</h1>
          <p className="text-muted-foreground">Buy and sell goods with other farmers.</p>
        </div>
        <Link href="/marketplace/new">
          <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Listing
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {marketplaceListings.map((listing) => (
          <Link href={`/marketplace/${listing.id}`} key={listing.id} className="flex">
            <Card className="overflow-hidden group w-full flex flex-col">
              <div className="relative aspect-video">
                <Image
                  src={listing.image.imageUrl}
                  alt={listing.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  data-ai-hint={listing.image.imageHint}
                />
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-lg">{listing.title}</CardTitle>
                <CardDescription>{listing.seller.name} from {listing.seller.location}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                 <div className="text-xl font-bold text-primary">
                    {listing.price.toLocaleString('en-US', { style: 'currency', currency: 'PKR', minimumFractionDigits: 0 })}
                 </div>
              </CardContent>
              <CardFooter>
                 <Badge variant="secondary">{listing.quantity} {listing.unit}</Badge>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
