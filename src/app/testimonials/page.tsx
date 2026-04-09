import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { TestimonialCard } from '@/components/TestimonialCard';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { JsonLd } from '@/components/JsonLd';
import { testimonials } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Customer Reviews | ClingPool Air Duct Cleaning — California',
  description:
    'Read 5-star reviews from California homeowners about ClingPool air duct cleaning services. Verified testimonials from Los Angeles, San Francisco, San Diego, Sacramento, and more.',
  keywords: [
    'ClingPool reviews',
    'air duct cleaning reviews California',
    'ClingPool testimonials',
    'air duct cleaning 5 star California',
  ],
  openGraph: {
    title: 'Customer Reviews | ClingPool Air Duct Cleaning — California',
    description: '5-star reviews from California homeowners. See why 8,000+ customers trust ClingPool for air duct cleaning.',
    type: 'website',
  },
};

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
            { '@type': 'ListItem', position: 2, name: 'Testimonials', item: 'https://clingpool.com/testimonials' },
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
          <Breadcrumbs items={[{ label: 'Testimonials' }]} />
          <div className="text-center mt-8">
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight mb-4">
              Customer Reviews
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl mx-auto leading-relaxed">
              Trusted by 1,500+ homeowners and businesses across California. Here&apos;s what they say.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full opacity-10 blur-[80px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <StaggerItem key={i}>
                  <TestimonialCard {...t} />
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
