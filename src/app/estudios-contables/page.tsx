import { CampaignPage } from '@/components/landing/CampaignPage';
import { campaigns } from '@/content/campaigns';
import { createPageMetadata } from '@/lib/metadata';

const source = 'estudios-contables';
export const metadata = createPageMetadata(campaigns[source].page);

export default function Page() {
  return <CampaignPage source={source} />;
}
