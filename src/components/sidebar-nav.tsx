"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarFooter,
  SidebarContent,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LayoutGrid,
  Bell,
  HeartPulse,
  MessageCircleQuestion,
  Bug,
  LineChart,
  Store,
  Settings,
  LogOut,
} from 'lucide-react';
import { Separator } from './ui/separator';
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
        <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User" />
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-sidebar-foreground">Ali Khan</span>
              <span className="text-xs text-sidebar-foreground/70">Quetta</span>
            </div>
        </div>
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
                    (pathname.startsWith(item.href) && (item.href === '/dashboard' ? pathname === item.href : true)) 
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

      <SidebarFooter className="p-2">
          <Separator className="my-2" />
          <SidebarMenu>
              <SidebarMenuItem>
                 <button className={cn(
                    buttonVariants({ variant: 'default', size: 'default' }),
                    "w-full justify-start bg-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                  </button>
              </SidebarMenuItem>
              <SidebarMenuItem>
                   <button className={cn(
                    buttonVariants({ variant: 'default', size: 'default' }),
                    "w-full justify-start bg-transparent text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Logout</span>
                  </button>
              </SidebarMenuItem>
          </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
