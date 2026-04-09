import type { Metadata } from 'next';
import { ServiceCard } from '@/components/ServiceCard';
import { CTASection } from '@/components/CTASection';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { JsonLd } from '@/components/JsonLd';
import { services, images } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Air Duct Cleaning Services in California',
  description:
    'ClingPool offers residential and commercial air duct cleaning, dryer vent cleaning, HVAC inspection, UV light installation, mold remediation, and more across California.',
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd type="BreadcrumbList" data={{
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://clingpool.com/services' },
        ],
      }} />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] bg-primary" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-15 blur-[100px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Services' }]} />
          <div className="text-center mt-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight mb-4">
              Our Services
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl mx-auto leading-relaxed">
              NADCA-certified air duct cleaning and indoor air quality services for California homes and businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[100px] bg-primary" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.05] blur-[80px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.map((svc, i) => (
                <StaggerItem key={svc.slug}>
                  <ServiceCard
                    slug={svc.slug}
                    name={svc.name}
                    short_description={svc.short_description}
                    image={images.services[svc.slug]}
                    index={i}
                  />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </>
  );
}
