import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { BarcodeMaker } from '@/components/tools/BarcodeMaker';

export const metadata = createPageMetadata(pages.barcode);

export default function Page() {
  return <ToolPage tool="barcode"><BarcodeMaker /></ToolPage>;
}
