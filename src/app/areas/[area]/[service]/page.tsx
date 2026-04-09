import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, MapPin, ChevronDown } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { JsonLd } from '@/components/JsonLd';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { areas, services, images, company } from '@/lib/data';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return areas.flatMap((area) =>
    services.map((svc) => ({
      area: area.slug,
      service: svc.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { area: string; service: string };
}): Promise<Metadata> {
  const area = areas.find((a) => a.slug === params.area);
  const service = services.find((s) => s.slug === params.service);
  if (!area || !service) return {};
  return {
    title: `${service.name} in ${area.name}, California, CA | ClingPool`,
    description: `Professional ${service.name.toLowerCase()} in ${area.name}, CA. NADCA-certified technicians, free estimates, same-week scheduling. ${service.short_description} Call ClingPool at (555) 847-2390 today.`,
    keywords: [
      `${service.name.toLowerCase()} ${area.name}`,
      `${service.name.toLowerCase()} ${area.name} CA`,
      `${service.name.toLowerCase()} near me ${area.name}`,
      `air duct cleaning ${area.name}`,
      `NADCA certified ${area.name}`,
    ],
    openGraph: {
      title: `${service.name} in ${area.name}, California | ClingPool`,
      description: `Professional ${service.name.toLowerCase()} in ${area.name}, CA. Free estimates, NADCA-certified, same-week scheduling.`,
      type: 'website',
    },
  };
}

function getUniqueIntro(areaName: string, serviceName: string, areaDesc: string): string {
  return `When ${areaName} residents need ${serviceName.toLowerCase()}, ClingPool delivers NADCA-certified results with the local expertise your home deserves. ${areaDesc} Our team serves ${areaName} with the same truck-mounted equipment and thorough process we use across all of California, ensuring every job meets the highest industry standards.`;
}

export default function AreaServicePage({
  params,
}: {
  params: { area: string; service: string };
}) {
  const area = areas.find((a) => a.slug === params.area);
  const service = services.find((s) => s.slug === params.service);
  if (!area || !service) notFound();

  const serviceImage = images.services[service.slug];
  const areaImage = images.areas[area.slug];
  const beforeAfter = images.before_after[service.slug];

  return (
    <>
      <JsonLd
        type="Service"
        data={{
          name: `${service.name} in ${area.name}`,
          description: `${service.name} in ${area.name}, California. ${service.short_description}`,
          areaServed: area.name,
          provider: {
            '@type': 'LocalBusiness',
            name: company.name,
            telephone: company.phone,
          },
        }}
      />
      <JsonLd
        type="FAQPage"
        data={{
          mainEntity: service.faq.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
            { '@type': 'ListItem', position: 2, name: 'Areas', item: 'https://clingpool.com/areas' },
            { '@type': 'ListItem', position: 3, name: area.name, item: `https://clingpool.com/areas/${area.slug}` },
            { '@type': 'ListItem', position: 4, name: service.name },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden min-h-[50vh] flex items-end pb-12 bg-surface-dark">
        {serviceImage && (
          <Image
            src={serviceImage}
            alt={`${service.name} in ${area.name}`}
            fill
            className="object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/70 to-transparent" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-15 blur-[120px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Breadcrumbs
            items={[
              { label: 'Areas', href: '/areas' },
              { label: area.name, href: `/areas/${area.slug}` },
              { label: service.name },
            ]}
          />
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={18} className="text-accent" />
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                {area.name}, California
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight mb-4">
              {service.name} in {area.name}
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl leading-relaxed">
              {service.short_description}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full hover:bg-primary-dark transition-all duration-200 shadow-xl animate-cta-pulse font-heading"
              >
                Get Free Estimate in {area.name}
              </Link>
              <a
                href={`tel:${company.phone}`}
                className="btn-outline justify-center"
              >
                {company.phone}
              </a>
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
            {/* Main */}
            <div className="lg:col-span-2">
              <AnimateOnScroll>
                <h2 className="text-2xl font-bold font-heading text-surface-dark mb-4">
                  {service.name} in {area.name}, CA
                </h2>
                <p className="text-slate-700 leading-relaxed mb-6">
                  {getUniqueIntro(area.name, service.name, area.description)}
                </p>
                <div className="space-y-4 text-slate-700 leading-relaxed">
                  {service.full_description.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </AnimateOnScroll>

              {/* Area Highlights */}
              <AnimateOnScroll delay={0.15}>
                <div className="mt-10">
                  <h2 className="text-2xl font-bold font-heading text-surface-dark mb-4">
                    Serving {area.name}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
                    {area.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-xl p-4">
                        <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700 text-sm">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Before/After */}
              {beforeAfter && (
                <AnimateOnScroll delay={0.2}>
                  <div className="mt-12">
                    <h2 className="text-2xl font-bold font-heading text-surface-dark mb-6">
                      Before &amp; After
                    </h2>
                    <div className="max-w-lg">
                      <BeforeAfterSlider
                        before={beforeAfter.before}
                        after={beforeAfter.after}
                      />
                    </div>
                  </div>
                </AnimateOnScroll>
              )}

              {/* FAQ */}
              <AnimateOnScroll delay={0.3}>
                <div className="mt-12">
                  <h2 className="text-2xl font-bold font-heading text-surface-dark mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {service.faq.map((item, i) => (
                      <details
                        key={i}
                        className="group border border-slate-200 rounded-xl overflow-hidden"
                      >
                        <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-surface-dark hover:bg-primary/5 transition-colors">
                          {item.question}
                          <ChevronDown
                            size={18}
                            className="text-primary flex-shrink-0 group-open:rotate-180 transition-transform duration-200"
                          />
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
                  <h3 className="text-xl font-bold font-heading text-surface-dark mb-4">
                    What&apos;s Included
                  </h3>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="btn-primary w-full justify-center"
                  >
                    Get Free Estimate
                  </Link>
                  <p className="text-center text-xs text-slate-500 mt-3">
                    Serving {area.name} &amp; surrounding areas
                  </p>
                </div>
              </AnimateOnScroll>

              {/* Area image */}
              {areaImage && (
                <AnimateOnScroll direction="left" delay={0.2}>
                  <div className="mt-6 rounded-2xl overflow-hidden">
                    <Image
                      src={areaImage}
                      alt={area.name}
                      width={400}
                      height={250}
                      className="object-cover w-full h-48"
                      loading="lazy"
                    />
                    <div className="bg-surface p-4 border border-slate-200 border-t-0 rounded-b-2xl">
                      <p className="text-xs text-slate-600 text-center">
                        Serving {area.name}, California
                      </p>
                    </div>
                  </div>
                </AnimateOnScroll>
              )}

              {/* Other services in this area */}
              <AnimateOnScroll direction="left" delay={0.3}>
                <div className="mt-6 bg-surface border border-slate-200 rounded-2xl p-5">
                  <h3 className="text-sm font-bold font-heading text-surface-dark mb-3">
                    Other Services in {area.name}
                  </h3>
                  <div className="space-y-1">
                    {services
                      .filter((s) => s.slug !== service.slug)
                      .slice(0, 5)
                      .map((s) => (
                        <Link
                          key={s.slug}
                          href={`/areas/${area.slug}/${s.slug}`}
                          className="block text-xs text-primary hover:underline py-1"
                        >
                          {s.name}
                        </Link>
                      ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline={`Get ${service.name} in ${area.name} Today`}
        subtext={`Free estimates, NADCA-certified technicians, and same-week scheduling available in ${area.name}.`}
      />
    </>
  );
}
