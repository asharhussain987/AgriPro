import Image from 'next/image';
import { marketplaceListings } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Scale, User } from 'lucide-react';
import { format } from 'date-fns';
import { TranslateSection } from './components/translate-section';
import { notFound } from 'next/navigation';

export default function MarketplaceDetailPage({ params }: { params: { id: string } }) {
  const listing = marketplaceListings.find((item) => item.id === params.id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">{listing.title}</h1>
        <p className="text-muted-foreground">Details of the marketplace listing.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        <div className="md:col-span-2">
            <Card className="overflow-hidden">
                <div className="relative w-full aspect-[16/10]">
                    <Image
                    src={listing.image.imageUrl}
                    alt={listing.title}
                    fill
                    className="object-cover"
                    data-ai-hint={listing.image.imageHint}
                    />
                </div>
                <CardContent className="p-6 space-y-6">
                    <CardTitle className="text-2xl font-headline">{listing.title}</CardTitle>
                    <TranslateSection originalText={listing.description} />
                </CardContent>
            </Card>
        </div>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Seller & Price</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={`https://i.pravatar.cc/150?u=${listing.seller.name}`} />
                            <AvatarFallback>{listing.seller.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-semibold">{listing.seller.name}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" /> {listing.seller.location}</div>
                        </div>
                    </div>

                    <div className="text-3xl font-bold font-headline text-primary">
                        {listing.price.toLocaleString('en-US', { style: 'currency', currency: 'PKR', minimumFractionDigits: 0 })}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Item Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground flex items-center gap-2"><Scale className="h-4 w-4" /> Quantity</span>
                        <span>{listing.quantity} {listing.unit}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4" /> Posted</span>
                        <span>{format(listing.timestamp, 'PPP')}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Category</span>
                        <Badge variant="outline">Produce</Badge>
                    </div>
                </CardContent>
            </Card>
          </div>
      </div>
    </div>
  );
}

// Dummy Avatar components until they are properly imported
function Avatar({children, className}: {children: React.ReactNode, className?: string}) {
    return <div className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`}>{children}</div>
}
function AvatarImage({src}: {src: string}) {
    return <img src={src} className="aspect-square h-full w-full" />
}
function AvatarFallback({children}: {children: React.ReactNode}) {
    return <span className="flex h-full w-full items-center justify-center rounded-full bg-muted">{children}</span>
}
