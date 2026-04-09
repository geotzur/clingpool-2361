import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, ChevronDown } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { JsonLd } from '@/components/JsonLd';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { services, areas, images, company } from '@/lib/data';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return services.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: `${service.name} in California, CA | ClingPool — Free Estimates`,
    description: `${service.short_description} Serving all of California. NADCA-certified technicians. Call (555) 847-2390 for a free estimate.`,
    keywords: [
      `${service.name.toLowerCase()} California`,
      `${service.name.toLowerCase()} near me`,
      `NADCA certified ${service.name.toLowerCase()}`,
      `${service.name.toLowerCase()} Los Angeles`,
      `${service.name.toLowerCase()} San Francisco`,
      `${service.name.toLowerCase()} San Diego`,
    ],
    openGraph: {
      title: `${service.name} in California | ClingPool`,
      description: service.short_description,
      type: 'website',
    },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const serviceImage = images.services[service.slug];
  const beforeAfter = images.before_after[service.slug];

  return (
    <>
      <JsonLd type="Service" data={{
        name: service.name,
        description: service.short_description,
        areaServed: company.state_full,
        serviceType: service.name,
      }} />
      <JsonLd type="FAQPage" data={{
        mainEntity: service.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }} />
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://clingpool.com/services' },
            { '@type': 'ListItem', position: 3, name: service.name, item: `https://clingpool.com/services/${service.slug}` },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 bg-surface-dark">
        {serviceImage && (
          <Image src={serviceImage} alt={service.name} fill className="object-cover opacity-30" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/90 to-surface-dark/70" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: 'Services', href: '/services' },
            { label: service.name },
          ]} />
          <div className="mt-8 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight mb-4">
              {service.name}
            </h1>
            <p className="text-slate-300 text-xl leading-relaxed">{service.short_description}</p>
            <div className="mt-6">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full hover:bg-primary-dark transition-all duration-200 shadow-xl animate-cta-pulse font-heading">
                Get Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.06] blur-[80px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <AnimateOnScroll>
                <h2 className="text-2xl font-bold font-heading text-surface-dark mb-6">About This Service</h2>
                <div className="space-y-4 text-slate-700 leading-relaxed">
                  {service.full_description.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </AnimateOnScroll>

              {/* Before/After */}
              {beforeAfter && (
                <AnimateOnScroll delay={0.2}>
                  <div className="mt-12">
                    <h2 className="text-2xl font-bold font-heading text-surface-dark mb-6">Before &amp; After</h2>
                    <div className="max-w-lg">
                      <BeforeAfterSlider before={beforeAfter.before} after={beforeAfter.after} />
                    </div>
                  </div>
                </AnimateOnScroll>
              )}

              {/* FAQ */}
              <AnimateOnScroll delay={0.3}>
                <div className="mt-12">
                  <h2 className="text-2xl font-bold font-heading text-surface-dark mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-3">
                    {service.faq.map((item, i) => (
                      <details key={i} className="group border border-slate-200 rounded-xl overflow-hidden">
                        <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-surface-dark hover:bg-primary/5 transition-colors">
                          {item.question}
                          <ChevronDown size={18} className="text-primary flex-shrink-0 group-open:rotate-180 transition-transform duration-200" />
                        </summary>
                        <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-slate-100">
                          <div className="pt-3">{item.answer}</div>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <AnimateOnScroll direction="left">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-lg sticky top-24">
                  <h3 className="text-xl font-bold font-heading text-surface-dark mb-4">What&apos;s Included</h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Link href="/contact" className="btn-primary w-full justify-center">
                      Get Free Estimate
                    </Link>
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Available in areas */}
              <AnimateOnScroll direction="left" delay={0.2}>
                <div className="mt-6 bg-primary/5 border border-primary/20 rounded-2xl p-6">
                  <h3 className="text-base font-bold font-heading text-surface-dark mb-3">Available In</h3>
                  <div className="flex flex-wrap gap-2">
                    {areas.map((area) => (
                      <Link
                        key={area.slug}
                        href={`/areas/${area.slug}/${service.slug}`}
                        className="text-xs bg-white border border-slate-200 text-primary px-3 py-1 rounded-full hover:bg-primary hover:text-white transition-colors"
                      >
                        {area.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
