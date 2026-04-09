import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { SocialProofStrip } from '@/components/SocialProofStrip';
import { ServiceCard } from '@/components/ServiceCard';
import { AreaCard } from '@/components/AreaCard';
import { BlogCard } from '@/components/BlogCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { StatsCounter } from '@/components/StatsCounter';
import { CTASection } from '@/components/CTASection';
import { BentoGrid } from '@/components/BentoGrid';
import { SplitSection } from '@/components/SplitSection';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { JsonLd } from '@/components/JsonLd';
import { services, areas, testimonials, blogPosts, homeContent, images } from '@/lib/data';

export const metadata: Metadata = {
  title: 'ClingPool | Certified Air Duct Cleaning in California | Free Estimates',
  description:
    'ClingPool delivers NADCA-certified air duct cleaning across California. Residential, commercial, dryer vent, UV light, and more. Trusted by 8,000+ homeowners. Free estimates — call (555) 847-2390.',
  keywords: [
    'air duct cleaning California',
    'NADCA certified duct cleaning',
    'residential air duct cleaning California',
    'commercial air duct cleaning California',
    'dryer vent cleaning California',
    'indoor air quality California',
    'air duct cleaning near me',
    'ClingPool air duct cleaning',
  ],
  openGraph: {
    title: 'ClingPool | Certified Air Duct Cleaning in California',
    description: 'NADCA-certified air duct cleaning across California. Residential, commercial, dryer vent, UV light. Free estimates.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd type="LocalBusiness" />
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
          ],
        }}
      />

      {/* 1. Hero */}
      <Hero />

      {/* Stats below hero */}
      <div className="-mt-8 relative z-10 pb-4">
        <StatsCounter stats={homeContent.stats} />
      </div>

      {/* 2. Social Proof Strip */}
      <SocialProofStrip />

      {/* 3. Services Grid */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[100px] bg-primary" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.05] blur-[80px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">What We Do</span>
              <h2 className="section-title mt-2">Our Services</h2>
              <p className="section-subtitle mx-auto mt-2">
                Comprehensive air duct cleaning and HVAC services for California homes and businesses.
              </p>
            </div>
          </AnimateOnScroll>
          <StaggerContainer>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.slice(0, 6).map((svc, i) => (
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
          <div className="text-center mt-10">
            <Link href="/services" className="btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Us Bento */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.06]" />
          <div
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Why ClingPool</span>
              <h2 className="section-title mt-2">Why California Trusts Us</h2>
              <p className="section-subtitle mx-auto mt-2">
                NADCA-certified, locally operated, and committed to delivering results you can see and breathe.
              </p>
            </div>
          </AnimateOnScroll>
          <BentoGrid />
        </div>
      </section>

      {/* 5. Before/After */}
      <section className="relative overflow-hidden py-20 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-20 blur-[120px] bg-primary" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-15 blur-[100px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-12">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Our Work</span>
              <h2 className="text-4xl md:text-5xl font-extrabold font-heading text-white mt-2 mb-4 tracking-tight">
                See the Difference
              </h2>
              <p className="text-slate-400 text-lg max-w-xl mx-auto">
                Drag the slider to compare before and after — real jobs, real results.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(images.before_after).slice(0, 2).map(([slug, pair]) => (
              <div key={slug}>
                <BeforeAfterSlider before={pair.before} after={pair.after} label={slug} />
                <p className="text-center text-slate-300 text-sm mt-3 font-medium capitalize">
                  {slug.replace(/-/g, ' ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Split Section */}
      <SplitSection />

      {/* 7. Testimonials */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-10 blur-[120px] bg-primary" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-8 blur-[100px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Testimonials</span>
              <h2 className="text-4xl md:text-5xl font-extrabold font-heading text-white mt-2 mb-3 tracking-tight">
                What Our Customers Say
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Real reviews from California homeowners and businesses.
              </p>
            </div>
          </AnimateOnScroll>
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t, i) => (
                <StaggerItem key={i}>
                  <TestimonialCard {...t} />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
          <div className="text-center mt-10">
            <Link href="/testimonials" className="btn-outline">
              Read All Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Areas Grid */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.06]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Where We Serve</span>
              <h2 className="section-title mt-2">Service Areas</h2>
              <p className="section-subtitle mx-auto mt-2">
                Professional air duct cleaning across all major California cities.
              </p>
            </div>
          </AnimateOnScroll>
          <StaggerContainer>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {areas.map((area, i) => (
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

      {/* 9. Blog Previews */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[100px] bg-primary" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.05] blur-[80px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Resources</span>
              <h2 className="section-title mt-2">Latest Articles</h2>
              <p className="section-subtitle mx-auto mt-2">
                Tips and guides for California homeowners on indoor air quality and HVAC care.
              </p>
            </div>
          </AnimateOnScroll>
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.slice(0, 3).map((post) => (
                <StaggerItem key={post.slug}>
                  <BlogCard
                    slug={post.slug}
                    title={post.title}
                    excerpt={post.excerpt}
                    category={post.category}
                    date={post.date}
                  />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
          <div className="text-center mt-10">
            <Link href="/blog" className="btn-secondary">
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <CTASection
        headline="Stop Breathing Contaminated Air"
        subtext="Join 8,000+ California homeowners who trust ClingPool for certified air duct cleaning. Get your free estimate today."
        buttonText="Get My Free Quote"
      />
    </>
  );
}
