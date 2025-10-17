import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function NewListingPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
        <div>
            <h1 className="text-3xl font-bold font-headline">Create New Listing</h1>
            <p className="text-muted-foreground">Fill in the details below to post your item on the marketplace.</p>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Listing Details</CardTitle>
                <CardDescription>Provide accurate information to attract buyers.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" placeholder="e.g., Fresh Wheat Harvest - 100kg" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Describe your item in detail." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="price">Price (PKR)</Label>
                        <Input id="price" type="number" placeholder="15000" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input id="quantity" type="number" placeholder="100" />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="unit">Unit</Label>
                    <Select>
                        <SelectTrigger id="unit">
                            <SelectValue placeholder="Select a unit" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="kg">Kilogram (kg)</SelectItem>
                            <SelectItem value="ton">Ton</SelectItem>
                            <SelectItem value="box">Box</SelectItem>
                            <SelectItem value="unit">Unit</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="image">Image</Label>
                    <Input id="image" type="file" />
                </div>
                <Button className="w-full">Create Listing</Button>
            </CardContent>
        </Card>
    </div>
  )
}
