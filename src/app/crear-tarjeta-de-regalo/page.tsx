import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { GiftMaker } from '@/components/tools/GiftMaker';

export const metadata = createPageMetadata(pages.gift);

export default function Page() {
  return <ToolPage tool="gift"><GiftMaker /></ToolPage>;
}
