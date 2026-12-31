import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { BusinessQr } from '@/components/tools/BusinessQr';

export const metadata = createPageMetadata(pages.qr);

export default function Page() {
  return <ToolPage tool="qr"><BusinessQr /></ToolPage>;
}
