import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { WelcomeMaker } from '@/components/tools/WelcomeMaker';

export const metadata = createPageMetadata(pages.welcome);

export default function Page() {
  return <ToolPage tool="welcome"><WelcomeMaker /></ToolPage>;
}
