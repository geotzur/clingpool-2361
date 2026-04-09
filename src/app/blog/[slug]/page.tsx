import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Tag, ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { BlogCard } from '@/components/BlogCard';
import { JsonLd } from '@/components/JsonLd';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { blogPosts, company } from '@/lib/data';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | ClingPool Blog — California`,
    description: post.excerpt,
    keywords: [
      'air duct cleaning California',
      'indoor air quality California',
      `${post.category.toLowerCase()} air duct cleaning`,
      'NADCA certified California',
    ],
    openGraph: {
      title: `${post.title} | ClingPool Blog`,
      description: post.excerpt,
      type: 'article',
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd type="Article" data={{
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.date,
        author: { '@type': 'Organization', name: company.name },
        url: `https://clingpool.com/blog/${post.slug}`,
      }} />
      <JsonLd
        type="BreadcrumbList"
        data={{
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://clingpool.com' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://clingpool.com/blog' },
            { '@type': 'ListItem', position: 3, name: post.title, item: `https://clingpool.com/blog/${post.slug}` },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: 'Blog', href: '/blog' },
            { label: post.title },
          ]} />
          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1 bg-primary/20 text-primary-light text-xs font-semibold px-3 py-1 rounded-full">
                <Tag size={10} />
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-slate-400 text-sm">
                <Calendar size={12} />
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full opacity-[0.06] blur-[80px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <p className="text-slate-600 text-xl leading-relaxed mb-8 border-l-4 border-primary pl-5 italic">
              {post.excerpt}
            </p>
            <div className="prose prose-lg max-w-none space-y-6">
              {post.content.map((para, i) => (
                <p key={i} className="text-slate-700 leading-relaxed text-base md:text-lg">
                  {para}
                </p>
              ))}
            </div>
          </AnimateOnScroll>

          {/* Author / CTA box */}
          <AnimateOnScroll delay={0.2}>
            <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-2xl">
              <p className="font-semibold text-surface-dark font-heading mb-1">{company.name}</p>
              <p className="text-slate-600 text-sm mb-4">
                NADCA-certified air duct cleaning professionals serving all of California since {company.year_established}.
              </p>
              <Link href="/contact" className="btn-primary text-sm">
                Get a Free Estimate
              </Link>
            </div>
          </AnimateOnScroll>

          <div className="mt-10">
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              <ArrowLeft size={16} />
              Back to Blog
            </Link>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="relative overflow-hidden py-16">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.06]" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold font-heading text-surface-dark mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <BlogCard
                  key={p.slug}
                  slug={p.slug}
                  title={p.title}
                  excerpt={p.excerpt}
                  category={p.category}
                  date={p.date}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
