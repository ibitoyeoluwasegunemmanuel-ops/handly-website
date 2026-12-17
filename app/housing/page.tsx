import type { Metadata } from 'next';
import ComingSoonPage from '@/components/ComingSoonPage';

export const metadata: Metadata = {
  title: 'HANDLY Housing | Coming Soon',
  description: 'HANDLY Housing is a planned residential rental discovery and enquiry service.',
  alternates: { canonical: '/housing' },
};

export default function HousingPage() {
  return <ComingSoonPage
    name="HANDLY Housing"
    headline="A clearer way to discover a place to live."
    description="HANDLY Housing is planned as a residential rental marketplace where people can explore available homes and contact property owners or authorised representatives."
    plannedFeatures={['Residential rental listings with useful property details.', 'Enquiries and communication with listed representatives.', 'Inspection coordination and availability information.', 'Listing review, reporting and safety processes.']}
    note="The initial product scope is residential rentals. Commercial property and property sales are not being represented as launch features."
  />;
}
