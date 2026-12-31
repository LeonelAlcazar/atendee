import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { PriceCalculator } from '@/components/tools/PriceCalculator';

export const metadata = createPageMetadata(pages.price);

export default function Page() {
  return <ToolPage tool="price"><PriceCalculator /></ToolPage>;
}
