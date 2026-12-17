import type { Metadata } from 'next';
import ComingSoonPage from '@/components/ComingSoonPage';

export const metadata: Metadata = {
  title: 'HANDLY Pay | Coming Soon',
  description: 'HANDLY Pay is a planned payments and everyday bill-services experience.',
  alternates: { canonical: '/pay' },
};

export default function PayPage() {
  return <ComingSoonPage
    name="HANDLY Pay"
    headline="Everyday payments, connected."
    description="HANDLY Pay is planned as a dedicated payments experience for selected money and bill-service workflows within the wider HANDLY ecosystem."
    plannedFeatures={['Wallet and transfer experiences, subject to the final payment model.', 'Airtime and mobile data top-ups.', 'Electricity and television subscription payments.', 'Transaction history, receipts and account support.']}
    note="Payment features will launch only after the required provider integrations, security reviews and applicable regulatory approvals are in place."
  />;
}
