import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { QuoteMaker } from '@/components/tools/QuoteMaker';

export const metadata = createPageMetadata(pages.quote);

export default function Page() {
  return <ToolPage tool="quote"><QuoteMaker /></ToolPage>;
}
