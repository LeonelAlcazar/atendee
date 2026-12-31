'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

// Public profiles carry creator-supplied data in the fragment. Do not mount
// marketing scripts, cookies, attribution, navigation or conversion handlers.
export function MarketingOnly({ children }: { children: ReactNode }) {
  const path = usePathname();
  return path === '/mis-enlaces' || path === '/mi-pedido' ? null : children;
}
