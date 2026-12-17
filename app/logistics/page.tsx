import type { Metadata } from 'next';
import ComingSoonPage from '@/components/ComingSoonPage';

export const metadata: Metadata = {
  title: 'HANDLY Logistics | Coming Soon',
  description: 'HANDLY Logistics is a planned delivery and carrier marketplace within the HANDLY ecosystem.',
  alternates: { canonical: '/logistics' },
};

export default function LogisticsPage() {
  return <ComingSoonPage
    name="HANDLY Logistics"
    headline="Move goods with more clarity."
    description="HANDLY Logistics is planned to connect people and businesses that need items moved with delivery providers and carriers who can handle the job."
    plannedFeatures={['Parcel and goods delivery requests.', 'Carrier and delivery-provider onboarding with role-specific checks.', 'Pickup and drop-off details with status updates.', 'Delivery evidence, support and transaction records.']}
    note="Service areas, delivery categories, prices and partner arrangements will be announced when the module is ready."
  />;
}
