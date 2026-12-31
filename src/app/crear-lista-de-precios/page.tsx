import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { PriceListMaker } from '@/components/tools/PriceListMaker';

export const metadata = createPageMetadata(pages.list);

export default function Page() {
  return <ToolPage tool="list"><PriceListMaker /></ToolPage>;
}
