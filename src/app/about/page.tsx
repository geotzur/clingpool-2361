import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle, Award, Users, Shield } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { StatsCounter } from '@/components/StatsCounter';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { GradientBackground } from '@/components/GradientBackground';
import { JsonLd } from '@/components/JsonLd';
import { aboutContent, homeContent, images, company } from '@/lib/data';

export const metadata: Metadata = {
  title: "About ClingPool | California's Trusted Air Duct Cleaning Company Since 2012",
  description:
    "Learn about ClingPool, California's trusted NADCA-certified air duct cleaning company since 2012. Our mission, values, and commitment to your indoor air quality across Los Angeles, San Francisco, San Diego, and all of California.",
  keywords: [
    'about ClingPool',
    'NADCA certified air duct cleaning company California',
    'air duct cleaning company California since 2012',
    'trusted air duct cleaning California',
  ],
  openGraph: {
    title: "About ClingPool | California's Trusted Air Duct Cleaning Company",
    description: "NADCA-certified air duct cleaning company serving all of California since 2012. Learn about our mission and values.",
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd type="LocalBusiness" />
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
            { '@type': 'ListItem', position: 2, name: 'About', item: 'https://clingpool.com/about' },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 bg-surface-dark">
        {images.about && (
          <Image src={images.about} alt="ClingPool team" fill className="object-cover opacity-30" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/90 to-surface-dark/60" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <div className="mt-8 max-w-2xl">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Our Story</span>
            <h1 className="text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight mt-2 mb-4">
              {aboutContent.headline}
            </h1>
            <p className="text-slate-300 text-xl leading-relaxed">
              Serving California homeowners and businesses with NADCA-certified air duct cleaning since {company.year_established}.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="-mt-8 relative z-10 pb-4">
        <StatsCounter stats={homeContent.stats} />
      </div>

      {/* Story Paragraphs */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.06] blur-[80px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimateOnScroll>
              <div className="space-y-5 text-slate-700 leading-relaxed text-base md:text-lg">
                {aboutContent.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                {company.certifications.map((cert) => (
                  <span key={cert} className="flex items-center gap-1 bg-primary/10 text-primary text-sm px-4 py-2 rounded-full font-medium">
                    <CheckCircle size={14} />
                    {cert}
                  </span>
                ))}
              </div>
            </AnimateOnScroll>
            {images.about && (
              <AnimateOnScroll direction="left">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={images.about}
                    alt="ClingPool certified technicians"
                    width={600}
                    height={450}
                    className="object-cover w-full"
                    loading="lazy"
                  />
                </div>
              </AnimateOnScroll>
            )}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden py-20">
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
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">What We Stand For</span>
              <h2 className="section-title mt-2">Our Core Values</h2>
            </div>
          </AnimateOnScroll>
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aboutContent.values.map((value, i) => {
                const icons = [Award, Shield, Users, CheckCircle];
                const Icon = icons[i % icons.length];
                return (
                  <StaggerItem key={i}>
                    <div className="bg-white rounded-2xl p-7 border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex gap-5">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon size={22} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold font-heading text-surface-dark mb-2">{value.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </div>
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </>
  );
}
