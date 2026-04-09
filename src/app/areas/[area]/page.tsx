import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, MapPin } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { ServiceCard } from '@/components/ServiceCard';
import { JsonLd } from '@/components/JsonLd';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { areas, services, images, company } from '@/lib/data';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return areas.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: { params: { area: string } }): Promise<Metadata> {
  const area = areas.find((a) => a.slug === params.area);
  if (!area) return {};
  return {
    title: `Air Duct Cleaning in ${area.name}, California | ClingPool — Free Estimates`,
    description: `ClingPool provides NADCA-certified air duct cleaning in ${area.name}, CA. Trusted local technicians, free estimates, same-week scheduling. Call (555) 847-2390.`,
    keywords: [
      `air duct cleaning ${area.name}`,
      `air duct cleaning ${area.name} CA`,
      `duct cleaning near me ${area.name}`,
      `NADCA certified duct cleaning ${area.name}`,
      `dryer vent cleaning ${area.name}`,
      `HVAC cleaning ${area.name}`,
    ],
    openGraph: {
      title: `Air Duct Cleaning in ${area.name}, California | ClingPool`,
      description: `NADCA-certified air duct cleaning in ${area.name}, CA. Free estimates. Call ClingPool today.`,
      type: 'website',
    },
  };
}

export default function AreaPage({ params }: { params: { area: string } }) {
  const area = areas.find((a) => a.slug === params.area);
  if (!area) notFound();

  const areaImage = images.areas[area.slug];

  return (
    <>
      <JsonLd type="LocalBusiness" data={{
        name: `${company.name} - ${area.name}`,
        areaServed: { '@type': 'City', name: area.name },
        description: area.description,
      }} />
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
            { '@type': 'ListItem', position: 2, name: 'Areas', item: 'https://clingpool.com/areas' },
            { '@type': 'ListItem', position: 3, name: area.name, item: `https://clingpool.com/areas/${area.slug}` },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden min-h-[50vh] flex items-end pb-12 bg-surface-dark">
        {areaImage && (
          <Image src={areaImage} alt={area.name} fill className="object-cover opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/70 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Breadcrumbs items={[
            { label: 'Areas', href: '/areas' },
            { label: area.name },
          ]} />
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={20} className="text-accent" />
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">{area.name}, California</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight mb-4">
              Air Duct Cleaning in {area.name}
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl leading-relaxed">{area.description}</p>
            <div className="mt-6">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full hover:bg-primary-dark transition-all duration-200 shadow-xl animate-cta-pulse font-heading">
                Get Free Estimate in {area.name}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.06] blur-[80px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <h2 className="text-2xl font-bold font-heading text-surface-dark mb-6">
              Why {area.name} Homeowners Choose ClingPool
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {area.highlights.map((highlight, i) => (
                <div key={i} className="flex items-start gap-3 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                  <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm leading-relaxed">{highlight}</span>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services for this area */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.06]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-12">
              <h2 className="section-title">Services in {area.name}</h2>
              <p className="section-subtitle mx-auto mt-2">
                All of our air duct cleaning services are available throughout {area.name}.
              </p>
            </div>
          </AnimateOnScroll>
          <StaggerContainer>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((svc, i) => (
                <StaggerItem key={svc.slug}>
                  <div className="relative">
                    <ServiceCard
                      slug={`/areas/${area.slug}/${svc.slug}`}
                      name={svc.name}
                      short_description={svc.short_description}
                      image={images.services[svc.slug]}
                      index={i}
                    />
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      <CTASection
        headline={`Ready for Cleaner Air in ${area.name}?`}
        subtext={`ClingPool is ready to serve your ${area.name} home or business. Get a free estimate today.`}
      />
    </>
  );
}
