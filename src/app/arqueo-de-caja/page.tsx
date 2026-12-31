import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { CashCount } from '@/components/tools/CashCount';

export const metadata = createPageMetadata(pages.cash);

export default function Page() {
  return <ToolPage tool="cash"><CashCount /></ToolPage>;
}
