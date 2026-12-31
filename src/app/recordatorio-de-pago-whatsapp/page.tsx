import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { PaymentMaker } from '@/components/tools/PaymentMaker';

export const metadata = createPageMetadata(pages.collection);

export default function Page() {
  return <ToolPage tool="collection"><PaymentMaker /></ToolPage>;
}
