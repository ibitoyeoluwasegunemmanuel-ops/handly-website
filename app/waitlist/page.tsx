import { Metadata } from 'next';
import WaitlistForm from '@/components/WaitlistForm';
import { UserPlus, ShieldCheck, Smartphone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Create a HANDLY Account | Customer, Service Provider or Business',
  description: 'Create your HANDLY customer, service-provider, or business account using the same account system as the mobile app.',
};

const benefits = [
  {
    icon: <UserPlus size={20} className="text-handly-600" />,
    title: 'One HANDLY account',
    desc: 'Your website registration creates an account in the same system used by the HANDLY mobile app.',
  },
  {
    icon: <ShieldCheck size={20} className="text-handly-600" />,
    title: 'Role-based onboarding',
    desc: 'Choose customer, service provider, or business and complete the details required for that account type.',
  },
  {
    icon: <Smartphone size={20} className="text-handly-600" />,
    title: 'Continue in the app',
    desc: 'Use the same email and password to sign in to HANDLY on your phone.',
  },
];

export default function WaitlistPage() {
  return (
    <div className="bg-white">
      <section className="pt-36 pb-24 lg:pt-44">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-handly-600">Join HANDLY</p>
            <h1 className="mb-8 text-5xl font-bold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl">
              Create your account.
              <br />
              <span className="text-handly-600">Get started.</span>
            </h1>
            <p className="mb-12 max-w-md text-lg leading-relaxed text-gray-500">
              Create a HANDLY account as a customer, service provider, or business. Your details are saved in HANDLY's existing account system.
            </p>
            <div className="space-y-8">
              {benefits.map((item) => (
                <div key={item.title} className="flex gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-handly-50">{item.icon}</div>
                  <div>
                    <h3 className="text-[15px] font-bold text-gray-900">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-gray-900/10 p-8 sm:p-10">
            <h2 className="mb-2 text-xl font-bold text-gray-900">Create a HANDLY account</h2>
            <p className="mb-8 text-sm text-gray-500">All required fields are marked with an asterisk.</p>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
}
