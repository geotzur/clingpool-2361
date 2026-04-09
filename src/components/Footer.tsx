import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Shield, Award } from 'lucide-react';
import { company, services, areas } from '@/lib/data';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-surface-dark text-white">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-10 blur-[120px] bg-primary" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-8 blur-[100px] bg-accent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image src="/logo.jpg" alt={company.name} width={44} height={44} className="rounded-lg" />
              <span className="text-xl font-extrabold font-heading">{company.name}</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              {company.tagline}
            </p>
            <div className="flex flex-col gap-2 text-sm text-slate-400">
              <a href={`tel:${company.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={14} className="text-primary flex-shrink-0" />
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={14} className="text-primary flex-shrink-0" />
                {company.email}
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-primary flex-shrink-0" />
                Serving all of California
              </span>
            </div>
            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 mt-5">
              {company.certifications.map((cert) => (
                <span key={cert} className="flex items-center gap-1 bg-white/10 text-xs px-2 py-1 rounded-full text-slate-300">
                  <Shield size={10} className="text-primary" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">Services</h3>
            <ul className="space-y-2">
              {services.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}`} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">Service Areas</h3>
            <ul className="space-y-2">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link href={`/areas/${area.slug}`} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-slate-400 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="text-slate-400 hover:text-white text-sm transition-colors">Blog</Link></li>
              <li><Link href="/testimonials" className="text-slate-400 hover:text-white text-sm transition-colors">Testimonials</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-white text-sm transition-colors">Contact</Link></li>
              <li><Link href="/privacy-policy" className="text-slate-400 hover:text-white text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link href="/sitemap-page" className="text-slate-400 hover:text-white text-sm transition-colors">Sitemap</Link></li>
            </ul>
            <div className="mt-5 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Award size={16} className="text-accent" />
                <span className="text-sm font-semibold text-white">NADCA Certified</span>
              </div>
              <p className="text-xs text-slate-400">Est. {company.year_established}. Serving all of California.</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p className="text-center">Proudly serving Los Angeles, San Francisco, San Diego, Sacramento, San Jose, Fresno, Long Beach, and communities across California.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link href="/sitemap-page" className="hover:text-slate-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
