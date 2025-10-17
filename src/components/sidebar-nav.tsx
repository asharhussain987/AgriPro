"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarContent,
} from '@/components/ui/sidebar';
import {
  LayoutGrid,
  Bell,
  HeartPulse,
  MessageCircleQuestion,
  Bug,
  LineChart,
  Store,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from './ui/button';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/alerts', label: 'Alerts', icon: Bell },
  { href: '/health-guides', label: 'Health Guides', icon: HeartPulse },
  { href: '/qna', label: 'Community Q&A', icon: MessageCircleQuestion },
  { href: '/crop-disease', label: 'Crop Disease', icon: Bug },
  { href: '/crop-prices', label: 'Crop Prices', icon: LineChart },
  { href: '/marketplace', label: 'Marketplace', icon: Store },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
          <h1 className="text-xl font-semibold font-headline text-sidebar-primary px-2">AgriPro</h1>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link 
                href={item.href} 
                className={cn(
                    buttonVariants({ variant: 'default', size: 'default' }),
                    "w-full justify-start",
                    (pathname === item.href)
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground' 
                    : 'bg-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )}
              >
                  <item.icon className="mr-2 h-4 w-4" />
                  <span>{item.label}</span>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
