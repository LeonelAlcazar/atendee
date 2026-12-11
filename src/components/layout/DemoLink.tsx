'use client';

import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { demoHrefForPath } from '@/lib/leads';

export function DemoLink({ footer = false }: { footer?: boolean }) {
  const pathname = usePathname();
  return (
    <Button
      href={demoHrefForPath(pathname)}
      data-cta={footer ? 'footer-demo' : 'header-demo'}
      variant={footer ? 'dark' : pathname === '/' || pathname === '/demo' ? 'outline' : 'primary'}
      className={footer ? 'self-start md:self-auto' : undefined}
    >
      Pedí una demo
    </Button>
  );
}
