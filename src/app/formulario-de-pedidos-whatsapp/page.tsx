import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { OrderMaker } from '@/components/tools/OrderMaker';

export const metadata = createPageMetadata(pages.orders);

export default function Page() {
  return <ToolPage tool="orders"><OrderMaker /></ToolPage>;
}
