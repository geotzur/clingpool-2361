import type { Metadata } from 'next';
import { AreaCard } from '@/components/AreaCard';
import { CTASection } from '@/components/CTASection';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { JsonLd } from '@/components/JsonLd';
import { areas, images } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Air Duct Cleaning Service Areas in California | ClingPool',
  description:
    'ClingPool provides professional air duct cleaning in Los Angeles, San Francisco, San Diego, Sacramento, San Jose, Fresno, Long Beach, and across California.',
};

export default function AreasPage() {
  return (
    <>
      <JsonLd type="LocalBusiness" />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] bg-primary" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-15 blur-[100px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Service Areas' }]} />
          <div className="text-center mt-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight mb-4">
              Service Areas
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl mx-auto leading-relaxed">
              ClingPool serves all major California cities with certified air duct cleaning and HVAC services.
            </p>
          </div>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.06]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {areas.map((area) => (
                <StaggerItem key={area.slug}>
                  <AreaCard
                    slug={area.slug}
                    name={area.name}
                    description={area.description}
                    image={images.areas[area.slug]}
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
