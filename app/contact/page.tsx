import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { Mail, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact – HANDLY',
  description: 'Get in touch with the HANDLY team. We respond within one business day.',
};

const whatsappUrl = 'https://wa.me/2349076530908';

const channels = [
  {
    icon: <Mail size={20} className="text-handly-600" />,
    title: 'Email Support',
    desc: 'Send us your questions, feedback, or partnership enquiries.',
    value: 'handlysupport@gmail.com',
    href: 'mailto:handlysupport@gmail.com',
  },
  {
    icon: <MessageCircle size={20} className="text-handly-600" />,
    title: 'WhatsApp Support',
    desc: 'Chat directly with the HANDLY support team.',
    value: '+234 907 653 0908',
    href: whatsappUrl,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="pt-40 pb-28 lg:pt-48">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Left */}
            <div>
              <p className="text-sm font-semibold text-handly-600 uppercase tracking-widest mb-6">Contact</p>
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-8">
                Let's talk.
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed max-w-md mb-14">
                Questions or need help? Contact the HANDLY team by email or WhatsApp.
              </p>

              <div className="space-y-8">
                {channels.map((c) => (
                  <div key={c.title} className="flex gap-5">
                    <div className="w-11 h-11 rounded-2xl bg-handly-50 flex items-center justify-center shrink-0">
                      {c.icon}
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-gray-900">{c.title}</h3>
                      <p className="text-sm text-gray-500 mt-0.5 mb-1.5">{c.desc}</p>
                      <a href={c.href} className="text-sm font-semibold text-handly-600 hover:text-handly-700 transition-colors">
                        {c.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-14 pt-10 border-t border-gray-900/5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-handly-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-handly-700"
                >
                  <MessageCircle size={18} />
                  Contact HANDLY on WhatsApp
                </a>
              </div>
            </div>

            {/* Right: form */}
            <div>
              <div className="rounded-[2rem] border border-gray-900/10 p-8 sm:p-10">
                <h2 className="text-xl font-bold text-gray-900 mb-8">Send us a message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
