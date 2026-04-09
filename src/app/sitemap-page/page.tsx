import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { services, areas, blogPosts } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sitemap | ClingPool',
  description: 'Complete sitemap for ClingPool — air duct cleaning services across California.',
};

export default function SitemapPage() {
  return (
    <>
      <section className="relative overflow-hidden py-16 bg-surface-dark">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-15 blur-[120px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Sitemap' }]} />
          <h1 className="text-3xl md:text-4xl font-extrabold font-heading text-white mt-6">Sitemap</h1>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] rounded-full opacity-[0.05] blur-[80px] bg-primary" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Main Pages */}
            <div>
              <h2 className="text-lg font-bold font-heading text-surface-dark mb-4 pb-2 border-b border-slate-200">Main Pages</h2>
              <ul className="space-y-2">
                {[
                  { href: '/', label: 'Home' },
                  { href: '/about', label: 'About Us' },
                  { href: '/services', label: 'Services' },
                  { href: '/areas', label: 'Service Areas' },
                  { href: '/blog', label: 'Blog' },
                  { href: '/testimonials', label: 'Testimonials' },
                  { href: '/contact', label: 'Contact' },
                  { href: '/privacy-policy', label: 'Privacy Policy' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-primary hover:underline text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h2 className="text-lg font-bold font-heading text-surface-dark mb-4 pb-2 border-b border-slate-200">Services</h2>
              <ul className="space-y-2">
                {services.map((svc) => (
                  <li key={svc.slug}>
                    <Link href={`/services/${svc.slug}`} className="text-primary hover:underline text-sm">
                      {svc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas */}
            <div>
              <h2 className="text-lg font-bold font-heading text-surface-dark mb-4 pb-2 border-b border-slate-200">Service Areas</h2>
              <ul className="space-y-2">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Link href={`/areas/${area.slug}`} className="text-primary hover:underline text-sm">
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Blog */}
            <div>
              <h2 className="text-lg font-bold font-heading text-surface-dark mb-4 pb-2 border-b border-slate-200">Blog</h2>
              <ul className="space-y-2">
                {blogPosts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="text-primary hover:underline text-sm line-clamp-2">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Area + Service Combos */}
          <div className="mt-10">
            <h2 className="text-lg font-bold font-heading text-surface-dark mb-6 pb-2 border-b border-slate-200">
              Area + Service Pages ({areas.length * services.length} pages)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {areas.map((area) => (
                <div key={area.slug}>
                  <h3 className="font-semibold text-surface-dark text-sm mb-2">{area.name}</h3>
                  <ul className="space-y-1">
                    {services.map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          href={`/areas/${area.slug}/${svc.slug}`}
                          className="text-primary hover:underline text-xs"
                        >
                          {svc.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
