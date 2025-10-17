import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { alerts } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";
import { Sun, CloudRain, Bug, AlertTriangle, CloudFog } from "lucide-react";

const alertIcons: { [key: string]: React.ReactNode } = {
  heatwave: <Sun className="h-6 w-6 text-orange-500" />,
  rain: <CloudRain className="h-6 w-6 text-blue-500" />,
  flood: <CloudRain className="h-6 w-6 text-blue-700" />,
  smog: <CloudFog className="h-6 w-6 text-gray-500" />,
  crop_disease: <Bug className="h-6 w-6 text-destructive" />,
};

const severityClasses = {
  high: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
  medium: "border-yellow-500/50 text-yellow-600 dark:border-yellow-500 [&>svg]:text-yellow-600",
  low: "border-green-500/50 text-green-600 dark:border-green-500 [&>svg]:text-green-600",
};

export default function AlertsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Alerts</h1>
        <p className="text-muted-foreground">Real-time alerts for your region.</p>
      </div>
      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card key={alert.id}>
            <CardHeader>
              <div className="flex flex-row items-start gap-4">
                <div className="pt-1">{alertIcons[alert.type]}</div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="font-headline">{alert.title}</CardTitle>
                      <CardDescription>{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</CardDescription>
                    </div>
                    <Badge variant="outline" className={`capitalize ${severityClasses[alert.severity]}`}>
                      <AlertTriangle className="mr-1 h-3 w-3" />
                      {alert.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{alert.message}</p>
                  <div className="mt-2 flex gap-2 flex-wrap">
                    {alert.regions.map(region => <Badge key={region} variant="secondary">{region}</Badge>)}
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
