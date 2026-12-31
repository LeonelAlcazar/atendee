import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { StockPlanner } from '@/components/tools/StockPlanner';

export const metadata = createPageMetadata(pages.stock);

export default function Page() {
  return <ToolPage tool="stock"><StockPlanner /></ToolPage>;
}
