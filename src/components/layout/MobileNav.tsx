'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, PlusCircle, User, Zap } from 'lucide-react';
import { useVoltStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export const MobileNav: React.FC = () => {
  const pathname = usePathname();
  const { activeSession, bookings } = useVoltStore();

  const activeBookingsCount = bookings.filter(
    (b) => b.status === 'confirmed' || b.status === 'active'
  ).length;

  const NAV_ITEMS = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Explore', href: '/explore', icon: Compass },
    { label: 'Host', href: '/host', icon: PlusCircle },
    {
      label: 'Sessions',
      href: '/dashboard',
      icon: User,
      badge: activeSession ? 'active' : activeBookingsCount > 0 ? 'count' : null,
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-charcoal-950/95 backdrop-blur-md border-t border-softgrey-border dark:border-softgrey-borderDark px-3 py-2 pb-safe">
      <div className="flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 py-1 px-3 rounded-btn transition-colors relative text-xs",
                isActive
                  ? "text-charcoal dark:text-white font-bold"
                  : "text-charcoal-500 dark:text-charcoal-400 hover:text-charcoal"
              )}
            >
              <div className="relative">
                <Icon className={cn("w-5 h-5", isActive && "text-electric")} />
                {item.badge === 'active' && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-electric animate-ping" />
                )}
                {item.badge === 'count' && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-electric" />
                )}
              </div>
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
