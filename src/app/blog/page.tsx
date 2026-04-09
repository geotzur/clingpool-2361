import type { Metadata } from 'next';
import { BlogCard } from '@/components/BlogCard';
import { CTASection } from '@/components/CTASection';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { blogPosts } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Air Quality Blog — Tips for California Homeowners | ClingPool',
  description:
    'Expert articles on air duct cleaning, indoor air quality, wildfire smoke protection, and HVAC maintenance for California homeowners.',
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] bg-primary" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-15 blur-[100px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <div className="text-center mt-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight mb-4">
              Air Quality Blog
            </h1>
            <p className="text-slate-300 text-xl max-w-2xl mx-auto leading-relaxed">
              Expert advice on indoor air quality, duct cleaning, and HVAC care for California homeowners.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[100px] bg-primary" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.05] blur-[80px] bg-accent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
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
        </div>
      </section>

      <CTASection />
    </>
  );
}
