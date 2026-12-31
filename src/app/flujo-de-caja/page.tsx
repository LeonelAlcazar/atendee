import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { CashFlow } from '@/components/tools/CashFlow';

export const metadata = createPageMetadata(pages.flow);

export default function Page() {
  return <ToolPage tool="flow"><CashFlow /></ToolPage>;
}
