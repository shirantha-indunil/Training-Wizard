'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  BarChart3,
  Settings,
  Bot,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/programs', icon: BookOpen, label: 'Programs' },
  { href: '/sessions', icon: Calendar, label: 'Sessions' },
  { href: '/reports', icon: BarChart3, label: 'Reports' },
  { href: '/admin', icon: Settings, label: 'Admin' },
];

export default function AppSidebar({ isMobile = false }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'h-full flex-col border-r bg-card',
        isMobile ? 'flex' : 'hidden sm:flex'
      )}
    >
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Bot className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg">LMS Core</span>
        </Link>
      </div>
      <nav className="flex-1 px-2 py-4 sm:py-6 sm:px-4">
        <TooltipProvider>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted',
                        pathname.startsWith(item.href) &&
                          'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              </li>
            ))}
          </ul>
        </TooltipProvider>
      </nav>
    </aside>
  );
}
