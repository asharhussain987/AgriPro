import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cropPrices } from "@/lib/data"
import { PriceChart } from "./components/price-chart"
import { Badge } from "@/components/ui/badge"

export default function CropPricesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Crop Prices</h1>
        <p className="text-muted-foreground">Today's market rates for major crops.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Current Prices</CardTitle>
                    <CardDescription>Prices per 40kg as of today.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Crop</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead className="text-right">Price (PKR)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cropPrices.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{item.crop}</TableCell>
                            <TableCell><Badge variant="outline">{item.city}</Badge></TableCell>
                            <TableCell className="text-right">{item.price.toLocaleString()}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-3">
          <PriceChart />
        </div>
      </div>
    </div>
  )
}
