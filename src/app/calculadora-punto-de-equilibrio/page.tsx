import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { BalanceCalculator } from '@/components/tools/BalanceCalculator';

export const metadata = createPageMetadata(pages.balance);

export default function Page() {
  return <ToolPage tool="balance"><BalanceCalculator /></ToolPage>;
}
