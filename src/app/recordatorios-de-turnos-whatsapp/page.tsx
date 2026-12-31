import { pages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';
import { ToolPage } from '@/components/tools/ToolPage';
import { ReminderMaker } from '@/components/tools/ReminderMaker';

export const metadata = createPageMetadata(pages.reminder);

export default function Page() {
  return <ToolPage tool="reminder"><ReminderMaker /></ToolPage>;
}
