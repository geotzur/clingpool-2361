import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { company } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Privacy Policy | ClingPool — Air Duct Cleaning California',
  description: 'Read the ClingPool privacy policy to understand how we collect and protect your personal information when you use our air duct cleaning services across California.',
  robots: {
    index: true,
    follow: false,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
            { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://clingpool.com/privacy-policy' },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-16 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-15 blur-[120px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <h1 className="text-3xl md:text-4xl font-extrabold font-heading text-white mt-6">
            Privacy Policy
          </h1>
          <p className="text-slate-400 mt-2">Last updated: April 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] rounded-full opacity-[0.05] blur-[80px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate max-w-none">
          <div className="space-y-8 text-slate-700">
            <div>
              <h2 className="text-2xl font-bold font-heading text-surface-dark mb-3">Introduction</h2>
              <p className="leading-relaxed">
                {company.name} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates the website and air duct cleaning services across California. This privacy policy explains how we collect, use, and protect your personal information when you use our website or contact us for services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-heading text-surface-dark mb-3">Information We Collect</h2>
              <p className="leading-relaxed">
                We collect the following information when you contact us through our website: Name, email address, phone number, and message content from contact forms. We may also collect information about your property and service needs to provide accurate estimates.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-heading text-surface-dark mb-3">How We Use Your Information</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li>To respond to your inquiries and provide estimates</li>
                <li>To schedule and deliver air duct cleaning services</li>
                <li>To send service reminders and follow-up communications</li>
                <li>To improve our website and services</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-heading text-surface-dark mb-3">Third-Party Services</h2>
              <p className="leading-relaxed">
                We use the following third-party services that may collect data: Netlify (website hosting and form processing), Google Fonts (font loading), and Google Analytics (website traffic analysis). Each of these services has its own privacy policy governing how they handle data.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-heading text-surface-dark mb-3">Data Protection</h2>
              <p className="leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information. We do not sell, trade, or otherwise transfer your personal information to outside parties without your consent, except as required by law or to provide the services you requested.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-heading text-surface-dark mb-3">Your Rights</h2>
              <p className="leading-relaxed">
                California residents have rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect, the right to delete your information, and the right to opt-out of the sale of your personal information (we do not sell personal information).
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold font-heading text-surface-dark mb-3">Contact Us</h2>
              <p className="leading-relaxed">
                If you have questions about this privacy policy or how we handle your data, please contact us at:
              </p>
              <p className="mt-2">
                <strong>{company.name}</strong><br />
                Email: <a href={`mailto:${company.email}`} className="text-primary hover:underline">{company.email}</a><br />
                Phone: <a href={`tel:${company.phone}`} className="text-primary hover:underline">{company.phone}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
