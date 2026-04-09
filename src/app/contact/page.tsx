import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, Shield, Award } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';
import { JsonLd } from '@/components/JsonLd';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { company, contactContent } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contact ClingPool | Free Air Duct Cleaning Estimate — California',
  description:
    'Contact ClingPool for a free air duct cleaning estimate anywhere in California. Fast response, NADCA-certified technicians, no obligation quotes. Call (555) 847-2390 or fill out our form.',
  keywords: [
    'contact ClingPool',
    'free air duct cleaning estimate California',
    'air duct cleaning quote California',
    'schedule air duct cleaning California',
  ],
  openGraph: {
    title: 'Contact ClingPool | Free Air Duct Cleaning Estimate — California',
    description: 'Get a free air duct cleaning estimate anywhere in California. NADCA-certified, fast response, no obligation.',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd type="LocalBusiness" />
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://clingpool.com/contact' },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] bg-primary" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-15 blur-[100px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <div className="text-center mt-8">
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight mb-4">
              {contactContent.headline}
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl mx-auto leading-relaxed">
              {contactContent.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[100px] bg-primary" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.05] blur-[80px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <AnimateOnScroll>
              <div>
                <h2 className="text-3xl font-bold font-heading text-surface-dark mb-6">Get in Touch</h2>

                <div className="space-y-4 mb-8">
                  <a href={`tel:${company.phone}`} className="flex items-start gap-4 p-5 bg-white border border-slate-200 rounded-xl hover:shadow-md hover:border-primary/30 transition-all group">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Phone size={18} className="text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-semibold text-surface-dark font-heading text-sm">Phone</p>
                      <p className="text-primary font-bold">{company.phone}</p>
                    </div>
                  </a>

                  <a href={`mailto:${company.email}`} className="flex items-start gap-4 p-5 bg-white border border-slate-200 rounded-xl hover:shadow-md hover:border-primary/30 transition-all group">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                      <Mail size={18} className="text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-semibold text-surface-dark font-heading text-sm">Email</p>
                      <p className="text-primary">{company.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-5 bg-white border border-slate-200 rounded-xl">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-surface-dark font-heading text-sm">Service Area</p>
                      <p className="text-slate-600">{contactContent.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-white border border-slate-200 rounded-xl">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-surface-dark font-heading text-sm">Hours</p>
                      <p className="text-slate-600 text-sm">{contactContent.hours}</p>
                    </div>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="p-5 bg-primary/5 border border-primary/20 rounded-xl">
                  <h3 className="font-bold font-heading text-surface-dark mb-3 text-sm">Why Choose ClingPool?</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {company.certifications.map((cert) => (
                      <div key={cert} className="flex items-center gap-2">
                        <Shield size={12} className="text-primary flex-shrink-0" />
                        <span className="text-slate-700 text-xs">{cert}</span>
                      </div>
                    ))}
                    <div className="flex items-center gap-2">
                      <Award size={12} className="text-primary flex-shrink-0" />
                      <span className="text-slate-700 text-xs">Free Estimates</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award size={12} className="text-primary flex-shrink-0" />
                      <span className="text-slate-700 text-xs">100% Satisfaction</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Form */}
            <AnimateOnScroll direction="left">
              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold font-heading text-surface-dark mb-6">
                  Request a Free Estimate
                </h2>
                <ContactForm />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
