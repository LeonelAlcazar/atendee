'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

// Public profiles carry creator-supplied data in the fragment. Do not mount
// marketing scripts, cookies, attribution, navigation or conversion handlers.
export function MarketingOnly({ children }: { children: ReactNode }) {
  return usePathname() === '/mis-enlaces' ? null : children;
}
