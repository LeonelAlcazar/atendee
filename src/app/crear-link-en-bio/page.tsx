import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { BioMaker } from '@/components/tools/BioMaker';

export const metadata = createPageMetadata(pages.bio);

export default function Page() {
  return <ToolPage tool="bio"><BioMaker /></ToolPage>;
}
