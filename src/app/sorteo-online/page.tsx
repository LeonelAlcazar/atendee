import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { ListDraw } from '@/components/tools/ListDraw';

export const metadata = createPageMetadata(pages.draw);

export default function Page() {
  return <ToolPage tool="draw"><ListDraw /></ToolPage>;
}
