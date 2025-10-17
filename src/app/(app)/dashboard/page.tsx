import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bell, HeartPulse, MessageCircleQuestion, Bug, LineChart, Store } from 'lucide-react';

const features = [
  { title: 'Alerts', description: 'Real-time notifications', href: '/alerts', icon: Bell },
  { title: 'Health Guides', description: 'Safety & first aid', href: '/health-guides', icon: HeartPulse },
  { title: 'Community Q&A', description: 'Ask the community', href: '/qna', icon: MessageCircleQuestion },
  { title: 'Crop Disease', description: 'Identify crop issues', href: '/crop-disease', icon: Bug },
  { title: 'Crop Prices', description: 'Market price tracking', href: '/crop-prices', icon: LineChart },
  { title: 'Marketplace', description: 'Buy & sell produce', href: '/marketplace', icon: Store },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Here's your farm's overview.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.title} className="flex">
            <Card className="hover:bg-card-foreground/5 dark:hover:bg-card-foreground/10 transition-colors w-full">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-md">
                     <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-headline text-2xl font-semibold leading-none tracking-tight">{feature.title}</div>
                    <CardDescription>{feature.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
