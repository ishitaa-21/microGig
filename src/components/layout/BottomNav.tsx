'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ClipboardList, PlusCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/my-tasks', icon: ClipboardList, label: 'My Gigs' },
  { href: '/post-task', icon: PlusCircle, label: 'Post', isCentral: true },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-card border-t z-50 flex justify-around items-center">
      {navItems.map((item) => {
        const isActive = (item.href === '/' && pathname === '/') || (item.href !== '/' && pathname.startsWith(item.href));

        if (item.isCentral) {
          return (
            <Link href={item.href} key={item.href} className="-mt-8">
              <Button size="icon" className="w-16 h-16 rounded-full shadow-lg">
                <item.icon className="w-8 h-8" />
              </Button>
            </Link>
          );
        }

        return (
          <Link href={item.href} key={item.href}>
            <div
              className={cn(
                'flex flex-col items-center gap-1 text-muted-foreground transition-colors',
                isActive && 'text-primary'
              )}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
