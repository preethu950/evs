'use client';

import dynamic from 'next/dynamic';
import React from 'react';

export const DynamicMap = dynamic(
  () => import('./VoltMap'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[400px] bg-offwhite-200 dark:bg-charcoal-800 animate-pulse flex items-center justify-center rounded-card">
        <div className="flex flex-col items-center gap-2 text-charcoal-400">
          <div className="w-6 h-6 border-2 border-electric border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-medium">Loading live map...</span>
        </div>
      </div>
    ),
  }
);
