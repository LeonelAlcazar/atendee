import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { BusinessCardMaker } from '@/components/tools/BusinessCardMaker';

export const metadata = createPageMetadata(pages.card);

export default function Page() {
  return <ToolPage tool="card"><BusinessCardMaker /></ToolPage>;
}
