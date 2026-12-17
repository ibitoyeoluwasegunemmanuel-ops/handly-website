import type { Metadata } from 'next';
import ComingSoonPage from '@/components/ComingSoonPage';

export const metadata: Metadata = {
  title: 'HANDLY Ride | Coming Soon',
  description: 'HANDLY Ride is a planned mobility service within the wider HANDLY ecosystem.',
  alternates: { canonical: '/ride' },
};

export default function RidePage() {
  return <ComingSoonPage
    name="HANDLY Ride"
    headline="Mobility is part of the journey."
    description="HANDLY Ride is planned as a mobility experience that will help people arrange transportation through the wider HANDLY ecosystem."
    plannedFeatures={['A dedicated ride-request and trip experience.', 'Options designed around local transportation needs and operating areas.', 'Separate driver onboarding, vehicle checks and safety workflows.', 'Clear trip information, pricing and support before a ride is confirmed.']}
    note="Vehicle types, operating cities, launch dates and service partners will be confirmed before public launch."
  />;
}
